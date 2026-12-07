document.addEventListener("DOMContentLoaded", () => {
  // 1. Menú móvil y navegación activa
  const menuBtn = document.getElementById("mobile-menu-btn");
  const sidebar = document.getElementById("sidebar-nav");
  const sideLinks = document.querySelectorAll(".side-link");

  if (menuBtn && sidebar) {
    menuBtn.addEventListener("click", () => {
      const open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!open));
      sidebar.classList.toggle("is-open", !open);
    });

    sideLinks.forEach((link) => {
      link.addEventListener("click", () => {
        sideLinks.forEach((l) => l.classList.remove("is-active"));
        link.classList.add("is-active");
        if (window.innerWidth < 900) {
          menuBtn.setAttribute("aria-expanded", "false");
          sidebar.classList.remove("is-open");
        }
      });
    });
  }

  // 2. Segmentos (Adulto que trabaja / Adulto mayor / Centro médico)
  const segPills = document.querySelectorAll(".seg-pill");
  const topbarGreeting = document.getElementById("topbar-greeting");
  const homeSubText = document.getElementById("home-sub-text");
  const sidebarUserName = document.getElementById("sidebar-user-name");

  segPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      segPills.forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      const seg = btn.dataset.seg;

      if (topbarGreeting) topbarGreeting.textContent = "Hola, Valeria · " + seg;
      if (sidebarUserName) sidebarUserName.textContent = "Valeria · " + seg;

      if (homeSubText) {
        if (seg === "Adulto mayor") {
          homeSubText.textContent = "Vista clara y asistida para adultos mayores con apoyo familiar.";
        } else if (seg === "Centro médico") {
          homeSubText.textContent = "Gestión de horarios laborales, disponibilidad y registro de centros.";
        } else {
          homeSubText.textContent = "Espacio para cuidar de ti y los tuyos.";
        }
      }
    });
  });

  // 3. Recordatorios interactivos y minicalendario semanal
  const checkBtns = document.querySelectorAll(".mini-check-btn");
  const reminderCount = document.getElementById("reminder-count");

  function actualizarContadorRecordatorios() {
    const pendientes = document.querySelectorAll('.mini-check-btn[data-done="false"]').length;
    if (reminderCount) {
      reminderCount.textContent = String(pendientes).padStart(2, "0");
    }
  }

  checkBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const done = btn.dataset.done === "true";
      btn.dataset.done = String(!done);
      btn.textContent = !done ? "Listo" : "Marcar";
      btn.classList.toggle("is-checked", !done);
      btn.closest("li").classList.toggle("is-done", !done);
      actualizarContadorRecordatorios();
    });
  });

  const dayMiniBtns = document.querySelectorAll(".day-mini");
  const miniDayDetail = document.getElementById("mini-day-detail");
  dayMiniBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      dayMiniBtns.forEach((d) => d.classList.remove("is-today"));
      btn.classList.add("is-today");
      if (miniDayDetail && btn.dataset.dayInfo) {
        miniDayDetail.textContent = btn.dataset.dayInfo;
      }
    });
  });

  // 4. Calendario: editar horario y alternar celdas (Ocupado / Cita / Libre)
  const btnEditarHorario = document.getElementById("btn-editar-horario");
  const editorHorarioBox = document.getElementById("editor-horario-box");
  const btnGuardarHorario = document.getElementById("btn-guardar-horario");
  const inputDias = document.getElementById("input-dias-laborales");
  const inputHoras = document.getElementById("input-horas-laborales");
  const horarioTexto = document.getElementById("horario-texto");

  if (btnEditarHorario && editorHorarioBox) {
    btnEditarHorario.addEventListener("click", () => {
      editorHorarioBox.classList.toggle("hidden");
    });
  }

  if (btnGuardarHorario && horarioTexto && inputDias && inputHoras) {
    btnGuardarHorario.addEventListener("click", () => {
      const dias = inputDias.value.trim() || "Lunes a viernes";
      const horas = inputHoras.value.trim() || "7:00 a. m. a 3:00 p. m.";
      horarioTexto.textContent = dias + " · " + horas;
      editorHorarioBox.classList.add("hidden");
    });
  }

  const slotCells = document.querySelectorAll(".slot-toggleable");
  slotCells.forEach((cell) => {
    cell.addEventListener("click", () => {
      if (cell.classList.contains("cell-ocupado")) {
        cell.classList.remove("cell-ocupado");
        cell.classList.add("cell-cita");
        cell.textContent = "Cita";
      } else if (cell.classList.contains("cell-cita")) {
        cell.classList.remove("cell-cita");
        cell.textContent = "";
      } else {
        cell.classList.add("cell-ocupado");
        cell.textContent = "Ocupado";
      }
    });
  });

  // 5. Centros: filtro en vivo, reserva rápida y registro de centro médico
  const buscarCentro = document.getElementById("buscar-centro");
  const centerCards = document.querySelectorAll(".center-card");
  const msgReservaCentro = document.getElementById("msg-reserva-centro");

  if (buscarCentro) {
    buscarCentro.addEventListener("input", () => {
      const term = buscarCentro.value.trim().toLowerCase();
      centerCards.forEach((card) => {
        const hay = (card.dataset.search || card.textContent).toLowerCase().includes(term);
        card.classList.toggle("hidden", !hay);
      });
    });
  }

  document.querySelectorAll(".btn-reservar-centro").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (msgReservaCentro) {
        msgReservaCentro.textContent = "Disponibilidad consultada en " + btn.dataset.centro + ". Revisa tu Calendario para agendar.";
      }
    });
  });

  const btnToggleRegistro = document.getElementById("btn-toggle-registro");
  const registroBox = document.getElementById("registro-centro-box");
  const formRegistro = document.getElementById("form-registro-centro");
  const regNombre = document.getElementById("reg-nombre");
  const regEsp = document.getElementById("reg-esp");
  const errRegNombre = document.getElementById("err-reg-nombre");
  const errRegEsp = document.getElementById("err-reg-esp");
  const msgRegCentro = document.getElementById("msg-reg-centro");

  if (btnToggleRegistro && registroBox) {
    btnToggleRegistro.addEventListener("click", () => {
      registroBox.classList.toggle("hidden");
    });
  }

  if (formRegistro) {
    formRegistro.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;

      if (!regNombre.value.trim()) {
        errRegNombre.textContent = "Ingresa el nombre del centro médico.";
        ok = false;
      } else {
        errRegNombre.textContent = "";
      }

      if (!regEsp.value.trim()) {
        errRegEsp.textContent = "Ingresa las especialidades y horario laboral.";
        ok = false;
      } else {
        errRegEsp.textContent = "";
      }

      if (ok && msgRegCentro) {
        msgRegCentro.textContent = "Centro médico registrado: " + regNombre.value.trim() + ".";
        formRegistro.reset();
      }
    });
  }

  // 6. Presupuesto: reportar gasto no realizado y aplicar promoción
  let saldoActual = 15;
  const presupuestoQueda = document.getElementById("presupuesto-queda");
  const homeSaldoBig = document.getElementById("home-saldo-big");

  function refrescarSaldo() {
    const fmt = "S/ " + saldoActual.toFixed(2);
    if (presupuestoQueda) presupuestoQueda.textContent = fmt;
    if (homeSaldoBig) homeSaldoBig.textContent = fmt;
  }

  const btnReportarGasto = document.getElementById("btn-reportar-gasto");
  const listaProximos = document.getElementById("lista-proximos-gastos");
  const msgReporteGasto = document.getElementById("msg-reporte-gasto");

  if (btnReportarGasto && msgReporteGasto) {
    btnReportarGasto.addEventListener("click", () => {
      const ultimoGasto = listaProximos ? listaProximos.querySelector("li:last-child") : null;
      if (ultimoGasto) {
        const devuelto = Number(ultimoGasto.dataset.monto || 15);
        saldoActual += devuelto;
        ultimoGasto.remove();
        refrescarSaldo();
        msgReporteGasto.textContent = "Gasto no realizado reportado (+S/ " + devuelto + ".00 devueltos al saldo).";
      } else {
        msgReporteGasto.textContent = "No hay próximos gastos pendientes por reportar.";
      }
    });
  }

  const btnAplicarPromo = document.getElementById("btn-aplicar-promo");
  const msgPromo = document.getElementById("msg-promo");
  let promoAplicada = false;

  if (btnAplicarPromo && msgPromo) {
    btnAplicarPromo.addEventListener("click", () => {
      if (!promoAplicada && saldoActual >= 10) {
        promoAplicada = true;
        saldoActual -= 10;
        refrescarSaldo();
        msgPromo.textContent = "Promoción Chequeo Bucal (S/ 10.00) aplicada a tu plan.";
      } else if (promoAplicada) {
        msgPromo.textContent = "Ya aplicaste esta promoción.";
      } else {
        msgPromo.textContent = "Saldo insuficiente para aplicar la promoción.";
      }
    });
  }

  // 7. Ajustes: tamaño de texto, situaciones adulto mayor y configuración familiar
  const sizeBtns = document.querySelectorAll(".size-btn");
  const btnSimplificar = document.getElementById("btn-toggle-simplificar");
  const btnFamilia = document.getElementById("btn-toggle-familia");
  const sidebarFamilyBtn = document.getElementById("sidebar-family-btn");
  const btnSwitchProfile = document.getElementById("btn-switch-profile");
  const selectPerfil = document.getElementById("select-perfil-ajustes");
  const sidebarUserSub = document.getElementById("sidebar-user-sub");
  const resumenAjustes = document.getElementById("resumen-ajustes");

  let tamanoActual = "16px";
  let simplificadoActivo = true;
  let familiaActiva = true;

  document.body.classList.add("senior-simplified");

  function actualizarResumenAjustes() {
    document.body.classList.toggle("senior-simplified", simplificadoActivo);
    const perfil = selectPerfil ? selectPerfil.value : "Para mí (Valeria · Adulto)";
    const modoSimp = simplificadoActivo ? "Activado" : "Desactivado";
    const modoFam = familiaActiva ? "Familia habilitada" : "Solo personal";

    if (sidebarUserSub) {
      sidebarUserSub.textContent = perfil;
    }
    if (resumenAjustes) {
      resumenAjustes.textContent =
        "Perfil: " + perfil + " · Texto: " + tamanoActual + " · Modo adulto mayor: " + modoSimp + " · " + modoFam + ".";
    }
  }

  sizeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tamanoActual = btn.dataset.size || "16px";
      document.documentElement.style.setProperty("--font-size-base", tamanoActual);
      actualizarResumenAjustes();
    });
  });

  if (btnSimplificar) {
    btnSimplificar.addEventListener("click", () => {
      simplificadoActivo = !simplificadoActivo;
      btnSimplificar.setAttribute("aria-pressed", String(simplificadoActivo));
      btnSimplificar.textContent = simplificadoActivo ? "Activado" : "Desactivado";
      actualizarResumenAjustes();
    });
  }

  if (btnFamilia) {
    btnFamilia.addEventListener("click", () => {
      familiaActiva = !familiaActiva;
      btnFamilia.setAttribute("aria-pressed", String(familiaActiva));
      btnFamilia.textContent = familiaActiva ? "Configurar familia" : "Solo mi perfil";
      actualizarResumenAjustes();
    });
  }

  if (selectPerfil) {
    selectPerfil.addEventListener("change", actualizarResumenAjustes);
  }

  function irAConfigFamilia() {
    if (selectPerfil) {
      selectPerfil.value = "Para mi familia (Adulto mayor asistido)";
      actualizarResumenAjustes();
    }
    document.getElementById("sec-ajustes")?.scrollIntoView({ behavior: "smooth" });
  }

  if (sidebarFamilyBtn) sidebarFamilyBtn.addEventListener("click", irAConfigFamilia);
  if (btnSwitchProfile) btnSwitchProfile.addEventListener("click", irAConfigFamilia);
});
