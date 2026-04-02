"use client";

import { useRef, useEffect, useState } from "react";

type ScrollRevealProps = {
  children: React.ReactNode;
  className?: string;
  animation?: string;
  delay?: number;
};

export default function ScrollReveal({
  children,
  className = "",
  animation = "animate-fade-in-up",
  delay,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const delayStyle = delay ? { animationDelay: `${delay}ms` } : undefined;

  return (
    <div
      ref={ref}
      className={`${visible ? animation : "opacity-0"} ${className}`}
      style={delayStyle}
    >
      {children}
    </div>
  );
}
