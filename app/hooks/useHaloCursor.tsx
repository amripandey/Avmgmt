"use client"

import { useEffect, RefObject } from "react";

export function useHaloCursor(
    ref: RefObject<HTMLDivElement | null>
): void {
    useEffect(() => {
        // Capability gating
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const finePointer = window.matchMedia(
            "(pointer: fine)"
        ).matches;

        if (reducedMotion || !finePointer) return;

        const el = ref.current;
        if (!el) return;

        let x = 0;
        let y = 0;
        let raf: number | null = null;

        const update = () => {
            el.style.transform =
                `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
            raf = null;
        };

        const onMove = (e: MouseEvent) => {
            x = e.clientX;
            y = e.clientY;

            if (raf === null) {
                raf = requestAnimationFrame(update);
            }
        };

        window.addEventListener("mousemove", onMove, { passive: true });

        return () => {
            window.removeEventListener("mousemove", onMove);
            if (raf !== null) cancelAnimationFrame(raf);
        };
    }, [ref]);
}
