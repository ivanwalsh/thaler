import { PlanBadge } from './PlanBadge';
import type { Plan } from '@/lib/endpoints';

const METHOD_COLORS: Record<string, string> = {
  GET: 'bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/30',
  POST: 'bg-blue-500/20 text-blue-400 ring-1 ring-blue-500/30',
  PUT: 'bg-amber-500/20 text-amber-400 ring-1 ring-amber-500/30',
  PATCH: 'bg-orange-500/20 text-orange-400 ring-1 ring-orange-500/30',
  DELETE: 'bg-red-500/20 text-red-400 ring-1 ring-red-500/30',
};

interface Props {
  method: string;
  path: string;
  plan: Plan;
  summary: string;
}

export function EndpointHeader({ method, path, plan, summary }: Props) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-3 mb-2">
        <span
          className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-bold font-mono tracking-wider ${METHOD_COLORS[method] ?? 'bg-zinc-700 text-zinc-300'}`}
        >
          {method}
        </span>
        <code className="text-zinc-800 dark:text-zinc-100 font-mono text-sm font-medium">
          {path}
        </code>
        <PlanBadge plan={plan} size="xs" />
      </div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">{summary}</h1>
    </div>
  );
}
