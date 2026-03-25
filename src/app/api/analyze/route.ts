import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';

const CACHE_PATH = '/tmp/tos-cache.json';
const CACHE_TTL = 1000 * 60 * 60; // 1 hour

// In-memory cache, seeded from disk on first use
let memCache: Record<string, { result: unknown; timestamp: number }> | null = null;

function loadCache(): Record<string, { result: unknown; timestamp: number }> {
  if (memCache) return memCache;
  try {
    memCache = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
  } catch {
    memCache = {};
  }
  return memCache!;
}

function saveCache(cache: Record<string, { result: unknown; timestamp: number }>) {
  try {
    fs.writeFileSync(CACHE_PATH, JSON.stringify(cache));
  } catch {
    // non-fatal — cache just won't persist this write
  }
}

const SYSTEM_PROMPT = `You are a JSON generator that analyzes Terms of Service documents.
Return only valid, parseable JSON — no other text, no markdown fences.
Never include literal newline characters inside string values; use \\n instead.
Never include unescaped quotes.

Output this exact structure:
{
  "company": "string",
  "version": null,
  "lastUpdated": null,
  "readTime": 3,
  "sections": [
    {
      "id": "safety",
      "title": "Safety & Limits",
      "icon": "alert-triangle",
      "description": "one sentence",
      "clauses": [
        {
          "id": "safety-1",
          "title": "short title",
          "summary": "one line",
          "plainEnglish": "2 sentences max",
          "legalText": "brief excerpt",
          "riskLevel": "safe|neutral|caution|warning",
          "riskReason": "one sentence",
          "industryComparison": "one sentence"
        }
      ]
    }
  ]
}

Sections (use these exact ids): safety, data, rights, company, liability, security
2-3 clauses per section. Be concise.

The 'safety' section is the most important. Surface any clause that a young or vulnerable user should understand before using the service. It should identify: AI reliability warnings (hallucination, not a source of truth, outputs may be wrong), mental health disclaimers (AI is not a therapist, not a substitute for professional help), age restrictions and parental consent requirements, user responsibility for how outputs are used, algorithm and recommendation system disclosures (how content is personalized, amplified, or filtered, and any acknowledgment that recommendation systems may promote engaging content regardless of whether it is healthy or accurate), addiction or compulsive use warnings if present, and any clauses that limit liability for psychological or emotional harm. Flag algorithm and recommendation system disclosures with riskLevel 'caution' or 'warning'. If no relevant safety clauses exist, include one clause noting that no safety disclosures were found.`;

export async function POST(req: NextRequest) {
  try {
    const { text, company } = await req.json();

    if (!text || text.trim().length < 100) {
      return NextResponse.json(
        { error: 'ToS text too short or missing' },
        { status: 400 }
      );
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    const cacheKey = text.slice(0, 100);
    const cache = loadCache();
    const cached = cache[cacheKey];
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      return NextResponse.json(cached.result);
    }

    const userPrompt = `Analyze this Terms of Service and return ONLY a JSON object. No other text.

Company: ${company || 'Unknown'}

ToS text:
${text.slice(0, 2000)}`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 3000,
        temperature: 0,
        stream: true,
        system: SYSTEM_PROMPT,
        messages: [{ role: 'user', content: userPrompt }],
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error('Anthropic API error:', err);
      return NextResponse.json(
        { error: 'Failed to analyze terms' },
        { status: 502 }
      );
    }

    const encoder = new TextEncoder();

    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body!.getReader();
        const decoder = new TextDecoder();
        let fullText = '';

        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value, { stream: true });
            const lines = chunk.split('\n');

            for (const line of lines) {
              if (!line.startsWith('data: ')) continue;
              const data = line.slice(6).trim();
              if (data === '[DONE]') continue;

              try {
                const event = JSON.parse(data);
                if (event.type === 'content_block_delta' && event.delta?.text) {
                  fullText += event.delta.text;
                  controller.enqueue(
                    encoder.encode(`data: ${JSON.stringify({ chunk: event.delta.text })}\n\n`)
                  );
                }
                if (event.type === 'message_stop') {
                  let clean = fullText.replace(/```json\n?|```\n?/g, '').trim();
                  const start = clean.indexOf('{');
                  const end = clean.lastIndexOf('}');
                  if (start === -1 || end === -1) {
                    controller.enqueue(encoder.encode(`data: ${JSON.stringify({ error: 'Parse failed' })}\n\n`));
                    return;
                  }
                  clean = clean.slice(start, end + 1);
                  try {
                    const parsed = JSON.parse(clean);
                    cache[cacheKey] = { result: parsed, timestamp: Date.now() };
                    saveCache(cache);
                    controller.enqueue(encoder.encode(`data: ${JSON.stringify({ done: true, result: parsed })}\n\n`));
                  } catch {
                    controller.enqueue(encoder.encode(`data: ${JSON.stringify({ error: 'Parse failed' })}\n\n`));
                  }
                }
              } catch {
                // skip malformed SSE lines
              }
            }
          }
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (err) {
    console.error('Analyze route error:', err);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
