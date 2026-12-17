import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  type HTMLMotionProps,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export const EASE_POD = [0.22, 1, 0.36, 1] as const;

export const SPRING_TACTILE = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 26,
};

interface RevealProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  y = 20,
  className = '',
  ...rest
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.04 }}
      transition={{ duration: 0.55, delay, ease: EASE_POD }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

/**
 * Interactive mouse-tracking indigo spotlight wrapper for studio cards.
 */
export const SpotlightCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
  };

  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(117, 101, 245, 0.11), transparent 75%)`;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -4 }}
      transition={SPRING_TACTILE}
      className={`group relative overflow-hidden ${className}`}
    >
      <motion.div
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 inset-x-8 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#7565f5]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
        aria-hidden="true"
      />
      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </motion.div>
  );
};

/**
 * Lightweight ambient wave-ribbon canvas honoring POD Text Suite's cyber wave canvas.
 */
export const PrepressWaveCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let t = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      width = canvas.width = parent ? parent.clientWidth : window.innerWidth;
      height = canvas.height = parent ? parent.clientHeight : 640;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const particles = Array.from({ length: 24 }, (_, i) => ({
      x: ((i * 97) % 100) / 100,
      y: ((i * 53) % 100) / 100,
      r: (i % 3) * 0.6 + 1.1,
      speed: 0.00035 + (i % 4) * 0.00012,
    }));

    const drawBundle = (
      yFrac: number,
      amp: number,
      freq: number,
      phase: number,
      color: string,
      lines: number
    ) => {
      for (let i = 0; i < lines; i++) {
        const offset = (i - lines / 2) * 7;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 18) {
          const s1 = Math.sin(x * freq + t + phase);
          const s2 = Math.sin(x * freq * 0.5 - t * 0.65 + phase * 1.3) * 0.45;
          const y = height * yFrac + offset + (s1 + s2) * (amp + i * 3);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = i === Math.floor(lines / 2) ? 1.8 : 1;
        ctx.stroke();
      }
    };

    const tick = () => {
      t += 0.014;
      ctx.clearRect(0, 0, width, height);

      drawBundle(0.68, 28, 0.0038, 0, 'rgba(117, 101, 245, 0.14)', 5);
      drawBundle(0.45, 34, 0.0044, 1.9, 'rgba(167, 139, 250, 0.14)', 4);

      particles.forEach((p, idx) => {
        p.y -= p.speed;
        if (p.y < -0.05) p.y = 1.05;
        const px = p.x * width + Math.sin(t + idx) * 12;
        const py = p.y * height;
        ctx.fillStyle = idx % 3 === 0 ? 'rgba(139, 92, 246, 0.25)' : 'rgba(107, 124, 245, 0.26)';
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-85"
      aria-hidden="true"
    />
  );
};

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#6c7df7] via-[#7c66f5] to-[#b06df8]"
      aria-hidden="true"
    />
  );
};

export const ScrollUpButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 380);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 10 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.22 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="fixed bottom-5 right-5 z-40 flex h-9 w-9 items-center justify-center rounded-xl bg-[#141416] hover:bg-[#7565f5] text-white shadow-lg shadow-black/20 transition-colors cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

interface CountUpNumberProps {
  value: number;
  decimals?: number;
  suffix?: string;
}

export const CountUpNumber: React.FC<CountUpNumberProps> = ({
  value,
  decimals = 0,
  suffix = '',
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1100;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums font-mono-code">
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
};
