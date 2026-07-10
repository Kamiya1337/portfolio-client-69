import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import AssignmentCard from './AssignmentCard';
import AssignmentDetail from './AssignmentDetail';

export default function ProjectsTab() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [previewData, setPreviewData] = useState({ isOpen: false, url: '', type: '' });
  const { projects } = portfolioData;

  const openPreview = (event, url, type) => {
    event.preventDefault();
    setPreviewData({ isOpen: true, url, type });
  };
  const closePreview = () => setPreviewData({ isOpen: false, url: '', type: '' });

  if (selectedProject) return <AssignmentDetail project={selectedProject} onBack={() => setSelectedProject(null)} previewData={previewData} onPreview={openPreview} onClosePreview={closePreview} />;

  return (
    <div className="paper-texture">
      <header className="page-intro relative overflow-hidden">
        <span className="bow-mark -left-5 top-12 text-[12rem] rotate-[-14deg]">✦</span>
        <p className="editorial-label">Curated Portfolio Archive</p>
        <h1 className="page-title">Assignments</h1>
        <p className="page-copy">Sáu bài tập học phần được trình bày như một hồ sơ học thuật, giữ nguyên báo cáo, minh chứng và liên kết tài nguyên thực tế.</p>
      </header>
      <section className="mx-auto max-w-[1360px] px-6 pb-28 sm:px-8 xl:px-16">
        {projects.map((project, index) => <AssignmentCard key={project.id} project={project} onSelect={setSelectedProject} reverse={index % 2 === 1} />)}
      </section>
      <section className="border-t border-border-light bg-paper/70 px-6 py-20 sm:px-8 xl:px-16">
        <div className="mx-auto grid max-w-[1360px] gap-10 lg:grid-cols-2 lg:items-center"><div><p className="editorial-label">Academic Standards</p><h2 className="mt-4 font-display text-5xl font-semibold italic text-cherry">Evidence before decoration.</h2><p className="mt-6 max-w-xl text-base leading-8 text-muted-dark">Mỗi hồ sơ ưu tiên tính chính xác của nội dung, khả năng truy xuất tài nguyên và sự minh bạch trong quá trình thực hiện.</p></div><div className="border border-border-light bg-ivory p-10"><p className="editorial-label">Archive Scope</p><p className="mt-5 font-display text-8xl italic text-cherry">{String(projects.length).padStart(2, '0')}</p><p className="mt-2 text-sm text-muted-dark">documented assignments</p></div></div>
      </section>
    </div>
  );
}
