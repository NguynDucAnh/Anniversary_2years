"use client";

import { useEffect, useRef } from "react";
import styles from "./HeartCursor.module.css";

export function HeartCursor() {
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;
    const cursorElement: HTMLSpanElement = cursor;

    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame: number | null = null;
    let x = 0;
    let y = 0;

    function updateAvailability() {
      cursorElement.dataset.enabled = String(
        pointerQuery.matches && !motionQuery.matches,
      );
    }

    function paintCursor() {
      frame = null;
      cursorElement.style.left = `${x}px`;
      cursorElement.style.top = `${y}px`;
      cursorElement.dataset.visible = "true";
    }

    function handlePointerMove(event: PointerEvent) {
      if (cursorElement.dataset.enabled !== "true") return;
      x = event.clientX;
      y = event.clientY;

      const target = event.target;
      cursorElement.dataset.interactive = String(
        target instanceof Element &&
          Boolean(target.closest("a, button, [role='button']")),
      );

      if (frame === null) frame = requestAnimationFrame(paintCursor);
    }

    function hideCursor() {
      cursorElement.dataset.visible = "false";
    }

    updateAvailability();
    pointerQuery.addEventListener("change", updateAvailability);
    motionQuery.addEventListener("change", updateAvailability);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("blur", hideCursor);
    document.documentElement.addEventListener("mouseleave", hideCursor);

    return () => {
      pointerQuery.removeEventListener("change", updateAvailability);
      motionQuery.removeEventListener("change", updateAvailability);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", hideCursor);
      document.documentElement.removeEventListener("mouseleave", hideCursor);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <span ref={cursorRef} className={styles.cursor} aria-hidden="true">
      <span className={styles.heart}>♥</span>
    </span>
  );
}
