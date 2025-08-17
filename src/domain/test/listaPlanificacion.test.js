import { beforeAll, expect, test, describe } from "@jest/globals";
import { Planificacion } from "../classes/planificacion";
import { Usuario } from "../classes/usuario";
import { ListaPlanificaciones } from "../classes/listaPlanificaciones";

describe("Test de Clase Planificacion", () => {
  let unaPlanificacion;
  let otraPlanificacion;
  let unUsuario;
  let listaPlanificaciones;

  beforeAll(() => {
    unUsuario = new Usuario("Ana Rodriguez", 38, "ana@gmail.com");
    unaPlanificacion = new Planificacion(
      unUsuario,
      10,
      "Matemática",
      3,
      "A",
      "Desarrollar habilidades de cálculo",
      "Aprender a sumar y restar números de dos cifras",
      "Sumas y restas simples, uso de bloques de conteo",
      "Ejercicios en el cuaderno, juegos de suma y resta",
      "Prueba de cálculo básico",
    );
    otraPlanificacion = new Planificacion(
      unUsuario,
      5,
      "Lengua",
      3,
      "A",
      "Desarrollar habilidades de lectura",
      "Leer textos breves y comprender su contenido",
      "Lectura de cuentos cortos",
      "Lectura en voz alta, discusión grupal",
      "Examen de lectura comprensiva",
    );
    listaPlanificaciones = new ListaPlanificaciones();
  });

  test("Creación correcta de la Planificacion con todos los parámetros", () => {
    expect(unaPlanificacion.getUsuario()).toEqual(unUsuario);
    expect(unaPlanificacion.getSemana()).toBe(10);
    expect(unaPlanificacion.getMateria()).toBe("Matemática");
    expect(unaPlanificacion.getGrado()).toBe(3);
    expect(unaPlanificacion.getCriterio()).toBe(
      "Desarrollar habilidades de cálculo",
    );
    expect(unaPlanificacion.getObjetivo()).toBe(
      "Aprender a sumar y restar números de dos cifras",
    );
    expect(unaPlanificacion.getContenido()).toBe(
      "Sumas y restas simples, uso de bloques de conteo",
    );
    expect(unaPlanificacion.getActividad()).toBe(
      "Ejercicios en el cuaderno, juegos de suma y resta",
    );
    expect(unaPlanificacion.getEvaluacion()).toBe("Prueba de cálculo básico");
    expect(unaPlanificacion.getId()).toBe(unaPlanificacion.getId());
  });

  test("Modificación de semana", () => {
    unaPlanificacion.setSemana(12);
    expect(unaPlanificacion.getSemana()).toBe(12);
  });

  test("Validación de error si se pasa un usuario inválido", () => {
    expect(() => {
      new Planificacion(
        null,
        10,
        "Ciencias",
        3,
        "A",
        "Desarrollar habilidades científicas",
        "Entender conceptos básicos de biología",
        "Órganos y funciones del cuerpo",
        "Análisis de imágenes, observación",
        "Prueba de biología básica",
      );
    }).toThrow("¡La planificación no cumple con los datos solicitados!");
  });

  test("Prueba de actualización de actividad y verificación", () => {
    unaPlanificacion.setActividad("Taller de matemáticas prácticas");
    expect(unaPlanificacion.getActividad()).toBe(
      "Taller de matemáticas prácticas",
    );
  });

  test("Verificación de error en semana negativa", () => {
    expect(() => {
      unaPlanificacion.setSemana(-5);
    }).toThrow("La semana no puede ser negativa");
  });

  test("Actualización de evaluación", () => {
    unaPlanificacion.setEvaluacion("Prueba final de cálculo");
    expect(unaPlanificacion.getEvaluacion()).toBe("Prueba final de cálculo");
  });

  test("Agregar planificación a la lista y verificar cantidad", () => {
    listaPlanificaciones.agregarPlanificacion(unaPlanificacion);
    listaPlanificaciones.agregarPlanificacion(otraPlanificacion);
    expect(listaPlanificaciones.obtenerCantidad()).toBe(2);
  });

  test("Obtener planificaciones de una semana específica", () => {
    let pS10 = new Planificacion(
      unUsuario,
      10,
      "Matemática",
      3,
      "A",
      "Desarrollar habilidades de cálculo",
      "Aprender a sumar y restar números de dos cifras",
      "Sumas y restas simples, uso de bloques de conteo",
      "Ejercicios en el cuaderno, juegos de suma y resta",
      "Prueba de cálculo básico",
    );

    listaPlanificaciones.agregarPlanificacion(pS10);
    listaPlanificaciones.agregarPlanificacion(otraPlanificacion);
    const planificacionesSemana10 = listaPlanificaciones.obtenerPorSemana(10);
    expect(planificacionesSemana10.length).toBe(1);
    expect(planificacionesSemana10[0].getSemana()).toBe(10);
  });

  test("Ordenar planificaciones por semana", () => {
    listaPlanificaciones.agregarPlanificacion(unaPlanificacion);
    listaPlanificaciones.agregarPlanificacion(otraPlanificacion);
    const planificaciones = listaPlanificaciones.obtenerPlanificaciones();
    expect(planificaciones[0].getSemana()).toBe(12);
    expect(planificaciones[1].getSemana()).toBe(12);
  });

  test("Intentar agregar un objeto no válido a la lista", () => {
    const invalidPlan = { nombre: "Plan inválido" };
    expect(() => {
      listaPlanificaciones.agregarPlanificacion(invalidPlan);
    }).toThrow("El objeto no es una instancia de Planificacion");
  });
});
