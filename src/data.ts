export interface Project {
  id: string;
  CNname: string;
  ENname: string;
  Author: string[];
  Time: string;
  Description: string;
  Introduction: string;
  Types: string[];
  MediaTags: string[];
  HeroImage: string;    // Works with depth maps or special hero displays
  HeroImageDep: string;
  HeroImage2D: string;  // Standard 2D hero image
  Images: {
    url: string;
    caption: string;
  }[];
  Videos: string[];     // Streaming embed codes
  Links: {
    label: string;
    url: string;
  }[];
}

export interface Publication {
  info: string;
  author: string;
  time: string;
}

export const projects: Project[] = [
  {
    id: "project-16",
    CNname: "自以为是无限果壳之王",
    ENname: "Count Myself a King of Infinite Nutshell",
    Author: ["方圳煌 FANG Zhenhuang"],
    Time: "2025.12-",
    Description: "“自以为是无限果壳之王”是作者一条创作路径的一次实验，其前身是作品“指向地球”（Point to Earth）。作品灵感源自爱因斯坦的相对论中时间锥模型。以多次哲思概念的转译与叙事，通过训练AI生成图像、影像和声音，进行了AIGC影像、实时交互、装置、文本等创作实验，思考生成艺术作为一种系统运行逻辑如何探索宇宙未知和人类命运。",
    Introduction: `I could be bounded in a nutshell and count myself a king of infinite space."
Hamlet. Act II. --- William Shakespeare
苹果之所以坠落，是因为它的未来指向地球。
占卜、巫术、命理等等一直以超脱时间的视角观测预知个人的命运。身为旁观者，你比土壤更提前知晓苹果的着地；身为当局者，你无法像观测苹果那样知晓陨星已经出发。每个事件，每个瞬间都可以看做是一个“时间锥”。
随着每一颗苹果的掉落，掉进时间锥的指向，进入每个时刻之间的可能与命运：结局比我们更先抵达，就仿佛无时无刻都隐藏着一颗正在掉落的苹果。它存在于坠落原点的未来，也存在于光年外时间锥里的过去。`,
    Types: ["概念艺术｜Concept Art", "沉浸式体验｜Immersive Experience", "投影｜Mapping", "生成艺术｜Generative Art", "交互装置｜Interactive Installation"],
    MediaTags: ["空间叙事｜Spatial Narrative", "艺术写作｜Art Writing", "音画｜Audio-Visual", "创意程序｜Creative Coding", "生成式人工智能｜AIGC", "实时渲染｜Real-time Rendering"],
    HeroImage: "/Heroimage/nutshell.webp",
    HeroImageDep: "/Heroimage/nutshelldep.webp",
    HeroImage2D: "/Heroimage/nutshell.webp",
    Images: [
      { url: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/16-Nutshell/1.png", caption: "概念图1" },
    ],
    Videos: [
      "<iframe src='...' />"
    ],
    Links: [
      { label: "Documentation", url: "https://example.com/doc" }
    ]
  },
  {
    id: "project-15",
    CNname: "kARToke",
    ENname: "kARToke: TANK club",
    Author: ["方圳煌 FANG Zhenhuang", "茅婧雯 M.Jingwen"],
    Time: "2025.12-2026.01",
    Description: `作品旨在打破人们对虚拟与真实的固有认知，消解舞台与生活的二元边界，探讨数字时代下个体表达、集体狂欢与虚拟共生的深层关系。作品以儿童视角回归人类创造的“游戏本能”。
12月31号，我们于上海油罐艺术中心U罐-kARToke TANK CLUB再现AI数字人导师—奇迹 & VOC-E & Zeeta，邀请大家一起享受k歌狂欢、音乐美食，犒劳2025的自己，共同迎接2026的钟声。
作品围绕“15分钟定律”在当下的游戏化变型，传递对注意力经济的轻盈反思和时代性调侃，并将其延伸至短视频时代的大众狂欢语境——请注意：虚拟与现实的界限。`,
    Introduction: "12月31日拥抱狂欢，节奏，爱与新年，和我们一起跨过2025跳进2026",
    Types: ["特定场域项目｜Site-specific Project", "艺术节｜Festival Project", "交互装置｜Interactive Installation", "沉浸式体验｜Immersive Experience"],
    MediaTags: ["空间叙事｜Spatial Narrative", "非传统空间 Alternative Space", "公众互动设计 Audience Engagement", "音画｜Audio-Visual", "创意程序｜Creative Coding", "生成式人工智能｜AIGC", "实时渲染｜Real-time Rendering"],
    HeroImage: "/Heroimage/kartoke.webp",
    HeroImageDep: "/Heroimage/kartokedep.webp",
    HeroImage2D: "/Heroimage/kartoke.webp",
    Images: [
      { url: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/15-kARToke/1.png", caption: "展览活动海报" },
    ],
    Videos: [
      "<iframe src='...' />"
    ],
    Links: [
      { label: "Documentation", url: "https://example.com/doc" }
    ]
  },
  {
    id: "project-14",
    CNname: "Fishidex",
    ENname: "Fishidex: VR Application",
    Author: ["方圳煌 FANG Zhenhuang", "茅婧雯 M.Jingwen", "AquaRium团队"],
    Time: "2025.10-2026.01",
    Description: `Fishidex是路亚钓爱好者的作钓记录平台。
应用致力于将AR与路亚钓运动融合，使其为一种数字化、个性化的创新生活方式，让每一次抛竿收杆都成为有价值的情绪出口与文化表达。在这里，每一条鱼都值得被记录和炫耀！
应用核心功能围绕路亚钓的完整体验设计：通过智能化的渔获记录与图鉴，珍藏每一条鱼的故事；同时，构建高黏性的社群空间，满足用户在钓后欣赏、分享、寻求文化认同的需求。
不论是经验丰富，还是刚刚解锁路亚乐趣的用户，平台都能提供清晰、有趣的指引和交流空间。应用积极倡导绿色路亚精神，陪伴用户将这份热爱活成一种独特的生活哲学，让路亚不止于水边，更成为一种可以被珍藏、分享和持续探索的新空间体验。
Fishidex荣获了“Spatial Joy 2025 Rokid全球AR&AI开发大赛”AR赛道铜奖。`,
    Introduction: "",
    Types: ["视觉传达设计｜Communication Design", "插画｜Illustration", "短片｜Video"],
    MediaTags: ["扩展现实｜XR", "数据集 Dataset", "算法｜Algorithm & Code", "模型｜3D Mesh", "矢量图｜Vector", "视觉识别系统｜Visual Identity System", "计算机图形｜CG", "实时渲染｜Real-time Rendering"],
    HeroImage: "/Heroimage/fishidex.webp",
    HeroImageDep: "/Heroimage/fishidexdep.webp",
    HeroImage2D: "/Heroimage/fishidex.webp",
    Images: [
      { url: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/14-Fishidex/1.png", caption: "路演现场海报" },
    ],
    Videos: [
      "<iframe src='...' />"
    ],
    Links: [
      { label: "Documentation", url: "https://example.com/doc" }
    ]
  },
  {
    id: "project-13",
    CNname: "卡拉艺术OK",
    ENname: "kARToke: Tank Art Festival",
    Author: ["茅婧雯 M.Jingwen", "方圳煌 FANG Zhenhuang", "团队"],
    Time: "2025.07-2025.10",
    Description: "",
    Introduction: `在当代都市语境中，“KTV”早已超越了单纯的声乐娱乐场所，演变为了一个承载着大众集体记忆、社交仪式与情感宣泄的“社会容器”。无论时代如何更迭，它始终是我们在现实缝隙中寻找身份认同与群体归属的异托邦。
今年十月，我们将入侵上海油罐艺术中心，将其重构为一家仅存在七天的限时概念KTV——kartoke1号厅。
这不是一次简单的娱乐消费升级，而是一场基于声音采集与虚拟现实实况渲染的社会学实验。我们试图剥离KTV原有的商业消费逻辑，将其转化为一个由群体主动共创的交互艺术现场。在这里，消费主义的被动体验将被终结，取而代之的是一场关于观看与被观看、虚拟与现实、控制与失控的集体游牧。`,
    Types: ["群展｜Group Exhibition", "特定场域项目｜Site-specific Project", "艺术节｜Festival Project", "工作坊｜Workshop", "概念艺术｜Concept Art", "交互装置｜Interactive Installation", "沉浸式体验｜Immersive Experience", "行为艺术｜Performance Art"],
    MediaTags: ["空间叙事｜Spatial Narrative", "非传统空间 Alternative Space", "视觉识别系统｜Visual Identity System", "公众互动设计 Audience Engagement", "音画｜Audio-Visual", "实时渲染｜Real-time Rendering", "生成式人工智能｜AIGC"],
    HeroImage: "/Heroimage/karaoke.webp",
    HeroImageDep: "/Heroimage/karaokedep.webp",
    HeroImage2D: "/Heroimage/karaoke.webp",
    Images: [
      { url: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/13-karaoke/1.png", caption: "展览活动海报" },
    ],
    Videos: [
      "<iframe src='...' />"
    ],
    Links: [
      { label: "Documentation", url: "https://example.com/doc" }
    ]
  },
  {
    id: "project-12",
    CNname: "朴直向阳——莫朴先生诞辰110周年艺术与文献展",
    ENname: "Documentary Exhibition of Mo Pu",
    Author: ["茅婧雯 M.Jingwen"],
    Time: "2025.07-2025.11",
    Description: "",
    Introduction: "8月12日，由中共浙江省委宣传部、浙江省文化广电和旅游厅、中国美术学院指导，浙江美术馆主办的“朴直向阳——莫朴先生诞辰110周年艺术与文献展”在浙江美术馆启幕，三大展厅、四个板块共计3281件（其中画作255件、书法2件、上海国难宣传团资料1821件）展品及文献，在声景营造、幻灯播映、数字人生成等当代策展路径的同塑下，鲜活勾勒出莫朴一生逐光的生命痕迹。丰硕的文献资料和充沛的视觉图像在信息时代的加持下，向大众系统呈现出20世纪中国美术虽跌宕却辉煌的艺术馈赠，共塑文化力量触动人心的最佳现场。",
    Types: ["个展｜Solo Exhibition", "交互装置｜Interactive Installation"],
    MediaTags: ["白盒子空间｜White Cube", "算法｜Algorithm & Code", "数据集 Dataset", "展陈设计｜Exhibition Design", "公众互动设计 Audience Engagement", "生成式人工智能｜AIGC"],
    HeroImage: "/Heroimage/mopu.webp",
    HeroImageDep: "/Heroimage/mopudep.webp",
    HeroImage2D: "/Heroimage/mopu.webp",
    Images: [
      { url: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/12-Mopu/1.png", caption: "展览现场 图源/版权：茅婧雯 M.Jingwen" },
    ],
    Videos: [
      "<iframe src='...' />"
    ],
    Links: [
      { label: "Documentation", url: "https://example.com/doc" }
    ]
  },
  {
    id: "project-11",
    CNname: "姝然新身-香港",
    ENname: "She Unbinds, Hongkong",
    Author: ["方圳煌 Fangzhenhuang", "茅婧雯 M.Jingwen", "团队"],
    Time: "2025.07-",
    Description: "本项目为「SheUnbinds｜姝然新身亚洲慈善基金」提供品牌视觉识别系统设计，以及官方网站的全栈式设计和搭建。",
    Introduction: `「SheUnbinds｜姝然新身亚洲慈善基金」是一个非营利组织，致力于关注隐形现实——先天性女性生殖道畸形（CAFRT）患者所面临的系统性忽视问题，其中涵盖影响全球近百万女性的MRKH综合征（阴道与子宫先天性缺失或发育不全）。
秉持这一使命，我们融合医疗创新与社会支持，陪伴女性经历私密身体的重建与全面疗愈——培育其完整性、自主权与生命满足感。
通过打破围绕这些病症的医疗、社会与文化禁忌，我们致力于确保平等获取医疗资源的权利，并捍卫身体自主权、性尊严与性愉悦作为基本人权。`,
    Types: ["网页设计｜Web Design", "公共教育｜Public Program", "视觉传达设计｜Communication Design"],
    MediaTags: ["视觉识别系统｜Visual Identity System", "网页｜Web", "超文本标记语言｜HTML"],
    HeroImage: "/Heroimage/sheunbinds.webp",
    HeroImageDep: "/Heroimage/sheunbindsdep.webp",
    HeroImage2D: "/Heroimage/sheunbinds.webp",
    Images: [
      { url: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/11-SheUnbinds/1.png", caption: "网页画面截图" },
    ],
    Videos: [
      "<iframe src='...' />"
    ],
    Links: [
      { label: "Documentation", url: "https://example.com/doc" }
    ]
  },
  {
    id: "project-10",
    CNname: "生命的工业形态",
    ENname: "The Manufactured Edition of Life",
    Author: ["茅婧雯 M.Jingwen"],
    Time: "2025.05-2025.07",
    Description: "作品《生命的工业形态》以未来废墟为背景，探讨了生命的参数化特征。该创作植根于深层生态学理论，通过人工生命体“COLA”对人类傲慢态度提出质疑。融合珊瑚演化生成式AI伪纪录片、线虫生物模拟虚拟实验（BAAIWorm）以及沉浸式空间声景（接触式麦克风与水下录音技术），从视觉与听觉维度批判了生物技术干预的伦理边界与异化现象。",
    Introduction: "",
    Types: ["虚拟展览｜Virtual Exhibition", "概念艺术｜Concept Art", "交互装置｜Interactive Installation", "短片｜Video"],
    MediaTags: ["模型｜3D Mesh", "视频｜Video", "音频｜Audio", "生成式人工智能｜AIGC", "实时渲染｜Real-time Rendering"],
    HeroImage: "/Heroimage/manufacture.webp",
    HeroImageDep: "/Heroimage/manufacturedep.webp",
    HeroImage2D: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/10-Manufacture/head.png",
    Images: [
      { url: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/10-Manufacture/1.png", caption: "静帧画面" },
    ],
    Videos: [
      "<iframe src='...' />"
    ],
    Links: [
      { label: "Documentation", url: "https://example.com/doc" }
    ]
  },
  {
    id: "project-9",
    CNname: "他何时停止歌唱",
    ENname: "When Did He Stop Singing",
    Author: ["茅婧雯 M.Jingwen"],
    Time: "2025.03-2025.04",
    Description: `《他何时停止歌唱》是一场关于“真实与虚拟边界”的沉浸式空间实验。
在深度媒介化的今天，“眼见为实”正在被技术景观所消解。
本作以一场虚构的“正在进行中”的歌手选拔直播为外壳，将一个全玻璃教室改造为演播室（Sandbox）。
通过精心设计的“骗术”流程、克隆人般的工作人员、数字智能体（Agent）选手以及大面积的绿幕空间，
作品模糊了观察者与参与者、物理在场与数字虚拟之间的界限。
最终，当观众在出口处面对标注着“第13号选手”的巨大镜子时，凝视的权力被反转，观众自身成为了这场庞大虚拟奇观的一部分。`,
    Introduction: "",
    Types: ["特定场域项目｜Site-specific Project", "装置｜Installation", "沉浸式体验｜Immersive Experience", "行为艺术｜Performance Art", "投影｜Mapping"],
    MediaTags: ["空间叙事｜Spatial Narrative", "视频｜Video", "生成式人工智能｜AIGC",],
    HeroImage: "/Heroimage/whendidhestopsinging.webp",
    HeroImageDep: "/Heroimage/whendidhestopsingingdep.webp",
    HeroImage2D: "/Heroimage/whendidhestopsinging.webp",
    Images: [
      { url: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/9-WhenStopSing/1.png", caption: "海报1" },
      { url: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/9-WhenStopSing/2.png", caption: "海报2" }
    ],
    Videos: [
      "<iframe src='...' />"
    ],
    Links: [
      { label: "Documentation", url: "https://example.com/doc" }
    ]
  },
  {
    id: "project-8",
    CNname: "蜗牛人-2",
    ENname: "Snail-being 2",
    Author: ["茅婧雯 M.Jingwen"],
    Time: "2024.06",
    Description: "",
    Introduction: `热 
下午两点零五的太阳
没有痕迹的蜗牛
潮湿的草地
晕晕的黄色
这是对鑫的一段描述作品灵感来自于一次朋友间的互相描述的游戏。图像与界面，作为一种很直观的传播媒介，在这场游戏中，再一次打动了我。将对人的感受重新以色彩，图案，空间，的方式组合关系表达出来。在表达方式上，利用碎片化的形式，弱化完整形态，将三维立体扁平化。参考快速的3d扫描效果，进行实验。结合喷漆材料的效果，利用遮罩、距离、直径等方面，玩转边缘线和形状空间的碰撞。
本作品属于“蜗牛人”系列（Snail-being Series）。`,
    Types: ["美术｜Fine Art", "概念艺术｜Concept Art"],
    MediaTags: ["布面｜Canvas","绘画｜Painting","综合材料｜Mixed Media"],
    HeroImage: "/Heroimage/snailbeing2.webp",
    HeroImageDep: "/Heroimage/snailbeing2dep.webp",
    HeroImage2D: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/8-Snail2/head.png",
    Images: [
      { url: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/8-Snail2/1.png", caption: "图源/版权：茅婧雯 M.Jingwen" },
    ],
    Videos: [
      "<iframe src='...' />"
    ],
    Links: [
      { label: "Documentation", url: "https://example.com/doc" }
    ]
  },
  {
    id: "project-7",
    CNname: "蜗牛人-1",
    ENname: "Snail-being 1",
    Author: ["茅婧雯 M.Jingwen"],
    Time: "2024.05",
    Description: "",
    Introduction: `热 
下午两点零五的太阳
没有痕迹的蜗牛
潮湿的草地
晕晕的黄色
这是对鑫的一段描述作品灵感来自于一次朋友间的互相描述的游戏。图像与界面，作为一种很直观的传播媒介，在这场游戏中，再一次打动了我。将对人的感受重新以色彩，图案，空间，的方式组合关系表达出来。在表达方式上，利用碎片化的形式，弱化完整形态，将三维立体扁平化。参考快速的3d扫描效果，进行实验。结合喷漆材料的效果，利用遮罩、距离、直径等方面，玩转边缘线和形状空间的碰撞。
本作品属于“蜗牛人”系列（Snail-being Series）。`,
    Types: ["美术｜Fine Art", "概念艺术｜Concept Art"],
    MediaTags: ["布面｜Canvas","绘画｜Painting","综合材料｜Mixed Media"],
    HeroImage: "/Heroimage/snailbeing1.webp",
    HeroImageDep: "/Heroimage/snailbeing1dep.webp",
    HeroImage2D: "/Heroimage/snailbeing1.webp",
    Images: [
      { url: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/7-Snail1/1.png", caption: "图源/版权：茅婧雯 M.Jingwen" },
    ],
    Videos: [
      "<iframe src='...' />"
    ],
    Links: [
      { label: "Documentation", url: "https://example.com/doc" }
    ]
  },
  {
    id: "project-6",
    CNname: "Zo0M",
    ENname: "Zo0M Flash Show",
    Author: ["茅婧雯 M.Jingwen"],
    Time: "2024.05-2024.06",
    Description: "",
    Introduction: `zoo+room=ZoOM——我们是ZoOM。
“zoom”有着快速移动、聚焦变焦之意。
我们以此为行动准则，在特定空间内快速创造而后离开。
我们是五个完全不同的个体，却相聚于此。五种十八年，五层人生的初步积淀在此碰撞交融，我们收获了理解与包容，共性与差异；日复一日的接触和交流之中，我们获取源源不断的创作灵感。
当今世界需要多少设计师？又需要多少艺术家？在这个以“培养设计师”为目的的学院里，我们产生了在未来艺术家与设计师两重身份的矛盾自觉。于是我们为自己寻找一片自留地，主观地将这种行为视作21C美术学院内的占屋运动，寻找被遗忘的空间资源，置身于此进行空间的设计利用和个人创作。
我们计算了至今存在过的活动空间的使用时长，有趣的是，每到第十九天，ZoOM便会寻找下一个空间。于是我们计划以十九天为一个周期，在不同的特定空间进行即兴创作，策划展览。本次快闪展将是ZoOM的第一次尝试。`,
    Types: ["群展｜Group Exhibition", "特定场域项目｜Site-specific Project", "装置｜Installation", "行为艺术｜Performance Art"],
    MediaTags: ["非传统空间 Alternative Space", "空间叙事｜Spatial Narrative"],
    HeroImage: "/Heroimage/zoom.webp",
    HeroImageDep: "/Heroimage/zoomdep.webp",
    HeroImage2D: "/Heroimage/zoom.webp",
    Images: [
      { url: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/6-Zoom/1.png", caption: "「Zo0M快闪展」海报 制作/版权：茅婧雯 M.Jingwen" },
    ],
    Videos: [
      "<iframe src='...' />"
    ],
    Links: [
      { label: "Documentation", url: "https://example.com/doc" }
    ]
  },
  {
    id: "project-5",
    CNname: "温度放映：关于气候",
    ENname: "Heat Film: The Movie About Climate Change",
    Author: ["方圳煌 FANG Zhenhuang"],
    Time: "2024.03-2024.04",
    Description: "画中放映厅的幕布采用的是热敏液晶膜。表演者用不同的温度放映电影。一把热风枪就是一台放映机，热量在底片上蔓延，一如气候变化映射于幕布。这是作者第一次展开自己的创作叙事探究，用该作品探讨何为“真实”、何为“媒介异化”，用作品展现对“具身感知和即时性”（作品的过程导向性）的认可以及对“‘数字’工具的作品结果导向性”（对过程的泯灭，对劳动和媒介的异化）的批判和否认，并创作了视觉、交互、装置、剧场、实时演出、文本等内容。",
    Introduction: `我们可以感知温度和气候，但无法目睹它们的形状。
作者打造了一个温度放映厅，带大家看见“看不见”（Visible the Invisible）的温度。
作品将被分为三个章节来呈现这场独特的“温度电影”：日出温度、彩色幽灵、流星轨迹。
祝您观影愉快——`,
    Types: ["放映会｜Screening", "生成艺术｜Generative Art", "概念艺术｜Concept Art", "装置｜Installation", "沉浸式体验｜Immersive Experience"],
    MediaTags: ["音画｜Audio-Visual","综合材料｜Mixed Media","空间叙事｜Spatial Narrative","展陈设计｜Exhibition Design"],
    HeroImage: "/Heroimage/heatfilm.webp",
    HeroImageDep: "/Heroimage/heatfilmdep.webp",
    HeroImage2D: "/Heroimage/heatfilm.webp",
    Images: [
      { url: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/5-HeatFilm/1.png", caption: "「温度放映：关于气候」海报 制作/版权：方圳煌 FANG Zhenhuang" },
    ],
    Videos: [
      "<iframe src='...' />"
    ],
    Links: [
      { label: "Documentation", url: "https://example.com/doc" }
    ]
  },
  {
    id: "project-4",
    CNname: "萨克鼠：万物起原",
    ENname: "Sax Rat: The Prototype of Everything",
    Author: ["方圳煌 FANG Zhenhuang"],
    Time: "2023.04-",
    Description: "“萨克鼠：万物起源”是作者一条创作路径上的一件概念作品，其前身是“原型与变型：示物以居”(Exhibit to Learn)。",
    Introduction: `萨克鼠与除它本身之外的变量是宇宙万物的一体两面：萨克鼠是“万物同源”，变量是其“千变万化”；变量之于萨克鼠是“生生而日新”，萨克鼠之于变量则是“万变不离宗”。在这里，抑或不在这里，宇宙万物仅用萨克鼠就可以代表，万物万事被表现的同时又是它的变量。
萨克鼠究竟是什么，是由其创作主体决定的。马克思提到过：使最劣的建筑师比最灵巧的蜜蜂更优秀的，是建筑师在用蜂蜡建筑蜂房之前就已经在脑中构成了它。`,
    Types: ["众包艺术｜Crowdsourced Art", "生成艺术｜Generative Art", "概念艺术｜Concept Art"],
    MediaTags: ["非传统空间 Alternative Space", "创意程序｜Creative Coding", "公众互动设计 Audience Engagement"],
    HeroImage: "/Heroimage/saxrat.webp",
    HeroImageDep: "/Heroimage/saxratdep.webp",
    HeroImage2D: "/Heroimage/saxrat.webp",
    Images: [
      { url: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/4-SaxRat/1.png", caption: "萨克鼠在黑板" },
    ],
    Videos: [
      "<iframe src='...' />"
    ],
    Links: [
      { label: "Documentation", url: "https://example.com/doc" }
    ]
  },
  {
    id: "project-3",
    CNname: "示物以居",
    ENname: "Exhibit to Learn",
    Author: ["方圳煌 FANG Zhenhuang"],
    Time: "2022.10-2023.01",
    Description: "展具是器具的一种，但与其它器具的最大区别在于展具并非直接展现自身的主体，而是通过有效和有趣地展现“他者”获得主体性。从介质上看，小到一颗钉，大到一座山，万物都可以成为展具，但从主体性看，大部分展具都是工具性的，即仅仅作为不相关或弱相关的展陈界面，而并非在“化被动为主动”的过程中，与被展示物在观念上相呼应的内容主体。究其本质，是“人”赋予了万物可“展”的功用，从人出发，我们将展具的边界定义为三个层次：“目见：人通介而以眼观之”；“物示：示物之主客、辨其原异”；“具变：具之型易”。三者中以“目见”为原点，从主体的观法变化和主客转化切入展具设计，进而展开“物示”中“展”与“被展”的辨证，以及“具变”中展具与人、事、物、场的相对关系。我们以三者的交互推导作为展具本体的扩延逻辑，进而引发多样性、连续性和无限性的设计推导，实践“由物及我，感同身受”的方法。 ",
    Introduction: "",
    Types: ["展具设计｜Exhibition Fixture Design", "特定场域项目｜Site-specific Project", "概念艺术｜Concept Art"],
    MediaTags: ["出版物 ｜Publication", "空间叙事｜Spatial Narrative", "展陈设计｜Exhibition Design", "公众互动设计 Audience Engagement", "艺术写作｜Art Writing"],
    HeroImage: "/Heroimage/exhibittolearn.webp",
    HeroImageDep: "/Heroimage/exhibittolearndep.webp",
    HeroImage2D: "/Heroimage/exhibittolearn.webp",
    Images: [
      { url: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/3-ExhibittoLearn/1.png", caption: "「大树展架」渲染图" },
      { url: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/3-ExhibittoLearn/2.gif", caption: "「零度写作」-文本推导" },
      { url: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/3-ExhibittoLearn/3.gif", caption: "设计内容预览" },
      { url: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/3-ExhibittoLearn/4.gif", caption: "渲染图预览" }
    ],
    Videos: [
      "<iframe src='...' />"
    ],
    Links: [
      { label: "Documentation", url: "https://example.com/doc" }
    ]
  },
  {
    id: "project-2",
    CNname: "雕像：雕像",
    ENname: "Sculpture: Sculpture",
    Author: ["方圳煌 FANG Zhenhuang"],
    Time: "2022.04-2022.05",
    Description: "由公园雕像展开的联想，结合与其相关的具象或抽象运动、动词，用家乡地图的形式呈现；尝试建立人事物场与运动、回忆之间的关系，在具象和抽象之间抽离、理解、并再现所处的生活里、世界上的，图像性的时间运动。",
    Introduction: "",
    Types: ["美术｜Fine Art", "动画｜Animation"],
    MediaTags: ["纸本｜Paper", "综合材料｜Mixed Media", "视频｜Video Files"],
    HeroImage: "/Heroimage/sculpture.webp",
    HeroImageDep: "/Heroimage/sculpturedep.webp",
    HeroImage2D: "/Heroimage/sculpture.webp",
    Images: [
      { url: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/2-Sculpture/1.png", caption: "图源/版权：方圳煌 FANG Zhenhuang" },
    ],
    Videos: [
      "<iframe src='...' />"
    ],
    Links: [
      { label: "Documentation", url: "https://example.com/doc" }
    ]
  },
  {
    id: "project-1",
    CNname: "万有引力",
    ENname: "Universal Gravitation",
    Author: ["方圳煌 FANG Zhenhuang"],
    Time: "2022.03-2022.04",
    Description: `手术台上的器具，橱窗内的商品，自然里的造物。
镇静的姿态，秩序地重复，形象的混乱。
作者让物体按照一定秩序摆放为一种镇静的姿态，利用构图产生的冲突加强混乱的形象，再通过本能的组织形式将画面中每一样物与景的综合联系、影响直接剖解，再现在不断观察的过程中物与空间的纯粹形式关系。`,
    Introduction: "",
    Types: ["美术｜Fine Art", "概念艺术｜Concept Art"],
    MediaTags: ["纸本｜Paper", "绘画｜Painting"],
    HeroImage: "/Heroimage/gravity.webp",
    HeroImageDep: "/Heroimage/gravitydep.webp",
    HeroImage2D: "/Heroimage/gravity.webp",
    Images: [
      { url: "https://flea-market-001-1401308004.cos.ap-guangzhou.myqcloud.com/FleaMarket-001-WebCOS/AllWorks/1-Gravity/1.png", caption: "图源/版权：方圳煌 FANG Zhenhuang" },
    ],
    Videos: [
      "<iframe src='...' />"
    ],
    Links: [
      { label: "Documentation", url: "https://example.com/doc" }
    ]
  },
];

export const publications: Publication[] = [
  { info: "Something great is approaching.", author: "Office", time: "2026.05.01" },
  { info: "··· ···", author: "···", time: "···" },
  { info: "··· ···", author: "···", time: "···" },
  { info: "··· ···", author: "···", time: "···" },
  { info: "··· ···", author: "···", time: "···" },
  { info: "··· ···", author: "···", time: "···" },
  { info: "··· ···", author: "···", time: "···" },
];
