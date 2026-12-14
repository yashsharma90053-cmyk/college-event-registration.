const form = document.getElementById("registration-form");
const confirmation = document.getElementById("confirmation");
const summary = document.getElementById("summary");
const fields = {
  fullName: document.getElementById("full-name"),
  email: document.getElementById("email"),
  phone: document.getElementById("phone"),
  year: document.getElementById("year"),
  terms: document.getElementById("terms")
};

function setError(field, message) {
  const errorId = field === "fullName" ? "name-error" : `${field}-error`;
  const error = document.getElementById(errorId);
  error.textContent = message;
  if (field === "workshop") {
    document.querySelectorAll('input[name="workshop"]').forEach(input => {
      input.setAttribute("aria-invalid", message ? "true" : "false");
    });
  } else {
    fields[field].setAttribute("aria-invalid", message ? "true" : "false");
  }
}

function validateField(field) {
  let message = "";
  const value = fields[field].value.trim();

  if (field === "fullName" && !value) {
    message = "Please enter your full name.";
  } else if (field === "email") {
    if (!value) message = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) message = "Enter a valid email address, such as name@example.com.";
  } else if (field === "phone") {
    if (!value) message = "Please enter your phone number.";
    else if (!/^\d{10}$/.test(value)) message = "Phone number must contain exactly 10 digits.";
  } else if (field === "year" && !value) {
    message = "Please select your year of study.";
  } else if (field === "terms" && !fields.terms.checked) {
    message = "You must agree before registering.";
  }

  setError(field, message);
  return !message;
}

function validateWorkshop() {
  const selected = document.querySelector('input[name="workshop"]:checked');
  const message = selected ? "" : "Please choose one workshop.";
  setError("workshop", message);
  return Boolean(selected);
}

function validateAll() {
  const checks = [
    validateField("fullName"),
    validateField("email"),
    validateField("phone"),
    validateField("year"),
    validateWorkshop(),
    validateField("terms")
  ];
  return checks.every(Boolean);
}

Object.keys(fields).forEach(field => {
  const element = fields[field];
  const eventName = element.type === "checkbox" ? "change" : "input";
  element.addEventListener(eventName, () => validateField(field));
  if (field === "year") element.addEventListener("change", () => validateField(field));
});
document.querySelectorAll('input[name="workshop"]').forEach(input => {
  input.addEventListener("change", validateWorkshop);
});

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!validateAll()) {
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const data = new FormData(form);
  const details = [
    ["Name", data.get("fullName").trim()],
    ["Email", data.get("email").trim()],
    ["Phone", data.get("phone").trim()],
    ["Study year", data.get("year")],
    ["Workshop", data.get("workshop")],
    ["Terms", "Agreed"]
  ];
  summary.replaceChildren();
  details.forEach(([label, value]) => {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    description.textContent = value;
    row.append(term, description);
    summary.append(row);
  });

  form.hidden = true;
  confirmation.hidden = false;
  confirmation.focus();
});

document.getElementById("register-again").addEventListener("click", () => {
  form.reset();
  ["fullName", "email", "phone", "year", "terms"].forEach(field => setError(field, ""));
  setError("workshop", "");
  confirmation.hidden = true;
  form.hidden = false;
  fields.fullName.focus();
});
