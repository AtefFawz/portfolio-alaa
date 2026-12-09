"use client";

import { useEffect } from "react";

export default function SiteInteractions() {
  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];
    root.classList.remove("no-js");
    root.classList.add("js");
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());

    // Scroll reveal is only enabled after the observer is ready, avoiding hidden content on failure.
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if ("IntersectionObserver" in window && !reducedMotion) {
      const groups = new Map<Element, number>();
      revealItems.forEach((item) => {
        const parent = item.parentElement;
        if (!parent) return;
        const index = groups.get(parent) || 0;
        groups.set(parent, index + 1);
        item.style.setProperty("--delay", `${Math.min(index, 4) * 75}ms`);
      });
      root.classList.add("is-ready");
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
      revealItems.forEach((item) => revealObserver.observe(item));
      cleanups.push(() => revealObserver.disconnect());
    } else {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }

    // Header state and reading progress.
    const header = document.getElementById("site-header");
    const progress = document.getElementById("progress-bar");
    let scrollFrame = 0;
    const updateScroll = () => {
      scrollFrame = 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progressValue = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      progress?.style.setProperty("transform", `scaleX(${progressValue})`);
      header?.classList.toggle("is-scrolled", window.scrollY > 16);
    };
    const queueScroll = () => {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScroll);
    };
    window.addEventListener("scroll", queueScroll, { passive: true });
    window.addEventListener("resize", queueScroll, { passive: true });
    cleanups.push(() => {
      window.removeEventListener("scroll", queueScroll);
      window.removeEventListener("resize", queueScroll);
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
    });
    updateScroll();

    // Current section indicator for both navigation menus.
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".desktop-nav a[href^='#'], .mobile-nav a[href^='#']"));
    const observedSections = navLinks
      .map((link) => document.querySelector<HTMLElement>(link.getAttribute("href") || ""))
      .filter((section, index, list): section is HTMLElement => Boolean(section) && list.indexOf(section) === index);
    if ("IntersectionObserver" in window && observedSections.length) {
      const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            if (link.getAttribute("href") === `#${(entry.target as HTMLElement).id}`) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      }, { rootMargin: "-36% 0px -54% 0px", threshold: 0 });
      observedSections.forEach((section) => sectionObserver.observe(section));
      cleanups.push(() => sectionObserver.disconnect());
    }

    // Floating contact shortcut stays out of the hero and the contact section.
    const floatingContact = document.querySelector<HTMLElement>(".floating-contact");
    const heroSection = document.querySelector<HTMLElement>(".hero");
    const contactSection = document.getElementById("contact");
    if (floatingContact && heroSection && contactSection && "IntersectionObserver" in window) {
      let heroInView = true;
      let contactInView = false;
      const updateFloating = () => {
        floatingContact.classList.toggle("is-floating-visible", !heroInView && !contactInView && window.scrollY > 260);
      };
      const floatingObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.target === heroSection) heroInView = entry.isIntersecting;
          if (entry.target === contactSection) contactInView = entry.isIntersecting;
        });
        updateFloating();
      }, { threshold: 0.05 });
      floatingObserver.observe(heroSection);
      floatingObserver.observe(contactSection);
      window.addEventListener("scroll", updateFloating, { passive: true });
      cleanups.push(() => {
        floatingObserver.disconnect();
        window.removeEventListener("scroll", updateFloating);
      });
    } else if (floatingContact) {
      floatingContact.classList.add("is-floating-visible");
    }

    // Bring the current process step forward as it reaches the center of the screen.
    const processSteps = Array.from(document.querySelectorAll<HTMLElement>(".process-list li"));
    if ("IntersectionObserver" in window && processSteps.length && !reducedMotion) {
      const processObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          processSteps.forEach((step) => step.classList.toggle("is-active", step === entry.target));
        });
      }, { rootMargin: "-42% 0px -42% 0px", threshold: 0 });
      processSteps.forEach((step) => processObserver.observe(step));
      cleanups.push(() => processObserver.disconnect());
    }

    // Restrained pointer tilt, disabled for touch and reduced-motion preferences.
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (finePointer && !reducedMotion) {
      const tiltCards = Array.from(document.querySelectorAll<HTMLElement>("[data-tilt]"));
      tiltCards.forEach((card) => {
        let frame = 0;
        const move = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          if (frame) window.cancelAnimationFrame(frame);
          frame = window.requestAnimationFrame(() => {
            const bounds = card.getBoundingClientRect();
            if (!bounds.width || !bounds.height) return;
            const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
            const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
            card.style.setProperty("--tilt-x", `${(x - 0.5) * 3.2}deg`);
            card.style.setProperty("--tilt-y", `${(0.5 - y) * 3.2}deg`);
            card.style.setProperty("--pointer-x", `${x * 100}%`);
            card.style.setProperty("--pointer-y", `${y * 100}%`);
          });
        };
        const leave = () => {
          if (frame) window.cancelAnimationFrame(frame);
          card.style.setProperty("--tilt-x", "0deg");
          card.style.setProperty("--tilt-y", "0deg");
          card.style.setProperty("--pointer-x", "50%");
          card.style.setProperty("--pointer-y", "50%");
        };
        card.addEventListener("pointermove", move, { passive: true });
        card.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerleave", leave);
          if (frame) window.cancelAnimationFrame(frame);
        });
      });

      const heroVisual = document.querySelector<HTMLElement>(".hero-visual");
      if (heroVisual) {
        let frame = 0;
        const move = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          if (frame) window.cancelAnimationFrame(frame);
          frame = window.requestAnimationFrame(() => {
            const bounds = heroVisual.getBoundingClientRect();
            const dx = (event.clientX - bounds.left) / bounds.width - 0.5;
            const dy = (event.clientY - bounds.top) / bounds.height - 0.5;
            heroVisual.style.setProperty("--photo-x", `${dx * -7}px`);
            heroVisual.style.setProperty("--photo-y", `${dy * -7}px`);
          });
        };
        const leave = () => {
          if (frame) window.cancelAnimationFrame(frame);
          heroVisual.style.setProperty("--photo-x", "0px");
          heroVisual.style.setProperty("--photo-y", "0px");
        };
        heroVisual.addEventListener("pointermove", move, { passive: true });
        heroVisual.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          heroVisual.removeEventListener("pointermove", move);
          heroVisual.removeEventListener("pointerleave", leave);
          if (frame) window.cancelAnimationFrame(frame);
        });
      }
    }

    // Only one FAQ entry can remain expanded.
    const faqItems = Array.from(document.querySelectorAll<HTMLDetailsElement>(".faq-item"));
    const faqListeners = faqItems.map((item) => {
      const listener = () => {
        if (!item.open) return;
        faqItems.forEach((other) => {
          if (other !== item) other.open = false;
        });
      };
      item.addEventListener("toggle", listener);
      return () => item.removeEventListener("toggle", listener);
    });
    cleanups.push(...faqListeners);

    // Accessible mobile navigation.
    const menuButton = document.getElementById("menu-toggle") as HTMLButtonElement | null;
    const mobileNav = document.getElementById("mobile-nav");
    const closeMenu = () => {
      if (!menuButton || !mobileNav) return;
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "فتح قائمة التنقل");
      mobileNav.hidden = true;
    };
    if (menuButton && mobileNav) {
      const toggleMenu = () => {
        const expanded = menuButton.getAttribute("aria-expanded") === "true";
        menuButton.setAttribute("aria-expanded", String(!expanded));
        menuButton.setAttribute("aria-label", expanded ? "فتح قائمة التنقل" : "إغلاق قائمة التنقل");
        mobileNav.hidden = expanded;
      };
      const keydown = (event: KeyboardEvent) => {
        if (event.key === "Escape") closeMenu();
      };
      const resizeMenu = () => {
        if (window.innerWidth > 820) closeMenu();
      };
      menuButton.addEventListener("click", toggleMenu);
      document.addEventListener("keydown", keydown);
      window.addEventListener("resize", resizeMenu, { passive: true });
      Array.from(mobileNav.querySelectorAll<HTMLAnchorElement>("a[href^='#']")).forEach((link) => link.addEventListener("click", closeMenu));
      cleanups.push(() => {
        menuButton.removeEventListener("click", toggleMenu);
        document.removeEventListener("keydown", keydown);
        window.removeEventListener("resize", resizeMenu);
        Array.from(mobileNav.querySelectorAll<HTMLAnchorElement>("a[href^='#']")).forEach((link) => link.removeEventListener("click", closeMenu));
      });
    }

    // A selected practice area is carried into the local message builder.
    const serviceSelect = document.getElementById("case-type") as HTMLSelectElement | null;
    const serviceLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-service]"));
    serviceLinks.forEach((link) => {
      const selectService = () => {
        if (serviceSelect) serviceSelect.value = link.dataset.service || "";
      };
      link.addEventListener("click", selectService);
      cleanups.push(() => link.removeEventListener("click", selectService));
    });

    // Frontend-only request builder: nothing is sent or stored on a server.
    const form = document.getElementById("consultation-form") as HTMLFormElement | null;
    const formResult = document.getElementById("message-result");
    const generatedMessage = document.getElementById("generated-message") as HTMLTextAreaElement | null;
    const copyButton = document.getElementById("copy-message") as HTMLButtonElement | null;
    const copyStatus = document.getElementById("copy-status");
    const editButton = document.getElementById("edit-request") as HTMLButtonElement | null;
    const toast = document.getElementById("toast");
    const summaryField = document.getElementById("case-summary") as HTMLTextAreaElement | null;
    const summaryCounter = document.getElementById("summary-counter");
    let toastTimer = 0;
    const showToast = (message: string) => {
      if (!toast) return;
      toast.textContent = message;
      toast.classList.add("is-visible");
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
    };
    const updateSummaryCounter = () => {
      if (summaryField && summaryCounter) summaryCounter.textContent = `${summaryField.value.length} / 500`;
    };
    if (summaryField) {
      summaryField.addEventListener("input", updateSummaryCounter);
      updateSummaryCounter();
      cleanups.push(() => summaryField.removeEventListener("input", updateSummaryCounter));
    }

    const submitRequest = (event: SubmitEvent) => {
      event.preventDefault();
      if (!form || !form.reportValidity() || !generatedMessage || !formResult) return;
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const service = String(data.get("service") || "").trim();
      const time = String(data.get("time") || "لا يوجد وقت محدد").trim();
      const summary = String(data.get("summary") || "").trim();
      const lines = [
        "طلب تواصل من الموقع الإلكتروني",
        `الاسم: ${name}`,
        `مجال الموضوع: ${service}`,
        `الوقت المفضل للتواصل: ${time}`,
      ];
      if (summary) lines.push(`ملخص عام: ${summary}`);
      lines.push("أرجو التواصل لتوضيح الخطوة التالية.");
      generatedMessage.value = lines.join("\n");
      form.hidden = true;
      formResult.hidden = false;
      if (copyStatus) copyStatus.textContent = "انسخ الرسالة، ثم افتح واتساب والصقها في المحادثة. لم يتم إرسالها تلقائيًا.";
      showToast("تم تجهيز رسالة التواصل بنجاح");
      formResult.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest" });
    };
    if (form) {
      form.addEventListener("submit", submitRequest);
      cleanups.push(() => form.removeEventListener("submit", submitRequest));
    }

    const copyMessage = async () => {
      if (!generatedMessage) return;
      const value = generatedMessage.value;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          generatedMessage.focus();
          generatedMessage.select();
          if (!document.execCommand("copy")) throw new Error("Clipboard unavailable");
        }
        if (copyStatus) copyStatus.textContent = "تم نسخ الرسالة. افتح واتساب والصقها في المحادثة.";
        showToast("تم نسخ رسالة التواصل");
      } catch {
        generatedMessage.focus();
        generatedMessage.select();
        if (copyStatus) copyStatus.textContent = "تعذر النسخ التلقائي؛ تم تحديد النص. انسخه يدويًا ثم افتح واتساب.";
      }
    };
    if (copyButton) {
      copyButton.addEventListener("click", copyMessage);
      cleanups.push(() => copyButton.removeEventListener("click", copyMessage));
    }

    const editRequest = () => {
      if (formResult && form) {
        formResult.hidden = true;
        form.hidden = false;
        document.getElementById("visitor-name")?.focus();
      }
    };
    if (editButton) {
      editButton.addEventListener("click", editRequest);
      cleanups.push(() => editButton.removeEventListener("click", editRequest));
    }

    cleanups.push(() => window.clearTimeout(toastTimer));
    return () => {
      cleanups.forEach((cleanup) => cleanup());
      root.classList.remove("is-ready");
    };
  }, []);

  return null;
}
