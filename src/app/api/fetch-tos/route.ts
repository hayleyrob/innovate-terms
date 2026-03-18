import { NextRequest, NextResponse } from 'next/server';

const BROWSER_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.5',
  'Accept-Encoding': 'gzip, deflate, br',
  'Cache-Control': 'no-cache',
  'Pragma': 'no-cache',
};

function extractText(html: string): string {
  return html
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<nav[^>]*>[\s\S]*?<\/nav>/gi, '')
    .replace(/<header[^>]*>[\s\S]*?<\/header>/gi, '')
    .replace(/<footer[^>]*>[\s\S]*?<\/footer>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function companyFromUrl(url: string): string {
  const hostname = new URL(url).hostname;
  return hostname
    .replace('www.', '')
    .split('.')[0]
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export async function POST(req: NextRequest) {
  try {
    const { url } = await req.json();

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    const targetUrl = url.startsWith('http') ? url : 'https://' + url;
    const company = companyFromUrl(targetUrl);

    // ── Attempt 1: direct fetch with browser headers ───────────────────────
    let html: string | null = null;

    try {
      const res = await fetch(targetUrl, {
        headers: BROWSER_HEADERS,
        signal: AbortSignal.timeout(15000),
      });

      if (res.ok) {
        html = await res.text();
      } else if (res.status !== 403 && res.status !== 401 && res.status !== 429) {
        return NextResponse.json(
          { error: `Could not fetch page (${res.status})` },
          { status: 400 }
        );
      }
      // 403/401/429 → fall through to proxy
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('timeout') || msg.includes('abort')) {
        return NextResponse.json(
          { error: 'Request timed out. Try pasting the text directly.' },
          { status: 408 }
        );
      }
      // Network error → fall through to proxy
    }

    // ── Attempt 2: allorigins CORS proxy ───────────────────────────────────
    if (html === null) {
      try {
        const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(targetUrl)}`;
        const proxyRes = await fetch(proxyUrl, { signal: AbortSignal.timeout(15000) });

        if (proxyRes.ok) {
          const proxyData = await proxyRes.json();
          if (proxyData.contents) {
            html = proxyData.contents;
          }
        }
      } catch {
        // proxy also failed — fall through to blocked error
      }
    }

    // ── Both attempts failed ───────────────────────────────────────────────
    if (html === null) {
      return NextResponse.json(
        {
          error: 'This site blocks automated access. Please paste the terms text directly instead.',
          blocked: true,
        },
        { status: 403 }
      );
    }

    // ── Extract and validate text ──────────────────────────────────────────
    const text = extractText(html);

    if (text.length < 200) {
      return NextResponse.json(
        { error: 'Could not extract enough text from this page. Try pasting the text directly.' },
        { status: 400 }
      );
    }

    return NextResponse.json({ text, company, url: targetUrl });
  } catch (err: unknown) {
    console.error('Fetch ToS error:', err);
    return NextResponse.json(
      { error: 'Failed to fetch page. Try pasting the text directly.' },
      { status: 500 }
    );
  }
}
