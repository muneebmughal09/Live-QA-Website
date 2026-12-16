(function () {
  function initializeNavigation() {
    var menuButton = document.getElementById("mb");
    var navigation = document.getElementById("nav");
    var serviceButtons = document.querySelectorAll(".nav-item > .nav-link");

    menuButton.addEventListener("click", function () {
      var isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", isOpen);
    });

    navigation.addEventListener("click", function (event) {
      if (event.target.tagName !== "A") {
        return;
      }

      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");

      serviceButtons.forEach(function (button) {
        button.parentElement.classList.remove("open");
        button.setAttribute("aria-expanded", "false");
      });
    });

    serviceButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var serviceMenu = button.parentElement;
        var isOpen = serviceMenu.classList.toggle("open");

        button.setAttribute("aria-expanded", isOpen);
      });
    });
  }

  function initializeServiceOverview() {
    var rows = document.querySelectorAll(".row");
    var shouldReduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    function showRow(row) {
      row.classList.add(row.dataset.r);
      row.querySelector(".st").textContent = "✓";
    }

    if (shouldReduceMotion) {
      rows.forEach(showRow);
      return;
    }

    var index = 0;

    function showNextRow() {
      if (index >= rows.length) {
        return;
      }

      showRow(rows[index]);
      index += 1;
      window.setTimeout(showNextRow, 450);
    }

    showNextRow();
  }

  function initializeQuoteForm() {
    var form = document.getElementById("f");
    var formMessage = document.getElementById("fm");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var formData = new FormData(form);
      var service = formData.get("s");
      var message = [
        "Name: " + formData.get("n"),
        "Email: " + formData.get("e"),
        "Service: " + service,
        "",
        formData.get("m"),
      ].join("\n");
      var subject = encodeURIComponent("Quote request: " + service);
      var body = encodeURIComponent(message);

      formMessage.textContent =
        "Opening your email app to send the request…";
      window.location.href =
        "mailto:muneebmughal7234@gmail.com?subject=" +
        subject +
        "&body=" +
        body;
    });
  }

  initializeNavigation();
  initializeServiceOverview();
  initializeQuoteForm();
})();
