/* Prompt2Test Documentation — Interactive behaviors */

document.addEventListener("DOMContentLoaded", () => {
  // ---------- Mobile menu ----------
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");

  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });

    // Close sidebar when a TOC link is clicked (mobile)
    sidebar.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 900) sidebar.classList.remove("open");
      });
    });
  }

  // ---------- Active TOC highlight on scroll ----------
  const sections = document.querySelectorAll("section[id]");
  const tocLinks = document.querySelectorAll(".toc-list a");

  function updateActiveToc() {
    const scrollY = window.scrollY + 120;
    let current = "";

    sections.forEach((section) => {
      if (section.offsetTop <= scrollY) {
        current = section.getAttribute("id");
      }
    });

    tocLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", updateActiveToc, { passive: true });
  updateActiveToc();

  // ---------- Code panel toggle ----------
  document.querySelectorAll(".toggle-code-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = btn.closest(".code-panel");
      const pre = panel.querySelector("pre");
      const isCollapsed = panel.classList.contains("collapsed");

      if (isCollapsed) {
        panel.classList.remove("collapsed");
        btn.textContent = "Hide Code";
      } else {
        panel.classList.add("collapsed");
        btn.textContent = "Show Code";
      }
    });
  });

  // ---------- Copy code buttons ----------
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const panel = btn.closest(".code-panel");
      const code = panel.querySelector("pre code") || panel.querySelector("pre");
      const text = code.innerText || code.textContent;

      try {
        await navigator.clipboard.writeText(text);
        const original = btn.textContent;
        btn.textContent = "Copied!";
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = original;
          btn.classList.remove("copied");
        }, 1800);
      } catch (err) {
        btn.textContent = "Failed";
        setTimeout(() => (btn.textContent = "Copy"), 1500);
      }
    });
  });

  // ---------- Download project ZIP ----------
  const downloadBtn = document.getElementById("downloadProject");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", (e) => {
      // The actual ZIP is expected at ./Prompt2Test-Project.zip
      // If missing, show a helpful message
      const href = downloadBtn.getAttribute("href");
      if (!href || href === "#") {
        e.preventDefault();
        alert(
          "Project ZIP will be available after the full source is packaged.\n\n" +
            "For now, use the Frontend / Backend code sections on this page and the setup commands in Section 14."
        );
      }
    });
  }

  // ---------- Smooth scroll for internal links (already CSS, but ensure) ----------
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });
});