"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "article";
};

export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const setRef = (node: HTMLElement | null) => {
    ref.current = node;
  };

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const classNameValue = ["reveal", visible ? "reveal-in" : "", className].filter(Boolean).join(" ");
  const style: CSSProperties | undefined = delay ? { transitionDelay: `${delay}ms` } : undefined;

  if (as === "article") {
    return (
      <article ref={setRef} className={classNameValue} style={style}>
        {children}
      </article>
    );
  }

  return (
    <div ref={setRef} className={classNameValue} style={style}>
      {children}
    </div>
  );
}
