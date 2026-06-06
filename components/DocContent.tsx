'use client';

import { useState } from 'react';
import type { Endpoint } from '@/lib/endpoints';
import { EndpointHeader } from './EndpointHeader';
import { CodeBlock } from './CodeBlock';
import { MOCK_RESPONSES } from '@/lib/endpoints';

const REQUIRED_COLORS = {
  true: 'text-red-400',
  false: 'text-zinc-500',
};

interface Props {
  endpoint: Endpoint;
  params: Record<string, string>;
}

export function DocContent({ endpoint, params }: Props) {
  const mockResponse = MOCK_RESPONSES[endpoint.operationId];

  return (
    <article className="max-w-3xl mx-auto px-8 py-8 doc-prose">
      <EndpointHeader
        method={endpoint.method}
        path={endpoint.path}
        plan={endpoint.plan}
        summary={endpoint.summary}
      />

      <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8">
        {endpoint.description}
      </p>

      {/* Parameters */}
      {endpoint.parameters.length > 0 && (
        <section className="mb-8">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
            Parameters
          </h2>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-zinc-50 dark:bg-zinc-800/50 border-b border-zinc-200 dark:border-zinc-800">
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Name</th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Type</th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Required</th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {endpoint.parameters.map((p) => (
                  <tr key={p.name} className="bg-white dark:bg-zinc-900">
                    <td className="px-4 py-3 align-top">
                      <code className="text-xs font-mono text-indigo-600 dark:text-indigo-400">{p.name}</code>
                      <span className="ml-1.5 text-[10px] text-zinc-400">{p.in}</span>
                    </td>
                    <td className="px-4 py-3 align-top">
                      <code className="text-xs font-mono text-zinc-500">{p.schema.type}</code>
                      {p.schema.enum && (
                        <div className="mt-1 flex flex-wrap gap-1">
                          {p.schema.enum.map((v) => (
                            <span key={v} className="text-[10px] bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded px-1 py-0.5 font-mono">
                              {v}
                            </span>
                          ))}
                        </div>
                      )}
                    </td>
                    <td className={`px-4 py-3 align-top text-xs font-medium ${REQUIRED_COLORS[String(p.required) as keyof typeof REQUIRED_COLORS]}`}>
                      {p.required ? 'Yes' : 'No'}
                    </td>
                    <td className="px-4 py-3 align-top text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {p.description}
                      {p.schema.default !== undefined && (
                        <span className="block mt-1 text-zinc-400">
                          Default: <code className="font-mono">{String(p.schema.default)}</code>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Code examples */}
      <section className="mb-8">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
          Request
        </h2>
        <CodeBlock endpoint={endpoint} params={params} />
      </section>

      {/* Response */}
      <section className="mb-8">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
          Response
        </h2>
        <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-700">
          <div className="flex items-center gap-2 bg-zinc-50 dark:bg-zinc-800 px-4 py-2 border-b border-zinc-200 dark:border-zinc-700">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">200 OK</span>
            <span className="ml-auto text-[11px] text-zinc-400 font-mono">application/json</span>
          </div>
          <pre className="bg-zinc-900 text-zinc-100 p-4 text-xs overflow-x-auto leading-relaxed">
            {JSON.stringify(mockResponse, null, 2)}
          </pre>
        </div>
      </section>

      {/* Error responses */}
      <section>
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
          Error Responses
        </h2>
        <div className="space-y-2">
          {[
            { code: '401', msg: 'Unauthorized — Invalid or missing X-API-Key header.' },
            { code: '404', msg: 'Not Found — The requested resource does not exist.' },
            { code: '402', msg: 'Payment Required — This endpoint requires a higher plan.' },
            { code: '429', msg: 'Too Many Requests — Rate limit exceeded.' },
          ].map(({ code, msg }) => (
            <div key={code} className="flex items-start gap-3 p-3 rounded-lg border border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
              <code className="text-xs font-mono text-red-500 font-semibold shrink-0 pt-0.5">{code}</code>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">{msg}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
