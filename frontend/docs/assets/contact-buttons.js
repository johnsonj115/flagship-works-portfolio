function injectContactButtons() {
  var navList = document.querySelector(".md-nav--primary > .md-nav__list");
  if (navList && !document.getElementById("contact-buttons-inject")) {
    var li = document.createElement("li");
    li.className = "md-nav__item";
    li.style.padding = "0 0.6rem";
    
    li.innerHTML = `
      <div id="contact-buttons-inject" style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--md-typeset-table-color);">
        <div style="font-weight: 700; margin-bottom: 0.75rem; font-size: 0.85em; text-transform: uppercase; color: var(--md-default-fg-color--light);">Let's Connect</div>
        <a href="mailto:johnsonjeffrey115@gmail.com" class="md-button md-button--primary" style="display: block; margin-bottom: 0.5rem; text-align: left;">✉️ Email Me</a>
        <a href="https://www.linkedin.com/in/jeffrey-johnson-03680412b" target="_blank" rel="noopener noreferrer" class="md-button" style="display: block; margin-bottom: 0.5rem; text-align: left;">🔗 LinkedIn</a>
        <a href="https://github.com/johnsonj115/flagship-works-portfolio" target="_blank" rel="noopener noreferrer" class="md-button" style="display: block; text-align: left;">💻 GitHub</a>
      </div>
    `;
    
    navList.appendChild(li);
  }
}

// Run on initial load
document.addEventListener("DOMContentLoaded", injectContactButtons);

// Handle Material for MkDocs instant loading (SPA routing)
if (typeof document$ !== "undefined") {
  document$.subscribe(injectContactButtons);
}
