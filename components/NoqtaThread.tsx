"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

export default function NoqtaThread({ progress }: { progress: MotionValue<number> }) {
  const reveal = useTransform(progress, [0, 1], [0, 1]);
  const smileReveal = useTransform(progress, [0.76, 1], [0, 1]);
  const x = useTransform(
    progress,
    [0, 0.14, 0.3, 0.46, 0.62, 0.74, 0.84, 0.92, 1],
    [70, 190, 450, 690, 850, 970, 1120, 1260, 1410]
  );
  const y = useTransform(
    progress,
    [0, 0.14, 0.3, 0.46, 0.62, 0.74, 0.84, 0.92, 1],
    [690, 600, 680, 470, 570, 650, 560, 630, 560]
  );
  const ringOpacity = useTransform(progress, [0, 0.04, 0.14, 0.86, 0.96, 1], [0.9, 1, 0.48, 0.48, 1, 0.9]);
  const dotRadius = useTransform(progress, [0, 0.72, 0.88, 1], [7, 7, 10, 7]);

  return (
    <motion.svg
      className="noqta-thread"
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.path
        d="M 70 690 C 190 600 300 790 450 680 S 690 470 850 570 C 970 650 1040 650 1120 560 Q 1260 700 1410 560"
        className="noqta-thread-main"
        style={{ pathLength: reveal }}
      />
      <motion.path
        d="M 1120 560 Q 1260 700 1410 560"
        className="noqta-thread-smile"
        style={{ pathLength: smileReveal }}
      />
      <motion.circle
        cx={x}
        cy={y}
        r="22"
        className="noqta-thread-halo"
        style={{ opacity: ringOpacity }}
      />
      <motion.circle
        cx={x}
        cy={y}
        r={dotRadius}
        className="noqta-thread-dot"
      />
    </motion.svg>
  );
}
