// ===== Screen navigation (links between frames) =====
var screens = {
  home: document.getElementById("screen-home"),
  register: document.getElementById("screen-register"),
  confirm: document.getElementById("screen-confirm")
};

function showScreen(name) {
  Object.keys(screens).forEach(function (key) {
    screens[key].classList.toggle("active", key === name);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Any element with data-screen switches to that frame
document.querySelectorAll("[data-screen]").forEach(function (el) {
  el.addEventListener("click", function (e) {
    e.preventDefault();
    showScreen(el.getAttribute("data-screen"));

    var target = el.getAttribute("data-scroll");
    if (target) {
      setTimeout(function () {
        document.getElementById(target).scrollIntoView({ behavior: "smooth" });
      }, 50);
    }
  });
});

// "Register" buttons on event cards pre-select that event
document.querySelectorAll("[data-register]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.getElementById("eventSelect").value = btn.getAttribute("data-register");
    showScreen("register");
  });
});

// ===== Form validation =====
var form = document.getElementById("registrationForm");

function setError(id, message) {
  var input = document.getElementById(id);
  document.getElementById(id + "Error").textContent = message;
  if (input && input.type !== "checkbox") {
    input.classList.toggle("invalid", message !== "");
  }
}

function validate() {
  var ok = true;
  var name = form.fullName.value.trim();
  var email = form.email.value.trim();
  var phone = form.phone.value.trim();
  var org = form.organization.value.trim();
  var event = form.event.value;
  var tickets = parseInt(form.tickets.value, 10);

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var phonePattern = /^[0-9]{10}$/;

  if (name.length < 3) { setError("fullName", "Enter your full name (min 3 characters)."); ok = false; }
  else setError("fullName", "");

  if (!emailPattern.test(email)) { setError("email", "Enter a valid email address."); ok = false; }
  else setError("email", "");

  if (!phonePattern.test(phone)) { setError("phone", "Enter a 10-digit phone number."); ok = false; }
  else setError("phone", "");

  if (org === "") { setError("organization", "Enter your college or organization."); ok = false; }
  else setError("organization", "");

  if (event === "") { setError("eventSelect", "Please select an event."); ok = false; }
  else setError("eventSelect", "");

  if (isNaN(tickets) || tickets < 1 || tickets > 5) { setError("tickets", "Tickets must be between 1 and 5."); ok = false; }
  else setError("tickets", "");

  if (!form.terms.checked) { setError("terms", "You must accept the terms."); ok = false; }
  else setError("terms", "");

  return ok;
}

// ===== Submit registration =====
var registrations = []; // stored in memory for this session

form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (!validate()) return;

  var reg = {
    id: "EVT-" + Date.now().toString().slice(-6),
    name: form.fullName.value.trim(),
    email: form.email.value.trim(),
    event: form.event.value,
    tickets: form.tickets.value
  };
  registrations.push(reg);

  document.getElementById("confName").textContent = reg.name;
  document.getElementById("confId").textContent = reg.id;
  document.getElementById("confEvent").textContent = reg.event;
  document.getElementById("confTickets").textContent = reg.tickets;
  document.getElementById("confEmail").textContent = reg.email;

  form.reset();
  form.tickets.value = 1;
  showScreen("confirm");
});
