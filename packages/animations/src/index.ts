import type { Transition, Variants } from "framer-motion";

export type MotionPreset = {
  variants: Variants;
  transition: Transition;
};

export const fadeUpPreset: MotionPreset = {
  variants: {
    initial: { opacity: 0, y: 8 },
    enter: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -6 },
  },
  transition: {
    duration: 0.28,
    ease: [0.2, 0.8, 0.2, 1],
  },
};

export const staggerChildren = (delay = 0.035): Transition => ({
  staggerChildren: delay,
});

export const withReducedMotion = <T extends MotionPreset>(
  preset: T,
  reducedMotion: boolean,
): T => {
  if (!reducedMotion) {
    return preset;
  }

  return {
    ...preset,
    transition: {
      ...preset.transition,
      duration: 0.001,
    },
  };
};
