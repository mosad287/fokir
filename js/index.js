let lastScrollTop = 0;
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  // نضيف/نشيل كلاس الشفافية حسب المسافة
  if (scrollTop > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // نحدد الاتجاه
  if (scrollTop > lastScrollTop + 5 && scrollTop > 100) {
    // نازل
    navbar.classList.add("hide");
  } else if (scrollTop < lastScrollTop - 5) {
    // طالع
    navbar.classList.remove("hide");
  }

  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});
