import { ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import { ProjectResult } from '../../types/ai';

interface ProjectCardProps {
  project: ProjectResult;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const imgSrc = project.image || '/hokpath.png'; // Fallback
  const liveLink = project.liveUrl || '#';
  const githubLink = project.githubUrl || '#';

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className="my-3 overflow-hidden border rounded-[12px] group border-slate-200 dark:border-white/12 bg-white dark:bg-[#0b070a]/90 shadow-sm"
    >
      <div className="flex flex-col">
        {/* Project Image */}
        <div className="relative w-full aspect-[21/9] overflow-hidden bg-slate-100 dark:bg-white/[0.04] border-b border-slate-200 dark:border-white/10 shrink-0">
          <img
            src={imgSrc}
            alt={project.title}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-4">
          <div className="flex justify-between items-start mb-2">
            <h4 className="font-display text-base font-semibold text-slate-900 dark:text-[#f7efe9] tracking-[-0.02em]">
              {project.title}
            </h4>
            {project.confidenceLabel && (
              <span className="shrink-0 ml-3 px-2.5 py-1 bg-primary-50 dark:bg-primary-500/15 text-primary-700 dark:text-[#f4a28c] text-[10px] font-semibold uppercase tracking-wider rounded-full border border-primary-100 dark:border-primary-500/30 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span>
                {project.confidenceLabel}
              </span>
            )}
          </div>
          
          <p className="text-sm text-slate-600 dark:text-[#f7efe9]/65 line-clamp-2 mb-3">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.technologies.slice(0, 4).map((tech, i) => (
              <span
                key={i}
                className="px-2 py-0.5 bg-slate-50 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 rounded-full text-[9px] font-medium text-slate-500 dark:text-[#f7efe9]/70 uppercase tracking-wider"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="px-2 py-0.5 bg-slate-50 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 rounded-full text-[9px] font-medium text-slate-500 dark:text-[#f7efe9]/70 uppercase tracking-wider">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>

          <div className="flex gap-4 mt-auto">
            {liveLink !== '#' && (
              <a
                href={liveLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-[#ff7447] hover:text-primary-600 dark:hover:text-[#f4a28c] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" /> View Live
              </a>
            )}
            {githubLink !== '#' && (
              <a
                href={githubLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-[#f7efe9]/75 hover:text-primary-600 dark:hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5" /> Source
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
