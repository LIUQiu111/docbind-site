(() => {
  const header = document.querySelector(".site-header");
  const setHeader = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  setHeader();
  window.addEventListener("scroll", setHeader, { passive: true });

  const copyButton = document.querySelector("#copy-sha");
  const sha = document.querySelector("#sha");
  if (copyButton && sha) {
    copyButton.addEventListener("click", async () => {
      const value = sha.textContent.trim();
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const area = document.createElement("textarea");
        area.value = value;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        area.remove();
      }
      copyButton.textContent = "已复制";
      window.setTimeout(() => {
        copyButton.textContent = "复制";
      }, 1800);
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
