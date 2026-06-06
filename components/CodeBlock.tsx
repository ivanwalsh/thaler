'use client';

import { useState } from 'react';
import clsx from 'clsx';
import type { Endpoint } from '@/lib/endpoints';

type Lang = 'cURL' | 'Python' | 'JavaScript' | 'Ruby';
const LANGS: Lang[] = ['cURL', 'Python', 'JavaScript', 'Ruby'];

function buildUrl(endpoint: Endpoint, params: Record<string, string>): string {
  let path = endpoint.path;
  const queryParts: string[] = [];

  for (const p of endpoint.parameters) {
    const val = params[p.name] ?? String(p.schema.example ?? p.schema.default ?? '');
    if (!val) continue;
    if (p.in === 'path') {
      path = path.replace(`{${p.name}}`, val);
    } else if (p.in === 'query') {
      queryParts.push(`${p.name}=${encodeURIComponent(val)}`);
    }
  }

  const base = `https://api.thaler.io/v1${path}`;
  return queryParts.length ? `${base}?${queryParts.join('&')}` : base;
}

function generateSnippet(lang: Lang, endpoint: Endpoint, params: Record<string, string>): string {
  const url = buildUrl(endpoint, params);

  if (lang === 'cURL') {
    return `curl -X ${endpoint.method} \\
  "${url}" \\
  -H "X-API-Key: demo_key_xxxx"`;
  }

  if (lang === 'Python') {
    return `import requests

url = "${url}"
headers = {"X-API-Key": "demo_key_xxxx"}

response = requests.${endpoint.method.toLowerCase()}(url, headers=headers)
data = response.json()
print(data)`;
  }

  if (lang === 'JavaScript') {
    return `const response = await fetch(
  "${url}",
  {
    method: "${endpoint.method}",
    headers: {
      "X-API-Key": "demo_key_xxxx",
      "Content-Type": "application/json",
    },
  }
);

const data = await response.json();
console.log(data);`;
  }

  if (lang === 'Ruby') {
    return `require 'net/http'
require 'json'

uri = URI("${url}")
req = Net::HTTP::${endpoint.method === 'GET' ? 'Get' : 'Post'}.new(uri)
req["X-API-Key"] = "demo_key_xxxx"

res = Net::HTTP.start(uri.hostname, uri.port, use_ssl: true) do |http|
  http.request(req)
end

puts JSON.parse(res.body)`;
  }

  return '';
}

function highlight(code: string): string {
  return code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/(#.+)$/gm, '<span class="token-comment">$1</span>')
    .replace(/("(?:[^"\\]|\\.)*")/g, '<span class="token-string">$1</span>')
    .replace(/\b(import|from|require|const|let|var|await|async|def|return|puts|print)\b/g, '<span class="token-keyword">$1</span>')
    .replace(/\b(\d+\.?\d*)\b/g, '<span class="token-number">$1</span>');
}

interface Props {
  endpoint: Endpoint;
  params: Record<string, string>;
}

export function CodeBlock({ endpoint, params }: Props) {
  const [active, setActive] = useState<Lang>('cURL');

  return (
    <div className="rounded-xl overflow-hidden border border-zinc-700/50 bg-zinc-900">
      <div className="flex border-b border-zinc-700/50">
        {LANGS.map((lang) => (
          <button
            key={lang}
            onClick={() => setActive(lang)}
            className={clsx(
              'px-4 py-2.5 text-xs font-medium transition-colors',
              active === lang
                ? 'text-zinc-100 bg-zinc-800'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
            )}
          >
            {lang}
          </button>
        ))}
      </div>
      <pre className="p-4 overflow-x-auto">
        <code
          className="text-zinc-100"
          dangerouslySetInnerHTML={{
            __html: highlight(generateSnippet(active, endpoint, params)),
          }}
        />
      </pre>
    </div>
  );
}
