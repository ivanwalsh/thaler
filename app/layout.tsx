import type { Metadata } from 'next';
import './globals.css';
import { Sidebar } from '@/components/Sidebar';

export const metadata: Metadata = {
  title: 'Thaler API Docs',
  description: 'The Thaler financial data API — real-time quotes, history, forex, indices, and economic indicators.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full flex overflow-hidden bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
        <div className="w-[280px] shrink-0 h-full overflow-hidden">
          <Sidebar />
        </div>
        <div className="flex flex-1 min-w-0 h-full overflow-hidden">
          {children}
        </div>
      </body>
    </html>
  );
}
