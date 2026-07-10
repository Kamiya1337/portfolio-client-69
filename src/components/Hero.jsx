import { ArrowRight, FileCheck2 } from 'lucide-react';

export default function Hero({ student, setActiveTab }) {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-14 sm:px-8 md:pt-24 xl:px-16 xl:pb-32">
      <span className="bow-mark -left-8 top-12 text-[13rem] rotate-[-14deg]">⌘</span>
      <span className="bow-mark bottom-8 right-8 hidden text-[16rem] rotate-12 md:block">✦</span>
      <div className="mx-auto max-w-[1360px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="editorial-label">Portfolio by {student.name}</p>
            <h1 className="mt-5 max-w-5xl font-display text-[clamp(4rem,8.6vw,9rem)] font-semibold italic leading-[0.85] text-cherry">
              Academic Portfolio
            </h1>
            <div className="mt-10 max-w-2xl border-l border-border-light pl-6">
              <h2 className="font-display text-4xl leading-tight text-charcoal sm:text-5xl">Chinese Language &amp; Culture Learning Portfolio</h2>
              <p className="mt-5 text-[17px] leading-8 text-muted-dark">Portfolio môn Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo.</p>
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => setActiveTab('projects')} className="button-primary">Mục bài tập <ArrowRight size={16} /></button>
              <button type="button" onClick={() => setActiveTab('evidence')} className="button-secondary">Minh chứng <FileCheck2 size={16} /></button>
            </div>
          </div>

          <aside className="relative border border-border-light bg-paper p-4 lg:col-span-5 lg:translate-y-10">
            <div className="absolute -right-5 -top-5 z-10 bg-cherry px-5 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-white">Verified</div>
            <img
              src="/avatar-dinh-thai-son.jpg"
              alt="Nguyễn Khánh Hợp portfolio owner"
              className="aspect-[4/5] w-full object-cover object-center grayscale-[0.15] transition duration-500 hover:grayscale-0"
            />
            <div className="p-3 sm:p-5">
              <p className="editorial-label mt-3">Portfolio Owner</p>
              <h2 className="mt-2 font-display text-4xl font-semibold text-cherry">{student.name}</h2>
            <dl className="mt-8 space-y-6 border-t border-border-light pt-6">
              <div><dt className="editorial-label">Major</dt><dd className="mt-2 text-sm font-bold leading-6 text-charcoal">{student.major}</dd></div>
              <div><dt className="editorial-label">Institution</dt><dd className="mt-2 text-sm font-bold">{student.shortUniversity}</dd><dd className="mt-1 text-xs leading-5 text-muted-dark">{student.university}</dd></div>
            </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
