# Informe académico (entrega 2)

## Construcción

### Implementación de funciones principales

En cuanto a la lógica de la pagina web, decidimos hacer uso de las siguientes funciones principales:

- **`manejarClick(seccionId, botonId)`:** Esta funcion se encarga de manejar el muestreo de las distintas secciones de la pagina, con su llamada a la funcion `mostrarSeccion(seccionId)`, y a su vez aplicar los estilos al boton correspondiente a la seccion mostrada, con la funcion `aplicarEstiloBoton(botonId)`.

- **`cargarPlanificaciones()`:** Esta funcion se encarga de cargar todas las planificaciones existentes en el sistema, sea en su totalidad, o con los filtros aplicados, ademas se encarga de reordenar la muestra segun se desee (ascendente o descendente). Esta funcion es esencial para el sistema, es llamada desde al arranque del sistema, como al momento que se crea una nueva planificacion.

- **`crearNuevaPlanificacion()`:** Esta funcion es una piedra angular del funcionamiento del sistema, se encarga de agregar las planificaciones nuevas al sistema y recargar el muestreo de planificaciones con ayuda de la llamada `cargarPlanificaciones()`.

- **`crearCard(plan, index)`:** Esta funcion se encarga de crear cada una de las cards donde se muestran las planificaciones, ademas de cargar los datos correspondientes.

- **`setupFiltroSection()`:** Esta funcion tambien es bastante importante, ya que se encarga de cargar las opciones de filtrado en el HTML al incio del sistema.

Despues tambien existen un par de funciones secundarias, como `mostrarContenido(contenido, boton)` y `ocultarContenido(contenido, boton)` a las cuales su nombre precede, `toggleDarkMode()` una funcion mas bien estetica, que se encarga de hacer lo necesario para cambiar al "Modo Oscuro", y otras funciones como `cargarMaterias()`, `cargarGrados()` y `cargarSemanas()` que se encargan de cargar las opciones disponibles para elegir.

### Librerías externas

#### Documentación package.json

##### Dominio
Nombre: domainmod
Versión: 1.0.0

###### Scripts
Para test se utiliza jest con el parámetro coverage, para tener indicador de la cobertura de los tests realizados. Se cubre un 100%

Scripts

	•	lint: Ejecuta ESLint para el análisis estático del código, corrigiendo automáticamente problemas detectados.
	•	format: Aplica Prettier para formatear el código conforme a reglas de estilo predefinidas.
	•	pretest: Ejecuta una cadena de scripts que incluyen formateo y análisis antes de correr los tests.
	•	test: Utiliza Jest para realizar tests unitarios, habilitando módulos experimentales y generando un reporte de cobertura.

###### Dependencias de desarrollo

**@eslint/js 9.14.0:**
Configura reglas de ESLint específicas para JavaScript, optimizando el análisis estático del código.

**eslint 9.8.0:**
Herramienta para identificar patrones problemáticos en el código JavaScript y aplicar correcciones automáticas.

**eslint-config-prettier 9.1.0:**
Desactiva reglas de ESLint que pueden entrar en conflicto con Prettier, facilitando su integración.

**globals 15.9.0:**
Proporciona una lista de variables globales reconocidas por ESLint, mejorando la validación del entorno.

**jest 29.7.0:**
Framework de pruebas unitarias en JavaScript, con soporte para pruebas asincrónicas y generación de reportes de cobertura.

**prettier 3.3.3:**
Formateador de código opinativo que asegura un estilo consistente para el proyecto.

#### Licencia

ISC

## Interfaz de usuario

La interfaz de usuario es tanto para web como para mobile, ya que es responsiva, se adapta a ambos tipos de dispositivos. Quedó en una única página donde se navega entre secciones, con el nombre index.html bajo el directorio de interfaz. 

Se implementó Material Design para el diseño. En pantallas con un ancho menor a 768px, el header incluye un menú hamburguesa en el ángulo superior izquierdo que permite la navegación a las distintas secciones. En pantallas normales, los íconos de navegación se muestran en una columna fija en el lado izquierdo de la pantalla, proporcionando un acceso rápido y visualmente ordenado.

