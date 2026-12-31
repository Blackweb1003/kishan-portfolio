"use client";

import { useEffect } from "react";

export function ActiveSection() {
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>("[data-section-nav]");
    const header = nav?.closest("header");
    if (!nav || !header) return;

    const sections = Array.from(nav.querySelectorAll("a"), (link) => ({
      link,
      section: document.getElementById(link.hash.slice(1)),
    })).reverse();

    let frame = 0;
    let current: HTMLAnchorElement | undefined;

    const update = () => {
      frame = 0;
      const viewport = document.documentElement;
      const nearBottom = window.scrollY + viewport.clientHeight >= viewport.scrollHeight - 2;
      const readingLine = header.getBoundingClientRect().bottom + 20;
      const next = nearBottom ? sections[0]?.link : sections.find(
        ({ section }) => section && section.getBoundingClientRect().top <= readingLine,
      )?.link;

      if (next === current) return;
      current?.removeAttribute("aria-current");
      next?.setAttribute("aria-current", "location");
      current = next;
    };

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    update();
    nav.dataset.tracking = "";
    const observer = new ResizeObserver(schedule);
    observer.observe(header);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("hashchange", schedule);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("hashchange", schedule);
      current?.removeAttribute("aria-current");
      delete nav.dataset.tracking;
    };
  }, []);

  return null;
}
