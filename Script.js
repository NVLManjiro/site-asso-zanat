document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", function (e) {
    if (window.innerWidth > 768) return;

    // 1. Ferme le menu
    document.getElementById("menu_toggle").checked = false;
    document.querySelector(".nav-links").style.transform = "translateX(100%)";

    // 2. Scroll fluide vers la section
    const targetId = this.getAttribute("href");
    const targetElement = document.querySelector(targetId);

    setTimeout(() => {
      window.scrollTo({
        top: targetElement.offsetTop - 70,
        behavior: "smooth",
      });
    }, 300); // Attend la fermeture du menu
  });
});
