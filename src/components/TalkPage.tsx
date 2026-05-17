import React from "react";
import { motion } from "motion/react";

interface TalkPageProps {
  vw: (px: number) => string;
  isReady?: boolean;
}

const InteractiveLine: React.FC<{ 
  label: string;
  text: string; 
  onClick?: (e: React.MouseEvent) => void;
  vw: (px: number) => string;
}> = ({ label, text, onClick, vw }) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div 
      className="mt-0 cursor-none relative" 
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={(e) => {
        if (onClick) {
          e.stopPropagation();
          onClick(e);
        }
      }}
    >
      {label} <span className="relative inline-block">
        {text}
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: hovered ? "100%" : 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 bg-black"
          style={{ height: "1px", bottom: "1px" }}
        />
      </span>
    </div>
  );
};

export const TalkPage: React.FC<TalkPageProps> = ({ vw, isReady = true }) => {
  const [isOfficialHovered, setIsOfficialHovered] = React.useState(false);
  const [isMaoHovered, setIsMaoHovered] = React.useState(false);
  const [isFangHovered, setIsFangHovered] = React.useState(false);
  const [isHangzhouHovered, setIsHangzhouHovered] = React.useState(false);

  // --- Emoji Physics Logic ---
  interface Particle {
    id: number;
    emoji: string;
    x: number;
    y: number;
    vx: number;
    vy: number;
    rotate: number;
    vr: number;
  }

  const [particles, setParticles] = React.useState<Particle[]>([]);
  const nextId = React.useRef(0);

  const spawnEmoji = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Exact list from prompt
    const emojiPool = "🌎🌍🌏💥🔥🪐🧊🎾🎲💿🧲🔫📒❤️🔥📛♥️🔕🗯️🃏🥸🤖💩👽🦷🐜🐳🍄🫧🍏🧃🎱🦯🗿🪙🪬⚗️🪅🧸🔲🙈🙊🙉";
    const emojiArray = Array.from(emojiPool);
    const randomEmoji = emojiArray[Math.floor(Math.random() * emojiArray.length)];
    
    // Directed upward (±45 degrees from vertical)
    const angle = (-Math.PI / 2) + (Math.random() - 0.5) * (Math.PI / 2);
    const speed = 6 + Math.random() * 12;
    
    const newParticle: Particle = {
      id: nextId.current++,
      emoji: randomEmoji,
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      rotate: Math.random() * 360,
      vr: (Math.random() - 0.5) * 20
    };

    setParticles(prev => [...prev, newParticle]);
  };

  React.useEffect(() => {
    let animationFrameId: number;
    const gravity = 0.5;

    const update = () => {
      setParticles(prev => {
        if (prev.length === 0) return prev;
        
        return prev
          .map(p => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + gravity,
            rotate: p.rotate + p.vr
          }))
          .filter(p => p.y < window.innerHeight + 100 && Math.abs(p.x) < window.innerWidth + 500); 
      });
      animationFrameId = requestAnimationFrame(update);
    };

    animationFrameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);
  // --- End Emoji Physics Logic ---

  const handleEmailTo = (email: string) => {
    window.location.href = `mailto:${email}`;
  };

  const handleOfficialEmailClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent spawning emoji on this action
    const email = "office@flea-market-001.com";
    navigator.clipboard.writeText(email).then(() => {
      window.location.href = `mailto:${email}`;
    }).catch(err => {
      console.error('Could not copy text: ', err);
      window.location.href = `mailto:${email}`;
    });
  };

  const textStyle = {
    fontSize: vw(18),
    lineHeight: 1.2,
    fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif",
    fontWeight: "bold" as const,
    color: "black"
  };

  return (
    <div 
      className="relative w-full min-h-screen z-50 pointer-events-auto cursor-none bg-transparent"
      onClick={spawnEmoji}
    >
      <div className="relative w-full min-h-screen overflow-hidden pb-[10vw]">
        {/* Emoji Particles */}
        {particles.map(p => (
          <div
            key={p.id}
            className="absolute pointer-events-none select-none"
            style={{
              left: p.x,
              top: p.y,
              transform: `translate(-50%, -50%) rotate(${p.rotate}deg)`,
              fontSize: vw(45),
              willChange: "transform"
            }}
          >
            {p.emoji}
          </div>
        ))}
        {/* Official Address Container */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute cursor-none"
          style={{
            top: vw(97),
            left: vw(32),
            width: vw(1376),
            height: vw(149.278)
          }}
          onMouseEnter={() => setIsOfficialHovered(true)}
          onMouseLeave={() => setIsOfficialHovered(false)}
          onClick={handleOfficialEmailClick}
        >
          {/* Official Address Image */}
          <img 
            src="/OfficialAddress.png" 
            alt="Official Address" 
            className="w-full h-full select-none pointer-events-none"
            style={{
              display: 'block'
            }}
          />

          {/* Hover Line */}
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: isOfficialHovered ? "100%" : 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bg-black overflow-hidden"
            style={{
              height: vw(2),
              top: vw(149.278 + 8),
              left: 0
            }}
          />

          {/* Hover Text */}
          <div 
            className="absolute whitespace-nowrap overflow-hidden pointer-events-none"
            style={{
              top: vw(149.278 + 17),
              left: 0,
            }}
          >
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ 
                width: isOfficialHovered ? "auto" : 0,
                opacity: isOfficialHovered ? 1 : 0
              }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="whitespace-nowrap"
              style={textStyle}
            >
              Click to copy our offical email address and get in touch.
            </motion.div>
          </div>
        </motion.div>

        {/* Find Us Sections Titles */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute" 
          style={{ top: vw(409), left: vw(32), ...textStyle }}
        >
          Find Us Backstage
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute" 
          style={{ top: vw(409), left: vw(459), ...textStyle }}
        >
          Find Us Online
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="absolute" 
          style={{ top: vw(409), left: vw(1190), ...textStyle }}
        >
          Find Us Offline
        </motion.div>

        {/* Find Us Contents: M.Jingwen */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 1.5, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute" 
          style={{ 
            top: vw(472), 
            left: vw(32), 
            width: vw(275),
            height: vw(146),
            ...textStyle,
            fontSize: vw(17),
            fontWeight: 500
          }}
          onMouseEnter={() => setIsMaoHovered(true)}
          onMouseLeave={() => setIsMaoHovered(false)}
        >
          {/* Mao Images */}
          <motion.img 
            src="/maomaoball.webp"
            alt="Mao Ball"
            initial={{ opacity: 0, x: vw(-16) }}
            animate={{ opacity: isMaoHovered ? 1 : 0, x: isMaoHovered ? 0 : vw(-16) }}
            transition={{ duration: 0.4 }}
            className="absolute"
            style={{ width: vw(16), height: vw(16), top: 0, left: 0 }}
          />

          <motion.div
            animate={{ x: isMaoHovered ? vw(16) : 0 }}
            transition={{ duration: 0.4 }}
          >
            茅婧雯 M.Jingwen
          </motion.div>
          <InteractiveLine 
            label="E-mail:" 
            text="mjingwen058@gmail.com" 
            onClick={() => handleEmailTo("mjingwen058@gmail.com")} 
            vw={vw} 
          />
          <InteractiveLine 
            label="Tel/Wechat:" 
            text="(+86)13968101788" 
            vw={vw} 
          />
        </motion.div>

        {/* Find Us Contents: FANG Zhenhuang */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 1.5, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute" 
          style={{ 
            top: vw(553), 
            left: vw(32), 
            width: vw(275),
            height: vw(146),
            ...textStyle,
            fontSize: vw(17),
            fontWeight: 500
          }}
          onMouseEnter={() => setIsFangHovered(true)}
          onMouseLeave={() => setIsFangHovered(false)}
        >
          {/* Fang Images */}
          <motion.img 
            src="/fangball.webp"
            alt="Fang Ball"
            initial={{ opacity: 0, x: vw(-16) }}
            animate={{ opacity: isFangHovered ? 1 : 0, x: isFangHovered ? 0 : vw(-16) }}
            transition={{ duration: 0.4 }}
            className="absolute"
            style={{ width: vw(16), height: vw(16), top: 0, left: 0 }}
          />

          <motion.div
            animate={{ x: isFangHovered ? vw(16) : 0 }}
            transition={{ duration: 0.4 }}
          >
            方圳煌 FANG Zhenhuang
          </motion.div>
          <InteractiveLine 
            label="E-mail:" 
            text="egguntailold@gmail.com" 
            onClick={() => handleEmailTo("egguntailold@gmail.com")} 
            vw={vw} 
          />
          <InteractiveLine 
            label="Tel/Wechat:" 
            text="(+86)18906940033" 
            vw={vw} 
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 1.5, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute overflow-hidden" 
          style={{ 
            top: vw(472), 
            left: vw(459), 
            width: vw(266.731),
            height: vw(146),
            ...textStyle, 
            fontSize: vw(17),
            fontWeight: 500
          }}
        >
          Coming Soon ···
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 1.5, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute overflow-visible" 
          style={{ 
            top: vw(472), 
            left: vw(1190), 
            width: vw(218), 
            height: vw(146),
            ...textStyle,
            fontSize: vw(17),
            fontWeight: 500
          }}
          onMouseEnter={() => setIsHangzhouHovered(true)}
          onMouseLeave={() => setIsHangzhouHovered(false)}
        >
          {/* Pin Icon */}
          <motion.img 
            src="/pin.webp"
            alt="Pin"
            initial={{ opacity: 0, x: vw(-16) }}
            animate={{ opacity: isHangzhouHovered ? 1 : 0, x: isHangzhouHovered ? 0 : vw(-16) }}
            transition={{ duration: 0.4 }}
            className="absolute"
            style={{ width: vw(16), height: vw(16), top: 0, left: 0 }}
          />

          <motion.div
            animate={{ x: isHangzhouHovered ? vw(16) : 0 }}
            transition={{ duration: 0.4 }}
          >
            Hangzhou, Zhejiang, China
          </motion.div>
        </motion.div>

        {/* Footer Info: Fixed at 810-height relative position */}
        {/* Copyright Text */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 1.5, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="absolute pointer-events-none z-10"
          style={{ 
            top: vw(810 - 16 - 12), // 810 is design height, -16 suffix, -approx text height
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
        </motion.div>

        {/* Authors Text */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 1.5, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute pointer-events-none z-10"
          style={{ 
            top: vw(810 - 16 - 12),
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
        </motion.div>
      </div>
    </div>
  );
};
