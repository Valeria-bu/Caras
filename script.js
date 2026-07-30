(function (root, factory) {
  const api = factory();

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }

  root.SubscriptionForm = api;

})(typeof window !== "undefined" ? window : globalThis, function () {

  function validateSubscriptionForm(values) {

    const errors = {};

    const name = (values.name || "").trim();
    const email = (values.email || "").trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      errors.name = "Por favor, ingresa tu nombre.";
    }

    if (!email) {
      errors.email = "Por favor, ingresa tu correo electrónico.";
    } else if (!emailPattern.test(email)) {
      errors.email = "El correo electrónico no tiene un formato válido.";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
      successMessage:
        Object.keys(errors).length === 0
          ? "✅ ¡Suscripción exitosa! Gracias por unirte."
          : "❌ Corrige los errores antes de continuar."
    };
  }

  function initSubscriptionForm(selector) {

    const form =
      typeof selector === "string"
        ? document.querySelector(selector)
        : selector;

    if (!form) return null;

    const nameInput = form.querySelector("#name");
    const emailInput = form.querySelector("#email");

    const nameError = form.querySelector("#nameError");
    const emailError = form.querySelector("#emailError");

    const formMessage = form.querySelector("#formMessage");
    const submitButton = form.querySelector("button");

    function clearMessages() {

      if (nameError) nameError.textContent = "";
      if (emailError) emailError.textContent = "";

      if (formMessage) {
        formMessage.textContent = "";
        formMessage.className = "form-message";
      }

      [nameInput, emailInput].forEach((input) => {
        if (input) {
          input.classList.remove("error", "success");
        }
      });
    }

    function renderMessages(errors, message) {

      if (nameError) {
        nameError.textContent = errors.name || "";
      }

      if (emailError) {
        emailError.textContent = errors.email || "";
      }

      if (nameInput) {
        nameInput.classList.toggle("error", !!errors.name);
        nameInput.classList.toggle("success", !errors.name);
      }

      if (emailInput) {
        emailInput.classList.toggle("error", !!errors.email);
        emailInput.classList.toggle("success", !errors.email);
      }

      if (formMessage) {
        formMessage.textContent = message;
        formMessage.className =
          `form-message ${Object.keys(errors).length === 0 ? "success" : "error"}`;
      }
    }

    form.addEventListener("submit", (event) => {

      event.preventDefault();

      clearMessages();

      submitButton.disabled = true;

      const result = validateSubscriptionForm({
        name: nameInput.value,
        email: emailInput.value
      });

      renderMessages(result.errors, result.successMessage);

      if (result.isValid) {
        form.reset();
      }

      setTimeout(() => {
        submitButton.disabled = false;
      }, 1000);

    });

    [nameInput, emailInput].forEach((input) => {

      if (input) {
        input.addEventListener("input", clearMessages);
      }

    });

    return {
      form,
      validateSubscriptionForm
    };
  }

  if (typeof document !== "undefined") {

    document.addEventListener("DOMContentLoaded", () => {

      if (typeof window !== "undefined") {
        window.SubscriptionForm.initSubscriptionForm("#subscriptionForm");
      }

    });

  }

  return {
    validateSubscriptionForm,
    initSubscriptionForm
  };

});