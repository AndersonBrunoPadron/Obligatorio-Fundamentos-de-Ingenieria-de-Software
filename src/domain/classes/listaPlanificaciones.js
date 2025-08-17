import { Planificacion } from "./planificacion.js";

export class ListaPlanificaciones {
  #planificaciones;

  constructor() {
    this.#planificaciones = [];
  }

  /**
   *
   * @param {Planificacion} planificacion
   */
  agregarPlanificacion(planificacion) {
    if (planificacion instanceof Planificacion) {
      this.#planificaciones.push(planificacion);
      this.#planificaciones.sort((a, b) => b.getSemana() - a.getSemana());
    } else {
      throw new Error("El objeto no es una instancia de Planificacion");
    }
  }

  /**
   *
   * @return {Array<Planificacion>}
   */
  obtenerPlanificaciones() {
    return this.#planificaciones;
  }

  /**
   *
   * @param {number} semana
   * @return {Array<Planificacion>}
   */
  obtenerPorSemana(semana) {
    return this.#planificaciones.filter(
      (planificacion) => planificacion.getSemana() === semana,
    );
  }

  /**
   *
   * @return {number}
   */
  obtenerCantidad() {
    return this.#planificaciones.length;
  }
}
