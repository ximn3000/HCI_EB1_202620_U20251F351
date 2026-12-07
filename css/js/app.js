document.addEventListener("DOMContentLoaded", () => {
  // Menú móvil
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

  // Segmentos en Home
  const segPills = document.querySelectorAll(".seg-pill");
  const topbarGreeting = document.getElementById("topbar-greeting");

  segPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      segPills.forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      if (topbarGreeting) {
        topbarGreeting.textContent = "Hola, Valeria · " + btn.dataset.seg;
      }
    });
  });

  // Editar horario laboral
  const btnEditarHorario = document.getElementById("btn-editar-horario");
  const horarioTexto = document.getElementById("horario-texto");
  let horarioEditado = false;

  if (btnEditarHorario && horarioTexto) {
    btnEditarHorario.addEventListener("click", () => {
      horarioEditado = !horarioEditado;
      horarioTexto.textContent = horarioEditado
        ? "Lunes a sábado · 8:00 a. m. a 4:00 p. m."
        : "Lunes a viernes · 7:00 a. m. a 3:00 p. m.";
    });
  }

  // Buscar centros y registrar centro médico
  const buscarCentro = document.getElementById("buscar-centro");
  const centerCards = document.querySelectorAll(".center-card");

  if (buscarCentro) {
    buscarCentro.addEventListener("input", () => {
      const term = buscarCentro.value.trim().toLowerCase();
      centerCards.forEach((card) => {
        const hay = (card.dataset.search || card.textContent).toLowerCase().includes(term);
        card.classList.toggle("hidden", !hay);
      });
    });
  }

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
        errRegEsp.textContent = "Ingresa las especialidades y horario.";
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

  // Presupuesto: reportar gasto no realizado
  const btnReportarGasto = document.getElementById("btn-reportar-gasto");
  const presupuestoQueda = document.getElementById("presupuesto-queda");
  const homeSaldoBig = document.getElementById("home-saldo-big");
  const msgReporteGasto = document.getElementById("msg-reporte-gasto");
  let gastoReportado = false;

  if (btnReportarGasto && presupuestoQueda && msgReporteGasto) {
    btnReportarGasto.addEventListener("click", () => {
      if (!gastoReportado) {
        gastoReportado = true;
        presupuestoQueda.textContent = "S/ 30.00";
        if (homeSaldoBig) homeSaldoBig.textContent = "S/ 30.00";
        msgReporteGasto.textContent = "Gasto no realizado reportado. Te quedan S/ 30.00.";
      } else {
        msgReporteGasto.textContent = "Este gasto ya fue reportado.";
      }
    });
  }

  // Ajustes: tamaño de texto, adulto mayor y familia
  const sizeBtns = document.querySelectorAll(".size-btn");
  const btnSimplificar = document.getElementById("btn-toggle-simplificar");
  const btnFamilia = document.getElementById("btn-toggle-familia");
  const selectPerfil = document.getElementById("select-perfil-ajustes");
  const resumenAjustes = document.getElementById("resumen-ajustes");

  let tamanoActual = "16px";
  let simplificadoActivo = true;
  let familiaActiva = true;

  function actualizarResumenAjustes() {
    if (!resumenAjustes) return;
    const perfil = selectPerfil ? selectPerfil.value : "Para mí (Valeria · Adulto)";
    const modoSimp = simplificadoActivo ? "Activado" : "Desactivado";
    const modoFam = familiaActiva ? "Familia habilitada" : "Solo personal";
    resumenAjustes.textContent =
      "Perfil: " + perfil + " · Texto: " + tamanoActual + " · Modo adulto mayor: " + modoSimp + " · " + modoFam + ".";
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
});
