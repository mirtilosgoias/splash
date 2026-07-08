(function () {
  "use strict";

  // ---- IMPORTANT ----
  // This must be the same email FormSubmit is configured to deliver to.
  // See README.md: the first submission needs a one-time confirmation click
  // from this inbox before FormSubmit will deliver silently after that.
  var FORM_ENDPOINT = "https://formsubmit.co/ajax/mirtilosgoias@gmail.com";

  var overlay = document.getElementById("modalOverlay");
  var openBtn = document.getElementById("openWholesale");
  var closeBtn = document.getElementById("closeWholesale");
  var form = document.getElementById("wholesaleForm");
  var quantitySelect = document.getElementById("quantitySelect");
  var otherField = document.getElementById("otherQuantityField");
  var otherInput = otherField.querySelector("input");
  var submitBtn = document.getElementById("submitBtn");
  var statusEl = document.getElementById("formStatus");
  var lastFocused = null;

  function openModal() {
    lastFocused = document.activeElement;
    overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
    var firstField = form.querySelector("input, select");
    if (firstField) firstField.focus();
  }

  function closeModal() {
    overlay.classList.remove("is-open");
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  openBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);

  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && overlay.classList.contains("is-open")) closeModal();
  });

  // Show/hide "other quantity" field
  quantitySelect.addEventListener("change", function () {
    var isOther = quantitySelect.value === "outra";
    otherField.hidden = !isOther;
    otherInput.required = isOther;
    if (!isOther) otherInput.value = "";
  });

  // Submit via FormSubmit's AJAX endpoint (no page reload, no captcha redirect)
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    statusEl.textContent = "";
    statusEl.removeAttribute("data-state");

    // Merge "outra quantidade" into the main quantity field for a clean email
    var formData = new FormData(form);
    if (quantitySelect.value === "outra") {
      formData.set("Quantidade desejada", "Outra: " + (otherInput.value || "não especificada"));
      formData.delete("Outra quantidade");
    } else {
      formData.delete("Outra quantidade");
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Enviando…";

    fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: formData
    })
      .then(function (res) {
        if (!res.ok) throw new Error("Falha no envio");
        return res.json();
      })
      .then(function () {
        statusEl.textContent = "Pedido enviado! Entraremos em contato em breve.";
        statusEl.setAttribute("data-state", "ok");
        form.reset();
        otherField.hidden = true;
        setTimeout(closeModal, 1800);
      })
      .catch(function () {
        statusEl.textContent = "Não foi possível enviar agora. Tente novamente ou fale pelo WhatsApp.";
        statusEl.setAttribute("data-state", "error");
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "Enviar pedido";
      });
  });
})();
