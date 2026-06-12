// Reveal-on-scroll: fade sections in as they enter the viewport.
// The hidden initial state only applies under html.js (set in <head>).
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Signup form — no backend yet, so confirm locally.
// Swap this for a Formspree/Buttondown/Mailchimp action when ready.
function handleSignup(event) {
  event.preventDefault();
  const form = event.target;
  form.hidden = true;
  document.querySelector(".join-confirm").hidden = false;
  return false;
}
