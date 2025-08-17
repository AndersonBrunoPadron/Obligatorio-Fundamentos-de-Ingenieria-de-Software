import { Usuario } from "./usuario.js";

export class Planificacion {
  #usuario;
  #semana;
  #materia;
  #grado;
  #grupo;
  #criterio;
  #objetivo;
  #contenido;
  #actividad;
  #evaluacion;
  #id;

  /**
   * Crea una instancia de la clase.
   * @param {Usuario} usuario
   * @param {number} semana
   * @param {string} materia
   * @param {number} grado
   * @param {string} grupo
   * @param {string} criterio
   * @param {string} objetivo
   * @param {string} contenido
   * @param {string} actividad
   * @param {string} evaluacion
   * @param {number} [id=Math.floor(Math.random() * 1000000)]
   */
  constructor(
    usuario,
    semana,
    materia,
    grado,
    grupo,
    criterio,
    objetivo,
    contenido,
    actividad,
    evaluacion,
    id = Math.floor(Math.random() * 1000000),
  ) {
    if (
      !usuario ||
      !semana ||
      !grupo ||
      !materia ||
      !criterio ||
      !objetivo ||
      !contenido ||
      !actividad ||
      !evaluacion
    ) {
      throw new Error("¡La planificación no cumple con los datos solicitados!");
    }
    this.#usuario = usuario;
    this.#semana = semana;
    this.#materia = materia;
    this.#grado = grado;
    this.#grupo = grupo;
    this.#criterio = criterio;
    this.#objetivo = objetivo;
    this.#contenido = contenido;
    this.#actividad = actividad;
    this.#evaluacion = evaluacion;
    this.#id = id;
  }

  /**
   * @return {number}
   */
  getId() {
    return this.#id;
  }

  /**
   * @return {Usuario}
   */
  getUsuario() {
    return this.#usuario;
  }

  /**
   * @return {number}
   */
  getSemana() {
    return this.#semana;
  }

  /**
   * @return {string}
   */
  getMateria() {
    return this.#materia;
  }

  /**
   * @return {number}
   */
  getGrado() {
    return this.#grado;
  }

  /**
   * @return {string}
   */
  getGrupo() {
    return this.#grupo;
  }

  /**
   * @return {string}
   */
  getCriterio() {
    return this.#criterio;
  }

  /**
   * @return {string}
   */
  getObjetivo() {
    return this.#objetivo;
  }

  /**
   * @return {string}
   */
  getContenido() {
    return this.#contenido;
  }

  /**
   * @return {string}
   */
  getActividad() {
    return this.#actividad;
  }

  /**
   * @return {string}
   */
  getEvaluacion() {
    return this.#evaluacion;
  }

  /**
   * @param {Usuario} usuario
   */
  setUsuario(usuario) {
    if (!(usuario instanceof Usuario)) {
      throw new Error("Usuario inválido");
    }
    this.#usuario = usuario;
  }

  /**
   * @param {number} semana
   */
  setSemana(semana) {
    if (typeof semana !== "number" || semana <= 0) {
      throw new Error("La semana no puede ser negativa");
    }
    this.#semana = semana;
  }

  /**
   * @param {string} materia
   */
  setMateria(materia) {
    if (typeof materia !== "string" || materia.trim() === "") {
      throw new Error("La materia debe ser una cadena de texto no vacía.");
    }
    this.#materia = materia;
  }

  /**
   * @param {number} grado
   */
  setGrado(grado) {
    if (typeof grado !== "number" || grado <= 0) {
      throw new Error("El grado debe ser un número positivo.");
    }
    this.#grado = grado;
  }

  /**
   * @param {string} grupo
   */
  setGrupo(grupo) {
    if (typeof grupo !== "string" || grupo.trim() === "") {
      throw new Error("El grupo debe ser una cadena de texto no vacía.");
    }
    this.#grupo = grupo;
  }

  /**
   * @param {string} criterio
   */
  setCriterio(criterio) {
    if (typeof criterio !== "string" || criterio.trim() === "") {
      throw new Error("El criterio debe ser una cadena de texto no vacía.");
    }
    this.#criterio = criterio;
  }

  /**
   * @param {string} objetivo
   */
  setObjetivo(objetivo) {
    if (typeof objetivo !== "string" || objetivo.trim() === "") {
      throw new Error("El objetivo debe ser una cadena de texto no vacía.");
    }
    this.#objetivo = objetivo;
  }

  /**
   * @param {string} contenido
   */
  setContenido(contenido) {
    if (typeof contenido !== "string" || contenido.trim() === "") {
      throw new Error("El contenido debe ser una cadena de texto no vacía.");
    }
    this.#contenido = contenido;
  }

  /**
   * @param {string} actividad
   */
  setActividad(actividad) {
    if (typeof actividad !== "string" || actividad.trim() === "") {
      throw new Error("La actividad debe ser una cadena de texto no vacía.");
    }
    this.#actividad = actividad;
  }

  /**
   * @param {string} evaluacion
   */
  setEvaluacion(evaluacion) {
    if (typeof evaluacion !== "string" || evaluacion.trim() === "") {
      throw new Error("La evaluación debe ser una cadena de texto no vacía.");
    }
    this.#evaluacion = evaluacion;
  }
}
