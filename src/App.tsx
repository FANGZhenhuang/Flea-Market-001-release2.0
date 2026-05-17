/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useVelocity, useMotionValue } from "motion/react";
import { ArrowRight, ArrowDown, ArrowLeft } from "lucide-react";
import ParallaxBackground from "./components/ParallaxBackground";
import PLYViewer from "./components/PLYViewer";
import { PhysicsBalls, PhysicsBallsRef } from "./components/PhysicsBalls";
import { TalkPage } from "./components/TalkPage";
import { WorksPage } from "./components/WorksPage";
import { PublicationsPage } from "./components/PublicationsPage";
import { ProjectDetailPage } from "./components/ProjectDetailPage";
import { AboutPage } from "./components/AboutPage";

import ProjectImage3D from "./components/ProjectImage3D";
import { projects, Project } from "./data";

const colors = ["#e50065", "#63d740", "#0091b3"];
const rewardColors = ['#e50065', '#63d740', '#0091b3'];

const MOTHER_SETS: Record<string, string[]> = {
  // Pink: #e50065
  "策展与公共项目｜Curatorial & Public": ["群展｜Group Exhibition", "个展｜Solo Exhibition", "虚拟展览｜Virtual Exhibition", "特定场域项目｜Site-specific Project", "公共教育｜Public Program", "工作坊｜Workshop", "学术论坛Symposium", "放映会｜Screening", "艺术节｜Festival Project", "双年展项目｜Biennial Project", "展具设计｜Exhibition Fixture Design"],
  "视觉与平面艺术｜Visual & Graphic": ["美术｜Fine Art", "视觉传达设计｜Communication Design", "插画｜Illustration", "摄影｜Photography", "概念艺术｜Concept Art", "网页设计｜Web Design"],
  "空间与时间艺术｜Spatial & Time-based": ["雕塑｜Sculpture", "装置｜Installation", "建筑｜Architecture", "工业｜Industrial", "电影｜Film", "短片｜Video", "动画｜Animation", "声音艺术｜Sound Art", "生成艺术｜Generative Art", "投影｜Mapping"],
  "互动与新媒体艺术｜Interactive & Media": ["游戏设计｜Game Design", "交互装置｜Interactive Installation", "沉浸式体验｜Immersive Experience", "行为艺术｜Performance Art", "众包艺术｜Crowdsourced Art"],
  // Green: #63d740
  "空间与文献载体｜Spatial & Archival Medium": ["白盒子空间｜White Cube", "非传统空间 Alternative Space", "展览画册｜Catalog", "出版物 ｜Publication", "档案文献｜Archives & Documents", "视觉识别系统｜Visual Identity System", "导览系统｜Signage"],
  "传统物理材质｜Physical Materials": ["纸本｜Paper", "布面｜Canvas", "木材｜Wood", "金属｜Metal", "综合材料｜Mixed Media"],
  "数字视觉载体｜Digital Visual Medium": ["像素或光栅图｜Raster", "矢量图｜Vector", "模型｜3D Mesh", "点云｜Point Cloud", "网页｜Web"],
  "动态与系统载体｜Dynamic & Systemic Media": ["视频｜Video", "音频｜Audio", "算法｜Algorithm & Code", "数据集 Dataset", "生物媒介｜Bio-medium"],
  // Blue: #0091b3
  "策展与艺术管理｜Curating & Administration": ["档案与田野调查｜Archival & Field Research", "空间叙事｜Spatial Narrative", "展陈设计｜Exhibition Design", "艺术写作｜Art Writing", "评论｜Criticism", "公众互动设计 Audience Engagement", "音画｜Audio-Visual"],
  "传统与数字技法｜Traditional & Digital Tech": ["绘画｜Painting", "版画｜Printmaking", "雕刻｜Carving", "计算机图形｜CG", "超文本标记语言｜HTML"],
  "编程与前沿交互｜Coding & Emerging Interaction": ["创意程序｜Creative Coding", "智能硬件｜Physical Computing", "生成式人工智能｜AIGC", "扩展现实｜XR", "实时渲染｜Real-time Rendering"]
};

