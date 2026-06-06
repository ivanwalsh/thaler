'use client';

import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface ResponseViewerProps {
  data: unknown;
  statusCode?: number;
  statusText?: string;
}

function colorizeJson(json: string): string {
  return json
    .replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?)/g, (match) => {
      if (/:$/.test(match)) {
        return `<span class="token-property">${match}</span>`;
      }
      return `<span class="token-string">${match}</span>`;
    })
    .replace(/\b(true|false)\b/g, '<span class="token-boolean">$1</span>')
    .replace(/\bnull\b/g, '<span class="token-null">null</span>')
    .replace(/\b(-?\d+\.?\d*([eE][+-]?\d+)?)\b/g, '<span class="token-number">$1</span>');
}

export default function ResponseViewer({ data, statusCode = 200, statusText = 'OK' }: ResponseViewerProps) {
  const [collapsed, setCollapsed] = useState(false);

  const json = JSON.stringify(data, null, 2);
  const lines = json.split('\n');
  const colored = colorizeJson(json);

  return (
    <div className="rounded-lg overflow-hidden border border-zinc-200 bg-zinc-900">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-800 border-b border-zinc-700">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-xs font-mono text-emerald-400 font-semibold">
              {statusCode} {statusText}
            </span>
          </span>
          <span className="text-zinc-500 text-xs">application/json</span>
        </div>
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="text-zinc-400 hover:text-zinc-200 transition-colors p-0.5"
          aria-label={collapsed ? 'Expand' : 'Collapse'}
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {/* Code body */}
      {!collapsed && (
        <div className="overflow-auto max-h-96">
          <table className="text-xs font-mono leading-5 w-full">
            <tbody>
              {lines.map((line, i) => (
                <tr key={i} className="hover:bg-zinc-800/50">
                  <td className="select-none text-right pr-4 pl-3 text-zinc-600 w-10 border-r border-zinc-800">
                    {i + 1}
                  </td>
                  <td
                    className="pl-4 pr-4 text-zinc-200 whitespace-pre"
                    dangerouslySetInnerHTML={{
                      __html: colorizeJson(line),
                    }}
                  />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