### Usabilidad

Por la parte de la usabilidad, tratamos de mantener una interfaz  intuitiva y sencilla de navegar, lo que permite organizar rápidamente actividades y planificar de manera eficiente sin perder tiempo buscando funciones o herramientas. Hicimos enfasis en que la interfaz sea simple y organizada, facilitando el uso para que nuestros **usuarios especificos** los **maestros**, pudieran alcanzar sus **objetivos**, o sea **facilitar sus planificaciones semanales**, en un **determinado contexto**, es decir, **el area de su trabajo**, ser maestros 

### Accesibilidad

Para brindar una buenas accesibilidad, tratamos de tener en mente en todo momento las **Heurísticas de Nielsen**, para poder lograr que nuestro proyecto ademas de accesible este alineado
con un estandar y buenas practicas en relacion a un proyecto de software.

Algunos ejemplos de Heurísticas que tuvimos en mente son:

- Consistencia y Estandares

- Reconocimiento en vez de memorización

- Diseño minimalista

Ademas para pulir la accesibilidad, utilizamos la extensión WAVE Evaluation Tool para evaluar la accesibilidad de la página web que desarrollamos. Esta herramienta fue fundamental para identificar y corregir posibles 
barreras que pudieran dificultar la navegación de personas con discapacidades. Gracias a WAVE, pudimos detectar errores comunes como falta de texto alternativo en las imágenes, problemas con el contraste de colores y 
otros aspectos que podrían afectar la usabilidad de la web. Utilizar esta extensión no solo nos permitió mejorar la calidad de nuestro proyecto desde el punto de vista técnico, sino que también nos ayudó a comprender la importancia de diseñar 
con la accesibilidad en mente, asegurando que nuestra página fuera inclusiva para todos los usuarios.

## Codificación

### Configuración de entorno de desarrollo

En cuanto al entorno de trabajo, no se hizo uso de modificaciones muy grandes. Se trabajo con Visual Studio Code como IDE, el cual se podria decir que se uso en una version predeterminada. Luego si se menciona el uso en el navegador, se uso la extension WAVE Evaluation Tool para analizar la accesibilidad del stio web.

Ademas, hicimos uso de **Node.js** como entorno de ejecucion, para poder instalar distintas Herramientas de Calidad de Codigo, las cuales son:

