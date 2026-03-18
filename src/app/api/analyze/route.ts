import { NextRequest, NextResponse } from 'next/server';

const cache = new Map<string, { result: unknown; timestamp: number }>();
const CACHE_TTL = 1000 * 60 * 60; // 1 hour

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
    const cached = cache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      return NextResponse.json(cached.result);
    }

    const prompt = `Analyze this Terms of Service and return ONLY a JSON object. No other text.

Company: ${company || 'Unknown'}

ToS text:
${text.slice(0, 3000)}

Return this exact JSON structure:
{
  "company": "string",
  "version": null,
  "lastUpdated": null,
  "readTime": 3,
  "sections": [
    {
      "id": "data",
      "title": "Your Data",
      "icon": "database",
      "description": "one sentence",
      "clauses": [
        {
          "id": "data-1",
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

Sections (use these exact ids): data, rights, company, liability, security
2-3 clauses per section. Be concise.
CRITICAL: Return only valid JSON. All string values must be on one line. No literal newlines inside strings.`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 4000,
        temperature: 0,
        stream: true,
        system: 'You are a JSON generator. You must return only valid, parseable JSON. Never include literal newline characters inside string values — use \\n instead. Never include unescaped quotes. Return only the JSON object with no other text.',
        messages: [{ role: 'user', content: prompt }],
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
                    cache.set(cacheKey, { result: parsed, timestamp: Date.now() });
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
