// JavaScript for Om's Portfolio Website

// Wait until the HTML page is fully loaded.
document.addEventListener("DOMContentLoaded", function () {

  // 1. Highlight the page that the visitor is currently viewing.
  let pageName = window.location.pathname.split("/").pop();

  if (pageName === "") {
    pageName = "index.html";
  }

  let navLinks = document.querySelectorAll(".navbar a");

  navLinks.forEach(function (link) {
    if (link.getAttribute("href") === pageName) {
      link.classList.add("active");
    }
  });


  // 2. Add a mobile menu button.
  let nav = document.querySelector("nav");
  let menuButton = document.createElement("button");

  menuButton.textContent = "☰";
  menuButton.classList.add("menu-button");
  menuButton.setAttribute("aria-label", "Open navigation menu");
  menuButton.setAttribute("aria-expanded", "false");

  let navbar = document.querySelector(".navbar");

  if (nav && navbar) {
    nav.appendChild(menuButton);

    menuButton.addEventListener("click", function () {
      navbar.classList.toggle("show-menu");

      if (navbar.classList.contains("show-menu")) {
        menuButton.textContent = "✕";
        menuButton.setAttribute("aria-expanded", "true");
      } else {
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }


  // 3. Reveal sections when they enter the screen.
  let sections = document.querySelectorAll(
    "main section, .project, .skill-box, .tool-box, .cert-box, .ed, .box-start"
  );

  sections.forEach(function (section) {
    section.classList.add("reveal");
  });

  let revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  sections.forEach(function (section) {
    revealObserver.observe(section);
  });


  // 4. Make the contact form work using the visitor's email application.
  // This website does not have a server, so JavaScript cannot store or send messages itself.
  let contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      let name = document.getElementById("name").value.trim();
      let email = document.getElementById("email").value.trim();
      let subject = document.getElementById("subject").value.trim();
      let message = document.getElementById("message").value.trim();
      let formStatus = document.getElementById("formStatus");

      if (name === "" || email === "" || subject === "" || message === "") {
        formStatus.textContent = "Please fill in all the fields.";
        formStatus.style.color = "red";
        return;
      }

      let emailBody =
        "Name: " + name + "\n" +
        "Email: " + email + "\n\n" +
        "Message:\n" + message;

      let mailLink =
        "mailto:om426474@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(emailBody);

      formStatus.textContent = "Opening your email application...";
      formStatus.style.color = "green";

      window.location.href = mailLink;
    });
  }


  // 5. Add a button to go back to the top of the page.
  let topButton = document.createElement("button");

  topButton.textContent = "↑";
  topButton.classList.add("top-button");
  topButton.setAttribute("aria-label", "Back to top");
  document.body.appendChild(topButton);

  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      topButton.classList.add("show-top-button");
    } else {
      topButton.classList.remove("show-top-button");
    }
  });

  topButton.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });


  // 6. Update the copyright year automatically.
  let footerText = document.querySelectorAll(".footer small");

  footerText.forEach(function (item) {
    if (item.textContent.includes("©")) {
      item.textContent = "© " + new Date().getFullYear() +
        " Om Gupta. All Rights Reserved.";
    }
  });

});
