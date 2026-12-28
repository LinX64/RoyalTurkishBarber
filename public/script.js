{
  const byId = id => document.getElementById(id);

  const strip = byId("strip");
  const step = direction => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    strip.scrollBy({
      left: direction * (strip.firstElementChild.offsetWidth + 12),
      behavior: reduced ? "auto" : "smooth"
    });
  };
  byId("prev").addEventListener("click", () => step(-1));
  byId("next").addEventListener("click", () => step(1));
  byId("arrows").hidden = false;

  const grid = matchMedia("(min-width:900px)");
  const syncFocus = () => { strip.tabIndex = grid.matches ? -1 : 0; };
  grid.addEventListener("change", syncFocus);
  syncFocus();

  const today = new Intl.DateTimeFormat("en", { weekday: "short", timeZone: "Europe/Warsaw" }).format(new Date());
  const index = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(today);
  byId("hours").children[index].classList.add("today");

  const lang = byId("lang");
  document.addEventListener("click", event => {
    if (!lang.contains(event.target)) lang.open = false;
  });
  lang.addEventListener("focusout", event => {
    if (event.relatedTarget && !lang.contains(event.relatedTarget)) lang.open = false;
  });
  lang.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !lang.open) return;
    lang.open = false;
    lang.querySelector("summary").focus();
  });
}
