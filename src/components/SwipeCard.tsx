import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
  type Variants,
} from "motion/react";
import type { Horse } from "../data/horses";
import type { Decision } from "../lib/deck";
import { HorseCard } from "./HorseCard";

type SwipeCardProps = {
  horse: Horse;
  onDecide: (decision: Decision) => void;
};

/** How far (px) or how fast (px/s) a drag has to go to count as a decision. */
const DISTANCE_THRESHOLD = 110;
const VELOCITY_THRESHOLD = 550;

/** `custom` is the exit direction: 1 = right (like), -1 = left (nope). */
const variants: Variants = {
  enter: { opacity: 0, scale: 0.94, y: 10 },
  center: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 380, damping: 26 },
  },
  exit: (direction: number) => ({
    x: direction * 520,
    opacity: 0,
    zIndex: 1,
    transition: { duration: 0.32, ease: [0.4, 0, 0.9, 0.6] },
  }),
  exitReduced: { opacity: 0, zIndex: 1, transition: { duration: 0.15 } },
};

export function SwipeCard({ horse, onDecide }: SwipeCardProps) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  // The card tilts as it is dragged, like a page held by one corner.
  const rotate = useTransform(x, [-240, 240], [-16, 16]);
  const likeOpacity = useTransform(x, [24, DISTANCE_THRESHOLD], [0, 1]);
  const nopeOpacity = useTransform(x, [-DISTANCE_THRESHOLD, -24], [1, 0]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const { offset, velocity } = info;
    if (offset.x > DISTANCE_THRESHOLD || velocity.x > VELOCITY_THRESHOLD) {
      onDecide("like");
    } else if (
      offset.x < -DISTANCE_THRESHOLD ||
      velocity.x < -VELOCITY_THRESHOLD
    ) {
      onDecide("nope");
    }
    // Otherwise the drag constraints spring the card back to the middle.
  };

  return (
    <motion.div
      className="relative col-start-1 row-start-1 flex cursor-grab touch-pan-y flex-col select-none active:cursor-grabbing"
      style={{ x, rotate: reduceMotion ? 0 : rotate }}
      variants={variants}
      initial={reduceMotion ? false : "enter"}
      animate="center"
      exit={reduceMotion ? "exitReduced" : "exit"}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
    >
      <HorseCard horse={horse} />

      {/* Stamps that fade in while dragging; decorative only. */}
      <motion.span
        aria-hidden="true"
        style={{ opacity: likeOpacity }}
        className="pointer-events-none absolute top-8 left-6 -rotate-12 rounded-chip border-4 border-blush-500 bg-cream/80 px-3 py-1 font-display text-3xl text-blush-500"
      >
        ÍHAHA!
      </motion.span>
      <motion.span
        aria-hidden="true"
        style={{ opacity: nopeOpacity }}
        className="pointer-events-none absolute top-8 right-6 rotate-12 rounded-chip border-4 border-carrot-500 bg-cream/80 px-3 py-1 font-display text-3xl text-carrot-500"
      >
        PRRR…
      </motion.span>
    </motion.div>
  );
}
