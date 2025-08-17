import { beforeAll, expect, test, describe } from "@jest/globals";
import { Usuario } from "../classes/usuario";

describe("Test de la clase Usuario", () => {
  let u1;

  beforeAll(() => {
    u1 = new Usuario("Ana Rodriguez", 38, "ana@gmail.com");
  });

  test("Creación correcta de un usuario", () => {
    expect(u1.nombre).toBe("Ana Rodriguez");
    expect(u1.edad).toBe(38);
    expect(u1.mail).toBe("ana@gmail.com");
  });

  test("Verificación de la propiedad nombre", () => {
    expect(u1.nombre).toBe("Ana Rodriguez");
  });

  test("Verificación de la propiedad edad", () => {
    expect(u1.edad).toBe(38);
  });

  test("Verificación de la propiedad mail", () => {
    expect(u1.mail).toBe("ana@gmail.com");
  });

  test("Modificación de nombre", () => {
    u1.nombre = "Carlos Pérez";
    expect(u1.nombre).toBe("Carlos Pérez");
  });

  test("Modificación de edad", () => {
    u1.edad = 40;
    expect(u1.edad).toBe(40);
  });

  test("Modificación de mail", () => {
    u1.mail = "carlos.perez@gmail.com";
    expect(u1.mail).toBe("carlos.perez@gmail.com");
  });

  test("Verificación de valores no modificables (propiedades privadas)", () => {
    expect(() => {
      u1.setNombre("Nuevo Nombre");
    }).toThrow();

    expect(() => {
      u1.setEdad(30);
    }).toThrow();

    expect(() => {
      u1.setMail("nuevo.mail@gmail.com");
    }).toThrow();
  });
});
