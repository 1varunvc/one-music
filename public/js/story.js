// The story cards slide in one after another as they are scrolled into view.
// Without this script, or for visitors who turn off motion, the cards are simply there.
const storyCards = document.querySelectorAll(".storyCard");

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(function(entries) {
    entries.filter((entry) => entry.isIntersecting).forEach(function(entry, i) {
      entry.target.style.transitionDelay = i * 150 + "ms";
      entry.target.classList.remove("isWaiting");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.2 });

  storyCards.forEach(function(card) {
    card.classList.add("isWaiting");
    observer.observe(card);
  });
}
