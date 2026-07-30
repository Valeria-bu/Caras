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
          ? "¡Suscripción exitosa! Gracias por unirte."
          : "Por favor corrige los errores antes de continuar."
    };
  }

  function initSubscriptionForm(selector) {
    const form = typeof selector === "string" ? document.querySelector(selector) : selector;

    if (!form) {
      return null;
    }

    const nameInput = form.querySelector("#name");
    const emailInput = form.querySelector("#email");
    const nameError = form.querySelector("#nameError");
    const emailError = form.querySelector("#emailError");
    const formMessage = form.querySelector("#formMessage");

    function clearMessages() {
      if (nameError) {
        nameError.textContent = "";
      }

      if (emailError) {
        emailError.textContent = "";
      }

      if (formMessage) {
        formMessage.textContent = "";
        formMessage.className = "form-message";
      }
    }

    function renderMessages(errors, successMessage) {
      if (nameError) {
        nameError.textContent = errors.name || "";
      }

      if (emailError) {
        emailError.textContent = errors.email || "";
      }

      if (formMessage) {
        formMessage.textContent = successMessage;
        formMessage.className = `form-message ${Object.keys(errors).length === 0 ? "success" : "error"}`;
      }
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      clearMessages();

      const result = validateSubscriptionForm({
        name: nameInput?.value ?? "",
        email: emailInput?.value ?? ""
      });

      if (result.isValid) {
        renderMessages({}, result.successMessage);
        form.reset();
      } else {
        renderMessages(result.errors, result.successMessage);
      }
    });

    [nameInput, emailInput].forEach((input) => {
      if (input) {
        input.addEventListener("input", clearMessages);
      }
    });

    return { form, validateSubscriptionForm };
  }

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", () => {
      if (typeof window !== "undefined") {
        window.SubscriptionForm?.initSubscriptionForm("#subscriptionForm");
      }
    });
  }

  return { validateSubscriptionForm, initSubscriptionForm };
});
