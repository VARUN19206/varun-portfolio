/* script.js : plain JavaScript
   1. Editable links   2. Theme switch   3. Contact form validation */

/* ---- 1. EDIT THESE: paste your links between the quotes ---- */
var LINKS = {
  linkedin: "",     // e.g. "https://www.linkedin.com/in/your-id"
  hackerrank: "",   // e.g. "https://www.hackerrank.com/profile/your-id"
  ngo: "",          // GitHub repository of the NGO project
  ev: ""            // GitHub repository of the EV Charge Planner
};
var EMAIL = "vv3750303@gmail.com";

/* Show a small message at the bottom of the screen */
function showToast(text) {
  var toast = document.getElementById("toast");
  toast.textContent = text;
  toast.style.display = "block";
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(function () { toast.style.display = "none"; }, 3000);
}

document.querySelectorAll("[data-link]").forEach(function (a) {
  var url = LINKS[a.dataset.link];
  if (url) {
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
  } else {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      showToast("This link has not been added yet.");
    });
  }
});

/* ---- 2. Light / dark theme (remembered with localStorage) ---- */
try {
  if (localStorage.getItem("theme") === "light") document.body.classList.add("light");
} catch (e) { /* storage can be blocked; the site still works */ }

document.getElementById("themeBtn").addEventListener("click", function () {
  var light = document.body.classList.toggle("light");
  try { localStorage.setItem("theme", light ? "light" : "dark"); } catch (e) {}
});

document.querySelectorAll(".year").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

/* ---- 3. Contact form validation ---- */
var form = document.getElementById("contactForm");
if (form) {
  /* Returns an error message, or "" if the value is fine */
  var rules = {
    name: function (v) { return /^[A-Za-z][A-Za-z .'-]{1,}$/.test(v) ? "" : "Enter your name (letters only, at least 2)."; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter a valid email address."; },
    subject: function (v) { return v.length >= 3 ? "" : "Subject needs at least 3 characters."; },
    message: function (v) { return v.length >= 10 ? "" : "Message needs at least 10 characters."; }
  };

  var check = function (id) {
    var input = document.getElementById(id);
    var error = rules[id](input.value.trim());
    document.getElementById(id + "Error").textContent = error;
    input.classList.toggle("invalid", error !== "");
    input.setAttribute("aria-invalid", error !== "");
    return error === "";
  };

  Object.keys(rules).forEach(function (id) {
    document.getElementById(id).addEventListener("blur", function () { check(id); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var results = Object.keys(rules).map(check);       // check every field
    var status = document.getElementById("formStatus");
    if (results.indexOf(false) !== -1) {
      status.textContent = "Please fix the fields marked above.";
      return;
    }
    var value = function (id) { return document.getElementById(id).value.trim(); };
    var body = value("message") + "\n\nFrom: " + value("name") + " (" + value("email") + ")";
    window.location.href = "mailto:" + EMAIL +
      "?subject=" + encodeURIComponent(value("subject")) +
      "&body=" + encodeURIComponent(body);
    status.textContent = "Your email app should open. Press Send there to deliver the message.";
  });
}
