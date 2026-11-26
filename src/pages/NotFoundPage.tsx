import { ArrowLeft, SearchX } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-[#02040a] px-6 pt-20 text-slate-100">
      <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-slate-950/75 p-8 text-center shadow-2xl shadow-slate-950/60 backdrop-blur-xl sm:p-12">
        <SearchX className="mx-auto h-12 w-12 text-cyan-300" aria-hidden="true" />
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-cyan-300/80">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white">页面不存在</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-400">
          这个链接可能已经失效，或者地址输入有误。返回知识星图后可以重新选择章节、公式或故事线。
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl border border-cyan-300/25 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:border-cyan-200/50 hover:bg-cyan-300/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
        >
          <ArrowLeft size={17} aria-hidden="true" />
          返回首页
        </Link>
      </div>
    </section>
  );
}
