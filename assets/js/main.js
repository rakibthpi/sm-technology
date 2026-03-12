document.addEventListener("DOMContentLoaded", function () {
  // ---- Mobile hamburger toggle ----
  var menuBtn = document.getElementById("menuBtn");
  var mobileMenu = document.getElementById("mobileMenu");
  var bar1 = document.getElementById("bar1");
  var bar2 = document.getElementById("bar2");
  var bar3 = document.getElementById("bar3");
  var menuOpen = false;

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", function () {
      menuOpen = !menuOpen;
      mobileMenu.classList.toggle("hidden", !menuOpen);
      mobileMenu.classList.toggle("flex", menuOpen);
      // Animate bars into X
      if (menuOpen) {
        bar1.style.transform = "translateY(7px) rotate(45deg)";
        bar2.style.opacity = "0";
        bar3.style.transform = "translateY(-7px) rotate(-45deg)";
      } else {
        bar1.style.transform = "";
        bar2.style.opacity = "1";
        bar3.style.transform = "";
      }
    });

    // Close menu when a link is clicked
    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menuOpen = false;
        mobileMenu.classList.add("hidden");
        mobileMenu.classList.remove("flex");
        bar1.style.transform = "";
        bar2.style.opacity = "1";
        bar3.style.transform = "";
      });
    });
  }

  // ---- Calendar Logic ----
  const calendarGrid = document.querySelector("#calendarGrid");
  const currentMonthYear = document.querySelector("#currentMonthYear");
  const prevMonthBtn = document.querySelector("#prevMonth");
  const nextMonthBtn = document.querySelector("#nextMonth");

  let currentDate = new Date(2025, 2, 1); // March 2025 as starting point per UI

  function updateCalendar() {
    if (!calendarGrid || !currentMonthYear) return;

    // Clear existing dates (keep headers)
    const headers = Array.from(calendarGrid.querySelectorAll(".cal-header-day"));
    calendarGrid.innerHTML = "";
    headers.forEach(h => calendarGrid.appendChild(h));

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Set month name
    const monthNames = ["January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"];
    currentMonthYear.textContent = `${monthNames[month]} ${year}`;

    // Get first day of month (0 = Sunday, but we need 0 = Monday for our grid)
    let firstDay = new Date(year, month, 1).getDay();
    firstDay = firstDay === 0 ? 6 : firstDay - 1; // Adjust for Monday start

    // Get number of days in month
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Add empty cells for padding
    for (let i = 0; i < firstDay; i++) {
      const emptyDiv = document.createElement("div");
      emptyDiv.className = "text-[#ccc] text-sm py-3";
      calendarGrid.appendChild(emptyDiv);
    }

    // Add days
    for (let day = 1; day <= daysInMonth; day++) {
      const dayDiv = document.createElement("div");
      
      // Check if it's a "special" day from the original design (e.g. 6, 7, 10-14, etc.)
      // For simplicity, we'll make all weekdays active and weekends regular
      const date = new Date(year, month, day);
      const dayOfWeek = date.getDay(); // 0 = Sunday, 6 = Saturday
      
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        dayDiv.className = "cal-date active-date";
        dayDiv.textContent = day;
        dayDiv.addEventListener("click", function() {
          calendarGrid.querySelectorAll(".cal-date").forEach(d => d.classList.remove("selected-date"));
          this.classList.add("selected-date");
        });
      } else {
        dayDiv.className = "text-[#777] text-sm font-semibold py-3";
        dayDiv.textContent = day;
      }
      
      calendarGrid.appendChild(dayDiv);
    }
  }

  if (prevMonthBtn) {
    prevMonthBtn.addEventListener("click", () => {
      currentDate.setMonth(currentDate.getMonth() - 1);
      updateCalendar();
    });
  }

  if (nextMonthBtn) {
    nextMonthBtn.addEventListener("click", () => {
      currentDate.setMonth(currentDate.getMonth() + 1);
      updateCalendar();
    });
  }

  // Initial render
  updateCalendar();

  // ---- Timezone Logic ----
  const timezoneSelect = document.querySelector("#timezoneSelect");
  if (timezoneSelect) {
    timezoneSelect.addEventListener("change", function() {
      console.log("Timezone changed to:", this.value);
      // Here you could add logic to adjust display times if needed
    });
  }

  // ---- Smooth scroll ----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#") return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior: "smooth"});
      }
    });
  });

  // ---- Scrollspy: Active Header Menu Item ----
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function updateActiveLink() {
    let scrollPos = window.scrollY + 150; // Offset for header height and some buffer

    let currentSectionId = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (currentSectionId && link.getAttribute("href") === "#" + currentSectionId) {
        link.classList.add("active");
      }
    });
  }

  // ---- Sticky Header Animation ----
  const header = document.querySelector("header");
  function handleHeaderScroll() {
    if (window.scrollY > 50) {
      header.classList.add("header-scrolled");
    } else {
      header.classList.remove("header-scrolled");
    }
  }

  window.addEventListener("scroll", handleHeaderScroll);
  handleHeaderScroll(); // Run on load

  window.addEventListener("scroll", updateActiveLink);
  updateActiveLink(); // Run on load
});
