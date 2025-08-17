import { materias } from "../domain/data/materias.js";
import { grados } from "../domain/data/grados.js";
import { semanas } from "../domain/data/semanas.js";
import { Planificacion } from "../domain/classes/planificacion.js";
import planificaciones from "../domain/data/planificaciones.js";
// import listaPlanificaciones from "../domain/data/planificaciones.js";

// eslint-disable-next-line max-statements
document.addEventListener("DOMContentLoaded", () => {
  mostrarSoloHome();
  cargarMaterias();
  cargarGrados();
  cargarSemanas();

  setupFiltroSection();
  cargarPlanificaciones();

  document
    .getElementById("btn-inicio")
    .addEventListener("click", () => manejarClick("idHome", "btn-inicio"));

  document
    .getElementById("btn-inicio-chico")
    .addEventListener("click", () =>
      manejarClick("idHome", "btn-inicio-chico"),
    );

  document
    .getElementById("btn-planificacion")
    .addEventListener("click", () =>
      manejarClick("idPlanificacion", "btn-planificacion"),
    );

  document
    .getElementById("btn-planificacion-chico")
    .addEventListener("click", () =>
      manejarClick("idPlanificacion", "btn-planificacion-chico"),
    );

  document
    .getElementById("btn-seguimiento")
    .addEventListener("click", () =>
      manejarClick("idSeguimiento", "btn-seguimiento"),
    );

  document
    .getElementById("btn-seguimiento-chico")
    .addEventListener("click", () =>
      manejarClick("idSeguimiento", "btn-seguimiento-chico"),
    );

  document
    .getElementById("btn-alineacion")
    .addEventListener("click", () =>
      manejarClick("idAlineacion", "btn-alineacion"),
    );

  document
    .getElementById("btn-alineacion-chico")
    .addEventListener("click", () =>
      manejarClick("idAlineacion", "btn-alineacion-chico"),
    );

  document
    .getElementById("btn-gestion")
    .addEventListener("click", () => manejarClick("idGestion", "btn-gestion"));

  document
    .getElementById("btn-gestion-chico")
    .addEventListener("click", () =>
      manejarClick("idGestion", "btn-gestion-chico"),
    );

  document
    .getElementById("form-planificacion")
    .addEventListener("submit", (event) => {
      event.preventDefault();
      crearNuevaPlanificacion();
      let form = document.getElementById("form-planificacion");
      form.reset();
    });

  document
    .getElementById("btn-crear-planificaion")
    .addEventListener("click", () => {
      mostrarSeccion("idPlanificacion");
    });

  document
    .getElementById("btn-modo-oscuro")
    .addEventListener("click", toggleDarkMode);

  agregarEventosHover();
});

function mostrarSoloHome() {
  mostrarSeccion("idHome");
  aplicarEstiloBoton("btn-inicio");
}

function mostrarSeccion(seccionId) {
  const sectionIds = [
    "idHome",
    "idPlanificacion",
    "idSeguimiento",
    "idAlineacion",
    "idGestion",
  ];

  sectionIds.forEach((id) => {
    const section = document.getElementById(id);
    if (section) {
      if (id === seccionId) {
        section.classList.remove("d-none");
      } else {
        section.classList.add("d-none");
      }
    } else {
      console.warn(`No se encontró una sección con el id: ${id}`);
    }
  });
}

function manejarClick(seccionId, botonId) {
  mostrarSeccion(seccionId);
  aplicarEstiloBoton(botonId);
}

function aplicarEstiloBoton(botonId) {
  const botones = document.querySelectorAll(".btn-laterales");
  botones.forEach((boton) => {
    boton.classList.remove("btn-encendido");

    const imagenId = "img-" + boton.id;
    const imagen = document.getElementById(imagenId);
    if (imagen) {
      imagen.src = cambiarImagen(imagen.src, "light");
    }
  });

  const botonSeleccionado = document.getElementById(botonId);
  if (botonSeleccionado) {
    botonSeleccionado.classList.add("btn-encendido");
    const imagenSeleccionada = document.getElementById("img-" + botonId);
    if (imagenSeleccionada) {
      imagenSeleccionada.src = cambiarImagen(imagenSeleccionada.src, "dark");
    }
  }
}

function cambiarImagen(src, modo) {
  if (modo === "dark" && src.includes("light")) {
    return src.replace("light", "dark");
  } else if (modo === "light" && src.includes("dark")) {
    return src.replace("dark", "light");
  }
  return src;
}

