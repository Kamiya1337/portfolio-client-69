import { useState } from 'react';
import { Check, Maximize2, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

function isComplete(value) {
  return Boolean(value && value !== 'Sẽ cập nhật sau' && value !== 'Không yêu cầu');
}

export default function EvidenceTable() {
  const { projects } = portfolioData;
  const [previewData, setPreviewData] = useState({ isOpen: false, url: '', type: '' });
  const completed = projects.filter((project) => isComplete(project.report) && isComplete(project.evidenceImg)).length;

  const openPreview = (event, url, type) => {
    event.preventDefault();
    setPreviewData({ isOpen: true, url, type });
  };
  const renderEvidenceLink = (value, label, type) => {
    if (!value || value === 'Sẽ cập nhật sau') return <span className="ledger-status">Đang chờ</span>;
    if (value === 'Không yêu cầu') return <span className="ledger-status">Không yêu cầu</span>;
    return <a href={value} target="_blank" rel="noreferrer" onClick={(event) => openPreview(event, value, type)} className="ledger-link">{label}<Maximize2 size={13} /></a>;
  };
  const renderStatusBadge = (project) => {
    const complete = isComplete(project.report) && isComplete(project.evidenceImg);
    return complete ? <span className="ledger-status ledger-status-complete"><Check size={12} /> Đã nộp</span> : <span className="ledger-status">Thiếu minh chứng</span>;
  };

  return (
    <div className="paper-texture min-h-screen">
      {previewData.isOpen && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 sm:p-6" role="dialog" aria-modal="true" aria-label="Xem trước minh chứng"><div className="flex h-[90vh] w-full max-w-6xl flex-col border border-border-light bg-ivory"><div className="flex items-center justify-between border-b border-border-light px-5 py-4"><div><p className="editorial-label">Evidence Preview</p><h3 className="mt-1 font-display text-2xl italic text-cherry">{previewData.type === 'pdf' ? 'Báo cáo PDF' : 'Ảnh minh chứng'}</h3></div><div className="flex gap-2"><a href={previewData.url} target="_blank" rel="noreferrer" className="button-secondary">Mở thẻ mới</a><button type="button" aria-label="Đóng xem trước" onClick={() => setPreviewData({ isOpen: false, url: '', type: '' })} className="icon-button-dark"><X size={18} /></button></div></div><div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-paper p-4">{previewData.type === 'pdf' ? <iframe src={previewData.url} title="PDF Preview" className="h-full w-full border-0 bg-white" /> : <img src={previewData.url} alt="Minh chứng" className="max-h-full max-w-full object-contain" />}</div></div></div>}
      <header className="page-intro relative overflow-hidden"><span className="bow-mark right-2 top-12 text-[13rem]">✶</span><p className="editorial-label">Submission Repository</p><h1 className="page-title">Submission Repository</h1><p className="page-copy">Bảng tổng hợp giữ nguyên báo cáo, hình ảnh minh chứng và trạng thái thực tế của từng bài tập.</p></header>
      <section className="px-6 pb-28 sm:px-8 xl:px-16">
        <div className="mx-auto grid max-w-[1360px] gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <article className="border border-border-light bg-ivory p-5">
              <div className="relative overflow-hidden">
                <span className="absolute -left-1 -top-1 h-12 w-12 bg-cherry" style={{ clipPath: 'polygon(100% 0, 100% 100%, 50% 85%, 0 100%, 0 0)' }} />
                <img src={projects[0]?.evidenceImg} alt="Primary evidence" className="aspect-[3/2] w-full object-cover grayscale-[0.25]" />
              </div>
              <h2 className="mt-7 font-display text-4xl italic text-cherry">Primary Evidence Board</h2>
              <p className="mt-3 text-sm leading-7 text-muted-dark">Tất cả báo cáo và ảnh minh chứng được đọc trực tiếp từ dữ liệu bài tập hiện có.</p>
              <div className="mt-6 flex flex-wrap gap-3">{renderEvidenceLink(projects[0]?.report, 'Report', 'pdf')}{renderEvidenceLink(projects[0]?.evidenceImg, 'Image', 'img')}</div>
            </article>
          </div>
          <div className="lg:col-span-5">
            <div className="border border-border-light bg-paper p-7">
              <h2 className="font-display text-4xl italic text-cherry">List of Contents</h2>
              <div className="mt-8 divide-y divide-border-light">{projects.map((project) => <article key={project.id} className="py-5"><div className="flex items-start justify-between gap-4"><div><p className="editorial-label">0{project.id}. {project.chapter}</p><h3 className="mt-2 font-semibold">{project.title}</h3></div>{renderStatusBadge(project)}</div><div className="mt-4 flex flex-wrap gap-2">{renderEvidenceLink(project.report, 'PDF', 'pdf')}{renderEvidenceLink(project.evidenceImg, 'Image', 'img')}</div></article>)}</div>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-[1360px] gap-5 md:grid-cols-3"><div className="border border-border-light bg-paper p-8 md:col-span-2"><p className="editorial-label">Integrity Check</p><h2 className="mt-5 font-display text-4xl italic text-cherry">Submission Accuracy</h2><p className="mt-5 max-w-xl text-sm leading-7 text-muted-dark">Mỗi trạng thái được tính trực tiếp từ dữ liệu báo cáo và hình ảnh minh chứng hiện có.</p><p className="mt-10 font-display text-7xl italic text-cherry">{Math.round((completed / projects.length) * 100)}%</p></div><div className="border border-border-light bg-ivory p-8"><p className="editorial-label">Archive Health</p><p className="mt-10 font-display text-6xl italic text-cherry">{projects.length}</p><p className="mt-2 text-xs uppercase tracking-widest text-muted-dark">assignment records</p></div></div>
      </section>
    </div>
  );
}
