"use client";

import { useEffect } from "react";
import {
  mapUrl,
  weddingCalendarEnd,
  weddingCalendarStart,
  weddingDate,
} from "./wedding-data";

const escapeIcsText = (value: string) =>
  value
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");

const foldIcsLine = (line: string) => {
  const encoder = new TextEncoder();
  let output = "";
  let segment = "";
  let octets = 0;

  for (const character of line) {
    const characterOctets = encoder.encode(character).length;
    if (octets + characterOctets > 75) {
      output += `${segment}\r\n `;
      segment = character;
      octets = 1 + characterOctets;
    } else {
      segment += character;
      octets += characterOctets;
    }
  }

  return output + segment;
};

export default function WeddingInteractions() {
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    document.documentElement.classList.add("js");

    const dust = document.getElementById("goldDust");
    if (dust && !reducedMotion) {
      const particleCount = window.innerWidth < 600 ? 8 : 14;
      for (let index = 0; index < particleCount; index += 1) {
        const particle = document.createElement("span");
        particle.className = "gold-particle";
        particle.style.setProperty("--x", `${(index * 37 + 11) % 97}%`);
        particle.style.setProperty("--size", `${index % 4 === 0 ? 4 : 2}px`);
        particle.style.setProperty("--duration", `${9 + (index % 7)}s`);
        particle.style.setProperty("--delay", `${-index * 0.82}s`);
        particle.style.setProperty("--drift", `${((index * 23) % 96) - 48}px`);
        dust.appendChild(particle);
      }
    }

    const revealElements = document.querySelectorAll<HTMLElement>(
      "[data-reveal]",
    );
    if ("IntersectionObserver" in window && !reducedMotion) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.08, rootMargin: "0px 0px 28px 0px" },
      );
      revealElements.forEach((element) => observer.observe(element));
      signal.addEventListener("abort", () => observer.disconnect(), {
        once: true,
      });
    } else {
      revealElements.forEach((element) => element.classList.add("visible"));
    }

    const progress = document.getElementById("scrollProgress");
    let scrollFrame = 0;
    const updateScrollProgress = () => {
      const distance =
        document.documentElement.scrollHeight - window.innerHeight;
      const percent =
        distance > 0 ? Math.min(100, (window.scrollY / distance) * 100) : 0;
      progress?.style.setProperty("width", `${percent}%`);
    };
    const queueScrollProgress = () => {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(() => {
        updateScrollProgress();
        scrollFrame = 0;
      });
    };
    updateScrollProgress();
    window.addEventListener("scroll", queueScrollProgress, {
      passive: true,
      signal,
    });
    window.addEventListener("resize", queueScrollProgress, {
      passive: true,
      signal,
    });

    const countdownElements = ["days", "hours", "minutes", "seconds"].map(
      (id) => document.getElementById(id),
    );
    const countdownStatus = document.getElementById("countdownStatus");
    let countdownTimer: number | null = null;
    if (Number.isFinite(weddingDate)) {
      const updateCountdown = () => {
        const remaining = weddingDate - Date.now();
        const values =
          remaining > 0
            ? [
                Math.floor(remaining / 86_400_000),
                Math.floor(remaining / 3_600_000) % 24,
                Math.floor(remaining / 60_000) % 60,
                Math.floor(remaining / 1_000) % 60,
              ]
            : [0, 0, 0, 0];

        countdownElements.forEach((element, index) => {
          if (element) {
            element.textContent = String(values[index]).padStart(2, "0");
          }
        });

        if (remaining <= 0) {
          if (countdownStatus) {
            countdownStatus.textContent =
              "ថ្ងៃដ៏រីករាយរបស់យើងបានមកដល់ហើយ! សូមអរគុណដែលបានចូលរួម។";
          }
          if (countdownTimer !== null) {
            window.clearInterval(countdownTimer);
            countdownTimer = null;
          }
        }
      };

      updateCountdown();
      if (weddingDate > Date.now()) {
        countdownTimer = window.setInterval(updateCountdown, 1_000);
      }
    } else if (countdownStatus) {
      countdownStatus.textContent = "Wedding date will be confirmed soon.";
    }

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById(
      "lightboxImage",
    ) as HTMLImageElement | null;
    const lightboxCaption = document.getElementById("lightboxCaption");
    const closeButton = document.getElementById("closeLightbox");
    const gallerySlides = Array.from(
      document.querySelectorAll<HTMLButtonElement>(".photo-button"),
    );
    let activeSlide = -1;
    let previousFocus: HTMLElement | null = null;
    const previousOverflow = document.body.style.overflow;
    let touchStartX: number | null = null;

    const renderSlide = (index: number) => {
      if (!gallerySlides.length || !lightboxImage) return;
      activeSlide = (index + gallerySlides.length) % gallerySlides.length;
      const slide = gallerySlides[activeSlide];
      lightboxImage.src = slide.dataset.photo ?? "";
      lightboxImage.alt = slide.querySelector("img")?.alt ?? "Wedding photo";
      if (lightboxCaption) {
        lightboxCaption.textContent = slide.dataset.caption ?? "";
      }
    };

    const openLightbox = (button: HTMLButtonElement) => {
      if (!lightbox || !lightboxImage) return;
      previousFocus =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      const slideIndex = gallerySlides.indexOf(button);

      if (slideIndex >= 0) {
        renderSlide(slideIndex);
      } else {
        activeSlide = -1;
        lightboxImage.src = button.dataset.photo ?? "";
        lightboxImage.alt = button.querySelector("img")?.alt ?? "Wedding photo";
        if (lightboxCaption) {
          lightboxCaption.textContent = button.dataset.caption ?? "";
        }
      }

      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      closeButton?.focus();
    };

    const closeLightbox = () => {
      if (!lightbox) return;
      lightbox.hidden = true;
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus();
    };

    document.querySelectorAll<HTMLButtonElement>("[data-photo]").forEach(
      (button) => {
        button.addEventListener("click", () => openLightbox(button), {
          signal,
        });
      },
    );
    closeButton?.addEventListener("click", closeLightbox, { signal });
    lightbox?.addEventListener(
      "click",
      (event) => {
        if (event.target === lightbox) closeLightbox();
      },
      { signal },
    );
    document.addEventListener(
      "keydown",
      (event) => {
        if (!lightbox || lightbox.hidden) return;
        if (event.key === "Escape") {
          event.preventDefault();
          closeLightbox();
        } else if (event.key === "ArrowRight" && gallerySlides.length) {
          event.preventDefault();
          renderSlide(activeSlide + 1);
        } else if (event.key === "ArrowLeft" && gallerySlides.length) {
          event.preventDefault();
          renderSlide(activeSlide - 1);
        } else if (event.key === "Tab") {
          event.preventDefault();
          closeButton?.focus();
        }
      },
      { signal },
    );
    lightbox?.addEventListener(
      "touchstart",
      (event) => {
        touchStartX =
          event.touches.length === 1 ? event.touches[0].clientX : null;
      },
      { passive: true, signal },
    );
    lightbox?.addEventListener(
      "touchend",
      (event) => {
        const touch = event.changedTouches[0];
        if (touchStartX === null || !touch) return;
        const deltaX = touch.clientX - touchStartX;
        if (Math.abs(deltaX) > 50) {
          renderSlide(activeSlide + (deltaX < 0 ? 1 : -1));
        }
        touchStartX = null;
      },
      { passive: true, signal },
    );

    const toast = document.getElementById("toast");
    let toastTimer = 0;
    const showToast = (message: string) => {
      if (!toast) return;
      toast.textContent = message;
      toast.hidden = false;
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        toast.hidden = true;
      }, 3_000);
    };

    const blessingForm = document.getElementById("blessingForm") as HTMLFormElement | null;
    const blessingName = document.getElementById("blessingName") as HTMLInputElement | null;
    const blessingMessage = document.getElementById("blessingMessage") as HTMLTextAreaElement | null;
    const blessingWebsite = document.getElementById("blessingWebsite") as HTMLInputElement | null;
    const blessingSubmit = blessingForm?.querySelector<HTMLButtonElement>('button[type="submit"]');
    const originalSubmitText = blessingSubmit?.textContent ?? "ផ្ញើសារជូនពរ";
    blessingForm?.addEventListener(
      "submit",
      async (event) => {
        event.preventDefault();
        const wish = blessingMessage?.value.trim() ?? "";
        if (!wish) {
          showToast("សូមសរសេរសារជូនពរជាមុនសិន។");
          blessingMessage?.focus();
          return;
        }

        const sender = blessingName?.value.trim();
        if (blessingSubmit) {
          blessingSubmit.disabled = true;
          blessingSubmit.textContent = "កំពុងផ្ញើសារ…";
        }
        try {
          const response = await fetch("/api/contact", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({
              name: sender ?? "",
              message: wish,
              website: blessingWebsite?.value ?? "",
            }),
          });
          const result = (await response.json()) as { success?: boolean; message?: string };
          if (!response.ok || !result.success) {
            showToast(
              response.status === 503
                ? "សេវាផ្ញើសារមិនទាន់បានកំណត់ទេ។ សូមទាក់ទងម្ចាស់កម្មវិធី។"
                : "មិនអាចផ្ញើសារជូនពរបានទេ។ សូមសាកម្តងទៀត។",
            );
            return;
          }

          if (blessingName) blessingName.value = "";
          if (blessingMessage) blessingMessage.value = "";
          showToast("សូមអរគុណ! សារជូនពររបស់អ្នកត្រូវបានផ្ញើហើយ។");
        } catch (error) {
          console.error("Wedding blessing could not be sent.", error);
          showToast("មិនអាចផ្ញើសារជូនពរបានទេ។ សូមសាកម្តងទៀត។");
        } finally {
          if (blessingSubmit) {
            blessingSubmit.disabled = false;
            blessingSubmit.textContent = originalSubmitText;
          }
        }
      },
      { signal },
    );

    document.getElementById("shareButton")?.addEventListener(
      "click",
      async () => {
        const shareData = {
          title: "សំរិទ្ធ រតនា និង រាជ្យ ពៅរដ្ឋា — លិខិតអញ្ជើញមង្គលការ",
          text: "សូមគោរពអញ្ជើញចូលរួមពិធីមង្គលការ ថ្ងៃទី២៥ ខែកុម្ភៈ ឆ្នាំ២០២៧",
          url: window.location.href,
        };

        try {
          if (navigator.share && /^https?:$/.test(window.location.protocol)) {
            await navigator.share(shareData);
          } else if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(window.location.href);
            showToast("បានចម្លងតំណលិខិតអញ្ជើញ!");
          } else {
            showToast("សូមចម្លងតំណពីរបារអាសយដ្ឋាន");
          }
        } catch (error) {
          if (!(error instanceof Error) || error.name !== "AbortError") {
            showToast("មិនអាចចែករំលែកបានទេ។ សូមសាកល្បងម្ដងទៀត។");
          }
        }
      },
      { signal },
    );

    document.getElementById("calendarButton")?.addEventListener(
      "click",
      () => {
        const timestamp = new Date()
          .toISOString()
          .replace(/[-:]/g, "")
          .replace(/\.\d{3}/, "");
        const calendarLines = [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//Ratana and Rotha Wedding//KH",
          "CALSCALE:GREGORIAN",
          "METHOD:PUBLISH",
          "BEGIN:VEVENT",
          "UID:ratana-rotha-wedding-20270225@wedding-invitation.local",
          `DTSTAMP:${timestamp}`,
          `DTSTART;VALUE=DATE:${weddingCalendarStart}`,
          `DTEND;VALUE=DATE:${weddingCalendarEnd}`,
          `SUMMARY:${escapeIcsText("ពិធីមង្គលការ សំរិទ្ធ រតនា និង រាជ្យ ពៅរដ្ឋា")}`,
          `DESCRIPTION:${escapeIcsText(`Wedding invitation. Confirmed ceremony details will be added when available. Map: ${mapUrl}`)}`,
          `URL:${mapUrl}`,
          "END:VEVENT",
          "END:VCALENDAR",
          "",
        ];
        const calendar = calendarLines.map(foldIcsLine).join("\r\n");
        const blob = new Blob([calendar], {
          type: "text/calendar;charset=utf-8",
        });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "Ratana-Rotha-Wedding-2027.ics";
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1_000);
        showToast("បានរៀបចំឯកសារប្រតិទិនសម្រាប់រក្សាទុក");
      },
      { signal },
    );

    return () => {
      controller.abort();
      document.documentElement.classList.remove("js");
      if (countdownTimer !== null) window.clearInterval(countdownTimer);
      window.clearTimeout(toastTimer);
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
      dust?.replaceChildren();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return null;
}
