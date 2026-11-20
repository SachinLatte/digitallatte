"use client";

import { useRef } from "react";

const timing = { duration: 280, easing: "cubic-bezier(0.37, 0, 0.63, 1)" };

export default function SlidingFaqColumn({ children, className }) {
  const animations = useRef([]);

  function handleClick(event) {
    const summary = event.target.closest("summary");
    if (!summary || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    event.preventDefault();
    const followingColumn = event.currentTarget.nextElementSibling;
    const followingTop = followingColumn?.getBoundingClientRect().top;
    const items = Array.from(event.currentTarget.children, (item) => {
      const surface = item.querySelector("[data-faq-surface]");
      const answer = item.querySelector("p");
      const text = answer.firstElementChild;
      const answerBounds = answer.getBoundingClientRect();
      return {
        item,
        surface,
        answer,
        text,
        top: item.getBoundingClientRect().top,
        height: surface.getBoundingClientRect().height,
        revealed: getComputedStyle(answer).visibility === "visible"
          ? Math.max(0, answerBounds.bottom - text.getBoundingClientRect().top)
          : 0,
      };
    });

    animations.current.forEach((animation) => animation.cancel());
    animations.current = [];
    for (const { answer } of items) {
      answer.inert = false;
      answer.style.removeProperty("visibility");
    }
    const selected = summary.parentElement;
    selected.open = !selected.open;

    const followingOffset = followingColumn ? followingTop - followingColumn.getBoundingClientRect().top : 0;

    // Commit the final layout once. Transforms carry the cards from their
    // previous visual positions, including when a transition is interrupted.
    const changes = items.map(({ item, surface, answer, text, top, height, revealed }) => ({
      item,
      surface,
      answer,
      text,
      offset: top - item.getBoundingClientRect().top,
      surfaceScale: height / surface.offsetHeight,
      from: Math.max(0, answer.offsetHeight - revealed),
      to: item.open ? 0 : answer.offsetHeight,
    }));

    if (followingOffset) {
      animations.current.push(followingColumn.animate({ transform: [`translateY(${followingOffset}px)`, "none"] }, timing));
    }
    for (const { item, surface, answer, text, offset, surfaceScale, from, to } of changes) {
      if (offset) animations.current.push(item.animate({ transform: [`translateY(${offset}px)`, "none"] }, timing));
      if (surfaceScale !== 1) {
        animations.current.push(surface.animate({ transform: [`scaleY(${surfaceScale})`, "none"] }, timing));
      }
      if (Math.abs(from - to) > 0.5) {
        // Slide the clip and counter-slide its text so characters keep their size.
        const animation = answer.animate({ transform: [`translateY(${-from}px)`, `translateY(${-to}px)`] }, timing);
        const textAnimation = text.animate({ transform: [`translateY(${from}px)`, `translateY(${to}px)`] }, timing);
        // The answer keeps its native closed semantics while its exit frame is visible.
        answer.inert = !item.open;
        answer.style.visibility = "visible";
        animation.onfinish = animation.oncancel = () => {
          if (animations.current.includes(animation)) {
            answer.inert = false;
            answer.style.removeProperty("visibility");
          }
        };
        animations.current.push(animation, textAnimation);
      }
    }
  }

  return <div className={className} onClickCapture={handleClick}>{children}</div>;
}
