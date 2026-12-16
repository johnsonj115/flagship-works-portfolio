function injectReadTime() {
  const path = window.location.pathname.replace(/\/+$/, "");
  if (
    path === "" ||
    path === "/index.html" ||
    path.endsWith("/timeline") ||
    path.includes("/self-hosting/stats")
  ) {
    return;
  }

  const content = document.querySelector(".md-content");
  const h1 = document.querySelector(".md-content h1");
  if (!content || !h1 || h1.querySelector(".readtime-badge")) {
    return;
  }

  const text = content.innerText;
  const words = text.trim().split(/\s+/).length;
  // Assuming 225 words per minute reading speed
  let time = Math.ceil(words / 225);
  if (time === 0) time = 1;

  const badge = document.createElement("span");
  badge.className = "readtime-badge";
  badge.style.fontSize = "0.38em";
  badge.style.lineHeight = "1.2";
  badge.style.color = "var(--md-default-fg-color--light)";
  badge.style.marginLeft = "12px";
  badge.style.fontWeight = "normal";
  badge.style.verticalAlign = "middle";
  badge.style.padding = "2px 7px";
  badge.style.borderRadius = "4px";
  badge.style.backgroundColor = "var(--md-code-bg-color)";
  badge.style.border = "1px solid var(--md-default-fg-color--lightest)";
  badge.style.whiteSpace = "nowrap";
  badge.innerText = `⏱ ${time} min read`;

  h1.appendChild(badge);
}

document.addEventListener("DOMContentLoaded", injectReadTime);

if (typeof document$ !== "undefined") {
  document$.subscribe(injectReadTime);
}
