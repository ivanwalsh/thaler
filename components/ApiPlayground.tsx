'use client';

import { useState } from 'react';
import clsx from 'clsx';
import type { Endpoint } from '@/lib/endpoints';
import { MOCK_RESPONSES } from '@/lib/endpoints';

interface Props {
  endpoint: Endpoint;
  onParamsChange?: (params: Record<string, string>) => void;
}

export function ApiPlayground({ endpoint, onParamsChange }: Props) {
  const [apiKey, setApiKey] = useState('demo_key_xxxx');
  const [params, setParams] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const p of endpoint.parameters) {
      const val = p.schema.example ?? p.schema.default ?? '';
      if (val !== undefined && val !== null) init[p.name] = String(val);
    }
    return init;
  });
  const [response, setResponse] = useState<unknown>(null);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  function setParam(name: string, value: string) {
    const next = { ...params, [name]: value };
    setParams(next);
    onParamsChange?.(next);
  }

  function handleSend() {
    setLoading(true);
    setSent(false);
    setTimeout(() => {
      setResponse(MOCK_RESPONSES[endpoint.operationId] ?? {});
      setLoading(false);
      setSent(true);
    }, 600);
  }

  return (
    <div className="flex flex-col h-full bg-zinc-50 dark:bg-zinc-900 border-l border-zinc-200 dark:border-zinc-800 overflow-y-auto">
      <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800">
        <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">Try it</h3>
        <p className="text-xs text-zinc-500 mt-0.5">Mocked — no real requests sent</p>
      </div>

      <div className="flex-1 px-5 py-4 space-y-4 overflow-y-auto">
        {/* API Key */}
        <div>
          <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
            X-API-Key
            <span className="ml-1.5 text-[10px] text-zinc-500 font-normal">(demo)</span>
          </label>
          <input
            type="text"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="w-full text-xs font-mono bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-md px-3 py-2 text-zinc-700 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        {/* Parameters */}
        {endpoint.parameters.length > 0 && (
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-2">
              Parameters
            </p>
            <div className="space-y-3">
              {endpoint.parameters.map((p) => (
                <div key={p.name}>
                  <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                    <code className="font-mono text-zinc-700 dark:text-zinc-300">{p.name}</code>
                    {p.required && (
                      <span className="text-[10px] text-red-400 font-normal">required</span>
                    )}
                    <span className="text-[10px] text-zinc-400 font-normal ml-auto">{p.in}</span>
                  </label>
                  {p.schema.enum ? (
                    <select
                      value={params[p.name] ?? ''}
                      onChange={(e) => setParam(p.name, e.target.value)}
                      className="w-full text-xs font-mono bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-md px-3 py-2 text-zinc-700 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    >
                      {!p.required && <option value="">—</option>}
                      {p.schema.enum.map((v) => (
                        <option key={v} value={v}>{v}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      placeholder={String(p.schema.example ?? p.schema.default ?? '')}
                      value={params[p.name] ?? ''}
                      onChange={(e) => setParam(p.name, e.target.value)}
                      className="w-full text-xs font-mono bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-md px-3 py-2 text-zinc-700 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder:text-zinc-400"
                    />
                  )}
                  <p className="mt-1 text-[11px] text-zinc-500 leading-snug">{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Send button */}
        <button
          onClick={handleSend}
          disabled={loading}
          className={clsx(
            'w-full py-2.5 rounded-md text-sm font-semibold transition-colors',
            loading
              ? 'bg-indigo-400 cursor-not-allowed text-white'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white'
          )}
        >
          {loading ? 'Sending…' : 'Send Request'}
        </button>

        {/* Response */}
        {sent && response !== null && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Response
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-700 rounded px-1.5 py-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                200 OK
              </span>
            </div>
            <pre className="rounded-lg bg-zinc-900 text-zinc-100 p-3.5 text-[11px] overflow-x-auto max-h-72 leading-relaxed">
              {JSON.stringify(response, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
