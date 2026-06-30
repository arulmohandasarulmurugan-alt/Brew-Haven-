const form = document.getElementById("bookingForm");
const fields = ["name", "email", "guests", "date"];

function validateField(field) {
    const error = document.getElementById(`${field.id}Error`);
    field.classList.toggle("invalid", !field.validity.valid);

    if (field.validity.valueMissing) error.textContent = "This field is required.";
    else if (field.validity.typeMismatch) error.textContent = "Enter a valid email address.";
    else if (field.validity.tooShort) error.textContent = "Enter at least two characters.";
    else error.textContent = "";

    return field.validity.valid;
}

fields.forEach(id => {
    const field = document.getElementById(id);
    field.addEventListener("input", () => validateField(field));
    field.addEventListener("change", () => validateField(field));
});

form.addEventListener("submit", event => {
    event.preventDefault();
    const isValid = fields.map(id => validateField(document.getElementById(id))).every(Boolean);
    const message = document.getElementById("formMessage");

    if (!isValid) {
        message.textContent = "Please correct the highlighted validation errors.";
        document.querySelector(".invalid").focus();
        return;
    }

    message.textContent = `Thank you, ${document.getElementById("name").value}! Your reservation request was submitted successfully.`;
    form.reset();
});

