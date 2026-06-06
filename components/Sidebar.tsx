'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { NAV_SECTIONS } from '@/lib/endpoints';
import { PlanBadge } from './PlanBadge';

const TAG_ORDER = ['Quotes', 'History', 'Search', 'Indices', 'Forex', 'Economy'];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex flex-col h-full bg-zinc-900 border-r border-zinc-800 overflow-y-auto">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-zinc-800">
        <div className="w-7 h-7 rounded-md bg-indigo-600 flex items-center justify-center">
          <span className="text-white font-bold text-sm">T</span>
        </div>
        <span className="text-zinc-100 font-semibold text-base tracking-tight">Thaler</span>
        <span className="ml-auto text-[10px] text-zinc-500 font-mono border border-zinc-700 rounded px-1.5 py-0.5">v1</span>
      </div>

      {/* Nav label */}
      <div className="px-5 pt-5 pb-2">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
          API Reference
        </p>
      </div>

      {/* Nav sections */}
      <nav className="flex-1 px-3 pb-6">
        {TAG_ORDER.filter((tag) => NAV_SECTIONS[tag]).map((tag) => (
          <div key={tag} className="mb-5">
            <p className="px-2 mb-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              {tag}
            </p>
            {NAV_SECTIONS[tag].map((ep) => {
              const href = `/docs/${ep.tag.toLowerCase()}/${ep.id}`;
              const isActive = pathname === href;
              return (
                <Link
                  key={ep.id}
                  href={href}
                  className={clsx(
                    'nav-item flex items-center gap-2 px-2 py-1.5 rounded-md text-sm mb-0.5 group',
                    isActive
                      ? 'bg-indigo-600/20 text-indigo-300'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800'
                  )}
                >
                  <span
                    className={clsx(
                      'inline-flex items-center justify-center w-8 text-[10px] font-bold font-mono rounded shrink-0',
                      isActive ? 'text-emerald-400' : 'text-emerald-500'
                    )}
                  >
                    GET
                  </span>
                  <span className="flex-1 min-w-0 truncate">{ep.summary}</span>
                  <PlanBadge plan={ep.plan} size="xs" />
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-zinc-800">
        <p className="text-[11px] text-zinc-600">
          © {new Date().getFullYear()} Thaler, Inc.
        </p>
      </div>
    </aside>
  );
}
