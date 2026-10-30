"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function Motion() {
  const pathname = usePathname();
  useEffect(() => {
    document.body.classList.add("motion-ready");
    const elements = [...document.querySelectorAll<HTMLElement>(".reveal, .story-card")];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      elements.forEach(el => el.classList.add("is-visible"));
    }
    const observer = reduced || !("IntersectionObserver" in window) ? null : new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer?.unobserve(entry.target); } });
    }, { threshold: .09, rootMargin: "0px 0px -45px 0px" });
    if (observer) elements.forEach(el => observer.observe(el));

    const hero = document.querySelector<HTMLElement>(".immersive-hero");
    const floaters = [...document.querySelectorAll<HTMLElement>("[data-float]")];
    const sections = [...document.querySelectorAll<HTMLElement>("main > section[id]")];
    const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('nav a[href^="#"]')];
    let activeId = "";
    let frame = 0;
    const updateScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        document.documentElement.style.setProperty("--page-progress", String(window.scrollY / max));
        document.body.classList.toggle("is-scrolled", window.scrollY > 38);
        let current = sections[0]?.id ?? "";
        sections.forEach(section => { if (section.getBoundingClientRect().top <= 165) current = section.id; });
        if (current !== activeId) {
          activeId = current;
          navLinks.forEach(link => {
            if (link.hash === `#${current}`) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        }
        if (hero && !reduced) {
          const shift = Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / Math.max(hero.offsetHeight, 1)));
          hero.style.setProperty("--hero-shift", shift.toFixed(3));
          hero.style.setProperty("--scroll-y", `${(-shift * 95).toFixed(1)}px`);
        }
        if (!reduced) floaters.forEach(el => {
          const rect = el.getBoundingClientRect();
          const distance = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
          el.style.setProperty("--float", Math.max(-1, Math.min(1, distance)).toFixed(3));
          el.style.setProperty("--float-y", `${(-Math.max(-1, Math.min(1, distance)) * 35).toFixed(1)}px`);
        });
        frame = 0;
      });
    };
    const updatePointer = (event: PointerEvent) => {
      if (!hero || reduced || event.pointerType === "touch") return;
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) return;
      hero.style.setProperty("--mx", (x * 2 - 1).toFixed(3));
      hero.style.setProperty("--my", (y * 2 - 1).toFixed(3));
      hero.style.setProperty("--move-x", `${((x * 2 - 1) * 24).toFixed(1)}px`);
      hero.style.setProperty("--move-y", `${((y * 2 - 1) * 15).toFixed(1)}px`);
      hero.style.setProperty("--rotate-y", `${((x * 2 - 1) * -2).toFixed(2)}deg`);
      hero.style.setProperty("--spot-x", `${(x * 100).toFixed(1)}%`);
      hero.style.setProperty("--spot-y", `${(y * 100).toFixed(1)}%`);
    };
    const scrollToSection = (hash: string, focus = false) => {
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      target.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
      if (focus && target.tagName === "SECTION") {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    };
    const followSectionLink = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const hash = link?.getAttribute("href");
      if (!hash || !document.getElementById(hash.slice(1))) return;
      event.preventDefault();
      event.stopPropagation();
      document.querySelector<HTMLDetailsElement>(".mobile-menu")?.removeAttribute("open");
      if (window.location.hash !== hash) window.history.pushState(null, "", hash);
      scrollToSection(hash, true);
    };
    const followHistory = () => scrollToSection(window.location.hash || "#inicio");
    const initialHashFrame = window.requestAnimationFrame(() => {
      if (window.location.hash) scrollToSection(window.location.hash);
    });
    document.addEventListener("click", followSectionLink, true);
    window.addEventListener("popstate", followHistory);
    window.addEventListener("hashchange", followHistory);
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("pointermove", updatePointer, { passive: true });
    updateScroll();
    return () => {
      observer?.disconnect();
      document.removeEventListener("click", followSectionLink, true);
      window.removeEventListener("popstate", followHistory);
      window.removeEventListener("hashchange", followHistory);
      window.cancelAnimationFrame(initialHashFrame);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointermove", updatePointer);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);
  return null;
}
