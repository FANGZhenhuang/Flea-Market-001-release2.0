import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { projects, Project } from "../data";
import ProjectImage3D from "./ProjectImage3D";

interface AboutPageProps {
  vw: (px: number) => string;
  onProjectClick?: (project: Project) => void;
}

const authors = [
  {
    id: "fang",
    nameCN: "方圳煌",
    nameEN: "FANG Zhenhuang",
    avatar: "/avatars/fang.jpg", // Placeholder, will use initials or default if missing
    intro: `2003年生于福建云霄，跨媒介创作人。2025年毕业于中国美术学院创新设计学院。创作方向包括生成艺术，实时互动装置，多媒介剧场等多种形式。
其创作关注再现与呈现、用创作探讨何为“真实”、何为“媒介异化”，用创作展现对“具身感知和即时性”（作品的过程导向性）的认可以及对“‘数字’工具的作品结果导向性”（对过程的泯灭，对劳动和媒介的异化）的批判和否认，并创作了视觉、交互、装置、剧场、实时演出、文本等内容。`
  },
  {
    id: "mao",
    nameCN: "茅婧雯",
    nameEN: "M.Jingwen",
    avatar: "/avatars/mao.jpg",
    intro: `2004年生于浙江杭州，青年策展人、跨媒介创作者。现就读于中国美术学院设计系。曾先后荣获浙江省奖学金、三好学生、中国美术学院校级奖学金等荣誉。其研究与实践游走于艺术、科技与视觉设计的交叉领域，以多重身份切入当代视觉文化的生产。
其策展主张以“入侵式的野蛮生长”进行空间介入。她将无意识表达与游戏本能视为核心动力，构建多媒介的视听剧场，探讨在数字狂欢下，个体如何通过纯粹的创造力重塑自我身份。
在实践领域，2025年，她作为总策展人于上海油罐艺术中心（Tank Shanghai）先后策划了“卡拉艺术OK”玩家艺术节及跨年声场系列项目；同年参与浙江美术馆“朴直向阳——莫朴先生诞辰110周年艺术与文献展”；其关于智能城市AI界面的研究项目亦入围中国美术家协会“青年伙伴计划”；在made美德等创意厂牌中输送极具破坏力的前卫策划。致力于在主流与边缘、数字算法与人类情感之间，建立全新的策展链接。`
  }
];

export const AboutPage: React.FC<AboutPageProps> = ({ vw, onProjectClick }) => {
  const [selectedAuthorId, setSelectedAuthorId] = useState<string | null>(null);

  const filteredProjects = selectedAuthorId 
    ? projects.filter(p => p.Author.some(a => {
        const author = authors.find(auth => auth.id === selectedAuthorId);
        return author ? a.includes(author.nameCN) : false;
      }))
    : [];

  return (
    <div className="relative w-full min-h-screen z-50 pointer-events-auto bg-transparent pb-[10vw]">
      <div className="flex px-[2.22vw] pt-[8vw] gap-[4vw]">
        {/* Left Side: Authors */}
        <div className="flex flex-col gap-[4vw] w-[30vw]">
          {authors.map((author) => (
            <motion.div 
              key={author.id}
              className={`flex flex-col cursor-none group ${selectedAuthorId === author.id ? 'opacity-100' : 'opacity-60 hover:opacity-100'} transition-opacity duration-500`}
              onClick={() => setSelectedAuthorId(author.id)}
            >
              <div className="flex gap-[1.5vw] items-center mb-[1vw]">
                {/* Avatar Placeholder / Image */}
                <div 
                  className="w-[5vw] h-[5vw] rounded-full overflow-hidden bg-black/10 border border-black/5"
                  style={{ flexShrink: 0 }}
                >
                  <div className="w-full h-full flex items-center justify-center font-helvetica-bold text-[1.5vw]">
                    {author.nameCN[0]}
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="font-noto font-bold" style={{ fontSize: vw(24) }}>{author.nameCN}</span>
                  <span className="font-condensed-black text-black/60 uppercase tracking-tight" style={{ fontSize: vw(18) }}>{author.nameEN}</span>
                </div>
              </div>
              <div 
                className="font-noto text-black/80 leading-relaxed text-justify" 
                style={{ fontSize: vw(12) }}
              >
                {author.intro}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right Side: Projects */}
        <div className="flex-1 min-h-[60vh]">
          <AnimatePresence mode="wait">
            {selectedAuthorId ? (
              <motion.div 
                key={selectedAuthorId}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-2 gap-x-[1vw] gap-y-[3vw]"
              >
                {filteredProjects.map((project) => (
                  <motion.div 
                    key={project.id}
                    className="flex flex-col cursor-none"
                    onClick={() => onProjectClick?.(project)}
                  >
                    <div 
                      className="overflow-hidden bg-black/5 relative group" 
                      style={{ 
                        width: vw(330), 
                        height: vw(185.6),
                        borderTopLeftRadius: vw(4),
                        borderBottomRightRadius: vw(4)
                      }}
                    >
                      <ProjectImage3D 
                        imageUrl={project.HeroImage || project.HeroImage2D}
                        depthMapUrl={project.HeroImageDep}
                        width={vw(330)}
                        height={vw(185.6)}
                        threshold={0.05}
                      />
                    </div>
                    <div className="flex flex-col mt-[0.8vw]">
                      <span className="font-noto font-bold text-black" style={{ fontSize: vw(14) }}>{project.CNname}</span>
                      <span className="font-condensed-black text-black/60 uppercase tracking-tight" style={{ fontSize: vw(12) }}>{project.ENname}</span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
