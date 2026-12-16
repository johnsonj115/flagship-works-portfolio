// Tag the Career Timeline nav item so it can be sectioned off in the sidebar.
// Uses the resolved pathname because nav hrefs are relative and change per page.
function highlightTimelineNav() {
  var links = document.querySelectorAll(
    ".md-nav--primary > .md-nav__list > .md-nav__item > a.md-nav__link"
  );
  links.forEach(function (a) {
    if (a.pathname.replace(/\/+$/, "").endsWith("/timeline")) {
      a.parentElement.classList.add("nav-featured");
    }
  });
}

// Run on initial load
document.addEventListener("DOMContentLoaded", highlightTimelineNav);

// Handle instant loading (SPA routing)
if (typeof document$ !== "undefined") {
  document$.subscribe(highlightTimelineNav);
}
