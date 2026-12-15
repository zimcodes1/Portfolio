import { motion } from "framer-motion";
import { useMemo } from "react";

interface AnimatedBackgroundProps {
  startAnimation?: boolean;
}

const TOTAL_BARS = 24;
const MAX_REACH = 0.43; // Fades completely before 45% of the section's width
const MAX_HEIGHT_PCT = 35; // 70% of half (50%) of the hero section's height
const MAX_ALPHA = 0.38;

const AnimatedBackground = ({ startAnimation = true }: AnimatedBackgroundProps) => {
  const bars = useMemo(() => {
    const minEdgeDist = 0.5 / TOTAL_BARS;

    return Array.from({ length: TOTAL_BARS }, (_, i) => {
      const centerPos = (i + 0.5) / TOTAL_BARS;
      const edgeDist = Math.min(centerPos, 1 - centerPos);

      if (edgeDist >= MAX_REACH) {
        return { index: i, visible: false, heightPct: 0, alpha: 0, delay: 0 };
      }

      const d = Math.max(0, (edgeDist - minEdgeDist) / (MAX_REACH - minEdgeDist));
      const heightPct = MAX_HEIGHT_PCT * Math.pow(1 - d, 1.35);
      const alpha = MAX_ALPHA * Math.pow(1 - d, 1.5);
      const delay = d * 0.28;

      return {
        index: i,
        visible: alpha > 0.005 && heightPct > 0.5,
        heightPct,
        alpha,
        delay,
      };
    });
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Falling green-gradient bars at the bottom */}
      <div className="absolute inset-0 flex items-end">
        {bars.map((bar) => (
          <div key={bar.index} className="flex-1 h-full flex items-end">
            {bar.visible && (
              <motion.div
                initial={{ y: "-100vh", opacity: 0 }}
                animate={
                  startAnimation
                    ? { y: 0, opacity: 1 }
                    : { y: "-100vh", opacity: 0 }
                }
                transition={{
                  duration: 0.95,
                  delay: bar.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full"
                style={{
                  height: `${bar.heightPct}%`,
                  background: `linear-gradient(to top, rgba(5, 223, 114, ${bar.alpha.toFixed(3)}) 0%, rgba(5, 223, 114, ${(bar.alpha * 0.45).toFixed(3)}) 45%, rgba(5, 223, 114, 0) 100%)`,
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: `
            linear-gradient(rgb(5,223,114) 1px, transparent 1px),
            linear-gradient(90deg, rgb(5,223,114) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
      {/* #05df72 glow orb — top right */}
      <div className="absolute -top-32 -right-32 w-125 h-125 rounded-full blur-[120px] animate-pulse" style={{ background: 'rgba(5,223,114,0.07)', animationDuration: '6s' }} />
      {/* white glow orb — bottom left */}
      <div className="absolute -bottom-40 -left-40 w-105 h-105 rounded-full blur-[100px] animate-pulse" style={{ background: 'rgba(255,255,255,0.04)', animationDuration: '8s', animationDelay: '3s' }} />
    </div>
  );
};

export default AnimatedBackground;
