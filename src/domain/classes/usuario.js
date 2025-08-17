export class Usuario {
  #nombre;
  #edad;
  #mail;

  /**
   * Crea una instancia de Usuario.
   * @param {string} nombre
   * @param {number} edad
   * @param {string} mail
   */
  constructor(nombre, edad, mail) {
    this.#nombre = nombre;
    this.#edad = edad;
    this.#mail = mail;
  }

  /**
   * @returns {string}
   */
  get nombre() {
    return this.#nombre;
  }

  /**
   * @param {string} nombre
   */
  set nombre(nombre) {
    this.#nombre = nombre;
  }

  /**
   * @returns {number}
   */
  get edad() {
    return this.#edad;
  }

  /**
   * @param {number} edad
   */
  set edad(edad) {
    this.#edad = edad;
  }

  /**
   * @returns {string}
   */
  get mail() {
    return this.#mail;
  }

  /**
   * @param {string} mail
   */
  set mail(mail) {
    this.#mail = mail;
  }
}
