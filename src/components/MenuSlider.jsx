// src/components/MenuSlider.jsx
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * MenuSlider
 *
 * - Recreates the HTML structure you provided:
 *   <main> -> controls (Prev/Next) and a slides container with slide items.
 * - Uses GSAP to position slides with xPercent and to animate them with wrapping.
 * - Autoplays, restarts timer after manual navigation, and cleans up on unmount.
 *
 * Props:
 * - items: array of { id?: any, content?: ReactNode } OR if omitted, it renders 10 numeric slides (1..10).
 * - autoplayDelay: seconds before auto-advance (default 1.5)
 * - slideDuration: seconds for each slide transition (default 0.35)
 */
export default function MenuSlider({
  items,
  autoplayDelay = 1.5,
  slideDuration = 0.35,
}) {
  const slidesRef = useRef([]);
  const animationRef = useRef(null);
  const timerRef = useRef(null);

  // default slides (1..10) if items not provided
  const slideItems = (items && items.length) ? items : Array.from({ length: 10 }, (_, i) => ({ id: i + 1, content: String(i + 1) }));

  useEffect(() => {
    const slides = slidesRef.current.slice(0, slideItems.length);

    // set initial xPercent positions: 0,100,200,... etc
    slides.forEach((el, i) => {
      gsap.set(el, { xPercent: i * 100 });
    });

    // wrap helper for modifier - keeps values in range [-100, max]
    const max = (slides.length - 1) * 100;
    const wrap = gsap.utils.wrap(-100, max);

    // autoplay timer using GSAP delayedCall
    timerRef.current = gsap.delayedCall(autoplayDelay, autoPlay);

    function restartTimer() {
      if (timerRef.current) timerRef.current.restart(true);
      else timerRef.current = gsap.delayedCall(autoplayDelay, autoPlay);
    }

    function animateSlides(delta) {
      // kill any in-flight animation to avoid conflicts
      if (animationRef.current) animationRef.current.kill();

      animationRef.current = gsap.to(slides, {
        xPercent: (i, target) => {
          // read the current gsTransform.xPercent (rounded) and add delta
          const current = Math.round(target._gsTransform.xPercent / 100) * 100;
          return current + delta;
        },
        duration: slideDuration,
        ease: "power2.out",
        modifiers: {
          xPercent: wrap,
        },
        onComplete: restartTimer,
      });
    }

    function autoPlay() {
      // if there's no running animation, trigger one
      if (!animationRef.current || !animationRef.current.isActive()) {
        animateSlides(-100);
      }
    }

    // expose prev/next via buttons (DOM queries here, simpler to match your structure)
    const prevBtn = document.getElementById("prevButton");
    const nextBtn = document.getElementById("nextButton");

    function handlePrev() {
      animateSlides(100);
    }
    function handleNext() {
      animateSlides(-100);
    }

    if (prevBtn) prevBtn.addEventListener("click", handlePrev);
    if (nextBtn) nextBtn.addEventListener("click", handleNext);

    // pause autoplay on pointer enter, resume on leave
    const container = document.getElementById("slidesContainer");
    function pauseTimer() {
      if (timerRef.current) timerRef.current.pause();
      if (animationRef.current) animationRef.current.pause();
    }
    function resumeTimer() {
      if (timerRef.current) timerRef.current.resume();
      if (animationRef.current) animationRef.current.resume();
    }
    if (container) {
      container.addEventListener("mouseenter", pauseTimer);
      container.addEventListener("mouseleave", resumeTimer);
      container.addEventListener("touchstart", pauseTimer, { passive: true });
      container.addEventListener("touchend", resumeTimer, { passive: true });
    }

    // cleanup on unmount
    return () => {
      if (prevBtn) prevBtn.removeEventListener("click", handlePrev);
      if (nextBtn) nextBtn.removeEventListener("click", handleNext);
      if (container) {
        container.removeEventListener("mouseenter", pauseTimer);
        container.removeEventListener("mouseleave", resumeTimer);
        container.removeEventListener("touchstart", pauseTimer);
        container.removeEventListener("touchend", resumeTimer);
      }
      if (animationRef.current) animationRef.current.kill();
      if (timerRef.current) timerRef.current.kill();
    };
  }, [slideItems.length, autoplayDelay, slideDuration]);

  return (
    <main className="w-full">
      {/* Controls */}
      <div className="controls flex justify-end gap-3 px-4 mb-4">
        <button
          id="prevButton"
          className="px-3 py-2 rounded bg-yellow-400 text-black font-semibold"
          aria-label="Previous slide"
        >
          Prev
        </button>
        <button
          id="nextButton"
          className="px-3 py-2 rounded bg-yellow-400 text-black font-semibold"
          aria-label="Next slide"
        >
          Next
        </button>
      </div>

      {/* Slides container */}
      <div id="slidesContainer" className="slides-container relative overflow-hidden w-full">
        <div className="slides-inner relative h-48 md:h-64">
          {slideItems.map((it, idx) => (
            <div
              key={it.id ?? idx}
              ref={(el) => (slidesRef.current[idx] = el)}
              className="slide absolute inset-0 w-full h-full flex items-center justify-center"
              aria-hidden="true"
              style={{ willChange: "transform" }}
            >
              {/* Slide content: you can replace with image+name card */}
              <div className="w-full h-full flex items-center justify-center">
                <div className="bg-white/8 rounded-md p-6 md:p-10 w-5/6 md:w-3/5 h-3/4 flex items-center justify-center text-4xl md:text-6xl font-bold text-white">
                  {it.content ?? it.name ?? String(it.id ?? idx + 1)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
