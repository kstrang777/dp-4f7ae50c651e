
(function () {
  // Mobile hamburger
  document.querySelectorAll(".elementor-menu-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      btn.classList.toggle("elementor-active", !open);
      var nav = btn.parentElement && btn.parentElement.querySelector(".elementor-nav-menu--dropdown");
      if (nav) {
        nav.classList.toggle("is-open", !open);
        nav.setAttribute("aria-hidden", open ? "true" : "false");
      }
    });
    btn.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        btn.click();
      }
    });
  });

  // Dropdown submenus on mobile
  document.querySelectorAll(".elementor-nav-menu--dropdown .menu-item-has-children > a").forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (window.matchMedia("(max-width: 1024px)").matches) {
        e.preventDefault();
        a.parentElement.classList.toggle("is-open");
        var sub = a.parentElement.querySelector(":scope > .sub-menu");
        if (sub) sub.style.display = sub.style.display === "block" ? "none" : "block";
      }
    });
  });

  // Testimonials carousel (1 on phone, 2 on tablet, 1 on desktop to match original settings)
  document.querySelectorAll(".elementor-widget-loop-carousel").forEach(function (widget) {
    var wrapper = widget.querySelector(".swiper-wrapper");
    var slides = wrapper ? Array.prototype.slice.call(wrapper.querySelectorAll(".swiper-slide")) : [];
    if (!slides.length) return;
    var prev = widget.querySelector(".elementor-swiper-button-prev");
    var next = widget.querySelector(".elementor-swiper-button-next");
    var pager = widget.querySelector(".swiper-pagination");
    var index = 0;
    function perView() {
      var w = window.innerWidth;
      if (w >= 768 && w <= 1024) return 2;
      return 1;
    }
    function render() {
      var pv = perView();
      var max = Math.max(0, slides.length - pv);
      if (index > max) index = 0;
      var pct = (100 / pv) * index;
      wrapper.style.transition = "transform 0.5s ease";
      wrapper.style.transform = "translateX(-" + pct + "%)";
      if (pager) {
        pager.innerHTML = "";
        var pages = Math.ceil(slides.length / pv);
        for (var i = 0; i < pages; i++) {
          var b = document.createElement("button");
          b.type = "button";
          b.setAttribute("aria-label", "Go to slide " + (i + 1));
          b.style.cssText = "width:8px;height:8px;border-radius:50%;border:0;margin:0 4px;padding:0;background:" + (i === index ? "#333" : "#ccc") + ";cursor:pointer;";
          (function (n) { b.addEventListener("click", function () { index = n; render(); }); })(i);
          pager.appendChild(b);
        }
      }
    }
    if (prev) prev.addEventListener("click", function () { index = (index - 1 + slides.length) % slides.length; render(); });
    if (next) next.addEventListener("click", function () { index = (index + 1) % slides.length; render(); });
    window.addEventListener("resize", render);
    render();
    setInterval(function () {
      if (widget.matches(":hover")) return;
      index = (index + 1) % slides.length;
      render();
    }, 5000);
  });

  // Quote form is display-only on this copy
  document.querySelectorAll("form").forEach(function (f) {
    f.addEventListener("submit", function (e) { e.preventDefault(); });
    f.setAttribute("action", "#");
  });
})();
