import clsx from 'clsx';
import type { Plan } from '@/lib/endpoints';

const PLAN_CONFIG: Record<Plan, { label: string; className: string }> = {
  free: { label: 'Free', className: 'bg-zinc-700 text-zinc-300' },
  pro: { label: 'Pro', className: 'bg-indigo-600 text-indigo-100' },
  enterprise: { label: 'Enterprise', className: 'bg-amber-600 text-amber-100' },
};

export function PlanBadge({ plan, size = 'sm' }: { plan: Plan; size?: 'sm' | 'xs' }) {
  const { label, className } = PLAN_CONFIG[plan];
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded font-medium tracking-wide uppercase',
        className,
        size === 'xs' ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-0.5 text-xs'
      )}
    >
      {label}
    </span>
  );
}
