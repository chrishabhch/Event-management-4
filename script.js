document.addEventListener("DOMContentLoaded", () => {
  const preloader = document.getElementById("preloader");
  setTimeout(() => { preloader.style.opacity = "0"; setTimeout(() => preloader.remove(), 600); }, 650);

  const nav = document.getElementById("mainNav");
  const backTop = document.getElementById("backTop");
  const navLinks = [...document.querySelectorAll(".nav-link")];

  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 50);
    backTop.classList.toggle("show", window.scrollY > 500);
  };
  window.addEventListener("scroll", onScroll);
  onScroll();

  backTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));

  navLinks.forEach(link => link.addEventListener("click", () => {
    const menu = document.getElementById("navMenu");
    if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }));

  const sections = document.querySelectorAll("main section[id]");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        navLinks.forEach(l => l.classList.remove("active"));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if(active) active.classList.add("active");
      }
    });
  }, {rootMargin:"-35% 0px -55% 0px"});
  sections.forEach(section => observer.observe(section));

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      document.querySelectorAll(".portfolio-item").forEach(item => {
        item.classList.toggle("hidden", filter !== "all" && !item.classList.contains(filter));
      });
    });
  });

  const form = document.getElementById("enquiryForm");
  const successModal = new bootstrap.Modal(document.getElementById("successModal"));
  form.addEventListener("submit", e => {
    e.preventDefault();
    if(!form.checkValidity()){ form.reportValidity(); return; }
    form.reset();
    successModal.show();
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  // Smooth anchor handling for older browsers.
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", e => {
      const id = anchor.getAttribute("href");
      if(id.length > 1 && document.querySelector(id)){
        e.preventDefault();
        document.querySelector(id).scrollIntoView({behavior:"smooth", block:"start"});
      }
    });
  });
});
