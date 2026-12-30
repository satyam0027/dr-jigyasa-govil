const menuButton = document.querySelector(".menu-toggle");
const navigation = document.getElementById("primaryNavigation");

function closeMenu() {
  if (!menuButton || !navigation) return;
  navigation.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
}

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    navigation.classList.toggle("is-open", !isOpen);
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  });
  navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
  document.addEventListener("click", event => {
    if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// These events are queued for GTM only. They are not proof of a configured conversion.
window.dataLayer = window.dataLayer || [];
document.querySelectorAll("[data-track]").forEach(link => {
  link.addEventListener("click", () => {
    const track = link.getAttribute("data-track");
    const events = {
      phone: "clinic_phone_click",
      whatsapp: "clinic_whatsapp_click",
      book: "clinic_book_now_click"
    };
    if (!events[track]) return;
    window.dataLayer.push({
      event: events[track],
      event_category: "lead",
      event_label: "Dr Jigyasa Govil landing page"
    });
  });
});
