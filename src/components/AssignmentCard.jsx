import { ArrowRight, FileText, Image as ImageIcon } from 'lucide-react';

const isAvailable = (value) => Boolean(value && value !== 'Sẽ cập nhật sau' && value !== 'Không yêu cầu');

export default function AssignmentCard({ project, onSelect, reverse = false }) {
  return (
    <article className="group grid gap-7 border-t border-border-light py-12 md:grid-cols-12 md:items-center">
      <div className={`relative overflow-hidden md:col-span-7 ${reverse ? 'md:order-2' : ''}`}>
        {isAvailable(project.evidenceImg) ? <img src={project.evidenceImg} alt={`Minh chứng ${project.title}`} className="aspect-[21/10] w-full object-cover grayscale-[0.35] transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0" /> : <div className="flex aspect-[21/10] w-full items-center justify-center bg-paper text-burgundy"><ImageIcon size={30} /></div>}
        <span className="dark-label-box absolute left-4 top-4">Chapter {String(project.id).padStart(2, '0')}</span>
      </div>
      <div className={`md:col-span-5 ${reverse ? 'md:order-1 md:pr-4' : 'md:pl-4'}`}>
        <div className="flex items-center justify-between gap-3">
        <span className="dark-label-box">Assignment {String(project.id).padStart(2, '0')}</span>
        <span className="text-xs font-bold uppercase tracking-[0.12em] text-muted-dark">{project.chapter}</span>
      </div>
      <h2 className="mt-6 font-display text-4xl font-semibold leading-tight text-cherry">{project.title}</h2>
      <p className="mt-4 text-[15px] leading-7 text-muted-dark">{project.shortDesc}</p>
      <ul className="dash-list mt-6 space-y-2 text-sm text-muted-dark">{project.skills?.slice(0, 3).map((skill) => <li key={skill}>{skill}</li>)}</ul>
      <div className="mt-7 flex flex-wrap gap-3">
        {isAvailable(project.report) ? <a href={project.report} target="_blank" rel="noreferrer" className="card-resource-link"><FileText size={13} /> Report</a> : <span className="card-resource-link opacity-50">Report pending</span>}
        <button type="button" onClick={() => onSelect(project)} className="button-secondary">View Case Study <ArrowRight size={16} /></button>
      </div>
      </div>
    </article>
  );
}