// eslint-disable-next-line max-statements
function cargarPlanificaciones() {
  const subHomeSection = document.getElementById("subHome");
  subHomeSection.innerHTML = "";

  const materiaFiltro = document.getElementById("filter-materia").value;
  const semanaFiltro = document.getElementById("filter-semana").value;
  const grupoFiltro = document.getElementById("filter-grupo").value;
  const gradoFiltro = document.getElementById("filter-grado").value;
  const orden = document.getElementById("sort-order").value || "desc";

  let datos = planificaciones.obtenerPlanificaciones();

  if (materiaFiltro) {
    datos = datos.filter((plan) => plan.getMateria() === materiaFiltro);
  }
  if (semanaFiltro) {
    datos = datos.filter((plan) => plan.getSemana() === parseInt(semanaFiltro));
  }
  if (grupoFiltro) {
    datos = datos.filter((plan) => plan.getGrupo() === grupoFiltro);
  }
  if (gradoFiltro) {
    datos = datos.filter((plan) => plan.getGrado() === parseInt(gradoFiltro));
  }

  datos.sort((a, b) => {
    if (orden === "asc") {
      return a.getSemana() - b.getSemana();
    } else {
      return b.getSemana() - a.getSemana();
    }
  });

  datos.forEach((plan, index) => {
    const card = crearCard(plan, index);
    subHomeSection.appendChild(card);
    agregarEventoBoton(card, index);
  });
}

function setupFiltroSection() {
  const homeSection = document.getElementById("idHome");
  homeSection.innerHTML = `
    <div class="rectangle" id="filtroSection"></div>
    <div id="subHome"></div>
  `;

  document.getElementById("filtroSection").innerHTML = `
  <div id="botonesFiltros" class="d-flex justify-content-center align-items-center mb-3">
    <div class="btn-group me-2">
      <label for="sort-order" class="visually-hidden">Ordenar por</label>
      <select id="sort-order" class="form-select form-select-sm me-2 rounded">
        <option value="desc" selected>Ordenar Desc.</option>
        <option value="asc">Ordenar Asc.</option>
      </select>
    </div>
    <div class="btn-group">
      <label for="filter-materia" class="visually-hidden">Filtrar por Materia</label>
      <select id="filter-materia" class="form-select form-select-sm me-2 rounded">
        <option value="" selected>Filtrar por Materia</option>
        <!-- opciones -->
      </select>
      <label for="filter-semana" class="visually-hidden">Filtrar por Semana</label>
      <select id="filter-semana" class="form-select form-select-sm me-2 rounded">
        <option value="" selected>Filtrar por Semana</option>
        <!-- opciones -->
      </select>
      <label for="filter-grupo" class="visually-hidden">Filtrar por Grupo</label>
      <select id="filter-grupo" class="form-select form-select-sm me-2 rounded">
        <option value="" selected>Filtrar por Grupo</option>
        <!-- opciones -->
      </select>
      <label for="filter-grado" class="visually-hidden">Filtrar por Grado</label>
      <select id="filter-grado" class="form-select form-select-sm rounded">
        <option value="" selected>Filtrar por Grado</option>
        <!-- opciones -->
      </select>
    </div>
  </div>
`;

  cargarOpcionesFiltro();

  document
    .getElementById("filter-materia")
    .addEventListener("change", cargarPlanificaciones);
  document
    .getElementById("filter-semana")
    .addEventListener("change", cargarPlanificaciones);
  document
    .getElementById("filter-grupo")
    .addEventListener("change", cargarPlanificaciones);
  document
    .getElementById("filter-grado")
    .addEventListener("change", cargarPlanificaciones);
  document
    .getElementById("sort-order")
    .addEventListener("change", cargarPlanificaciones);
}

// eslint-disable-next-line max-statements
function cargarOpcionesFiltro() {
  const materiaSelect = document.getElementById("filter-materia");
  const semanaSelect = document.getElementById("filter-semana");
  const gradoSelect = document.getElementById("filter-grado");
  const grupoSelect = document.getElementById("filter-grupo");

  materiaSelect.innerHTML =
    "<option selected value=''>Filtrar por Materia</option>";
  semanaSelect.innerHTML =
    "<option selected value=''>Filtrar por Semana</option>";
  gradoSelect.innerHTML =
    "<option selected value=''>Filtrar por Grado</option>";
  grupoSelect.innerHTML =
    "<option selected value=''>Filtrar por Grupo</option>";

  const planList = planificaciones.obtenerPlanificaciones();
  const materiasUnicas = [
    ...new Set(planList.map((plan) => plan.getMateria())),
  ];
  const semanasUnicas = [...new Set(planList.map((plan) => plan.getSemana()))];
  const gradosUnicos = [...new Set(planList.map((plan) => plan.getGrado()))];
  const gruposUnicos = [...new Set(planList.map((plan) => plan.getGrupo()))];

  materiasUnicas.forEach((materia) => {
    const option = document.createElement("option");
    option.value = materia;
    option.textContent = materia;
    materiaSelect.appendChild(option);
  });

  semanasUnicas
    .sort((a, b) => a - b)
    .forEach((semana) => {
      const option = document.createElement("option");
      option.value = semana;
      option.textContent = semana;
      semanaSelect.appendChild(option);
    });

  gradosUnicos
    .sort((a, b) => a - b)
    .forEach((grado) => {
      const option = document.createElement("option");
      option.value = grado;
      option.textContent = grado;
      gradoSelect.appendChild(option);
    });

  gruposUnicos.forEach((grupo) => {
    const option = document.createElement("option");
    option.value = grupo;
    option.textContent = grupo;
    grupoSelect.appendChild(option);
  });
}

