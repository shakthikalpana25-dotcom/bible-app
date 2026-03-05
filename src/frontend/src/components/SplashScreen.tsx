import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      // give fade-out time then call onComplete
      setTimeout(onComplete, 900);
    }, 3200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          data-ocid="splash.screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background:
              "linear-gradient(165deg, #2B1B0E 0%, #4A2C0A 40%, #2B1B0E 100%)",
            overflow: "hidden",
          }}
        >
          {/* Parchment texture overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `
                radial-gradient(ellipse at 30% 20%, rgba(201,168,76,0.08) 0%, transparent 60%),
                radial-gradient(ellipse at 70% 80%, rgba(201,168,76,0.06) 0%, transparent 50%)
              `,
              pointerEvents: "none",
            }}
          />

          {/* Stars twinkling in background */}
          {Array.from({ length: 18 }, (_, i) => (
            <motion.div
              // biome-ignore lint/suspicious/noArrayIndexKey: static decorative array
              key={`star-${i}`}
              style={{
                position: "absolute",
                width: i % 3 === 0 ? 3 : 2,
                height: i % 3 === 0 ? 3 : 2,
                borderRadius: "50%",
                background: "#FFD700",
                left: `${8 + ((i * 83) % 84)}%`,
                top: `${5 + ((i * 97) % 88)}%`,
              }}
              animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.3, 0.8] }}
              transition={{
                duration: 1.5 + (i % 4) * 0.5,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.18,
              }}
            />
          ))}

          {/* Cross glow */}
          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: "relative", marginBottom: 32 }}
          >
            {/* Radiant glow behind cross */}
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 40px 15px rgba(201,168,76,0.4)",
                  "0 0 80px 30px rgba(201,168,76,0.7)",
                  "0 0 40px 15px rgba(201,168,76,0.4)",
                ],
              }}
              transition={{
                duration: 2.5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              style={{
                position: "absolute",
                inset: -20,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(201,168,76,0.3) 0%, transparent 70%)",
              }}
            />

            {/* SVG Cross */}
            <svg
              aria-hidden="true"
              viewBox="0 0 80 100"
              width="80"
              height="100"
            >
              {/* Vertical beam */}
              <rect
                x="30"
                y="5"
                width="20"
                height="90"
                rx="4"
                fill="url(#crossGold)"
                stroke="#A07820"
                strokeWidth="1"
              />
              {/* Horizontal beam */}
              <rect
                x="8"
                y="28"
                width="64"
                height="20"
                rx="4"
                fill="url(#crossGold)"
                stroke="#A07820"
                strokeWidth="1"
              />
              {/* Wood grain highlights */}
              <line
                x1="36"
                y1="8"
                x2="37"
                y2="92"
                stroke="rgba(255,220,100,0.3)"
                strokeWidth="2"
              />
              <line
                x1="42"
                y1="8"
                x2="43"
                y2="92"
                stroke="rgba(100,60,0,0.2)"
                strokeWidth="1"
              />
              <defs>
                <linearGradient id="crossGold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#E8C460" />
                  <stop offset="40%" stopColor="#C9A84C" />
                  <stop offset="100%" stopColor="#8B6914" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            style={{ textAlign: "center", padding: "0 24px" }}
          >
            <h1
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: "clamp(2rem, 7vw, 3.2rem)",
                fontWeight: 700,
                color: "#F5ECD7",
                letterSpacing: "0.05em",
                textShadow:
                  "0 2px 20px rgba(201,168,76,0.5), 0 0 40px rgba(201,168,76,0.3)",
                lineHeight: 1.2,
                marginBottom: 8,
              }}
            >
              The Holy Bible
            </h1>

            {/* Ornate divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.0, duration: 0.6 }}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                margin: "12px auto",
              }}
            >
              <div
                style={{
                  height: 1,
                  width: 60,
                  background: "linear-gradient(to right, transparent, #C9A84C)",
                }}
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                width="16"
                height="16"
              >
                <path
                  d="M10 2 L11.5 8 L18 8 L13 12 L15 18 L10 14 L5 18 L7 12 L2 8 L8.5 8 Z"
                  fill="#C9A84C"
                />
              </svg>
              <div
                style={{
                  height: 1,
                  width: 60,
                  background: "linear-gradient(to left, transparent, #C9A84C)",
                }}
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.7 }}
              style={{
                fontFamily: '"Crimson Pro", Georgia, serif',
                fontSize: "clamp(0.95rem, 3vw, 1.15rem)",
                color: "#C9A84C",
                fontStyle: "italic",
                letterSpacing: "0.08em",
              }}
            >
              "A lamp unto my feet"
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              transition={{ delay: 1.5, duration: 0.6 }}
              style={{
                fontFamily: '"Crimson Pro", Georgia, serif',
                fontSize: "0.8rem",
                color: "#C9A84C",
                marginTop: 4,
                letterSpacing: "0.12em",
              }}
            >
              Psalm 119:105 — King James Version
            </motion.p>
          </motion.div>

          {/* Bottom shimmer bar */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 1.6, duration: 0.7 }}
            style={{
              position: "absolute",
              bottom: 40,
              left: "50%",
              transform: "translateX(-50%)",
              width: 120,
              height: 2,
              background:
                "linear-gradient(to right, transparent, #C9A84C, transparent)",
              borderRadius: 2,
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
