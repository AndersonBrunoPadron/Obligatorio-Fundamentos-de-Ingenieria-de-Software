import { beforeAll, expect, test, describe } from "@jest/globals";
import { Planificacion } from "../classes/planificacion";
import { Usuario } from "../classes/usuario";

describe("Test de la clase Planificacion", () => {
  let p1;
  let unUsuario;
  beforeAll(() => {
    unUsuario = new Usuario("Ana Rodriguez", 38, "ana@gmail.com");
    p1 = new Planificacion(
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
  });

  test("Creación correcta de la Planificación con todos los parámetros", () => {
    expect(p1.getUsuario()).toEqual(unUsuario);
    expect(p1.getSemana()).toBe(10);
    expect(p1.getMateria()).toBe("Matemática");
    expect(p1.getGrado()).toBe(3);
    expect(p1.getGrupo()).toBe("A");
    expect(p1.getCriterio()).toBe("Desarrollar habilidades de cálculo");
    expect(p1.getObjetivo()).toBe(
      "Aprender a sumar y restar números de dos cifras",
    );
    expect(p1.getContenido()).toBe(
      "Sumas y restas simples, uso de bloques de conteo",
    );
    expect(p1.getActividad()).toBe(
      "Ejercicios en el cuaderno, juegos de suma y resta",
    );
    expect(p1.getEvaluacion()).toBe("Prueba de cálculo básico");
    expect(typeof p1.getId()).toBe("number");
  });

  test("Modificación de semana", () => {
    p1.setSemana(12);
    expect(p1.getSemana()).toBe(12);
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

  test("Validación de error si falta algún dato obligatorio", () => {
    expect(() => {
      new Planificacion(
        unUsuario,
        10,
        "",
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
    p1.setActividad("Taller de matemáticas prácticas");
    expect(p1.getActividad()).toBe("Taller de matemáticas prácticas");
  });

  test("Verificación de error en semana negativa", () => {
    expect(() => {
      p1.setSemana(-5);
    }).toThrow("La semana no puede ser negativa");
  });

  test("Actualización de evaluación", () => {
    p1.setEvaluacion("Prueba final de cálculo");
    expect(p1.getEvaluacion()).toBe("Prueba final de cálculo");
  });

  test("Verificación de ID único y aleatorio", () => {
    const p2 = new Planificacion(
      unUsuario,
      11,
      "Lengua",
      2,
      "A",
      "Fomentar la comprensión lectora",
      "Leer textos narrativos",
      "Lectura de cuentos",
      "Lectura en voz alta, discusión en grupo",
      "Evaluación escrita sobre el cuento",
    );
    expect(p2.getId()).not.toBe(p1.getId());
  });

  test("Validación de usuario inválido al setear", () => {
    expect(() => {
      p1.setUsuario(null);
    }).toThrow("Usuario inválido");
  });

  test("Actualización de materia", () => {
    p1.setMateria("Historia");
    expect(p1.getMateria()).toBe("Historia");
  });
  test("Actualización de materia", () => {
    p1.setGrupo("B");
    expect(p1.getGrupo()).toBe("B");
  });

  test("Verificación de asignación correcta de propiedades", () => {
    p1.setCriterio("Desarrollar habilidades críticas");
    p1.setObjetivo("Comprender el impacto histórico");
    p1.setContenido("Estudio de la Revolución Francesa");
    p1.setActividad("Lectura de documentos históricos");
    p1.setEvaluacion("Ensayo de análisis histórico");

    expect(p1.getCriterio()).toBe("Desarrollar habilidades críticas");
    expect(p1.getObjetivo()).toBe("Comprender el impacto histórico");
    expect(p1.getContenido()).toBe("Estudio de la Revolución Francesa");
    expect(p1.getActividad()).toBe("Lectura de documentos históricos");
    expect(p1.getEvaluacion()).toBe("Ensayo de análisis histórico");
  });

  test("Validación de error al setear un grado no válido", () => {
    expect(() => {
      p1.setGrado(-1);
    }).toThrow("El grado debe ser un número positivo.");

    expect(() => {
      p1.setGrado("Cinco");
    }).toThrow("El grado debe ser un número positivo.");

    expect(() => {
      p1.setGrado(null);
    }).toThrow("El grado debe ser un número positivo.");
  });

  describe("Test de agregar y ordenar planificaciones", () => {
    let listaPlanificaciones;
    let otraPlanificacion;

    beforeAll(() => {
      listaPlanificaciones = [];
      otraPlanificacion = new Planificacion(
        unUsuario,
        5,
        "Geografía",
        4,
        "A",
        "Desarrollar habilidades geográficas",
        "Conocer los continentes",
        "Continentes, océanos, mapas",
        "Actividades de localización en mapas",
        "Evaluación de localización de países",
      );
    });

    test("Agregar planificación correctamente", () => {
      listaPlanificaciones.push(p1);
      listaPlanificaciones.push(otraPlanificacion);
      expect(listaPlanificaciones.length).toBe(2);
      expect(listaPlanificaciones[0].getSemana()).toBe(12);
      expect(listaPlanificaciones[1].getSemana()).toBe(5);
    });

    test("Verificar orden de planificaciones por semana", () => {
      listaPlanificaciones.sort((a, b) => b.getSemana() - a.getSemana());
      expect(listaPlanificaciones[0].getSemana()).toBe(12);
      expect(listaPlanificaciones[1].getSemana()).toBe(5);
    });
  });
  test("Validación de usuario inválido al setear", () => {
    const usuarioInvalido = null;

    p1.setUsuario(unUsuario);
    expect(p1.getUsuario()).toEqual(unUsuario);

    expect(() => {
      p1.setUsuario(usuarioInvalido);
    }).toThrow("Usuario inválido");
  });

  test("Validación de la materia en setMateria", () => {
    const materiaValida = "Ciencias";
    p1.setMateria(materiaValida);
    expect(p1.getMateria()).toEqual(materiaValida);

    expect(() => {
      p1.setMateria(123);
    }).toThrow("La materia debe ser una cadena de texto no vacía.");

    expect(() => {
      p1.setMateria("");
    }).toThrow("La materia debe ser una cadena de texto no vacía.");

    expect(() => {
      p1.setMateria("   ");
    }).toThrow("La materia debe ser una cadena de texto no vacía.");
  });

  test("Validación del grupo en setGrupo", () => {
    const grupoValido = "C";
    p1.setGrupo(grupoValido);
    expect(p1.getGrupo()).toEqual(grupoValido);

    expect(() => {
      p1.setGrupo(123);
    }).toThrow("El grupo debe ser una cadena de texto no vacía.");

    expect(() => {
      p1.setGrupo("");
    }).toThrow("El grupo debe ser una cadena de texto no vacía.");

    expect(() => {
      p1.setGrupo("   ");
    }).toThrow("El grupo debe ser una cadena de texto no vacía.");
  });

  test("Validación del grado en setGrado", () => {
    const gradoValido = 5;
    p1.setGrado(gradoValido);
    expect(p1.getGrado()).toEqual(gradoValido);

    expect(() => {
      p1.setGrado("cuarto");
    }).toThrow("El grado debe ser un número positivo.");

    expect(() => {
      p1.setGrado(-3);
    }).toThrow("El grado debe ser un número positivo.");

    expect(() => {
      p1.setGrado(0);
    }).toThrow("El grado debe ser un número positivo.");
  });

  test("Validación del criterio en setCriterio", () => {
    const criterioValido = "Cumplimiento de objetivos";
    p1.setCriterio(criterioValido);
    expect(p1.getCriterio()).toEqual(criterioValido);

    expect(() => {
      p1.setCriterio(123);
    }).toThrow("El criterio debe ser una cadena de texto no vacía.");

    expect(() => {
      p1.setCriterio("");
    }).toThrow("El criterio debe ser una cadena de texto no vacía.");

    expect(() => {
      p1.setCriterio("   ");
    }).toThrow("El criterio debe ser una cadena de texto no vacía.");
  });

  test("Validación del objetivo en setObjetivo", () => {
    const objetivoValido = "Mejorar la comprensión de la suma y resta básica";
    p1.setObjetivo(objetivoValido);
    expect(p1.getObjetivo()).toEqual(objetivoValido);

    expect(() => {
      p1.setObjetivo(123);
    }).toThrow("El objetivo debe ser una cadena de texto no vacía.");

    expect(() => {
      p1.setObjetivo("");
    }).toThrow("El objetivo debe ser una cadena de texto no vacía.");

    expect(() => {
      p1.setObjetivo("   ");
    }).toThrow("El objetivo debe ser una cadena de texto no vacía.");
  });

  test("Validación del contenido en setContenido", () => {
    const contenidoValido = "Operaciones básicas de suma y resta";
    p1.setContenido(contenidoValido);
    expect(p1.getContenido()).toEqual(contenidoValido);

    expect(() => {
      p1.setContenido(123);
    }).toThrow("El contenido debe ser una cadena de texto no vacía.");

    expect(() => {
      p1.setContenido("");
    }).toThrow("El contenido debe ser una cadena de texto no vacía.");

    expect(() => {
      p1.setContenido("   ");
    }).toThrow("El contenido debe ser una cadena de texto no vacía.");
  });

  test("Validación de la actividad en setActividad", () => {
    const actividadValida = "Resolver problemas de suma y resta";
    p1.setActividad(actividadValida);
    expect(p1.getActividad()).toEqual(actividadValida);

    expect(() => {
      p1.setActividad(123);
    }).toThrow("La actividad debe ser una cadena de texto no vacía.");

    expect(() => {
      p1.setActividad("");
    }).toThrow("La actividad debe ser una cadena de texto no vacía.");

    expect(() => {
      p1.setActividad("   ");
    }).toThrow("La actividad debe ser una cadena de texto no vacía.");
  });

  test("Validación de la evaluación en setEvaluacion", () => {
    const evaluacionValida = "Prueba escrita de suma y resta";
    p1.setEvaluacion(evaluacionValida);
    expect(p1.getEvaluacion()).toEqual(evaluacionValida);

    expect(() => {
      p1.setEvaluacion(123);
    }).toThrow("La evaluación debe ser una cadena de texto no vacía.");

    expect(() => {
      p1.setEvaluacion("");
    }).toThrow("La evaluación debe ser una cadena de texto no vacía.");

    expect(() => {
      p1.setEvaluacion("   ");
    }).toThrow("La evaluación debe ser una cadena de texto no vacía.");
  });
});