export default function App() {
  const textContent = "“老旧固化的艺术评判与生产模式早已崩塌，当代艺术开始聚焦人与人的相处、交往与社会关系。如今信息环境不断侵蚀人与人原本的联结，社会关系逐渐被拆分转化(异化)为商品，人际关系被消费符号、商业标签替代，劳动与人的价值不断被商品化，最终演变成浮于表面的景观模式。”";
  const textContent2 = "在新技术、新媒介、新景观涌现(Emerge)的当今，宏观问题逐渐显影，社会关系逐渐尖锐，Flea-Market-001要知微显著，由此发问：何为“真实”？何为“工具”？何为“劳动”？何以为“人”？何以为“创造”？";

  // Responsive units based on 1440px width
  const vw = (px: number) => `${(px / 1440) * 100}vw`;

  // Random Circles State
  const [circles, setCircles] = useState<{ 
    x: number, 
    y: number, 
    prevX: number, 
    prevY: number, 
    color: string, 
    label: string,
    jumpHeight: number, 
    jumpTrigger: number,
    jumpDuration: number,
    isExploded: boolean
  }[]>([]);

  const images = useMemo(() => {
    const selectedLabels = circles.filter(c => c.isExploded).map(c => c.label);
    
    if (selectedLabels.length === 0) {
      return projects.map(p => p.HeroImage2D).filter(url => url !== "");
    }
    
    return projects
      .filter(project => {
        const projectTags = [...(project.Types || []), ...(project.MediaTags || [])];
        return selectedLabels.every(label => {
          const children = MOTHER_SETS[label];
          if (!children) return false;
          return children.some(child => projectTags.includes(child));
        });
      })
      .map(p => p.HeroImage2D)
      .filter(url => url !== "");
  }, [circles]);

  // Partner images for the marquee in the Partners section
  // You can modify and add your own image URLs in this array
  const partnerImages = [
    "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/Partners/1-1ZJMSG.webp",
    "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/Partners/1-2IMID.webp",
    "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/Partners/2-1TANKSHANGHAI.webp",
    "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/Partners/2-2SYSTEM.webp",
    "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/Partners/2-3BAC.webp",
    "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/Partners/3-1SHEUNBINDS.webp",
    "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/Partners/4-1ROKID.webp",
    "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/Partners/4-2INSPUMP.webp",
    "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/Partners/5-1MARTINGOYA.webp",
    "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/Partners/5-2FOUNDOBJECT.webp",
    "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/Partners/5-3MADE.webp",
  ];

  // Duplicate images for seamless infinite scroll
  const scrollImages = useMemo(() => {
    if (images.length === 0) return [];
    // Only scroll if more than 4 images
    if (images.length > 4) {
      return [...images, ...images, ...images];
    }
    return images;
  }, [images]);
  const scrollPartnerImages = [...partnerImages, ...partnerImages, ...partnerImages, ...partnerImages, ...partnerImages, ...partnerImages, ...partnerImages, ...partnerImages, ...partnerImages, ...partnerImages, ...partnerImages];

  const [isHovered, setIsHovered] = useState(false);
  const [specialState, setSpecialState] = useState({
    F: { font: "inherit", style: "normal", color: "inherit" },
    M: { font: "inherit", style: "normal", color: "inherit" }
  });

  // Custom Cursor State
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [cursorColor, setCursorColor] = useState(colors[Math.floor(Math.random() * colors.length)]);
  const [isClicked, setIsClicked] = useState(false);
  const [isIdle, setIsIdle] = useState(false);

  const [isMenuAnimating, setIsMenuAnimating] = useState(false);
  const [isMenuToggled, setIsMenuToggled] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);

  const [currentPage, setCurrentPage] = useState<'home' | 'talk' | 'work' | 'publications' | 'project-detail' | 'about'>('home');
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [historyPage, setHistoryPage] = useState<'home' | 'talk' | 'work' | 'publications' | 'project-detail' | 'about'>('home');
  const [historyScrollY, setHistoryScrollY] = useState(0);
  const [capturedTitleState, setCapturedTitleState] = useState<{ y: number; scale: number } | null>(null);
  const pageStateValue = useMotionValue(currentPage === 'home' ? 0 : 1);
  const smoothPageStateValue = useSpring(pageStateValue, { 
    damping: 45, 
    stiffness: 70, // Significantly lower stiffness for a more natural, fluid shrink
    mass: 1,
    restDelta: 0.001 
  });
  
  useEffect(() => {
    pageStateValue.set(currentPage === 'home' ? 0 : 1);
    if (currentPage === 'home') {
      setCapturedTitleState(null);
    }
  }, [currentPage, pageStateValue]);

  // Scroll Animation
  const { scrollY } = useScroll();
  const smoothScrollY = useSpring(scrollY, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001
  });

  const handleNavigateToTalk = () => {
    // Capture the current title state (position and scale) at the moment we navigate.
    // This allows the Talk page transition to start from exactly where the title is
    // instead of jumping or back-tracking through home-page scroll states.
    setCapturedTitleState({
      y: titleY.get(),
      scale: titleScale.get()
    });
    
    setCurrentPage('talk');
    setIsMenuToggled(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleNavigateToWork = () => {
    setCapturedTitleState({
      y: titleY.get(),
      scale: titleScale.get()
    });
    setCurrentPage('work');
    setIsMenuToggled(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleNavigateToPublications = () => {
    setCapturedTitleState({
      y: titleY.get(),
      scale: titleScale.get()
    });
    setCurrentPage('publications');
    setIsMenuToggled(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const projectDetailVirtualY = useMotionValue(0);

  // Wheel listener for Project Detail virtual scrolling
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (currentPage === 'project-detail') {
        // Prevent default browser scroll to keep height locked
        e.preventDefault();
        
        // Calculate total horizontal width to bound the virtual scroll
        if (currentProject) {
          const vwToPx = (vwValue: number) => (vwValue * window.innerWidth) / 1440;
          const pxPerItem = vwToPx(680 + 32);
          const totalWidth = vwToPx(32) + pxPerItem + (currentProject.Images?.length || 0) * pxPerItem + vwToPx(32);
          const maxScroll = (totalWidth - window.innerWidth) / 0.5; // multiplier was 0.5 in transform
          
          const newY = Math.max(0, Math.min(maxScroll, projectDetailVirtualY.get() + e.deltaY));
          projectDetailVirtualY.set(newY);
        }
      }
    };
    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [currentPage, currentProject]);

  const handleNavigateToHome = () => {
    setCurrentPage('home');
    setCurrentProject(null);
    projectDetailVirtualY.set(0); // Reset virtual scroll
    setIsMenuToggled(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleNavigateToAbout = () => {
    setCurrentPage('about');
    setCurrentProject(null);
    setIsMenuToggled(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleProjectClick = (project: Project) => {
    setHistoryPage(currentPage);
    setHistoryScrollY(window.scrollY);
    setCapturedTitleState({
      y: titleY.get(),
      scale: titleScale.get()
    });
    setCurrentProject(project);
    setCurrentPage('project-detail');
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleBack = () => {
    setCurrentPage(historyPage);
    setCurrentProject(null);
    projectDetailVirtualY.set(0);
    // Use a small timeout to ensure the page has switched before scrolling back
    setTimeout(() => {
      window.scrollTo({ top: historyScrollY, behavior: "auto" });
    }, 10);
  };

  const scrollVelocity = useVelocity(smoothScrollY);
  
  // We'll animate until the title reaches the top (16vw)
  // Initial top: 629.5vw, Target top: 16vw. Distance = 613.5vw
  // Convert vw to pixels for the scroll range
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1440);
  
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const vwToPx = React.useCallback((v: number) => (v / 1440) * windowWidth, [windowWidth]);

  // Slow Scroll: Visual scroll is 50% of actual scroll
  const visualScrollY = useTransform(smoothScrollY, (v) => v * 0.5);

  // Title Animation Transforms
  // Increasing the distance to make the animation feel longer and more natural.
  // The title will now move slower than the scroll, giving it a sense of weight/inertia.
  const titleAnimationDistance = vwToPx(800);
  
  const titleY = useTransform([visualScrollY, smoothPageStateValue], (latest) => {
    const v = latest[0] as number;
    const p = latest[1] as number;
    
    // If we are navigating to Talk page, we want a linear transition from the 
    // "captured" home state to the Talk page's top-left position.
    if (capturedTitleState && p > 0) {
      const targetY = vwToPx(12.5);
      return capturedTitleState.y + (targetY - capturedTitleState.y) * p;
    }

    let homeY;
    if (v <= titleAnimationDistance) {
      const ratio = v / titleAnimationDistance;
      homeY = vwToPx(459) + (vwToPx(12.5) - vwToPx(459)) * ratio;
    } else if (v <= vwToPx(6354)) {
      homeY = vwToPx(12.5);
    } else {
      const ratio = (v - vwToPx(6354)) / (vwToPx(6943) - vwToPx(6354));
      homeY = vwToPx(12.5) + (vwToPx(573.5) - vwToPx(12.5)) * Math.min(ratio, 1);
    }

    return homeY + (vwToPx(12.5) - homeY) * p;
  });

  const titleScale = useTransform([visualScrollY, smoothPageStateValue], (latest) => {
    const v = latest[0] as number;
    const p = latest[1] as number;

    // Similarly for scale, transition directly from whatever scale it was at during navigation
    if (capturedTitleState && p > 0) {
      const targetScale = 1 / 5.85;
      return capturedTitleState.scale + (targetScale - capturedTitleState.scale) * p;
    }

    let homeScale;
    if (v <= titleAnimationDistance) {
      const ratio = v / titleAnimationDistance;
      homeScale = 1 + (1 / 5.85 - 1) * ratio;
    } else if (v <= vwToPx(6354)) {
      homeScale = 1 / 5.85;
    } else {
      const ratio = (v - vwToPx(6354)) / (vwToPx(6943) - vwToPx(6354));
      homeScale = 1 / 5.85 + (1 - 1 / 5.85) * Math.min(ratio, 1);
    }

    return homeScale + (1 / 5.85 - homeScale) * p;
  });
  const titleX = vwToPx(9);
  const cursorType = useTransform(visualScrollY, [0, titleAnimationDistance - 1, titleAnimationDistance, vwToPx(6354), vwToPx(6354) + 1], ["none", "none", "pointer", "pointer", "none"]);
  const negativeVisualScrollY = useTransform(visualScrollY, (v) => {
    if (currentPage === 'project-detail') return 0;
    return -v;
  });

  // Scroll Snapping Logic
  useEffect(() => {
    const snapTargetIntro = vwToPx(972) * 2;
    const snapTargetFeatured = vwToPx(1830) * 2;
    const snapTargetPartners = vwToPx(5719) * 2;
    const snapTargetCurated = vwToPx(6354) * 2;
    const snapTargetFooter = vwToPx(6943) * 2;
    const snapTargetHome = 0;
    const threshold = vwToPx(650); // 触发吸附的阈值
    
    let snapTimeout: number;
    let isWheelScrolling = false;
    let wheelTimeout: number;

    const handleWheel = () => {
      isWheelScrolling = true;
      window.clearTimeout(wheelTimeout);
      wheelTimeout = window.setTimeout(() => {
        isWheelScrolling = false;
      }, 400); // 稍微缩短时间，让用户滑完后能更快触发出吸附
    };

    const handleScroll = () => {
      // 仅在首页启用吸附逻辑
      if (currentPage !== 'home') return;

      window.clearTimeout(snapTimeout);
      
      // 当滑动停止 500ms 后检查是否需要吸附
      snapTimeout = window.setTimeout(() => {
        // 如果正在使用滚轮且还没停稳，则跳过本次自动吸附
        if (isWheelScrolling) return;

        const current = window.scrollY;
        
        // 吸附到结尾页面 (Footer Page)
        if (Math.abs(current - snapTargetFooter) < threshold && Math.abs(current - snapTargetFooter) > 10) {
          window.scrollTo({ top: snapTargetFooter, behavior: "smooth" });
        }
        // 吸附到精选出版页面 (Curated Publishing Page)
        else if (Math.abs(current - snapTargetCurated) < threshold && Math.abs(current - snapTargetCurated) > 10) {
          window.scrollTo({ top: snapTargetCurated, behavior: "smooth" });
        }
        // 吸附到精选作品页面 (Featured Work Page)
        else if (Math.abs(current - snapTargetFeatured) < threshold && Math.abs(current - snapTargetFeatured) > 10) {
          window.scrollTo({ top: snapTargetFeatured, behavior: "smooth" });
        }
        // 吸附到介绍页面 (Introduction Page)
        else if (Math.abs(current - snapTargetIntro) < threshold && Math.abs(current - snapTargetIntro) > 10) {
          window.scrollTo({ top: snapTargetIntro, behavior: "smooth" });
        }
        // 吸附到主页 (Homepage)
        else if (current < threshold && current > 10) {
          window.scrollTo({ top: snapTargetHome, behavior: "smooth" });
        }
      }, 500);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleWheel);
      window.clearTimeout(snapTimeout);
      window.clearTimeout(wheelTimeout);
    };
  }, [windowWidth]);

  // Random Circles State
  // (Moved state declaration up to support useMemo for images)

  const featuredProjects = useMemo(() => {
    const featuredIds = ['project-16', 'project-15', 'project-14', 'project-13', 'project-12', 'project-11', 'project-9', 'project-7', 'project-6', 'project-5', 'project-3', 'project-2'];
    // Preserve order defined in featuredIds
    return featuredIds.map(id => projects.find(p => p.id === id)).filter(Boolean) as typeof projects;
  }, []);

  const [isRewardEarned, setIsRewardEarned] = useState(false);
  const [rewardColorIndex, setRewardColorIndex] = useState(0);

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const hoveredIndexRef = useRef<number | null>(null);

  useEffect(() => {
    hoveredIndexRef.current = hoveredIndex;
  }, [hoveredIndex]);

  // Initial Circles Generation
  useEffect(() => {
    const labels = {
      "#e50065": [
        "策展与公共项目｜Curatorial & Public",
        "视觉与平面艺术｜Visual & Graphic",
        "空间与时间艺术｜Spatial & Time-based",
        "互动与新媒体艺术｜Interactive & Media"
      ],
      "#63d740": [
        "空间与文献载体｜Spatial & Archival Medium",
        "传统物理材质｜Physical Materials",
        "数字视觉载体｜Digital Visual Medium",
        "动态与系统载体｜Dynamic & Systemic Media"
      ],
      "#0091b3": [
        "策展与艺术管理｜Curating & Administration",
        "传统与数字技法｜Traditional & Digital Tech",
        "编程与前沿交互｜Coding & Emerging Interaction"
      ]
    };

    const circleColors = [
      "#e50065", "#e50065", "#e50065", "#e50065",
      "#63d740", "#63d740", "#63d740", "#63d740",
      "#0091b3", "#0091b3", "#0091b3"
    ];
    
    const shuffledColors = [...circleColors].sort(() => Math.random() - 0.5);
    const colorCounters: Record<string, number> = { "#e50065": 0, "#63d740": 0, "#0091b3": 0 };

    const generated: any[] = [];
    const minDistance = 40;
    
    let attempts = 0;
    while (generated.length < 11 && attempts < 2000) {
      const x = 20 + Math.random() * 1140;
      const y = 100 + Math.random() * 330;
      
      let isSafe = true;
      for (const other of generated) {
        const dist = Math.sqrt(Math.pow(x - other.x, 2) + Math.pow(y - other.y, 2));
        if (dist < minDistance) {
          isSafe = false;
          break;
        }
      }
      
      if (isSafe) {
        const color = shuffledColors[generated.length];
        const label = labels[color as keyof typeof labels][colorCounters[color]++];
        generated.push({ 
          x, y, prevX: x, prevY: y, color, label, jumpHeight: 0, jumpTrigger: 0, jumpDuration: 0.35, isExploded: false
        });
      }
      attempts++;
    }
    setCircles(generated);
  }, []);

  // Jump Animation Logic
  useEffect(() => {
    if (circles.length === 0) return;

    const triggerJump = () => {
      setCircles(prev => {
        const currentHovered = hoveredIndexRef.current;
        const newCircles = [...prev];
        const numToJump = Math.floor(Math.random() * 3) + 2;
        const indices = Array.from({ length: prev.length }, (_, i) => i)
          .filter(i => i !== currentHovered && !prev[i].isExploded) // 不挑选正在被悬浮或已爆炸的小球
          .sort(() => Math.random() - 0.5)
          .slice(0, numToJump);

        indices.forEach(idx => {
          const circle = newCircles[idx];
          const direction = Math.random() > 0.5 ? 1 : -1;
          const jumpLength = 50 + Math.random() * 200; // 50-200
          const jumpHeight = 20 + Math.random() * 100; // 20-100
          const jumpDuration = 0.3 + Math.random() * 0.2; // 0.3-0.5s
          
          let targetX = circle.x + direction * jumpLength;
          let targetY = circle.y + (Math.random() - 0.5) * 50; // Allow slight Y shift

          // Clamp to safe zone
          targetX = Math.max(20, Math.min(1160, targetX));
          targetY = Math.max(100, Math.min(430, targetY));

          // Collision check
          let isSafe = true;
          for (let i = 0; i < newCircles.length; i++) {
            if (i === idx) continue;
            const other = newCircles[i];
            const dist = Math.sqrt(Math.pow(targetX - other.x, 2) + Math.pow(targetY - other.y, 2));
            if (dist < 40) {
              isSafe = false;
              break;
            }
          }

          if (isSafe) {
            newCircles[idx] = {
              ...circle,
              prevX: circle.x,
              prevY: circle.y,
              x: targetX,
              y: targetY,
              jumpHeight,
              jumpDuration,
              jumpTrigger: Date.now() + idx // Unique trigger
            };
          }
        });
        return newCircles;
      });

      // Schedule next jump
      const nextDelay = 3000 + Math.random() * 2000; // 3-5s
      timeoutId = setTimeout(triggerJump, nextDelay);
    };

    let timeoutId = setTimeout(triggerJump, 3000 + Math.random() * 2000);
    return () => clearTimeout(timeoutId);
  }, [circles.length]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuToggled(false);
      }
    };

    window.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    let idleTimer: any;

    const resetIdleTimer = () => {
      setIsIdle(false);
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        setIsIdle(true);
      }, 5500);
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      resetIdleTimer();
    };
    const handleMouseDown = () => {
      setIsClicked(true);
      resetIdleTimer();
    };
    const handleMouseUp = () => {
      setIsClicked(false);
      // Pick a new color from the other two or rotate if rewarded
      if (isRewardEarned) {
        const nextIndex = (rewardColorIndex + 1) % rewardColors.length;
        setRewardColorIndex(nextIndex);
        setCursorColor(rewardColors[nextIndex]);
      } else {
        const remainingColors = colors.filter(c => c !== cursorColor);
        setCursorColor(remainingColors[Math.floor(Math.random() * remainingColors.length)]);
      }
      resetIdleTimer();
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    // Initial timer start
    resetIdleTimer();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      clearTimeout(idleTimer);
    };
  }, [cursorColor, isRewardEarned, rewardColorIndex]);

  const fontConfigs = [
    { font: "'Brush Script MT', cursive", style: "normal" },
    { font: "Zapfino, 'Apple Chancery', cursive", style: "normal" },
    { font: "'Snell Roundhand', cursive", style: "normal" },
    { font: "Luminari, fantasy", style: "normal" },
    { font: "'Old English Text MT', serif", style: "normal" },
    { font: "Papyrus, fantasy", style: "normal" },
    { font: "'Comic Sans MS', cursive", style: "normal" },
    { font: "'Bradley Hand', cursive", style: "normal" },
    { font: "'Marker Felt', fantasy", style: "normal" },
    { font: "'Chalkboard SE', cursive", style: "normal" },
    { font: "'Party LET', fantasy", style: "normal" },
    { font: "'Savoye LET', cursive", style: "normal" },
    { font: "Trattatello, fantasy", style: "normal" },
    { font: "Georgia, serif", style: "italic" },
    { font: "Baskerville, serif", style: "italic" },
    { font: "'Palatino Linotype', serif", style: "italic" }
  ];

  useEffect(() => {
    let interval: any;
    if (isHovered) {
      const triggerChange = () => {
        setSpecialState({
          F: { 
            ...fontConfigs[Math.floor(Math.random() * fontConfigs.length)], 
            color: colors[Math.floor(Math.random() * colors.length)] 
          },
          M: { 
            ...fontConfigs[Math.floor(Math.random() * fontConfigs.length)], 
            color: colors[Math.floor(Math.random() * colors.length)] 
          }
        });
      };
      
      triggerChange();
      interval = setInterval(triggerChange, 2500);
    } else {
      setSpecialState({
        F: { font: "inherit", style: "normal", color: "inherit" },
        M: { font: "inherit", style: "normal", color: "inherit" }
      });
    }
    return () => clearInterval(interval);
  }, [isHovered]);

  // Featured Work Title Animation (Scroll Driven)
  const featuredScrollStart = vwToPx(1830) * 2;
  const featuredInViewStart = featuredScrollStart - vwToPx(810) * 3.5; // Start sliding even earlier (2.5x view height)
  
  const featuredTitleX = useTransform(
    smoothScrollY,
    [featuredInViewStart, featuredScrollStart],
    [vwToPx(-1600), vwToPx(32)]
  );

  const featuredTitleScale = useTransform(
    smoothScrollY,
    [featuredInViewStart, featuredScrollStart],
    [0.6, 1.0]
  );

  const featuredTitleOpacity = useTransform(
    smoothScrollY,
    [featuredInViewStart, featuredInViewStart + vwToPx(400)],
    [0, 1]
  );
  
  const featuredTitleVelocity = useVelocity(featuredTitleX);
  const featuredTitleBlur = useTransform(
    featuredTitleVelocity,
    [-3000, -1000, 0, 1000, 3000],
    [12, 3, 0, 3, 12] // Reduced blur intensity from 40 to 12
  );
  
  const featuredTitleBlurFilter = useTransform(featuredTitleBlur, (v) => `blur(${Math.min(v, 15)}px)`);

  const featuredTitleStyle = {
    x: featuredTitleX,
    scale: featuredTitleScale,
    opacity: featuredTitleOpacity,
    filter: featuredTitleBlurFilter
  };

  // Partners Mask Animation (Push to right)
  // Target position is top: vw(4639). 
  // visualScrollY = smoothScrollY * 0.5
  const partnerScrollEnd = vwToPx(4477) * 2;
  const partnerScrollStart = partnerScrollEnd - vwToPx(600); // Start pushing slightly before it centers
  
  const partnerMaskX = useTransform(
    smoothScrollY,
    [partnerScrollStart, partnerScrollEnd],
    [0, vwToPx(1440)],
    { clamp: true }
  );

  // Curated Publishing Data
  const curatedItems = useMemo(() => [
    { info: "Something great is approaching.", author: "Office", time: "2026.05.01" },
    { info: "··· ···", author: "···", time: "···" },
    { info: "··· ···", author: "···", time: "···" },
    { info: "··· ···", author: "···", time: "···" },
    { info: "··· ···", author: "···", time: "···" },
  ], []);

  // Calculate total height in actual pixels
  const [contentHeight, setContentHeight] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;
    
    // Initial measurement
    setContentHeight(contentRef.current.offsetHeight);

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        // Use borderBoxHeight for more precision if needed, but height is fine
        setContentHeight(entry.target.scrollHeight);
      }
    });
    observer.observe(contentRef.current);
    return () => observer.disconnect();
  }, [currentPage]);

  const [isSubPageLoading, setIsSubPageLoading] = useState(false);
  const [showSubPageContent, setShowSubPageContent] = useState(false);

  useEffect(() => {
    // Force scroll to top on every page change
    window.scrollTo(0, 0);
    
    if (currentPage !== 'home') {
      setIsSubPageLoading(true);
      setShowSubPageContent(false);
      setIsAtFooter(false);
      
      // longer loading buffer for works page (3.5 seconds)
      const bufferTime = currentPage === 'work' ? 3500 : 1200;
      const timer = setTimeout(() => {
        setIsSubPageLoading(false);
        // Unified reveal after loading is complete
        setTimeout(() => setShowSubPageContent(true), 150);
      }, bufferTime); 
      return () => clearTimeout(timer);
    } else {
      setIsSubPageLoading(false);
      setShowSubPageContent(false);
      setIsAtFooter(false);
    }
  }, [currentPage]);

  // Current multiplier is 0.5x for all pages to keep it consistent
  const scrollMultiplier = 0.5;
  const totalHeight = useMemo(() => {
    if (currentPage === 'home') {
      const homeRawHeight = vwToPx(7753);
      return (homeRawHeight - window.innerHeight) / scrollMultiplier + window.innerHeight;
    }
    if (currentPage === 'project-detail') {
      return window.innerHeight; // Locked for virtual scroll
    }
    // Sub-pages scroll logic: totalHeight = (contentHeight - viewportHeight) / multiplier + viewportHeight
    const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 810;
    const height = Math.max(viewportHeight, (contentHeight - viewportHeight) / scrollMultiplier + viewportHeight);
    return height;
  }, [currentPage, contentHeight, windowWidth]);

  const [isAtFooter, setIsAtFooter] = useState(false);
  const shouldHideBackground = useMemo(() => {
    if (currentPage === 'work' || currentPage === 'project-detail') return true;
    if (currentPage !== 'home') return false;
    return isAtFooter;
  }, [currentPage, isAtFooter]);
  
  const [showBalls, setShowBalls] = useState(false);
  const physicsBallsRef = useRef<PhysicsBallsRef>(null);

  const handleRewardTriggered = () => {
    if (!isRewardEarned) {
      setIsRewardEarned(true);
      setRewardColorIndex(0);
      setCursorColor(rewardColors[0]);
      physicsBallsRef.current?.clearAllWithAnimation();
      
      // Show reward notification for 5 seconds
      setShowRewardNotification(true);
      setTimeout(() => setShowRewardNotification(false), 5000);
    }
  };

  const handleFooterClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (physicsBallsRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      physicsBallsRef.current.explode(x, y);
    }
  };

  const [footerTextHovered, setFooterTextHovered] = useState(false);
  const [footerEatColors, setFooterEatColors] = useState<string[]>(["inherit", "inherit", "inherit"]);
  const [footerAnimCounter, setFooterAnimCounter] = useState(0);
  const [showRewardNotification, setShowRewardNotification] = useState(false);

  useEffect(() => {
    let interval: number;
    if (footerTextHovered) {
      interval = window.setInterval(() => {
        setFooterEatColors([
          colors[Math.floor(Math.random() * colors.length)],
          colors[Math.floor(Math.random() * colors.length)],
          colors[Math.floor(Math.random() * colors.length)],
        ]);
        setFooterAnimCounter(prev => prev + 1);
      }, 1500);
    } else {
      setFooterEatColors(["inherit", "inherit", "inherit"]);
    }
    return () => clearInterval(interval);
  }, [footerTextHovered]);

  const handleFooterMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // We use global listener instead for better "pass-through" influence
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isAtFooter && physicsBallsRef.current) {
        // We need coordinates relative to the footer container
        const footerElement = document.getElementById('footer-page-container');
        if (footerElement) {
          const rect = footerElement.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          physicsBallsRef.current.handleMouseMove(x, y, e.movementX, e.movementY);
        }
      }
    };

    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => window.removeEventListener('mousemove', handleGlobalMouseMove);
  }, [isAtFooter]);

  const showBallsRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      // Direct state usage is safer here as handleScroll is recreated on currentPage changes.
      if (currentPage !== 'home') {
        // Enforce visible background on sub-pages immediately
        if (isAtFooter) setIsAtFooter(false);
        if (showBalls) setShowBalls(false);
        showBallsRef.current = false;
        return;
      }

      const current = window.scrollY;
      const target = vwToPx(6943) * 2;
      const visualCurrent = current * 0.5;
      const visualTarget = vwToPx(6943);
      const footerHalfHeight = vwToPx(405); // half of 810vw

      // Spawning condition: we are in the footer section
      const isAtTheBottom = current >= target - 80;
      if (isAtFooter !== isAtTheBottom) {
        setIsAtFooter(isAtTheBottom);
      }
      
      // Visibility condition: more than half the page is visible
      const isVisible = Math.abs(visualCurrent - visualTarget) < footerHalfHeight;
      
      if (showBallsRef.current && !isVisible) {
        // Transitioning from visible to hidden: trigger exit animation
        if (physicsBallsRef.current) {
          physicsBallsRef.current.clearAllWithAnimation();
        }
        // Delay actual unmounting
        setTimeout(() => {
          const checkCurrent = window.scrollY * 0.5;
          const stillHidden = Math.abs(checkCurrent - vwToPx(6943)) >= vwToPx(405);
          if (stillHidden) {
            setShowBalls(false);
          }
        }, 1000);
      } else if (!showBallsRef.current && isVisible) {
        // Transitioning from hidden to visible
        setShowBalls(true);
      }
      
      showBallsRef.current = isVisible;
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentPage, windowWidth]);

  return (
    <div 
      className="relative w-full text-black selection:bg-black selection:text-white overflow-x-hidden cursor-none"
      style={{ 
        height: totalHeight, 
        minHeight: '100vh',
        background: 'transparent'
      }}
    >
      {/* Physical scroll spacer to ensure browser registers height */}
      <div 
        className="absolute top-0 left-0 w-full pointer-events-none invisible" 
        style={{ height: totalHeight }} 
      />
      
      <div className="fixed inset-0 pointer-events-none z-[-5] bg-[#f8f8f8]" />
      {/* Fixed Navigation Layer */}
      <div className="fixed top-0 left-0 w-full h-0 z-[100] pointer-events-none">
        <motion.div
          className="absolute pointer-events-auto"
          onMouseEnter={() => {
            // 只有当 logo 处于收缩状态（作为导航栏时）才允许触发悬浮字体动画
            if (currentPage === 'talk' || currentPage === 'work' || currentPage === 'publications' || currentPage === 'project-detail' || currentPage === 'about' || titleScale.get() < 0.5) {
              setIsHovered(true);
            }
          }}
          onMouseLeave={() => setIsHovered(false)}
          onClick={() => {
            if (currentPage === 'talk' || currentPage === 'work' || currentPage === 'publications' || currentPage === 'project-detail' || currentPage === 'about') {
              handleNavigateToHome();
              return;
            }
            // 只有当滚动处于动画结束后的中间区域时点击才有效
            const currentY = visualScrollY.get();
            if (currentY >= titleAnimationDistance - 1 && currentY <= vwToPx(6354) + 1) {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          initial={false}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ 
            left: vw(10),
            top: titleY,
            scale: titleScale,
            transformOrigin: "left top",
            zIndex: 300, // Move title to very top to ensure it's clickable on all pages
            cursor: "pointer" // Always allow pointer on title for navigation
          }}
        >
          <motion.h1 
            className="font-condensed-black leading-[0.75] whitespace-nowrap cursor-none"
            style={{ 
              fontSize: vw(210),
              transform: "scaleY(0.90)",
              transformOrigin: "left bottom",
            }}
          >
            {"Flea-Market-001".split("").map((char, i) => {
              const isF = char === "F";
              const isM = char === "M";
              const isSpecial = isF || isM;
              const currentState = isF ? specialState.F : specialState.M;

              return (
                <motion.span 
                  key={i}
                  initial={{ y: "20%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ 
                    duration: 1, 
                    delay: i * 0.02, 
                    ease: [0.16, 1, 0.3, 1] 
                  }}
                  style={{ 
                    display: "inline-block",
                    marginRight: i === 13 ? vw(-8) : 0,
                    position: "relative",
                    overflow: "visible",
                    zIndex: isF ? 50 : 1
                  }}
                >
                  {isSpecial ? (
                    <span className="relative inline-block" style={{ verticalAlign: "bottom" }}>
                      <span className="invisible select-none" aria-hidden="true">
                        {char}
                      </span>
                      <div className="absolute inset-0 flex items-center justify-center overflow-visible">
                        <AnimatePresence mode="popLayout">
                          <motion.span
                            key={currentState.font + currentState.style + currentState.color}
                            initial={{ y: "60%", opacity: 0, filter: "blur(8px)" }}
                            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                            exit={{ y: "-60%", opacity: 0, filter: "blur(8px)" }}
                            transition={{ 
                              duration: 0.7, 
                              ease: [0.22, 1, 0.36, 1] 
                            }}
                            style={{ 
                              fontFamily: currentState.font,
                              fontStyle: currentState.style,
                              color: currentState.color,
                              display: "inline-block",
                              whiteSpace: "nowrap"
                            }}
                          >
                            {char}
                          </motion.span>
                        </AnimatePresence>
                      </div>
                    </span>
                  ) : (
                    char
                  )}
                </motion.span>
              );
            })}
          </motion.h1>
        </motion.div>

        {/* Fixed MENU Button */}
        <div 
          className="absolute pointer-events-auto"
          style={{ 
            top: vw(16), 
            left: vw(647),
            zIndex: 120
          }}
        >
          <motion.button 
            ref={menuRef}
            onClick={() => setIsMenuToggled(!isMenuToggled)}
            onMouseEnter={() => setIsMenuAnimating(true)}
            animate={{ 
              borderTopLeftRadius: isMenuToggled ? vw(8) : 0,
              borderBottomRightRadius: isMenuToggled ? vw(8) : 0,
              width: isMenuToggled ? vw(325) : vw(65),
              marginLeft: isMenuToggled ? vw(-260) : 0
            }}
            whileHover={{ 
              borderTopLeftRadius: vw(8),
              borderBottomRightRadius: vw(8)
            }}
            transition={{ 
              duration: 0.5, 
              ease: [0.22, 1, 0.36, 1] 
            }}
            className="bg-black/5 backdrop-blur-md relative cursor-none shadow-sm font-helvetica-bold flex-shrink-0 overflow-hidden"
            style={{ 
              width: vw(65), 
              height: vw(49),
              borderTopLeftRadius: 0,
              borderBottomRightRadius: 0
            }}
          >
            {/* Sub-menu items */}
            <motion.div 
              initial={false}
              animate={{ 
                x: isMenuToggled ? 0 : vw(-260),
                opacity: isMenuToggled ? 1 : 0
              }}
              transition={{ 
                x: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.3, delay: isMenuToggled ? 0.1 : 0 }
              }}
              className="absolute left-0 top-0 bottom-0 flex items-center z-10"
              style={{ width: vw(260) }}
            >
              {['TALK', 'PRINT', 'ABOUT', 'WORK'].map((label) => (
                <motion.div 
                  key={label}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (label === 'TALK') {
                      handleNavigateToTalk();
                    } else if (label === 'WORK') {
                      handleNavigateToWork();
                    } else if (label === 'PRINT') {
                      handleNavigateToPublications();
                    } else if (label === 'ABOUT') {
                      handleNavigateToAbout();
                    }
                  }}
                  whileHover="hover"
                  className="relative flex-1 h-full flex items-center justify-center border-r border-black/5"
                >
                  <motion.span 
                    variants={{
                      hover: { rotate: 0 }
                    }}
                    initial={{ rotate: -33 }}
                    animate={{ rotate: -33 }}
                    transition={{ duration: 0.3, ease: "backOut" }}
                    className="text-[0.8vw] tracking-widest z-10"
                  >
                    {label}
                  </motion.span>
                  <motion.div 
                    variants={{
                      hover: { opacity: 1 }
                    }}
                    initial={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/5 pointer-events-none"
                  />
                </motion.div>
              ))}
            </motion.div>

            {/* MENU text */}
            <div 
              className="absolute right-0 top-0 bottom-0 z-20 flex items-center justify-center bg-black/5 backdrop-blur-md flex-shrink-0" 
              style={{ width: vw(65) }}
            >
              <motion.span 
                initial={{ rotate: -33 }}
                animate={{
                  filter: isMenuAnimating ? ["blur(0px)", "blur(2px)", "blur(0px)"] : "blur(0px)",
                  rotate: isMenuToggled ? 0 : -33
                }}
                onAnimationComplete={() => setIsMenuAnimating(false)}
                transition={{ 
                  filter: { duration: 0.8, ease: "easeInOut" },
                  rotate: { duration: 0.4, ease: "backOut" }
                }}
                className="text-[0.8vw] tracking-widest"
              >
                MENU
              </motion.span>
            </div>
          </motion.button>
        </div>
      </div>

      {/* Fixed Background Layers */}
      <motion.div 
        animate={{ opacity: shouldHideBackground ? 0 : 1 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="fixed top-0 left-0 w-full h-screen z-[-2]"
      >
        <ParallaxBackground 
          imageUrl="/bg.png"
          depthMapUrl="/bgdep.png"
          threshold={0.05}
        />
      </motion.div>

      {/* Absolutely Static Background for Works and Project Detail Page */}
      <AnimatePresence>
        {(currentPage === 'work' || currentPage === 'project-detail') && (
          <motion.div 
            key="works-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 pointer-events-none z-[-3]"
            style={{
              backgroundImage: 'url("/bg.png")',
              backgroundSize: 'auto',
              backgroundPosition: 'center',
              backgroundRepeat: 'repeat'
            }}
          />
        )}
      </AnimatePresence>
      
      {/* Global Overlays */}
      <div className="grain-overlay" />

      {/* Scrolling Content */}
      <div className="relative w-full">
        <AnimatePresence mode="wait">
          {currentPage === 'home' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Home Content Wrapper */}
              <motion.div 
                className="fixed top-0 left-0 w-full pointer-events-none"
                style={{ y: negativeVisualScrollY }}
              >
          {/* 主页 (Homepage) / Landing View Content */}
          <div 
            className="absolute top-0 left-0 w-full"
            style={{ height: vw(810), zIndex: 10 }}
          >
            {/* Random Circles */}
          {circles.map((circle, i) => {
            const parallaxX = (mousePos.x - 720) * (0.01 + (i % 3) * 0.01);
            const parallaxY = (mousePos.y - 450) * (0.01 + (i % 3) * 0.01);
            const isHoveredCircle = hoveredIndex === i;
            const showLabel = isHoveredCircle || circle.isExploded;

            const toggleExplode = (e: React.MouseEvent) => {
              e.stopPropagation();
              setCircles(prev => {
                const next = [...prev];
                next[i] = { ...next[i], isExploded: !next[i].isExploded };
                return next;
              });
            };

            return (
              <motion.div 
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ 
                  scale: 1, 
                  opacity: 1,
                  x: vw(circle.x - 8),
                  y: vw(circle.y - 8)
                }}
                transition={{ 
                  scale: { delay: 0.5 + i * 0.05, duration: 0.5, ease: "backOut" },
                  opacity: { delay: 0.5 + i * 0.05, duration: 0.5 },
                  x: (circle.jumpTrigger > 0 && !isHoveredCircle && !circle.isExploded)
                    ? { duration: circle.jumpDuration, ease: "linear" } 
                    : { type: "spring", damping: 30, stiffness: 150 },
                  y: (circle.jumpTrigger > 0 && !isHoveredCircle && !circle.isExploded)
                    ? { duration: circle.jumpDuration, ease: "linear" }
                    : { type: "spring", damping: 30, stiffness: 150 }
                }}
                className="absolute"
                style={{ left: 0, top: 0, zIndex: showLabel ? 100 : 15 }}
              >
                <motion.div
                  animate={{ 
                    x: vw(parallaxX),
                    y: vw(parallaxY)
                  }}
                  transition={{ type: "spring", damping: 30, stiffness: 150, mass: 0.5 }}
                >
                  <motion.div
                    key={circle.jumpTrigger}
                    onMouseEnter={() => setHoveredIndex(i)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onClick={toggleExplode}
                    animate={circle.jumpTrigger > 0 && !isHoveredCircle && !circle.isExploded ? {
                      y: [0, vw(-circle.jumpHeight), 0]
                    } : {}}
                    transition={{
                      duration: circle.jumpDuration,
                      times: [0, 0.5, 1],
                      ease: ["easeOut", "easeIn"]
                    }}
                    className="relative pointer-events-auto"
                    style={{
                      width: vw(32),
                      height: vw(32),
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    {circle.isExploded ? (
                      <svg
                        viewBox="0 0 32 32"
                        className="w-full h-full"
                        style={{ filter: `drop-shadow(0 0 ${vw(10)} ${circle.color}44)` }}
                      >
                        <path
                          d="M16 0 L19.37 7.87 L27.31 4.69 L24.13 12.63 L32 16 L24.13 19.37 L27.31 27.31 L19.37 24.13 L16 32 L12.63 24.13 L4.69 27.31 L7.87 19.37 L0 16 L7.87 12.63 L4.69 4.69 L12.63 7.87 Z"
                          fill={circle.color}
                        />
                      </svg>
                    ) : (
                      <div
                        style={{
                          width: vw(16),
                          height: vw(16),
                          borderRadius: "50%",
                          backgroundColor: circle.color,
                          boxShadow: `0 0 ${vw(10)} ${circle.color}44`
                        }}
                      />
                    )}

                    <AnimatePresence>
                      {showLabel && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 5 }}
                          transition={{ duration: 0.15, ease: "easeOut" }}
                          className="absolute left-1/2 top-full whitespace-nowrap font-noto leading-tight pointer-events-none"
                          style={{ 
                            fontSize: vw(10.5),
                            marginTop: vw(4),
                            color: "black",
                            textShadow: "0 0 10px white",
                            transform: "translateX(-50%)"
                          }}
                        >
                          {circle.label}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              </motion.div>
            );
          })}

          {/* Top Navigation / Info Section (Paragraphs) */}
          <div className="relative z-10 w-full pointer-events-none" style={{ height: vw(810) }}>
            <div 
              className="absolute flex items-start pointer-events-auto"
              style={{ 
                top: vw(16), 
                left: vw(647),
                right: vw(16),
                gap: vw(16)
              }}
            >
              <div style={{ width: vw(65), height: vw(49) }} className="flex-shrink-0" />
              <div 
                className="font-noto text-justify overflow-hidden flex-shrink-0"
                style={{ 
                  width: vw(340), 
                  height: vw(65), 
                  fontSize: vw(10.5),
                  lineHeight: 1.4
                }}
              >
                {textContent}
              </div>
              <div 
                className="font-noto text-justify overflow-hidden flex-shrink-0"
                style={{ 
                  width: vw(340), 
                  height: vw(65), 
                  fontSize: vw(10.5),
                  lineHeight: 1.4
                }}
              >
                {textContent2}
              </div>
            </div>

            {/* Bottom Group: Images Carousel */}
            <div className="absolute bottom-0 left-0 w-full pointer-events-auto">
              <div className="relative w-full overflow-hidden marquee-container" style={{ paddingTop: vw(16), paddingBottom: vw(16) }}>
                <AnimatePresence mode="popLayout">
                  <motion.div 
                    key={`marquee-${images.length}`} 
                    layout
                    className="marquee-content" 
                    style={{ 
                      gap: vw(16),
                      '--marquee-end': `calc(-${vw(288 * images.length)} - ${vw(16 * images.length)})`,
                      '--marquee-duration': `${images.length * 3}s`,
                      animation: images.length > 4 ? undefined : 'none',
                      justifyContent: images.length > 4 ? 'flex-start' : 'center',
                      width: images.length > 4 ? 'auto' : '100%'
                    } as React.CSSProperties}
                  >
                    {scrollImages.map((src, i) => (
                      <motion.div
                        key={`${src}-${i}`}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.4 }}
                        className="flex-shrink-0 bg-black/5 group relative transition-transform duration-300 hover:-translate-y-[1.11vw]"
                        style={{ 
                          width: vw(288), 
                          height: vw(162),
                          borderTopLeftRadius: vw(8),
                          borderBottomRightRadius: vw(8),
                          overflow: "hidden"
                        }}
                      >
                        <img 
                          src={src} 
                          alt={`Project ${i + 1}`} 
                          className="w-full h-full object-cover transition-all duration-500"
                          referrerPolicy="no-referrer"
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* 介绍页面 (Introduction Page) / Detail View Content */}
        <div 
          className="absolute left-0 w-full"
          style={{ 
            top: vw(972),
            height: vw(810),
            zIndex: 10
          }}
        >
          {/* Left Large 3D Model Section - 修改为全宽以允许模型在 1440x810 范围内自由移动 */}
          <div 
            className="absolute top-0 left-0 pointer-events-none"
            style={{ 
              width: vw(1440), 
              height: vw(810),
              zIndex: 10,
              cursor: "none"
            }}
          >
            <PLYViewer url="/maomao.ply" />
          </div>

          {/* Right Content Section - Other content remains below 3D layer */}
          <div 
            className="absolute top-0 pointer-events-none"
            style={{ 
              left: vw(712),
              right: 0,
              height: vw(810),
              zIndex: 5
            }}
          >
            {/* Title Container: 664x108, aligned to top of left image */}
            <div 
              className="absolute pointer-events-auto flex flex-col justify-center"
              style={{ 
                top: vw(20),
                left: vw(32),
                width: vw(664),
                height: vw(108)
              }}
            >
              <h2 
                className="font-sans font-bold italic leading-none"
                style={{ fontSize: vw(48) }}
              >
                <div className="text-left">Hi, there! This is</div>
                <div className="text-right mt-[0.5vw]">Flea-Market-001!</div>
              </h2>
            </div>

            {/* Middle Content: Intros and Images */}
            <div 
              className="absolute pointer-events-auto"
              style={{ 
                top: 0,
                bottom: 0,
                left: vw(32),
                width: vw(664)
              }}
            >
              {/* Intro 1 & Image 1 */}
              <div 
                className="absolute left-0 w-full flex flex-col items-center"
                style={{ bottom: vw(413) }} // Bottom edge of block at 397 (810 - 413 = 397)
              >
                <div 
                  className="font-noto text-center"
                  style={{ 
                    fontSize: vw(10.5), 
                    lineHeight: 1.4, 
                    width: vw(300),
                    marginBottom: vw(14) // <--- 修改这里调整文字与下方图片的间距
                  }}
                >
                  <span className="font-bold">茅婧雯 M.Jingwen</span><br />
                  b.2004, 杭州, 浙江<br />
                  策展人, 跨媒介创作者<br />
                  中国美术学院, 创新设计学院, 媒介与交互研究所
                </div>
                <div 
                  className="bg-blue-400 overflow-hidden"
                  style={{ 
                    width: vw(216), 
                    height: vw(162),
                    borderTopLeftRadius: vw(8),
                    borderBottomRightRadius: vw(8)
                  }}
                >
                  <img 
                    src="https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/profile/maojingwen.png" 
                    alt="Intro 1" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Intro 2 & Image 2 */}
              <div 
                className="absolute left-0 w-full flex flex-col items-center"
                style={{ top: vw(413) }} // Top edge of block at 413
              >
                <div 
                  className="bg-blue-400 overflow-hidden"
                  style={{ 
                    width: vw(216), 
                    height: vw(162),
                    borderTopLeftRadius: vw(8),
                    borderBottomRightRadius: vw(8),
                    marginBottom: vw(13) // <--- 修改这里调整图片与下方文字的间距
                  }}
                >
                  <img 
                    src="https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/profile/fangzhenhuang.png" 
                    alt="Intro 2" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div 
                  className="font-noto text-center"
                  style={{ fontSize: vw(10.5), lineHeight: 1.4, width: vw(300) }}
                >
                  <span className="font-bold">方圳煌 FANG Zhenhuang</span><br />
                  b.2003, 云霄, 福建<br />
                  艺术创作者<br />
                  B.A. 中国美术学院, 创新设计学院, 生成艺术工作室
                </div>
              </div>
            </div>

            {/* Body Text Container: 664x105, aligned to bottom of left image */}
            <div 
              className="absolute pointer-events-auto flex items-end"
              style={{ 
                bottom: vw(12),
                left: vw(32),
                width: vw(664),
                height: vw(105),
                paddingBottom: vw(16)
              }}
            >
              <div 
                className="font-sans font-bold text-justify"
                style={{ 
                  fontSize: vw(18), 
                  lineHeight: 1.2,
                  fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif"
                }}
              >
                Flea-Market-001是由茅婧雯和方圳煌于2026起逐步构建的艺术生态平台，致力于“收纳”多样的艺术创造者及其创作路径，并实时产出和更新以空间项目、艺术创作、媒介实验、文本与出版实践为主的档案。Flea-Market-001关注过程性的艺术创作价值，批判结果化、工具化的导向以及劳动和媒介异化。
              </div>
            </div>
          </div>

          {/* ABOUT Button - Located above 3D layer */}
          <motion.div 
            className="absolute pointer-events-auto cursor-none overflow-visible"
            initial="initial"
            whileHover="hover"
            onClick={handleNavigateToAbout}
            style={{ 
              top: vw(405),
              right: vw(16),
              width: vw(100), // Give it a defined width for clarity
              height: vw(50),
              translateY: "-50%",
              zIndex: 20, // Above model which is 10
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end'
            }}
          >
            <motion.div
              variants={{
                initial: { x: 0 },
                hover: { x: vw(8) }
              }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <ArrowRight 
                style={{ width: vw(32), height: vw(32) }} 
                strokeWidth={2.5} 
              />
            </motion.div>
            <motion.span 
              className="font-helvetica-bold tracking-widest text-[0.8vw]"
              style={{ marginLeft: vw(16) }}
              variants={{
                initial: { rotate: -33 },
                hover: { rotate: 0 }
              }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              ABOUT
            </motion.span>
          </motion.div>
        </div>

        {/* 精选作品页面 (Featured Work Page) */}
        <div 
          className="absolute left-0 w-full pointer-events-none"
          style={{ 
            top: vw(1830),
            height: vw(3889),
            zIndex: 10
          }}
        >
          {/* Featured Work Title Image */}
          <motion.div 
            className="absolute pointer-events-auto"
            style={{ 
              top: vw(114),
              width: vw(599),
              height: vw(65),
              ...featuredTitleStyle
            }}
          >
            <img 
              src="/FeaturedWorkTitle.png" 
              alt="Featured Work Title" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          {/* Featured Work Body Text */}
          <div 
            className="absolute pointer-events-auto"
            style={{ 
              top: vw(114),
              left: vw(728), 
              right: vw(32),
              width: vw(680), 
              height: vw(65)
            }}
          >
            <div 
              className="font-noto text-justify"
              style={{ 
                fontSize: vw(10.5), 
                lineHeight: 1.4
              }}
            >
              这里展示了Flea-Market-001从2021年至今的精选作品，涵盖了Flea-Market-001将空间、媒介、技术、音乐与实时参与巧妙融合成策展、剧场、装置、影像等开放式的艺术创作实践。
            </div>
          </div>

          {/* 精选作品展示部分 (Featured Works Display Section) */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.01 }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15,
                  delayChildren: 0.2
                }
              }
            }}
            className="grid grid-cols-2 pointer-events-auto"
            style={{ 
              paddingTop: vw(330.5), 
              paddingLeft: vw(32),
              paddingRight: vw(32),
              columnGap: vw(16),
              rowGap: vw(60)
            }}
          >
            {featuredProjects.map((project) => (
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
                className="flex flex-col pointer-events-auto cursor-none"
                onClick={() => handleProjectClick(project)}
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

          {/* All Works Button - Bottom Centered */}
          <motion.div 
            className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-auto cursor-none overflow-visible"
            initial="initial"
            whileHover="hover"
            onClick={() => {
              setCurrentPage('work');
              window.scrollTo(0, 0);
            }}
            style={{ 
              bottom: vw(200),
              zIndex: 20,
              display: 'flex'
            }}
          >
            <motion.div
              variants={{
                initial: { y: 0 },
                hover: { y: vw(16) }
              }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <ArrowDown 
                style={{ width: vw(32), height: vw(32) }} 
                strokeWidth={2.5} 
              />
            </motion.div>
            <motion.span 
              className="font-helvetica-bold tracking-widest text-[0.8vw]"
              style={{ marginTop: vw(16) }}
              variants={{
                initial: { rotate: -33 },
                hover: { rotate: 0 }
              }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              ALL WORKS
            </motion.span>
          </motion.div>
        </div>

        {/* 合作伙伴页面 (Partners Page) */}
        <div 
          className="absolute left-0 w-full"
          style={{ 
            top: vw(5719),
            height: vw(810),
            zIndex: 10
          }}
        >
          {/* Partners Title Image */}
          <div 
            className="absolute pointer-events-auto"
            style={{ 
              top: vw(32),
              right: vw(32),
              width: vw(680),
              height: vw(65)
            }}
          >
            <img 
              src="/PartnersTitle.png" 
              alt="Partners Title" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Partners Instruction Text */}
          <div 
            className="absolute pointer-events-auto"
            style={{ 
              top: vw(97),
              left: vw(32),
              width: vw(680),
              height: vw(31)
            }}
          >
            <div 
              className="font-noto text-justify"
              style={{ 
                fontSize: vw(10.5), 
                lineHeight: 1.4,
                letterSpacing: "0.01em"
              }}
            >
              Standing on the Shoulders of Giants: We have always looked forward to having you on board. Make it a better place, together we create. 站在巨人的肩膀上：我们对您的加入始终保持期待。共同创造一个更美好的地方。
            </div>
          </div>

          {/* Gray Rectangle Background Area with Image Carousel */}
          <div 
            className="absolute pointer-events-auto overflow-hidden flex items-center"
            style={{ 
              top: vw(224),
              left: 0,
              width: vw(1440),
              height: vw(210),
              backgroundColor: "#dcdcdd"
            }}
          >
            {/* Partners Image Carousel (Infinite Scroll) */}
            <motion.div 
              className="flex items-center flex-nowrap"
              style={{ width: "max-content" }}
              initial={{ x: 0 }}
              animate={{ x: "-50%" }}
              transition={{ 
                duration: 40, // Significant increase for a much slower, more elegant scroll
                ease: "linear", 
                repeat: Infinity 
              }}
            >
              {scrollPartnerImages.map((src, i) => (
                <img 
                  key={i} 
                  src={src} 
                  alt={`Partner ${i + 1}`} 
                  className="flex-shrink-0 object-contain"
                  style={{ 
                    height: vw(108),
                    width: "auto",
                    marginRight: vw(64) // Use margin instead of gap for seamless tiling
                  }}
                  referrerPolicy="no-referrer"
                />
              ))}
            </motion.div>

            {/* Gray Rectangular Mask (Push to right animation) */}
            <motion.div 
              className="absolute z-10 pointer-events-none"
              style={{ 
                top: vw(15), // Centered in 210vw container: (210 - 180) / 2 = 15
                left: 0,
                width: vw(1440),
                height: vw(180),
                backgroundColor: "#dcdcdd",
                x: partnerMaskX
              }}
            />
          </div>

          {/* Partners Copyright/Disclaimer Text */}
          <div 
            className="absolute pointer-events-auto"
            style={{ 
              top: vw(446), // 224 (rect top) + 210 (rect height) + 16 (spacing) = 450
              right: vw(32),
              color: "#9f9fa0"
            }}
          >
            <div 
              className="font-noto font-light"
              style={{ 
                fontSize: vw(10.5),
                letterSpacing: "0.01em"
              }}
            >
              *All trademarks and logos belong to their respective owners and are shown for partnership representation only.
            </div>
          </div>
        </div>

        {/* 精选出版页面 (Curated Publishing Page) */}
        <div 
          className="absolute left-0 w-full"
          style={{ 
            top: vw(6354),
            height: vw(810),
            zIndex: 10
          }}
        >
          <div 
            className="absolute pointer-events-auto"
            style={{ 
              top: vw(65),
              left: vw(32),
              width: vw(1376),
              height: vw(81)
            }}
          >
            <img 
              src="/CuratedPublishingTitle.png" 
              alt="Curated Publishing Title" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Curated Publishing Framework (6 Lines with Text Containers) */}
          <div 
            className="absolute pointer-events-none"
            style={{ 
              top: vw(226),
              left: vw(32),
              width: vw(1376)
            }}
          >
            {/* Top Line */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-10%" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full bg-black opacity-100"
              style={{ height: vw(1) }}
            />

            {/* Rows and bottom lines */}
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-20%" }}
                transition={{ duration: 2.4, delay: i * 0.3, ease: "easeOut" }}
                className="group relative"
              >
                {/* Hover Background */}
                <div 
                  className="absolute inset-0 bg-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-auto cursor-none"
                  style={{ top: 0, height: vw(36) }}
                />

                <div 
                  className="relative w-full overflow-hidden pointer-events-auto cursor-none"
                  style={{ height: vw(36) }}
                >
                  {/* Publication Info / 第一个文字容器 */}
                  <div 
                    className="absolute left-0 flex items-center font-sans font-bold text-black group-hover:text-white transition-colors duration-300"
                    style={{ 
                      top: "50%",
                      transform: "translateY(-50%)",
                      height: vw(22),
                      fontSize: vw(18),
                      lineHeight: 1.2,
                      letterSpacing: "0.01em",
                      textAlign: "left",
                      fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif"
                    }}
                  >
                    {curatedItems[i].info}
                  </div>

                  {/* Author Info / 第二个文字容器 - centered at 1084 (1084 - 32 = 1052 relative to parent) */}
                  <div 
                    className="absolute flex items-center justify-center font-sans font-bold text-black group-hover:text-white transition-colors duration-300"
                    style={{ 
                      top: "50%",
                      left: vw(1052), 
                      transform: "translate(-50%, -50%)",
                      height: vw(22),
                      fontSize: vw(18),
                      lineHeight: 1.2,
                      letterSpacing: "0.01em",
                      textAlign: "center",
                      width: "max-content",
                      fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif"
                    }}
                  >
                    {curatedItems[i].author}
                  </div>

                  {/* Time Info / 第三个文字容器 */}
                  <div 
                    className="absolute right-0 flex items-center font-sans font-bold text-black group-hover:text-white transition-colors duration-300"
                    style={{ 
                      top: "50%",
                      transform: "translateY(-50%)",
                      height: vw(22),
                      fontSize: vw(18),
                      lineHeight: 1.2,
                      letterSpacing: "0.01em",
                      textAlign: "right",
                      fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif"
                    }}
                  >
                    {curatedItems[i].time}
                  </div>
                </div>

                {/* Separator Line */}
                <div 
                  className="w-full bg-black opacity-100"
                  style={{ height: vw(1) }}
                />
              </motion.div>
            ))}

            {/* All Publications Link */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-10%" }}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="mt-[vw(24)] flex items-center pointer-events-auto cursor-none group/link"
              style={{ marginTop: vw(5) }}
              whileHover="hover"
              onClick={() => handleNavigateToPublications()}
            >
              <motion.div
                variants={{
                  initial: { x: 0 },
                  hover: { x: vw(8) }
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <ArrowRight 
                  style={{ width: vw(32), height: vw(32) }} 
                  strokeWidth={2.5} 
                />
              </motion.div>
              <div 
                className="font-helvetica-bold tracking-widest relative"
                style={{ 
                  fontSize: "0.8vw",
                  marginLeft: vw(18)
                }}
              >
                ALL PUBLICATIONS
                <div className="absolute -bottom-1 left-0 w-0 h-[1px] bg-black group-hover/link:w-full transition-all duration-300" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* 结尾页面 (Footer Page) */}
        <div 
          id="footer-page-container"
          className="absolute left-0 w-full cursor-none pointer-events-auto"
          onClick={handleFooterClick}
          onMouseMove={handleFooterMouseMove}
          style={{ 
            top: vw(6943),
            height: vw(810),
            zIndex: 20
          }}
        >
          {/* Text Container: 360x162, top 234, horizontally centered */}
          <motion.div 
            className="absolute flex items-center justify-center text-center select-none pointer-events-auto cursor-none group"
            onMouseEnter={() => setFooterTextHovered(true)}
            onMouseLeave={() => setFooterTextHovered(false)}
            initial={{ x: "-50%", y: vw(40), opacity: 0 }}
            animate={isAtFooter ? { x: "-50%", y: 0, opacity: 1 } : { x: "-50%", y: vw(40), opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: vw(360),
              height: vw(162),
              top: vw(234),
              left: "50%",
              fontSize: vw(64), // 在此处修改字号大小 (Modify font size here)
              fontWeight: 400, // Regular weight
              fontFamily: "'Source Han Sans CN', 'Noto Sans SC', sans-serif",
              color: "black",
              lineHeight: 1.2,
              zIndex: 20
            }}
          >
            <div className="relative inline-block overflow-visible">
              Let's Cr
              {['e', 'a', 't'].map((char, index) => (
                <span key={index} className="relative inline-flex flex-col overflow-hidden h-[1.26em] align-top">
                  <span className="invisible select-none pointer-events-none">{char}</span>
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={`${char}-${footerAnimCounter}-${footerEatColors[index]}`}
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: "-100%", opacity: 0 }}
                      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                      className="absolute inset-0 flex items-center justify-center whitespace-pre"
                      style={{ color: footerEatColors[index] }}
                    >
                      {char}
                    </motion.span>
                  </AnimatePresence>
                </span>
              ))}
              e Together!
              <div 
                className="absolute left-0 w-0 h-[2px] bg-black group-hover:w-full transition-all duration-300 ease-out" 
                style={{ bottom: vw(-6) }}
              />
            </div>
          </motion.div>

          {/* Talk Image Group: 94x91, top 234, right 429 */}
          <motion.div 
            className="absolute cursor-none pointer-events-auto"
            onClick={(e) => {
              e.stopPropagation();
              handleNavigateToTalk();
            }}
            whileHover="hover"
            style={{
              width: vw(94),
              height: vw(91),
              top: vw(234),
              right: vw(429),
              zIndex: 100
            }}
          >
            <img 
              src="/talk.png"
              alt="Talk Decoration"
              className="w-full h-full select-none pointer-events-none"
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
            />
            {/* TALK text: Centered over image, matching MENU style exactly */}
            <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none">
              <motion.span 
                variants={{
                  hover: { rotate: 0 }
                }}
                initial={{ rotate: -33 }}
                animate={{ rotate: -33 }}
                transition={{ duration: 0.4, ease: "backOut" }}
                className="text-[0.8vw] tracking-widest font-semibold text-black"
                style={{
                  fontFamily: "Inter, sans-serif",
                }}
              >
                TALK
              </motion.span>
            </div>
          </motion.div>

          {/* Background Image */}
          <motion.img 
            initial={{ opacity: 0, scale: 0.3, filter: "blur(20px)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: false, amount: 0.2, margin: "-50px" }}
            transition={{ 
              duration: 2, 
              ease: [0.22, 1, 0.36, 1],
              opacity: { duration: 1.5 },
              filter: { duration: 2.5 } 
            }}
            src="https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/END/endbg.webp" 
            alt="Footer Background" 
            className="w-full h-full object-cover origin-center select-none pointer-events-none absolute top-0 left-0"
            style={{ zIndex: 10 }}
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            referrerPolicy="no-referrer"
          />

          {/* Falling Balls Animation (合成大苹果-组) */}
          {showBalls && (
            <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 30 }}>
              <PhysicsBalls 
                ref={physicsBallsRef}
                isAtFooter={isAtFooter} 
                vw={vwToPx} 
                onRewardTriggered={handleRewardTriggered}
                isRewardEarned={isRewardEarned}
              />
            </div>
          )}

          {/* Copyright Text */}
          <div 
            className="absolute pointer-events-none z-10"
            style={{ 
              bottom: vw(16),
              left: vw(16)
            }}
          >
            <div 
              className="font-noto font-light text-black"
              style={{ 
                fontSize: vw(10.5),
                letterSpacing: "0.01em",
                textAlign: "left"
              }}
            >
              ©   2026   Flea-Market-001.     <i>All   rights   reserved.</i>
            </div>
          </div>

          {/* Authors Text */}
          <div 
            className="absolute pointer-events-none z-10"
            style={{ 
              bottom: vw(16),
              right: vw(16)
            }}
          >
            <div 
              className="font-noto font-light text-black"
              style={{ 
                fontSize: vw(10.5),
                letterSpacing: "0.01em",
                textAlign: "right"
              }}
            >
              By   FANG Zhenhuang   &   M.Jingwen
            </div>
          </div>
          </div>
        </motion.div>
      </motion.div>
    ) : (
      <motion.div
        key={currentPage}
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: isSubPageLoading ? 0 : 1
        }}
        exit={{ opacity: 0 }}
        transition={{ 
          duration: 1.2, 
          ease: [0.33, 1, 0.68, 1],
        }}
        style={{ transform: 'translateZ(0)' }}
      >
        {isSubPageLoading && (
          <div className="fixed top-0 left-0 w-full h-[3px] z-[200] overflow-hidden">
            <motion.div 
              className="h-full bg-black/60 shadow-[0_0_10px_rgba(0,0,0,0.1)]"
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 3.5, ease: "linear" }}
              style={{ width: "100%" }}
            />
          </div>
        )}
        <motion.div 
          className="fixed top-0 left-0 w-full pointer-events-none"
          style={{ 
            y: negativeVisualScrollY,
            willChange: 'transform',
            transformStyle: 'preserve-3d',
            backfaceVisibility: 'hidden',
            minHeight: '100vh'
          }}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: showSubPageContent ? 1 : 0,
          }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div ref={contentRef} className="w-full pointer-events-auto">
            {currentPage === 'work' ? (
              <WorksPage vw={vw} isReady={showSubPageContent} onProjectClick={handleProjectClick} />
            ) : currentPage === 'talk' ? (
              <TalkPage vw={vw} />
            ) : currentPage === 'project-detail' && currentProject ? (
              <ProjectDetailPage project={currentProject} vw={vw} isReady={showSubPageContent} externalScrollY={projectDetailVirtualY} />
            ) : currentPage === 'about' ? (
              <AboutPage vw={vw} onProjectClick={handleProjectClick} />
            ) : (
              <PublicationsPage vw={vw} />
            )}
          </div>
        </motion.div>
      </motion.div>
    )}
    </AnimatePresence>

    {/* Custom Cursor */}
    <AnimatePresence>
      {currentPage === 'project-detail' && (
        <motion.div 
          className="fixed pointer-events-auto cursor-none overflow-visible"
          variants={{
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 }
          }}
          initial="initial"
          animate="animate"
          exit="exit"
          whileHover="hover"
          onClick={handleBack}
          style={{ 
            bottom: vw(16),
            left: vw(16),
            width: vw(180),
            height: vw(40),
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            backgroundColor: 'rgba(0,0,0,0)' // Explicit transparent hit area
          }}
        >
          <motion.span 
            className="font-helvetica-bold tracking-widest text-[0.8vw]"
            variants={{
              initial: { rotate: -33 },
              hover: { rotate: 0 }
            }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            BACK
          </motion.span>
          <motion.div
            style={{ marginLeft: vw(16) }}
            variants={{
              initial: { x: 0 },
              hover: { x: vw(-16) }
            }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <ArrowLeft 
              style={{ width: vw(32), height: vw(32) }} 
              strokeWidth={2.5} 
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>

    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center"
      animate={{
        x: mousePos.x,
        y: mousePos.y,
        width: isRewardEarned ? (isClicked ? vw(32) : vw(18)) : (isClicked ? vw(32) : vw(16)),
        height: isRewardEarned ? (isClicked ? vw(32) : vw(18)) : (isClicked ? vw(32) : vw(16)),
        ...(isIdle && !isClicked ? {
          x: [mousePos.x, mousePos.x - 25, mousePos.x + 25, mousePos.x],
          y: [mousePos.y, mousePos.y - 50, mousePos.y, mousePos.y - 50, mousePos.y, mousePos.y - 50, mousePos.y],
        } : {})
      }}
      transition={{
        x: isIdle && !isClicked ? {
          duration: 0.8,
          repeat: Infinity,
          repeatDelay: 6,
          times: [0, 0.33, 0.66, 1],
          ease: "linear"
        } : { type: "spring", damping: 40, stiffness: 800, restDelta: 0.001, mass: 0.5 },
        y: isIdle && !isClicked ? {
          duration: 0.8,
          repeat: Infinity,
          repeatDelay: 6,
          times: [0, 0.16, 0.33, 0.5, 0.66, 0.83, 1],
          ease: ["easeOut", "easeIn", "easeOut", "easeIn", "easeOut", "easeIn"]
        } : { type: "spring", damping: 40, stiffness: 800, restDelta: 0.001, mass: 0.5 },
        width: { duration: 0 },
        height: { duration: 0 }
      }}
      style={{
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      <motion.svg
        viewBox={isRewardEarned && !isClicked ? "0 0 85.13 90.91" : "0 0 32 32"}
        className="w-full h-full overflow-visible"
        initial={false}
      >
        <motion.path
          animate={{
            // Reward path is apple from user SVG or octagon star
            d: isRewardEarned 
              ? (isClicked 
                ? "M16 0 L19.37 7.87 L27.31 4.69 L24.13 12.63 L32 16 L24.13 19.37 L27.31 27.31 L19.37 24.13 L16 32 L12.63 24.13 L4.69 27.31 L7.87 19.37 L0 16 L7.87 12.63 L4.69 4.69 L12.63 7.87 Z"
                : "M61.73,18.01c7,1.1,12.8,4.4,17.3,9.9,4.2,5.2,6.2,11.2,6.1,18-.1,4.8-.7,9.4-2,14-2.8,10.1-7.9,18.9-15.7,26-4.7,4.2-10.3,5.6-16.5,4.7-2.6-.4-5.1-1.2-7.6-1.8-.5-.1-1-.1-1.6,0-1.9.5-3.8,1-5.7,1.5-6.5,1.5-12.5.2-17.8-4-2-1.6-3.7-3.6-5.3-5.5-5-6-8.6-12.7-10.7-20.1-1.2-4-1.9-8.2-2.1-12.4-.2-2.5-.2-5.1.2-7.6,1.1-6.4,4-11.8,8.9-16.1,6.1-5.4,13.4-7.3,21.4-6.8,3,.2,6,.7,8.9,1.4.5.1.6,0,.6-.5,0-1.1-.1-2.2-.4-3.3-1.1-4.4-3.5-7.8-7.4-10q-.8-.5-.4-1.4c.5-1.1,1.1-2.1,1.5-3.2.2-.4.5-.5.9-.3.7.4,1.4.8,2.1,1.3,2.8,1.9,4.9,4.4,6.5,7.4.3.5.4.5.7,0,.5-.8,1.2-1.6,1.9-2.3C49.93,2.41,55.23.21,61.53,0c3.7-.1,7,1,10.4,2.3.4.2.4.4.2.7-1.7,2.6-3.4,5.1-5.8,7.1-4.1,3.3-8.7,5.2-14,5.3-2.4.1-4.7-.3-7-1-.3-.1-.6-.2-.5.3.3,1.3.5,2.7.4,4.1,0,.4.1.4.5.3,3.9-1,7.8-1.5,12.5-1.5.6.1,2.1.2,3.5.4Z")
              : (isClicked 
                ? "M16 0 L19.37 7.87 L27.31 4.69 L24.13 12.63 L32 16 L24.13 19.37 L27.31 27.31 L19.37 24.13 L16 32 L12.63 24.13 L4.69 27.31 L7.87 19.37 L0 16 L7.87 12.63 L4.69 4.69 L12.63 7.87 Z" 
                : "M16 0 L22.12 1.22 L27.31 4.69 L30.78 9.88 L32 16 L30.78 22.12 L27.31 27.31 L22.12 30.78 L16 32 L9.88 30.78 L4.69 27.31 L1.22 22.12 L0 16 L1.22 9.88 L4.69 4.69 L9.88 1.22 Z")
          }}
          fill={cursorColor}
          transition={{ 
            d: { duration: 0 },
            fill: { duration: 0 }
          }}
        />
      </motion.svg>
    </motion.div>

    {/* Reward Notification: Yellow arrow & text following mouse */}
    <AnimatePresence>
      {showRewardNotification && (
        <motion.div
          className="fixed pointer-events-none flex items-center"
          style={{
            left: mousePos.x,
            top: mousePos.y,
            zIndex: 9999,
            gap: vw(8),
            // Keep it in view: if near right edge, shift to left of cursor
            x: mousePos.x > windowWidth * 0.7 ? "-105%" : vw(8),
            y: mousePos.y > (typeof window !== 'undefined' ? window.innerHeight : 810) * 0.8 ? "-110%" : vw(8),
            flexDirection: mousePos.x > windowWidth * 0.7 ? "row-reverse" : "row"
          }}
          initial={{ opacity: 0, scale: 0.5, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.5, rotate: 5 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {/* Yellow Arrow pointing to cursor */}
          <svg 
            width={vw(36)} 
            height={vw(36)} 
            viewBox="0 0 24 24" 
            fill="none"
            style={{
              transform: mousePos.x > windowWidth * 0.7 
                ? (mousePos.y > (typeof window !== 'undefined' ? window.innerHeight : 810) * 0.8 ? "rotate(180deg)" : "rotate(90deg)") 
                : (mousePos.y > (typeof window !== 'undefined' ? window.innerHeight : 810) * 0.8 ? "rotate(270deg)" : "none")
            }}
          >
            <path 
              d="M5 5L19 19M5 5H15M5 5V15" 
              stroke="#FFD700" 
              strokeWidth="3.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
          <div 
            style={{
              fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif",
              fontSize: vw(18),
              fontWeight: "bold",
              color: "#FFD700",
              whiteSpace: "nowrap",
              textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
              letterSpacing: "0.01em"
            }}
          >
            You’ve won yourself an APPLE!
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>

      {/* Decorative elements to match the "dirty" look of the scan */}
      <div className="fixed top-[10vw] left-[20vw] w-[0.1vw] h-[0.1vw] bg-black rounded-full opacity-20" />
      <div className="fixed bottom-[20vw] right-[30vw] w-[0.05vw] h-[0.05vw] bg-black rounded-full opacity-30" />
      <div className="fixed top-[30vw] left-[10vw] w-[0.05vw] h-[0.05vw] bg-black rounded-full opacity-10" />
    </div>
  );
}
