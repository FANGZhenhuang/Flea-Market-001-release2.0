import React, { useRef, useMemo, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { Project } from "../data";

interface ProjectDetailPageProps {
  project: Project;
  vw: (px: number) => string;
  isReady?: boolean;
  externalScrollY?: any;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ project, vw, isReady = true, externalScrollY }) => {
  const { scrollY } = useScroll();
  const effectiveScrollY = externalScrollY || scrollY;
  const smoothScrollY = useSpring(effectiveScrollY, { stiffness: 80, damping: 25 });

  // Map vertical scroll to horizontal movement
  // App wrapper translates by -scrollY * 0.5 in Y, but for project-detail it's now set to 0.
  // We translate by some amount in X to create the horizontal scroll effect.
  const xTranslate = useTransform(smoothScrollY, (v) => -v * 0.5);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: isReady ? 1 : 0 }}
      transition={{ duration: 0.8 }}
      className="relative w-full h-screen overflow-hidden pointer-events-none"
    >
      <motion.div 
        style={{ x: xTranslate }}
        className="flex h-full items-center pointer-events-auto"
      >
        {/* Left Metadata Block */}
        <div 
          className="flex-shrink-0 flex flex-col justify-center"
          style={{ 
            width: vw(680), 
            marginRight: vw(32),
            marginLeft: vw(32)
          }}
        >
          <div className="flex flex-col mb-[2vw]">
            <span className="font-noto font-bold text-black" style={{ fontSize: vw(32) }}>
              {project.CNname}
            </span>
            <span className="font-condensed-black text-black opacity-80 uppercase tracking-tight" style={{ fontSize: vw(28) }}>
              {project.ENname}
            </span>
          </div>

          <div className="flex flex-col gap-[1vw] font-noto text-black opacity-60" style={{ fontSize: vw(12) }}>
            <div className="flex"><span className="font-bold opacity-100 flex-shrink-0 w-[5vw]">TIME</span> <span className="opacity-40 mx-[0.5vw]">/</span> {project.Time}</div>
            <div className="flex"><span className="font-bold opacity-100 flex-shrink-0 w-[5vw]">AUTHOR</span> <span className="opacity-40 mx-[0.5vw]">/</span> {project.Author.join(", ")}</div>
            <div className="flex"><span className="font-bold opacity-100 flex-shrink-0 w-[5vw]">TYPES</span> <span className="opacity-40 mx-[0.5vw]">/</span> {project.Types.join(" | ")}</div>
            <div className="flex"><span className="font-bold opacity-100 flex-shrink-0 w-[5vw]">MEDIA TAGS</span> <span className="opacity-40 mx-[0.5vw]">/</span> {project.MediaTags.join(" | ")}</div>
          </div>

          <div className="mt-[2vw] flex flex-col gap-[1.5vw]">
            <div className="font-noto text-black/80 leading-relaxed text-justify" style={{ fontSize: vw(12) }}>
              {project.Description}
            </div>
            {project.Introduction && (
              <div className="font-noto text-black/60 leading-relaxed text-justify whitespace-pre-wrap" style={{ fontSize: vw(11) }}>
                {project.Introduction}
              </div>
            )}
          </div>
        </div>

        {/* Right Images Block */}
        <div className="flex gap-[32px] items-center h-full">
          {project.Images.map((img, idx) => (
            <div 
              key={idx}
              className="flex-shrink-0 bg-transparent overflow-hidden"
              style={{ 
                height: vw(382.5),
                borderTopLeftRadius: vw(8),
                borderBottomRightRadius: vw(8)
              }}
            >
              <img 
                src={img.url} 
                alt={img.caption} 
                className="h-full w-auto block"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
          {/* Edge Spacer */}
          <div style={{ width: vw(32) }} className="flex-shrink-0 h-1" />
        </div>
      </motion.div>
    </motion.div>
  );
};
