import React from "react";
import { motion } from "motion/react";
import { publications } from "../data";

interface PublicationsPageProps {
  vw: (px: number) => string;
  isReady?: boolean;
}

export const PublicationsPage: React.FC<PublicationsPageProps> = ({ vw, isReady = true }) => {
  return (
    <div className="relative w-full min-h-screen z-50 pointer-events-auto cursor-none bg-transparent">
      <div className="relative w-full h-full pb-[10vw]">
        {/* PublicationTitle.png */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute"
          style={{
            top: vw(97),
            left: vw(32),
            width: vw(1376),
            height: vw(82.5)
          }}
        >
          <img 
            src="/PublicationTitle.png" 
            alt="Publication Title" 
            className="w-full h-full select-none pointer-events-none"
          />
        </motion.div>

        {/* Publication Details List */}
        <div 
          className="absolute pointer-events-none"
          style={{ 
            top: vw(246),
            left: vw(32),
            width: vw(1376)
          }}
        >
          {/* Top Line */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
            className="w-full bg-black"
            style={{ height: vw(1) }}
          />

          {/* Rows and bottom lines */}
          {publications.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.6 + i * 0.05, ease: "easeOut" }}
              className="group relative"
            >
              {/* Hover Background */}
              <div 
                className="absolute inset-0 bg-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-auto cursor-none"
                style={{ top: 0, height: vw(36) }}
              />

              <div 
                className="relative w-full overflow-hidden pointer-events-auto cursor-none px-[vw(2)]"
                style={{ height: vw(36) }}
              >
                {/* Publication Info */}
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
                  {item.info}
                </div>

                {/* Author Info - centered matching App.tsx logic (1084 - 32 = 1052) */}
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
                  {item.author}
                </div>

                {/* Time Info */}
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
                  {item.time}
                </div>
              </div>

              {/* Separator Line */}
              <div 
                className="w-full bg-black"
                style={{ height: vw(1) }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
