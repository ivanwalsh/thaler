'use client';

import { useState } from 'react';
import type { Endpoint } from '@/lib/endpoints';
import { DocContent } from '@/components/DocContent';
import { ApiPlayground } from '@/components/ApiPlayground';

interface Props {
  endpoint: Endpoint;
}

export default function DocsClient({ endpoint }: Props) {
  const [params, setParams] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const p of endpoint.parameters) {
      const val = p.schema.example ?? p.schema.default ?? '';
      if (val !== undefined && val !== null) init[p.name] = String(val);
    }
    return init;
  });

  return (
    <>
      <main className="flex-1 overflow-y-auto bg-white">
        <DocContent endpoint={endpoint} params={params} />
      </main>
      <aside className="w-[340px] shrink-0 overflow-hidden border-l border-zinc-200">
        <ApiPlayground endpoint={endpoint} onParamsChange={setParams} />
      </aside>
    </>
  );
}