- [Prettier](#prettier)

- [ESLint](#eslint)

- [Jest](#test-unitario)

### Estándares de codificación

En nuestra página web para que los maestros gestionen sus planificaciones semanales más fácilmente, implementamos estándares de codificación para asegurar que el código sea:

- **Legible y mantenible**, facilitando futuras actualizaciones y reduciendo errores.

- **Compatible entre navegadores**, garantizando que funcione de manera uniforme para todos los usuarios.

- **Accesible**, ayudando a cumplir con normas de inclusión para navegabilidad asistida.

- **Colaborativo**, permitiendo que varios desarrolladores trabajen de manera eficiente en el mismo proyecto.

Por ejemplo:

- Usamos etiquetas semánticas como `<header>` y `<main>` para estructurar el contenido de manera clara.

- Separación de estilos (CSS externo) para un diseño limpio y reutilizable.

- Aplicamos herramientas como ESLint y Prettier para mantener la consistencia del código.

- Usamos etiquetas `alt` en imágenes y atributos `aria-label` en botones para facilitar la navegación asistida.

- Evitamos combinaciones de colores que dificulten la lectura para personas con daltonismo.

### Buenas prácticas de OOP

En el desarrollo de nuestro proyecto, optamos por aplicar el paradigma de programación orientada a objetos (POO), ya que proporciona una estructura clara y modular para resolver problemas complejos. Este enfoque nos permitió organizar el código en clases, encapsulando datos y comportamientos relacionados en una sola entidad lógica, lo que facilitó la comprensión y el mantenimiento del sistema.

Uno de los principios fundamentales que implementamos fue el encapsulamiento, que restringe el acceso directo a los atributos de las clases y garantiza una interacción controlada mediante métodos específicos. Esto no solo mejoró la seguridad de los datos, sino que también nos ayudó a mantener una separación adecuada entre las diferentes capas del sistema.

Además, evitamos el uso de métodos largos y de variables globales. Al escribir métodos cortos y bien definidos, logramos mejorar la legibilidad y facilitar la detección de errores. La ausencia de variables globales minimizó los efectos colaterales, reduciendo la complejidad del sistema y favoreciendo su mantenimiento.

Finalmente, nos guiamos por los principios SOLID, que promueven un diseño flexible y escalable. Estos principios nos ayudaron a garantizar que cada clase tuviera una única responsabilidad, que las dependencias fueran gestionadas de manera adecuada y que el sistema pudiera adaptarse fácilmente a cambios futuros. Este enfoque nos permitió abordar los desafíos del proyecto de manera estructurada y eficiente.

La lógica y la interfaz quedaron separadas en diferentes directorios. Las clases utilizadas son:

* usuario.js
* planificacion.js
* listaPlanificaciones.js

**1. Encapsulamiento mediante campos privados:**
Los atributos de la clase están definidos como campos privados utilizando #, asegurando que solo se pueda acceder a ellos a través de métodos públicos, lo cual fomenta la integridad de los datos y el principio de ocultación de la información.

**2. Documentación clara con JSDoc:**
Cada método y el constructor están documentados usando JSDoc, especificando los parámetros esperados, los tipos de datos y los valores de retorno. Esto facilita la comprensión del código y su uso correcto por otros desarrolladores.

**3. Validación de datos en el constructor:**
Se valida que todos los parámetros esenciales del constructor sean proporcionados y válidos. Si no se cumplen las condiciones, se lanza un error descriptivo, garantizando que las instancias de la clase siempre estén en un estado válido desde el inicio.

**4. Validación robusta en los métodos set:**
Cada método set verifica que los valores proporcionados sean del tipo correcto y cumplan con las restricciones necesarias. Si no lo son, se lanza un error, protegiendo los datos internos de la clase de modificaciones inválidas.

**5. Uso de valores por defecto:**
El atributo id tiene un valor por defecto generado aleatoriamente en caso de que no se proporcione, asegurando que todas las instancias tengan un identificador único.

**6. Separación de responsabilidades:**
La clase está diseñada para gestionar la planificación de manera modular, con métodos dedicados para acceder y modificar cada atributo. Esto facilita su mantenimiento y extensión.

**7. Reutilización de clases externas:**
La clase Planificacion hace uso de la clase Usuario importada desde otro archivo, promoviendo la modularidad y la reutilización del código.

**8. Errores descriptivos**
Los mensajes de error lanzados son claros y específicos, lo que ayuda a los desarrolladores a identificar rápidamente problemas al usar la clase.

**9. Uso de JavaScript moderno:**
La implementación aprovecha características modernas de ECMAScript, como los campos privados (#) y el uso de import/export, lo cual hace el código compatible con estándares actuales.

**10.	Organización y legibilidad:**
* La clase está bien estructurada, con los métodos relacionados agrupados lógicamente.
* Los nombres de los métodos y atributos son autoexplicativos, lo que mejora la legibilidad y el mantenimiento del código.

Estas buenas prácticas hacen que el código sea robusto, fácil de mantener, y más seguro frente a errores o mal uso.

### Análisis estático de código

#### Prettier

Para asegurar un código consistente y fácil de leer, utilizamos Prettier como herramienta principal de formateo. Esta herramienta automatizó la estandarización de aspectos como la indentación, el uso de comillas, el tamaño máximo de las líneas y el espaciado entre elementos. Gracias a Prettier, no tuvimos que preocuparnos por debates sobre estilo de código dentro del equipo, ya que el formateo se aplicaba de 
manera uniforme en todo el proyecto. Esto no solo facilitó la colaboración, sino que también mejoró la legibilidad y el mantenimiento del código a largo plazo.

| Primer Ejecución de Prettier|
| ---------------------   |
|![Primer ejecucion de Prettier](./../evolucion/Ejecuciones%20de%20NPM/primer_ejecucion_prettier.png)|

| Última Ejecución de Prettier|
| ---------------------   |
|![Última ejecucion de Prettier](./../evolucion/Ejecuciones%20de%20NPM/ultima_ejecucion_prettier.png)|

#### ESLint

Por otro lado, integramos ESLint para mantener la calidad del código y prevenir errores comunes durante el desarrollo. Esta herramienta no solo identificó problemas sintácticos, sino que también reforzó el cumplimiento de las mejores prácticas y estándares de programación. Con ESLint configurado para las necesidades específicas de nuestro proyecto, detecta posibles errores lógicos y sugiere formas de 
optimizar el código. Su integración con el entorno de desarrollo nos permitió recibir retroalimentación en tiempo real, lo que ayudó a mantener un código más limpio y funcional desde las etapas iniciales del desarrollo.

| Primer Ejecución de ESLint|
| ---------------------   |
|![Primer ejecucion de ESLint](./../evolucion/Ejecuciones%20de%20NPM/primer_ejecucion_ESLint.png)|

| Última Ejecución de ESLint|
| ---------------------   |
|![Última ejecucion de ESLint](./../evolucion/Ejecuciones%20de%20NPM/ultima_ejecucion_ESLint.png)|

## Checkpoint obligatorio 2

>Incluir un resumen del avance en **codificación de la IU y clases del dominio**
Se evaluará de acuerdo al grado de avance

Para el checkpoint del obligatorio 2, se llevo a cabo lo siguiente:

- Se establecio como alcance primordial el poder crear nuevas planificaciones desde el sitio web, al igual que poder visualizarlas de alguna forma de acuerdo a lo planeado.

- Tambien se establecio tener preparado minimo un test unitario de alguna clase del dominio, donde al final se dejaron los tests al 100% implementando los tests en todas las clases del dominio.

## Test unitario

Jest fue seleccionado como la herramienta principal para realizar pruebas unitarias en nuestro proyecto debido a su facilidad de configuración, rapidez y amplia compatibilidad con JavaScript. Con Jest, pudimos asegurar la calidad y fiabilidad de nuestro código mediante la creación de pruebas que verifican el comportamiento de las funciones y clases del dominio.

Implementar Jest nos permitió detectar y corregir errores tempranamente en el ciclo de desarrollo, facilitando la mantenibilidad y escalabilidad del sistema. Además, su capacidad para generar reportes de cobertura nos ayudó a identificar áreas del código que requerían mayor atención, optimizando así el proceso de desarrollo y garantizando un código más robusto y seguro.

| Primer Ejecución de Jest|
| ---------------------   |
|![Primer ejecucion de Jest](./../evolucion/Ejecuciones%20de%20NPM/primer_ejecucion_jest.png)|

| Última Ejecución de Jest|
| ---------------------   |
|![Última ejecucion de Jest](./../evolucion/Ejecuciones%20de%20NPM/ultima_ejecucion_jest.png)|

### Informe de cobertura

Se utilizó Jest para realizar el testing unitario. Los test quedaron bajo la carpeta test en el directorio de dominio, y se creó un test por clase, alcanzando un 100% de cobertura.

 PASS  test/planificacion.test.js
 PASS  test/listaPlanificacion.test.js
 PASS  test/usuario.test.js
                                             
File         | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s                                              
-------------|---------|----------|---------|---------|-------------------
All files    |     100 |      100 |     100 |     100 | 
 listaPlanificacion.js  |     100 |      100 |     100 |     100 | 
 planificacion.js |     100 |      100 |     100 |     100 | 
 usuario.js  |     100 |      100 |     100 |     100 | 


Test Suites: 3 passed, 3 total
Tests:       42 passed, 42 total

## Reflexión

#### Cristhian

En esta segunda parte del proyecto, en la que nos enfocamos en la programación del software, hemos podido experimentar de manera práctica todo lo que aprendimos en la fase anterior. Programar en JavaScript, junto con el uso de HTML y CSS, nos permitió ver cómo se materializan nuestras ideas en algo tangible, creando una interfaz funcional y dinámica. Además, herramientas como ESLint y Prettier fueron fundamentales para garantizar que nuestro código fuera limpio, consistente y libre de errores, lo que mejoró la calidad del trabajo y permitió un proceso de desarrollo más eficiente.

El uso de Jest para las pruebas unitarias fue otro aspecto crucial, ya que nos dio la seguridad de que cada componente de nuestra aplicación funcionaba correctamente y de manera independiente antes de integrarlo al proyecto final. Por otro lado, Bootstrap nos facilitó el diseño responsivo y atractivo de la interfaz, lo que permitió ahorrar tiempo en la creación de un diseño funcional y visualmente coherente.

A través de todo este proceso, hemos aprendido que la programación no es solo escribir código, sino también mantener un enfoque organizado y metódico. Cada herramienta que utilizamos, cada metodología aplicada, ha sido clave para garantizar que el proyecto no solo cumpla con su propósito, sino que también sea fácil de mantener, escalar y entender. Este capítulo del proyecto ha sido fundamental para consolidar nuestras habilidades como desarrolladores y fortalecer nuestra capacidad para llevar ideas a la práctica de manera efectiva y profesional.

#### Anderson

Este proyecto me permitió reforzar mis habilidades tanto técnicas como de trabajo en equipo. La experiencia de utilizar GitHub para la colaboración me enseñó la importancia de mantener una comunicación clara y planificar adecuadamente para evitar conflictos y asegurar un flujo de trabajo eficiente. Además, el uso de herramientas como ESLint, Prettier y Jest me brindó una nueva perspectiva sobre cómo los pequeños detalles pueden tener un gran impacto en la legibilidad y mantenibilidad del código.

También adquirí una mayor comprensión de la accesibilidad en el desarrollo web, un aspecto a menudo pasado por alto pero crucial para crear soluciones inclusivas. Esto me llevó a reflexionar sobre cómo las decisiones de diseño pueden mejorar o dificultar la experiencia del usuario.

Finalmente, este proceso me permitió comprender mejor la importancia de la modularidad y la organización en los proyectos de software.

### Detalle del trabajo individual

En cuanto al trabajo individual de los integrantes, en nuestro equipo,no llevamos un registro detallado de cada tarea realizada, ni de las horas exactas que cada uno dedica a sus actividades. Quizas no sentimos la necesidad de anotar cada acción o asignar una cantidad precisa de tiempo a cada responsabilidad. En lugar de eso, trabajamos de manera equitativa, entendiendo que todos aportamos de forma conjunta en tiempo y esfuerzo, sin necesidad de medir cada paso.

Nuestra dinámica se basa en la confianza mutua y en el compromiso de cada miembro del equipo. Sabemos que el trabajo se reparte de manera justa, y que cada uno se hace responsable de lo que le corresponde, sin necesidad de un seguimiento minucioso. La calidad del trabajo que realizamos es el reflejo de nuestra colaboración, no de una serie de registros que indiquen cuánto, cuándo o quién ha hecho cada cosa.

Este enfoque nos permite centrarnos en los resultados y en el bienestar del equipo, lo que favorece una mayor fluidez en nuestro trabajo conjunto y una conexión más natural entre todos.

### Técnicas aplicadas y aprendizajes

En este proyecto, aplicamos diversas técnicas para garantizar la calidad y la funcionalidad de la solución. Trabajamos en equipo utilizando GitHub para el control de versiones, lo que facilitó la colaboración y la integración continua. Aprendimos a gestionar conflictos de código, a realizar revisiones de los cambios mediante pull requests y a mantener un historial limpio de commits.

Desde el punto de vista técnico, utilizamos Node.js como base para nuestro entorno de desarrollo, y herramientas como Prettier y ESLint para asegurar estándares consistentes de codificación. La implementación de pruebas unitarias con Jest nos permitió alcanzar una cobertura del 100%, garantizando la fiabilidad de las funciones y clases del dominio.

En la interfaz de usuario, empleamos Bootstrap y Material Design para construir una página web responsive y accesible. También implementamos el modo oscuro para mejorar la experiencia del usuario. Durante este proceso, utilizamos la extensión WAVE Evaluation Tool, lo que no solo fortaleció la accesibilidad, sino que nos concientizó sobre la importancia de desarrollar aplicaciones inclusivas.

A nivel de programación, trabajamos en la separación clara entre lógica e interfaz, aplicando principios de diseño como SOLID y encapsulamiento. También exploramos características modernas de JavaScript, como el uso de clases y campos privados, lo que nos ayudó a crear un código más estructurado y seguro.

**Alguna de las tecnicas y aprendizajes que creemos esencial mencionar son:**

1. **Uso de Bootstrap**

	*Descripción*: Implementamos Bootstrap, un framework, para agilizar el desarrollo del diseño responsivo y asegurar que la web sea accesible desde dispositivos de diferentes tamaños. Esto nos permitió centrarnos en la funcionalidad y experiencia del usuario mientras garantizábamos una estructura visual coherente y moderna.

2. **Pruebas Automatizadas con Jest**

	*Descripción*: Incorporamos Jest como herramienta principal para la creación de pruebas automatizadas, asegurando la calidad y fiabilidad del código a lo largo del ciclo de vida del proyecto. Las pruebas nos permitieron detectar errores tempranos y mejorar la estabilidad del producto, facilitando el mantenimiento a largo plazo.

3. **Uso de ESLint y Prettier** 

	*Descripción*: Para mantener un código limpio y consistente, implementamos ESLint y Prettier, herramientas de análisis y formato de código. ESLint ayudó a detectar posibles errores y malas prácticas en el código, mientras que Prettier garantizó una estructura homogénea y legible, favoreciendo la colaboración eficiente entre los miembros del equipo.

4. **Heurísticas de Nielsen para la Usabilidad**

	*Descripción*: Aplicamos las Heurísticas de Nielsen como directrices para evaluar y mejorar la usabilidad de nuestra interfaz. Estas reglas fundamentales nos ayudaron a identificar áreas de mejora en la experiencia del usuario, garantizando que la plataforma fuera intuitiva, fácil de usar y eficiente.

5. **Cumplimiento de Estándares de Codificación**

	*Descripción*: Adoptamos y seguimos estándares de codificación bien establecidos, promoviendo prácticas de desarrollo que aseguran un código modular, reutilizable y fácil de entender. Esto no solo mejoró la calidad técnica del proyecto, sino que también facilitó su escalabilidad y mantenimiento.

6. **Accesibilidad Web**

	*Descripción*: Consideramos la accesibilidad web como una prioridad, implementando prácticas que aseguraran que la plataforma fuera usable por todos los usuarios, incluidos aquellos con discapacidades. Esto incluyó el uso de etiquetas ARIA y contraste adecuado de colores, garantizando un acceso equitativo a la información.

7. **Enfoque en la Usabilidad**

	*Descripción*: Aplicamos principios de usabilidad para optimizar la experiencia del usuario, haciendo que la web fuera sencilla y rápida de navegar. Esto implicó simplificar los flujos de interacción y garantizar que los usuarios pudieran gestionar sus planificaciones semanales de manera eficiente y sin complicaciones.

8. **Buenas Prácticas en Programación Orientada a Objetos (OOP)**

	*Descripción*: Implementamos buenas prácticas de programación orientada a objetos (OOP), como la encapsulación, la herencia y el polimorfismo, lo que nos permitió estructurar el código de manera modular, escalable y reutilizable. Esto facilitó la gestión de la lógica de negocio y permitió un desarrollo ágil y adaptable a los cambios.