function crearCard(plan, index) {
  const card = document.createElement("div");
  card.classList.add("card", "p-3", "mb-3");

  card.innerHTML = `
    <div class="row align-items-center">
      <div class="col text-center">
        <strong>Semana</strong>
        <div>${plan.getSemana()}</div>
      </div>
      <div class="col text-center">
        <strong>Materia</strong>
        <div>${plan.getMateria()}</div>
      </div>
      <div class="col text-center">
        <strong>Grado</strong>
        <div>${plan.getGrado()}</div>
      </div>
      <div class="col text-center">
        <strong>Grupo</strong>
        <div>${plan.getGrupo()}</div>
      </div>
      <div class="col text-end">
        <button class="btn btn-warning w-100" id="btn-${index}">Ver contenido</button>
      </div>
    </div>

    <div id="contenido-${index}" class="contenido-planificacion" style="display: none;">
      <br>
      <h4>Contenido de la planificación:</h4>
      <p><strong>Usuario:</strong> ${plan.getUsuario()}</p>
      <p><strong>Criterio:</strong> ${plan.getCriterio()}</p>
      <p><strong>Objetivo:</strong> ${plan.getObjetivo()}</p>
      <p><strong>Contenido:</strong> ${plan.getContenido()}</p>
      <p><strong>Actividad:</strong> ${plan.getActividad()}</p>
      <p><strong>Evaluación:</strong> ${plan.getEvaluacion()}</p>
    </div>
  `;

  return card;
}

function agregarEventoBoton(card, index) {
  const boton = card.querySelector(`#btn-${index}`);
  boton.addEventListener("click", () => {
    const contenido = document.getElementById(`contenido-${index}`);

    if (contenido.style.display === "none") {
      mostrarContenido(contenido, boton);
    } else {
      ocultarContenido(contenido, boton);
    }
  });
}

function mostrarContenido(contenido, boton) {
  contenido.style.display = "block";
  boton.innerText = "Ocultar contenido";
  boton.classList.remove("btn-warning");
  boton.classList.add("btn-warning-dark");
}

function ocultarContenido(contenido, boton) {
  contenido.style.display = "none";
  boton.innerText = "Ver contenido";
  boton.classList.remove("btn-warning-dark");
  boton.classList.add("btn-warning");
}

function cargarMaterias() {
  const materiaSelect = document.getElementById("materia");

  materiaSelect.innerHTML = "<option selected>Selecciona una opción</option>";

  materias.forEach((materia) => {
    const option = document.createElement("option");
    option.value = materia;
    option.textContent = materia;
    materiaSelect.appendChild(option);
  });
}

function cargarGrados() {
  const gradoSelect = document.getElementById("grado");

  gradoSelect.innerHTML = "<option selected>Selecciona una opción</option>";

  grados.forEach((grado) => {
    const option = document.createElement("option");
    option.value = grado;
    option.textContent = grado;
    gradoSelect.appendChild(option);
  });
}

function cargarSemanas() {
  const semanaSelect = document.getElementById("semana");

  semanaSelect.innerHTML = "<option selected>Selecciona una opción</option>";

  semanas.forEach((semana) => {
    const option = document.createElement("option");
    option.value = semana;
    option.textContent = semana;
    semanaSelect.appendChild(option);
  });
}

function crearNuevaPlanificacion() {
  const usuario = "Ana Rodriguez";
  const materia = document.getElementById("materia").value;
  const grado = parseInt(document.getElementById("grado").value);
  const grupo = document.getElementById("grupo").value;
  const semana = parseInt(document.getElementById("semana").value);
  const criterios = document.getElementById("criterios").value;
  const objetivos = document.getElementById("objetivos").value;
  const contenidos = document.getElementById("contenidos").value;
  const actividades = document.getElementById("actividades").value;
  const evaluacion = document.getElementById("evaluacion").value;

  const nuevaPlanificacion = new Planificacion(
    usuario,
    semana,
    materia,
    grado,
    grupo,
    criterios,
    objetivos,
    contenidos,
    actividades,
    evaluacion,
  );

  console.log(nuevaPlanificacion);
  planificaciones.agregarPlanificacion(nuevaPlanificacion);

  cargarPlanificaciones();
}

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");

  const botonesEncendidos = document.getElementsByClassName("btn-encendido");

  Array.from(botonesEncendidos).forEach((boton) => {
    aplicarEstiloBoton(boton.id);
  });
}

function agregarEventosHover() {
  const botones = document.querySelectorAll(".btn-laterales");
  botones.forEach((boton) => {
    boton.addEventListener("mouseover", () => {
      if (!boton.classList.contains("btn-encendido")) {
        const img = boton.querySelector("img");
        if (img && !img.src.includes("dark")) {
          img.src = img.src.replace("_light", "_dark");
        }
      }
    });

    boton.addEventListener("mouseout", () => {
      if (!boton.classList.contains("btn-encendido")) {
        const img = boton.querySelector("img");
        if (img && img.src.includes("dark")) {
          img.src = img.src.replace("_dark", "_light");
        }
      }
    });
  });
}
