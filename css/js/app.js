document.addEventListener("DOMContentLoaded", () => {
  // Menú móvil
  const menuBtn = document.getElementById("menu-btn");
  const mainNav = document.getElementById("main-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", () => {
      const open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!open));
      mainNav.classList.toggle("is-open", !open);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 768) {
          menuBtn.setAttribute("aria-expanded", "false");
          mainNav.classList.remove("is-open");
        }
      });
    });
  }

  // Segmentos
  const segBtns = document.querySelectorAll(".seg-btn");
  segBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      segBtns.forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
    });
  });

  // Calendario: editar horario laboral
  const btnEditarHorario = document.getElementById("btn-editar-horario");
  const textoHorario = document.getElementById("texto-horario");
  let horarioCambiado = false;

  if (btnEditarHorario && textoHorario) {
    btnEditarHorario.addEventListener("click", () => {
      horarioCambiado = !horarioCambiado;
      textoHorario.innerHTML = horarioCambiado
        ? "<strong>Horario laboral:</strong> Lunes a sábado, 8:00 a. m. a 4:00 p. m."
        : "<strong>Horario laboral:</strong> Lunes a viernes, 7:00 a. m. a 3:00 p. m.";
    });
  }

  // Centros: buscar y registrar
  const buscarCentro = document.getElementById("buscar-centro");
  const itemsCentro = document.querySelectorAll("#lista-centros li");

  if (buscarCentro) {
    buscarCentro.addEventListener("input", () => {
      const q = buscarCentro.value.trim().toLowerCase();
      itemsCentro.forEach((li) => {
        const match = li.textContent.toLowerCase().includes(q);
        li.classList.toggle("hidden-item", !match);
      });
    });
  }

  const formCentro = document.getElementById("form-centro");
  const nombreCentro = document.getElementById("nombre-centro");
  const especialidadCentro = document.getElementById("especialidad-centro");
  const errCentro = document.getElementById("err-centro");
  const errEsp = document.getElementById("err-esp");
  const msgCentro = document.getElementById("msg-centro");

  if (formCentro) {
    formCentro.addEventListener("submit", (e) => {
      e.preventDefault();
      let valido = true;

      if (!nombreCentro.value.trim()) {
        errCentro.textContent = "Escribe el nombre del centro médico.";
        valido = false;
      } else {
        errCentro.textContent = "";
      }

      if (!especialidadCentro.value.trim()) {
        errEsp.textContent = "Escribe los servicios o especialidad.";
        valido = false;
      } else {
        errEsp.textContent = "";
      }

      if (valido && msgCentro) {
        msgCentro.textContent = "Centro registrado: " + nombreCentro.value.trim() + ".";
        formCentro.reset();
      }
    });
  }

  // Presupuesto: reportar gasto no realizado
  const btnReportarGasto = document.getElementById("btn-reportar-gasto");
  const saldoRestante = document.getElementById("saldo-restante");
  const homeSaldo = document.getElementById("home-saldo");
  const msgGasto = document.getElementById("msg-gasto");
  let reportado = false;

  if (btnReportarGasto && saldoRestante && msgGasto) {
    btnReportarGasto.addEventListener("click", () => {
      if (!reportado) {
        reportado = true;
        saldoRestante.textContent = "S/ 30";
        if (homeSaldo) homeSaldo.textContent = "S/ 30";
        msgGasto.textContent = "Gasto no realizado reportado. Saldo actualizado a S/ 30.";
      } else {
        msgGasto.textContent = "Este gasto ya fue reportado.";
      }
    });
  }

  // Ajustes: tamaño de texto, adulto mayor y familia
  const tamanoTexto = document.getElementById("tamano-texto");
  const bloqueoAdultoMayor = document.getElementById("bloqueo-adulto-mayor");
  const perfilConfig = document.getElementById("perfil-config");
  const estadoAjustes = document.getElementById("estado-ajustes");

  function actualizarAjustes() {
    if (!estadoAjustes) return;
    const tamLabel = tamanoTexto ? tamanoTexto.options[tamanoTexto.selectedIndex].text : "Normal (16px)";
    const protLabel = bloqueoAdultoMayor && bloqueoAdultoMayor.checked ? "Activada" : "Desactivada";
    const perfLabel = perfilConfig ? perfilConfig.value : "Para mí (Valeria)";

    estadoAjustes.textContent =
      "Activo: " + perfLabel + " · Texto: " + tamLabel + " · Protección adulto mayor: " + protLabel + ".";
  }

  if (tamanoTexto) {
    tamanoTexto.addEventListener("change", () => {
      document.documentElement.style.setProperty("--tamano-base", tamanoTexto.value);
      actualizarAjustes();
    });
  }

  if (bloqueoAdultoMayor) {
    bloqueoAdultoMayor.addEventListener("change", actualizarAjustes);
  }

  if (perfilConfig) {
    perfilConfig.addEventListener("change", actualizarAjustes);
  }
});
