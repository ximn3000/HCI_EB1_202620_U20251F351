document.addEventListener("DOMContentLoaded", () => {
  // Menú móvil
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      primaryNav.classList.toggle("is-open", !isExpanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 1024) {
          menuToggle.setAttribute("aria-expanded", "false");
          primaryNav.classList.remove("is-open");
        }
      });
    });
  }

  // Editar horario laboral y reportar gasto no realizado
  const btnEditarHorario = document.getElementById("btn-editar-horario");
  const horarioActual = document.getElementById("horario-actual");
  let horarioAlternado = false;

  if (btnEditarHorario && horarioActual) {
    btnEditarHorario.addEventListener("click", () => {
      horarioAlternado = !horarioAlternado;
      horarioActual.textContent = horarioAlternado
        ? "Horario laboral establecido: Lunes a Sábado, 8:00 a. m. – 4:00 p. m."
        : "Horario laboral establecido: Lunes a Viernes, 7:00 a. m. – 3:00 p. m.";
    });
  }

  const btnReportarGasto = document.getElementById("btn-reportar-gasto");
  const saldoRestante = document.getElementById("saldo-restante");
  const estadoReporte = document.getElementById("estado-reporte");
  let gastoReportado = false;

  if (btnReportarGasto && saldoRestante && estadoReporte) {
    btnReportarGasto.addEventListener("click", () => {
      if (!gastoReportado) {
        gastoReportado = true;
        saldoRestante.textContent = "S/ 30";
        estadoReporte.textContent =
          "Se registró el reporte de gasto no realizado (+S/ 15 devueltos a tu saldo disponible).";
      } else {
        estadoReporte.textContent =
          "Ya reportaste este gasto no realizado anteriormente. Tu saldo es S/ 30.";
      }
    });
  }

  // Flujo principal de 3 pasos
  const steps = Array.from(document.querySelectorAll(".wizard-step"));
  const indicators = Array.from(document.querySelectorAll("[data-step-indicator]"));
  const flowForm = document.getElementById("flow-form");
  const confirmationBanner = document.getElementById("mensaje-confirmacion");
  const resumenPaso3 = document.getElementById("resumen-paso-3");

  const segmentoSelect = document.getElementById("segmento-select");
  const perfilSelect = document.getElementById("perfil-beneficiario");
  const servicioSelect = document.getElementById("servicio-select");
  const nombreInput = document.getElementById("nombre-paciente");
  const fechaInput = document.getElementById("fecha-cita");
  const horarioInput = document.getElementById("horario-cita");
  const confirmarCheck = document.getElementById("confirmar-check");

  const errSegmento = document.getElementById("err-segmento");
  const errBeneficiario = document.getElementById("err-beneficiario");
  const errServicio = document.getElementById("err-servicio");
  const errNombre = document.getElementById("err-nombre");
  const errFecha = document.getElementById("err-fecha");
  const errHorario = document.getElementById("err-horario");
  const errConfirmar = document.getElementById("err-confirmar");

  const btnNext1 = document.getElementById("btn-next-1");
  const btnPrev2 = document.getElementById("btn-prev-2");
  const btnNext2 = document.getElementById("btn-next-2");
  const btnPrev3 = document.getElementById("btn-prev-3");

  function showStep(stepNumber) {
    steps.forEach((stepEl) => {
      const isTarget = Number(stepEl.dataset.step) === stepNumber;
      stepEl.classList.toggle("hidden", !isTarget);
    });

    indicators.forEach((indEl) => {
      const indNum = Number(indEl.dataset.stepIndicator);
      indEl.classList.toggle("is-active", indNum === stepNumber);
    });

    const activeStep = steps.find((s) => Number(s.dataset.step) === stepNumber);
    if (activeStep) {
      const focusable = activeStep.querySelector("select, input, button");
      if (focusable) {
        focusable.focus();
      }
    }
  }

  function validateStep1() {
    let valid = true;

    if (!segmentoSelect.value.trim()) {
      errSegmento.textContent = "Selecciona un segmento de usuario antes de continuar.";
      valid = false;
    } else {
      errSegmento.textContent = "";
    }

    if (!perfilSelect.value.trim()) {
      errBeneficiario.textContent = "Indica para quién es la configuración o cita.";
      valid = false;
    } else {
      errBeneficiario.textContent = "";
    }

    if (!servicioSelect.value.trim()) {
      errServicio.textContent = "Elige un servicio o centro médico de la lista.";
      valid = false;
    } else {
      errServicio.textContent = "";
    }

    return valid;
  }

  function validateStep2() {
    let valid = true;

    if (nombreInput.value.trim().length < 2) {
      errNombre.textContent = "Escribe el nombre completo o el nombre del centro médico (mínimo 2 caracteres).";
      valid = false;
    } else {
      errNombre.textContent = "";
    }

    if (!fechaInput.value.trim()) {
      errFecha.textContent = "Selecciona una fecha válida para la atención o registro.";
      valid = false;
    } else {
      errFecha.textContent = "";
    }

    if (horarioInput.value.trim().length < 3) {
      errHorario.textContent = "Ingresa la franja horaria, por ejemplo: Lunes 10:00 a. m.";
      valid = false;
    } else {
      errHorario.textContent = "";
    }

    return valid;
  }

  function renderSummary() {
    if (!resumenPaso3) return;
    resumenPaso3.innerHTML =
      "<p><strong>Segmento:</strong> " + escapeHtml(segmentoSelect.value) + "</p>" +
      "<p><strong>Para quién:</strong> " + escapeHtml(perfilSelect.value) + "</p>" +
      "<p><strong>Servicio:</strong> " + escapeHtml(servicioSelect.value) + "</p>" +
      "<p><strong>Nombre / Centro:</strong> " + escapeHtml(nombreInput.value.trim()) + "</p>" +
      "<p><strong>Fecha y hora:</strong> " + escapeHtml(fechaInput.value) + " — " + escapeHtml(horarioInput.value.trim()) + "</p>";
  }

  function escapeHtml(text) {
    return text
      .replace(/&/g, "&")
      .replace(/</g, "<")
      .replace(/>/g, ">")
      .replace(/"/g, """);
  }

  if (btnNext1) {
    btnNext1.addEventListener("click", () => {
      if (validateStep1()) {
        showStep(2);
      }
    });
  }

  if (btnPrev2) {
    btnPrev2.addEventListener("click", () => {
      showStep(1);
    });
  }

  if (btnNext2) {
    btnNext2.addEventListener("click", () => {
      if (validateStep2()) {
        renderSummary();
        showStep(3);
      }
    });
  }

  if (btnPrev3) {
    btnPrev3.addEventListener("click", () => {
      showStep(2);
    });
  }

  if (flowForm) {
    flowForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!validateStep1()) {
        showStep(1);
        return;
      }
      if (!validateStep2()) {
        showStep(2);
        return;
      }
      if (!confirmarCheck.checked) {
        errConfirmar.textContent = "Marca la casilla de confirmación para completar el registro.";
        return;
      }
      errConfirmar.textContent = "";

      if (confirmationBanner) {
        confirmationBanner.classList.remove("hidden");
        confirmationBanner.textContent =
          "Listo: se confirmó el registro de " +
          servicioSelect.value +
          " para " +
          nombreInput.value.trim() +
          " (" +
          segmentoSelect.value +
          ") el " +
          fechaInput.value +
          " a las " +
          horarioInput.value.trim() +
          ".";
        confirmationBanner.focus();
      }
    });
  }

  // Ajustes de tamaño de texto, adulto mayor y familia
  const fontSizeSelect = document.getElementById("font-size-select");
  const seniorGuardToggle = document.getElementById("senior-guard-toggle");
  const familyConfigSelect = document.getElementById("family-config-select");
  const ajustesStatus = document.getElementById("ajustes-status");

  function updateSettingsSummary() {
    if (!ajustesStatus) return;
    const sizeVal = fontSizeSelect ? fontSizeSelect.value : "16";
    const guardText = seniorGuardToggle && seniorGuardToggle.checked
      ? "Asistencia adulto mayor activa"
      : "Asistencia adulto mayor desactivada";
    const famText = familyConfigSelect ? familyConfigSelect.value : "Configuración personal activada (Adulto)";

    ajustesStatus.textContent =
      "Tamaño actual: " + sizeVal + " px · " + guardText + " · " + famText + ".";
  }

  if (fontSizeSelect) {
    fontSizeSelect.addEventListener("change", () => {
      document.documentElement.style.setProperty("--base-font-size", fontSizeSelect.value + "px");
      updateSettingsSummary();
    });
  }

  if (seniorGuardToggle) {
    seniorGuardToggle.addEventListener("change", updateSettingsSummary);
  }

  if (familyConfigSelect) {
    familyConfigSelect.addEventListener("change", updateSettingsSummary);
  }

  // Formulario de contacto
  const contactForm = document.getElementById("contact-form");
  const contactoNombre = document.getElementById("contacto-nombre");
  const contactoCorreo = document.getElementById("contacto-correo");
  const contactoMensaje = document.getElementById("contacto-mensaje");
  const errContactoNombre = document.getElementById("err-contacto-nombre");
  const errContactoCorreo = document.getElementById("err-contacto-correo");
  const errContactoMensaje = document.getElementById("err-contacto-mensaje");
  const contactoEstado = document.getElementById("contacto-estado");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      let ok = true;

      if (contactoNombre.value.trim().length < 2) {
        errContactoNombre.textContent = "Ingresa tu nombre para poder responderte.";
        ok = false;
      } else {
        errContactoNombre.textContent = "";
      }

      const emailVal = contactoCorreo.value.trim();
      if (!emailVal || !emailVal.includes("@") || !emailVal.includes(".")) {
        errContactoCorreo.textContent = "Ingresa un correo electrónico válido (por ejemplo, nombre@correo.com).";
        ok = false;
      } else {
        errContactoCorreo.textContent = "";
      }

      if (contactoMensaje.value.trim().length < 5) {
        errContactoMensaje.textContent = "Escribe un mensaje de al menos 5 caracteres.";
        ok = false;
      } else {
        errContactoMensaje.textContent = "";
      }

      if (ok && contactoEstado) {
        contactoEstado.textContent =
          "Mensaje enviado correctamente. El equipo de ConectaSalud se pondrá en contacto contigo.";
        contactForm.reset();
        updateSettingsSummary();
      }
    });
  }
});
