// รอให้ DOM โหลดเสร็จ
document.addEventListener("DOMContentLoaded", function () {
  // Elements
  const exploreBtn = document.getElementById("exploreBtn");
  const toonGrid = document.getElementById("toonGrid");
  const toonCards = document.querySelectorAll(".toon-card");

  // ฟังก์ชันสำหรับปุ่ม "สำรวจเลย!"
  if (exploreBtn) {
    exploreBtn.addEventListener("click", function () {
      toonGrid.scrollIntoView({ behavior: "smooth" });
    });
  }

  // เพิ่ม animation เมื่อ scroll
  if (toonCards.length > 0) {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "0";
          entry.target.style.transform = "translateY(20px)";

          setTimeout(function () {
            entry.target.style.transition = "opacity 0.5s, transform 0.5s";
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }, 100);

          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // สังเกตการณ์ทุก card
    toonCards.forEach(function (card) {
      observer.observe(card);

      // เพิ่ม click effect
      card.addEventListener("click", function () {
        const cardTitle = card.querySelector("h3").textContent;
        card.style.transform = "scale(0.95)";

        setTimeout(function () {
          card.style.transform = "";
        }, 200);

        alert("คุณเลือก: " + cardTitle);
      });
    });
  }

  // Smooth scroll สำหรับลิงก์ทั้งหมด
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(function (link) {
    link.addEventListener("click", function (e) {
      const href = link.getAttribute("href");
      if (href !== "#") {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });

  // ทำให้หน้าเว็บมีชีวิตชีวามากขึ้น
  console.log("🎨 Welcome to Toon World!");
});
