import React from "react";
import { motion } from "motion/react";
import { projects } from "../data";
import ProjectImage3D from "./ProjectImage3D";

interface WorksPageProps {
  vw: (px: number) => string;
  isReady?: boolean;
  onProjectClick?: (project: typeof projects[0]) => void;
}

export const WorksPage: React.FC<WorksPageProps> = ({ vw, isReady = true, onProjectClick }) => {
  return (
    <div className="relative w-full min-h-screen z-50 pointer-events-auto bg-transparent">
      <div className="relative w-full pb-[10vw]">
        {/* AllWorksTitle.png - Top Right */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={isReady ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute"
          style={{
            top: vw(32),
            right: vw(32),
            width: vw(680),
            height: vw(82.5)
          }}
        >
          <img 
            src="/AllWorksTitle.png" 
            alt="All Works Title" 
            className="w-full h-full select-none pointer-events-none"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Text Frame - Top Left */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute font-noto text-justify overflow-hidden"
          style={{ 
            top: vw(65), 
            left: vw(32), 
            width: vw(599), 
            height: vw(56),
            fontSize: vw(11.5),
            lineHeight: 1.5,
            color: "black"
          }}
        >
          Flea-Market-001 merges space, new media and technology, music, and real-time participation into open artistic practices such as curation, theatre, installation, video, etc. 
          <br />
          <span style={{ letterSpacing: vw(-0.1) }}>Flea-Market-001将空间、媒介、技术、音乐与实时参与巧妙融合成策展、剧场、装置、影像等开放式的艺术创作实践。</span>
        </motion.div>

        {/* Project Grid */}
        <motion.div 
          initial="hidden"
          animate={isReady ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.15, // Switched to a slightly slower stagger for a more deliberate feel
                delayChildren: 0.2    // Start earlier than 0.4
              }
            }
          }}
          className="grid grid-cols-2"
          style={{ 
            paddingTop: vw(330.5), 
            paddingLeft: vw(32),
            paddingRight: vw(32),
            columnGap: vw(16),
            rowGap: vw(60)
          }}
        >
          {projects.map((project) => (
            <motion.div 
              key={project.id}
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.97 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  scale: 1,
                  transition: { 
                    duration: 1.4, 
                    ease: [0.22, 1, 0.36, 1] 
                  }
                }
              }}
              className="flex flex-col cursor-none"
              onClick={() => onProjectClick?.(project)}
              style={{ width: vw(680) }}
            >
              {/* Image with 3D Parallax */}
              <div 
                className="overflow-hidden bg-black/5" 
                style={{ 
                  width: vw(680), 
                  height: vw(382.5),
                  borderTopLeftRadius: vw(8),
                  borderBottomRightRadius: vw(8)
                }}
              >
                <ProjectImage3D 
                  imageUrl={project.HeroImage || project.HeroImage2D}
                  depthMapUrl={project.HeroImageDep}
                  width={vw(680)}
                  height={vw(382.5)}
                  threshold={0.05}
                />
              </div>

              {/* Project Info */}
              <div 
                className="flex flex-col mt-[1.5vw]"
                style={{ width: vw(680) }}
              >
                {/* Tags */}
                <div 
                  className="flex gap-[0.5vw] opacity-60 font-sans uppercase font-medium"
                  style={{ fontSize: vw(10), marginBottom: vw(4) }}
                >
                  <span>{project.Types?.[0]}</span>
                  {project.MediaTags?.[0] && (
                    <>
                      <span className="opacity-40">/</span>
                      <span>{project.MediaTags[0]}</span>
                    </>
                  )}
                </div>

                {/* Names */}
                <div className="flex flex-col leading-tight">
                  <span 
                    className="font-noto font-bold text-black" 
                    style={{ fontSize: vw(16), marginBottom: vw(2) }}
                  >
                    {project.CNname}
                  </span>
                  <span 
                    className="font-condensed-black text-black opacity-80 uppercase tracking-tight" 
                    style={{ fontSize: vw(14) }}
                  >
                    {project.ENname}
                  </span>
                </div>

                {/* Author */}
                <div 
                  className="mt-[1vw] font-sans opacity-50"
                  style={{ fontSize: vw(11) }}
                >
                  {project.Author}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
