# Informe académico (entrega 1)

## Repositorio Git

### Repositorios locales y remotos

- Trabajaremos con un repositorio remoto en GitHub, basado en un template proporcionado por los docentes, donde sintentizaremos el código.
- Cada integrante del equipo trabajará en su repositorio local, realizando check-in y check-out al repositorio remoto compartido.

### Aplicación de comandos Git

Utilizaremos Git para mantener un historial completo de cambios a lo largo del proyecto, para fomentar y facilitar la colaboración, así como el trabajo simultáneo, para comprender la evolución del código y solucionar inconvenientes que puedan surgir, para el uso de ramificación, aportando organización y facilidad para testear nuevas ideas, y para ayudar a gestionar conflictos, de manera que se conserven todas las modificaciones relevantes.

### Comandos Git utilizados

- **git clone** \* Crea una copia del repositorio remoto a la máquina en la que se está trabajando (repositorio local).
  &nbsp;
- **git add .** \* Agrega todos los cambios realizados al área de preparación, para posteriormente ser confirmados mediante un commit (es utilizado para contrastar los cambios hechos de forma local, contra el repositorio).
  &nbsp;
- **git commit -m "mensaje"** \* Confirma los cambios realizados con los archivos en el área de preparación, agregando un mensaje descriptivo.
  &nbsp;
- **git status** \* Muestra el estado actual del repositorio, incluyendo archivos modificados y aquellos que se encuentran en el área de preparación.
  &nbsp;
- **git log** \* Muestra el historial de commits realizados (junto a su identificador, mensaje, autor y fecha).
  &nbsp;
- **git push** \* Sube los cambios realizados en el repositorio local al repositorio remoto.
  &nbsp;
- **git pull** \* Obtiene los cambios subidos en el repositorio remoto y los incorpora al repositorio local.
  &nbsp;
- **git branch** \* Permite crear ramas, así como listar las existentes.
  &nbsp;
- **git checkout** \* Para movernos entre ramas.
  &nbsp;
- **git merge**
  - Fusiona los cambios de la rama especificada en la rama actual.

## Versionado

### Buenas prácticas de versionado

- **Nuestro repositorio cuenta con cinco ramas:**

  - **La rama principal** que utilizamos es “main”, la cual contendrá la versión estable de nuestro proyecto. En esta rama solo se subirán los cambios que consideremos aptos para formar parte de la versión final (entregas y checkpoints). Dichos cambios serán previamente verificados por todos los integrantes del grupo, garantizando un control riguroso sobre la calidad del código.
  Esta rama se utilizará únicamente para la versión final para cualquiera de las instancias de evaluación, es decir, aquellas donde reside el código que se considera listo para su implementación y uso por parte de los usuarios. Durante el desarrollo, trabajaremos exclusivamente en nuestras ramas individuales y en la rama “develop”. Ante las instancias de evaluación del proyecto, realizaremos un git merge en “main”, usando “develop” como la rama origen.

  - **La rama "develop"** consiste en pre-producción. Cada integrante del equipo subirá, mediante su correspondiente rama, los cambios realizados, de forma que entre todos los integrantes podamos verificar y corregir lo necesario para ponerlo a punto para ser colocado en la rama principal cuando corresponda.

  - **Las tres ramas restantes** corresponden al apellido de los integrantes del equipo (brennan, bruno, gribauskas), permitiendo que cada uno aporte de manera individual y trabaje en las diferentes secciones del proyecto, para posteriormente subir los cambios a develop, y ser verificados en conjunto. Esto fomenta aún más el trabajo en equipo, permitiendo que todos trabajemos a la par, y aporte una mayor organización, comodidad y prolijidad.

- Se utilizó Visual Studio Code en conjunto con la terminal Git Bash, de manera de ejecutar los comandos Git directamente allí.

- Cada rama creada presenta un nombre relacionado a su cometido.

- Cada vez que realizamos un commit, planteamos un mensaje descriptivo que realmente refleje lo realizado.
  - **Algunos ejemplos de mensajes de commit pueden ser:**
    - "Se arreglan detalles para lectura"
    - "Se soluciona detalles esteticos"
    - "Se agrega MER"
    - "Se agregan casos de uso"

### Evolución del proyecto

A lo largo del desarrollo del proyecto, seguimos estrictamente las buenas prácticas de versionado mencionadas previamente. Cada uno de los integrantes trabajó en su rama individual, asegurando que los cambios realizados fueran integrados de manera ordenada y eficiente. Al concluir cada etapa de desarrollo, realizamos un merge hacia la rama develop, permitiendo que todos los miembros del equipo revisaran y verificaran los cambios antes de considerar su integración a la rama main. Este flujo de trabajo nos permitió garantizar la estabilidad del código, facilitando la colaboración en equipo y asegurando que la rama main se mantuviera siempre en un estado óptimo para su entrega.

Además, mantuvimos un riguroso control en la descripción de los commits, siguiendo el formato sugerido de mensajes descriptivos que reflejaban con precisión las modificaciones realizadas en cada etapa. Esto nos ayudó a llevar un seguimiento claro del progreso y facilitó la identificación de posibles problemas o mejoras durante el desarrollo. La utilización de herramientas como Visual Studio Code y Git Bash fue clave para la correcta ejecución de estos procesos, brindándonos una plataforma eficiente para implementar nuestro sistema de versionado.

## Elicitación

### Evidencia de actividades de investigación

Para esto, referenciado en un issue, realizaremos seis técnicas de elicitación: lluvia de ideas, entrevista, user personas, ingeniería inversa y análisis de documentos, lo que brindará una investigación exhaustiva sobre nuestros potenciales usuarios, y lo que realmente necesita una aplicación de estas características.

### Referencias a fuentes de información

### Lluvia de ideas

Partimos utilizando [lluvia de ideas](../elicitacion/lluvia-de-ideas/analisis.png), la cual realizamos en conjunto con los tres integrantes del grupo, y así plasmar las diferentes opiniones y puntos de vista que fueron surgiendo, de forma que consolidemos hacia dónde queremos dirigir la solución, buscando la manera más óptima y que mejor se adapte a lo pedido, y en base a eso utilizar el resto de técnicas para validar las mismas con potenciales usuarios.
La aplicación está orientada hacia maestras que buscan una herramienta eficiente para gestionar su planificación semanal alineada con los programas de ANEP. La plataforma permitirá que las maestras registren sus unidades curriculares, asignen competencias generales y específicas, y organicen los contenidos y criterios de logro en su planificación.
Se espera que esta aplicación cree un entorno estructurado y accesible donde las maestras puedan visualizar y ajustar sus planes de aprendizaje de manera intuitiva. Además, la aplicación ofrecerá funcionalidades para el seguimiento del progreso de los estudiantes mediante evaluaciones basadas en criterios de logro, permitiendo generar reportes detallados que reflejen el avance de cada estudiante.
Esto proporcionará a las maestras una experiencia organizada y clara, facilitando la alineación de su trabajo diario con los estándares educativos establecidos por ANEP, lo que mejorará la calidad de la enseñanza y el seguimiento del progreso de los estudiantes.

### Entrevista

Como segunda técnica de elicitación, se eligió la entrevista, con el fin de obtener de primera mano las opiniones de diferentes tipos de maestras sobre sus necesidades de planificación. Se optó por preguntas abiertas para recolectar información general, y algunas más específicas para profundizar en aspectos mencionados en la técnica previa.

Durante el proceso, se consideraron tres perfiles de maestras: aquellas con experiencia en el uso de herramientas digitales para la planificación, aquellas que aún utilizan métodos tradicionales como cuadernos o planillas, y aquellas que están en una etapa intermedia, utilizando ambos enfoques. Esta diversidad de perfiles fue clave para obtener una visión amplia y equilibrada sobre las necesidades y preferencias de las maestras en relación a la planificación semanal. De esta manera, podemos identificar a los potenciales usuarios y afinar el análisis para el desarrollo de la aplicación.

Las preguntas realizadas pueden visualizarse [aquí](../elicitacion/entrevistas/preguntas.md).  
En base a esto, cada integrante del equipo entrevistó a una persona que considerara relevante para el proyecto: [Ana](../elicitacion/entrevistas/entrevista1.md), [Luis](../elicitacion/entrevistas/entrevista2.md), y [Maria](../elicitacion/entrevistas/entrevista3.md).

### Conclusión

A partir de las entrevistas realizadas, podemos concluir que las maestras enfrentan varios desafíos en la planificación de sus clases, especialmente en términos de organización, alineación con los programas de ANEP, y seguimiento del progreso de los estudiantes. Muchas de ellas, aunque acostumbradas a métodos tradicionales, están abiertas a la idea de utilizar herramientas digitales que simplifiquen su trabajo diario. Las funcionalidades que más valoran incluyen la automatización de tareas repetitivas, la generación de reportes sobre el avance de los estudiantes, y la posibilidad de integrar competencias y criterios de logro de ANEP en sus planificaciones.

Además, la flexibilidad para acceder a la plataforma desde distintos dispositivos y la opción de colaborar con otras maestras son vistas como aspectos importantes que mejorarán la experiencia de planificación. Las maestras también valoran una interfaz simple y fácil de usar, que no requiera un proceso de adaptación largo.

Durante el análisis, se identificaron tres tipos principales de usuarios: maestras con experiencia en el uso de herramientas digitales, maestras que aún prefieren métodos tradicionales (como cuadernos o planillas), y aquellas que están en una transición entre ambos métodos. Esta clasificación de usuarios permitirá diseñar la aplicación de manera que cubra las necesidades de cada perfil, ofreciendo una curva de aprendizaje adecuada para cada grupo.

Estas entrevistas proporcionaron información valiosa para guiar el diseño y desarrollo de la aplicación, ayudando a definir las funcionalidades clave y asegurando que el sistema esté alineado con las verdaderas necesidades del usuario final.

### Caracterización de usuarios

Por consecuente, podemos establecer los grupos de posibles interesados, los cuales, pertenecientes al campo de la enseñanza, serán tanto los directores como los maestros de los centros de enseñanza.

| Tipo de interesado | Interés | Poder |
| ------------------ | ------- | ----- |
| Directores         | Medio   | Alto  |
| Maestros           | Alto    | Medio |

_Aquí por interés se entiende que tanto uson pueden llegar a darle al producto y que tan beneficiados pueden ser por el mismo. Mientras que por poder se refiere a que grado de poder tendrían a nivel jerárquico a la hora de usar el producto_

En base a las técnicas utilizadas hasta el momento, caracterizamos a nuestros potenciales usuarios:

![Ana](../elicitacion/user-persona/ana.png)

![Maria](../elicitacion/user-persona/maria.png)

![Luis](../elicitacion/user-persona/luis.png)

### Ingeniería inversa

En base a nuestro conocimiento y a la información recopilada en las entrevistas, decidimos investigar sobre dos aplicaciones que consideramos pueden ser de gran utilidad para indagar en funcionalidades básicas y otras más complejas, guiándonos en el diseño de nuestra aplicación de planificación educativa: Teachy (https://teachy.uy/) y Google Classroom (https://classroom.google.com/).

**Teachy** es una herramienta diseñada específicamente para facilitar la planificación educativa y ofrece las siguientes características:

- **Registro de usuario:** Los docentes deben registrarse para acceder a la plataforma, creando una cuenta que les permita gestionar sus planificaciones.

- **Interfaz de usuario intuitiva:** La aplicación cuenta con una interfaz fácil de usar, lo que permite a los docentes navegar sin dificultad y crear sus planificaciones de manera eficiente.

- **Plantillas de planificación:** Teachy ofrece plantillas personalizables que se alinean con los programas educativos, lo que ayuda a los docentes a estructurar su trabajo.

- **Seguimiento del progreso:** La herramienta permite a los docentes realizar un seguimiento del progreso de sus estudiantes y ajustar sus planificaciones en consecuencia.

- **Generación de informes:** Al finalizar un periodo, se pueden generar informes sobre las actividades realizadas y el rendimiento de los estudiantes.

- **Colaboración:** La aplicación permite a los docentes compartir planificaciones y recursos entre colegas, fomentando la colaboración en el ámbito educativo.

**Google Classroom** es una plataforma ampliamente utilizada que, aunque no está centrada exclusivamente en la planificación, ofrece varias funcionalidades que pueden ser relevantes:

- **Registro de usuario opcional:** Los docentes pueden usar su cuenta de Google para acceder a la plataforma.

- **Gestión de cursos:** Permite crear y gestionar cursos, asignaciones y materiales educativos de manera sencilla.

- **Comunicación entre usuarios:** Los docentes pueden comunicarse con sus estudiantes a través de anuncios y comentarios, facilitando la interacción.

- **Integración con otras herramientas:** Google Classroom se integra con otras aplicaciones de Google, como Google Docs y Google Drive, permitiendo una gestión fluida de los recursos.

- **Entrega de tareas:** Los estudiantes pueden entregar tareas directamente a través de la plataforma, y los docentes pueden realizar un seguimiento del progreso.

- **Interfaz simple y accesible:** Su diseño es intuitivo, lo que facilita su uso tanto para docentes como para estudiantes.

Ambas aplicaciones tienen una presencia consolidada en el mercado y están en constante evolución, lo que les permite incorporar nuevas funcionalidades y mejorar la experiencia del usuario. Analizar estas herramientas ha sido de gran ayuda para el planteamiento de los requerimientos funcionales y no funcionales de nuestra aplicación.

### Modelo conceptual del problema

Se represento de forma conceptual el problema a través de un MER (Modelo Entidad Relación)

![MER](../especificacion/modelo-conceptual/MER.png)

## Especificación

> Referencia a un glosario para términos específicos [aquí](../especificacion/glosario.md).

### Requerimientos funcionales y no funcionales

- Los requerimientos funcionales especifican los comportamientos que el sistema de planificación educativa debe exhibir bajo determinadas condiciones y cómo se procesará la información. Describen lo que los desarrolladores deben implementar para permitir que las maestras realicen sus tareas, asegurando que el sistema cumpla con los objetivos de apoyo a la planificación educativa y alineación con los programas de ANEP.

- Nuestros actores principales serán las maestras (quienes interactúan con la aplicación) y el sistema (el software que se desarrollará). También se pueden considerar actores adicionales, como administradores escolares que gestionan la configuración o supervisan la planificación.

- La prioridad de los requerimientos se ha establecido en función de la investigación realizada mediante técnicas de elicitación, incluidas las entrevistas con las maestras. Los comentarios obtenidos revelan que el enfoque principal debe estar en las funcionalidades esenciales de la planificación, por lo que estas tendrán prioridad alta. Esto incluye:
- La creación y gestión de unidades curriculares.
- La alineación de las competencias generales y específicas con los programas de ANEP.
- La gestión de los contenidos y criterios de logro.
- La generación de reportes sobre el progreso de los estudiantes en base a los criterios de logro establecidos.

- Funcionalidades complementarias, como la posibilidad de compartir planificaciones entre maestras, tendrán prioridad baja, ya que, aunque pueden ser útiles en futuras versiones del sistema, no son esenciales para el funcionamiento básico de la plataforma en su fase inicial. Este tipo de características podrían implementarse en una etapa posterior si los recursos y el tiempo lo permiten, sin afectar el cumplimiento de los objetivos principales del sistema.

#### RF1: Registro de usuario

- **Actor:** Maestra
- **Descripción:** Implementar un sistema de registro donde las maestras puedan crear cuentas de usuario utilizando un nombre único y una contraseña. El sistema debe validar la información y proporcionar confirmación de registro exitoso.
- **Prioridad:** Alta
- **Traza:** Perspectiva del usuario

---

#### RF2: Creación de planificación semanal

- **Actor:** Maestra
- **Descripción:** Permitir que las maestras creen una planificación semanal, donde puedan definir y organizar las unidades curriculares, competencias generales y específicas, y contenidos para cada día de la semana.
- **Prioridad:** Alta
- **Traza:** [Entrevista 1](../elicitacion/entrevistas/entrevista1.md)

---

#### RF3: Alineación con los programas de ANEP

- **Actor:** Maestra
- **Descripción:** Ofrecer una funcionalidad para alinear las planificaciones con los programas de ANEP. Esto incluye la capacidad de seleccionar y vincular competencias y criterios de logro proporcionados por ANEP con las unidades curriculares y actividades planeadas.
- **Prioridad:** Alta
- **Traza:** [Entrevista 1](../elicitacion/entrevistas/entrevista1.md)

---

#### RF4: Registro y seguimiento del progreso de estudiantes

- **Actor:** Maestra
- **Descripción:** Permitir que las maestras registren evaluaciones de los estudiantes basadas en los criterios de logro. El sistema debe permitir la visualización y seguimiento del progreso de cada estudiante en relación con los objetivos educativos establecidos.
- **Prioridad:** Alta
- **Traza:** [Entrevista 1](../elicitacion/entrevistas/entrevista1.md)

---

#### RF5: Generación de reportes de progreso

- **Actor:** Maestra
- **Descripción:** Implementar una funcionalidad para generar reportes detallados sobre el progreso de los estudiantes. Los reportes deben incluir información sobre el cumplimiento de los criterios de logro y el avance en las competencias generales y específicas.
- **Prioridad:** Alta
- **Traza:** [Entrevista 1](../elicitacion/entrevistas/entrevista1.md)

---

#### RF6: Acceso desde múltiples dispositivos

- **Actor:** Maestra
- **Descripción:** Asegurar que las maestras puedan acceder a la aplicación desde diferentes dispositivos (computadora, tablet, teléfono móvil) y que la información se sincronice correctamente entre estos dispositivos.
- **Prioridad:** Alta
- **Traza:** [Entrevista 2](../elicitacion/entrevistas/entrevista2.md)

---

#### RF7: Gestión de usuarios

- **Actor:** Administrador
- **Descripción:** Implementar funcionalidades para que los administradores puedan gestionar cuentas de usuario, incluyendo la creación, modificación, y eliminación de cuentas, así como la asignación de roles y permisos.
- **Prioridad:** Media
- **Traza:** Perspectiva del usuario

---

#### RF8: Interfaz intuitiva

- **Actor:** Maestra
- **Descripción:** Diseñar una interfaz de usuario intuitiva y fácil de usar, que permita a las maestras crear y gestionar planificaciones sin necesidad de una formación extensa. La interfaz debe ser clara y facilitar la navegación entre diferentes secciones de la aplicación.
- **Prioridad:** Alta
- **Traza:** [Entrevista 3](../elicitacion/entrevistas/entrevista3.md)

---

#### RF9: Notificaciones y recordatorios

- **Actor:** Maestra
- **Descripción:** Implementar un sistema de notificaciones y recordatorios para alertar a las maestras sobre tareas pendientes, fechas límite para evaluaciones, y otros eventos importantes relacionados con la planificación y seguimiento de estudiantes.
- **Prioridad:** Media
- **Traza:** Perspectiva del usuario

---

#### RF10: Compartición de planificaciones

- **Actor:** Maestra
- **Descripción:** Permitir que las maestras compartan sus planificaciones con otras maestras para colaborar y recibir retroalimentación. Esta funcionalidad permitirá enviar planificaciones a colegas, pero no es esencial para la funcionalidad básica del sistema.
- **Prioridad:** Baja
- **Traza:** [Entrevista 3](../elicitacion/entrevistas/entrevista3.md)

### Requerimientos no funcionales

- Son requerimientos que actúan en carácter de restricción o de atributos de calidad de ciertos aspectos de la solución, y no se relacionan directamente con las funcionalidades específicas que el sistema entrega a sus usuarios. Pueden relacionarse con propiedades emergentes del sistema, tales como fiabilidad, tiempo de respuesta y facilidad de uso.

- En este apartado, decidimos plantear como prioridad alta, aquellos requerimientos relacionados con la seguridad, interfaz de usuario, disponibilidad, funcionamiento, rendimiento, compatibilidad, codificación y ejecución. En cuanto a prioridad baja, al ser inglés el idioma universal, consideramos apropiada su implementación, ya que atraería a múltiples usuarios adicionales, por lo que es deseable, pero lejos de ser esencial para nuestra aplicación.

#### RNF1: Seguridad

- **Descripción:** El sistema utilizará HTTPS como método de seguridad y protección de datos.
- **Prioridad:** Alta
- **Traza:** Consideración del equipo

---

#### RNF2: Accesibilidad

- **Descripción:** La interfaz de usuario deberá ser intuitiva, fácil de usar, y accesible para usuarios de todas las edades y niveles de habilidad, por lo que se utilizará el estándar de accesibilidad WCAG.
- **Prioridad:** Alta
- **Traza:** [Entrevista 2](../elicitacion/entrevistas/entrevista2.md)

---

#### RNF3: Disponibilidad

- **Descripción:** La aplicación deberá estar disponible y operativa la mayor parte del tiempo, funcionando correctamente con hasta 10000 usuarios concurrentes.
- **Prioridad:** Alta
- **Traza:** Consideración del equipo

---

#### RNF4: Rendimiento

- **Descripción:** La aplicación deberá ser capaz de manejar un número creciente de usuarios y planificaciones, manteniendo un rendimiento óptimo y una experiencia de usuario fluida, por lo que el tiempo de respuesta de todas las operaciones de envío y recepción no deben superar los 3 segundos.
- **Prioridad:** Alta
- **Traza:** Consideración del equipo

---

#### RNF5: Compatibilidad

- **Descripción:** La aplicación deberá ser compatible con Android 10 y iOS/iPad OS 13 en adelante, así como también en navegadores web actuales.
- **Prioridad:** Alta
- **Traza:** [Entrevista 2](../elicitacion/entrevistas/entrevista2.md)

---

#### RNF6: Ejecución

- **Descripción:** La aplicación debe realizarse con el entorno de tiempo de ejecución de JavaScript, Node.js
- **Prioridad:** Alta
- **Traza:** Consideración del equipo

---

#### RNF7: Interfaz

- **Descripción:** La aplicación debe presentar un diseño web adaptable (responsive), para ser utilizada tanto en navegadores web, como en dispositivos móviles.
- **Prioridad:** Alta
- **Traza:** Consideración del equipo

---

#### RNF8: Diseño

- **Descripción:** Se utilizará la librería de interfaz de usuario Bootstrap para el diseño de elementos visuales.
- **Prioridad:** Alta
- **Traza:** Consideración del equipo

---

#### RNF9: Codificación

- **Descripción:** Se utilizará el estándar de codificación HTML/JS: Google Style
- **Prioridad:** Alta
- **Traza:** Consideración del equipo

---

#### RNF10: Idioma

- **Descripción:** El sistema deberá estar disponible en español e inglés.
- **Prioridad:** Baja
- **Traza:** Consideración del equipo

### Técnica MoSCoW

- **Descripción:** La técnica de priorización MoSCoW fue desarrollada por Dai Clegg de Oracle en 1994 para ayudar a su equipo a clasificar las tareas del proyecto en críticas y no críticas en desarrollo rápido de aplicaciones.
- ![Técnica MoSCoW](../elicitacion/MoSCoW/Técnica%20MoSCoW.png)

## Aplicación:

| Must                                                                                                               | Should                                                                     | Could                                                                          | Won't                          |
| ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------ |
| [RF1: Registro de Usuario](#rf1-registro-de-usuario)                                                               | [RF7: Gestión de usuarios](#rf7-gestión-de-usuarios)                       | [RF10: Compartición de planificaciones](#rf10-compartición-de-planificaciones) | [RNF10: Idioma](#rnf10-idioma) |
| [RF2: Creación de planificación semanal](#rf2-creación-de-planificación-semanal)                                   | [RF9: Notificaciones y recordatorios](#rf9-notificaciones-y-recordatorios) | ---                                                                            | ---                            |
| [RF3: Alineación con los programas de ANEP](#rf3-alineación-con-los-programas-de-anep)                             | ---                                                                        | ---                                                                            | ---                            |
| [RF4: Registro y seguimiento del progreso de estudiantes](#rf4-registro-y-seguimiento-del-progreso-de-estudiantes) | ---                                                                        | ---                                                                            | ---                            |
| [RF5: Generación de reportes de progreso](#rf5-generación-de-reportes-de-progreso)                                 | ---                                                                        | ---                                                                            | ---                            |
| [RF6: Acceso desde múltiples dispositivos](#rf6-acceso-desde-múltiples-dispositivos)                               | ---                                                                        | ---                                                                            | ---                            |
| [RF8: Interfaz intuitiva](#rf8-interfaz-intuitiva)                                                                 | ---                                                                        | ---                                                                            | ---                            |
| [RNF1: Seguridad](#rnf1-seguridad)                                                                                 | ---                                                                        | ---                                                                            | ---                            |
| [RNF2: Accesibilidad](#rnf2-accesibilidad)                                                                         | ---                                                                        | ---                                                                            | ---                            |
| [RNF3: Disponibilidad](#rnf3-disponibilidad)                                                                       | ---                                                                        | ---                                                                            | ---                            |
| [RNF4: Rendimiento](#rnf4-rendimiento)                                                                             | ---                                                                        | ---                                                                            | ---                            |
| [RNF5: Compatibilidad](#rnf5-compatibilidad)                                                                       | ---                                                                        | ---                                                                            | ---                            |
| [RNF6: Ejecución](#rnf6-ejecución)                                                                                 | ---                                                                        | ---                                                                            | ---                            |
| [RNF7: Interfaz](#rnf7-interfaz)                                                                                   | ---                                                                        | ---                                                                            | ---                            |
| [RNF8: Diseño](#rnf8-diseño)                                                                                       | ---                                                                        | ---                                                                            | ---                            |
| [RNF9: Codificación](#rnf9-codificación)                                                                           | ---                                                                        | ---                                                                            | ---                            |

### User stories

#### **ID: #1**

**Título:** Crear cuenta

**Narrativa:**

- **Como** administrador
- **Quiero** Quiero poder generar cuentas para los docentes
- **Para** poder utilizar la aplicación de manera óptima.

**Criterios de aceptación:**  
El usuario debe completar un formulario con los siguientes campos:

- Nombre de usuario
- Correo electrónico
- Contraseña

---

#### **ID: #2**

**Título:** Iniciar sesión

**Narrativa:**

- **Como** docente
- **Quiero** poder iniciar sesión en mi cuenta
- **Para** acceder a mis planificaciones y datos guardados.

**Criterios de aceptación:**  
El usuario debe ingresar:

- Nombre de usuario
- Contraseña

---

#### **ID: #3**

**Título:** Crear una planificación

**Narrativa:**

- **Como** docente
- **Quiero** poder crear una planificación semanal
- **Para** organizar mis clases y actividades de manera efectiva.

**Criterios de aceptación:**  
El usuario debe poder:

- Seleccionar asignaturas
- Agregar competencias y contenidos
- Establecer fechas y criterios de logro

---

#### **ID: #4**

**Título:** Editar planificación

**Narrativa:**

- **Como** docente
- **Quiero** poder editar una planificación existente
- **Para** realizar cambios y actualizaciones necesarias.

**Criterios de aceptación:**  
El usuario debe poder:

- Acceder a la planificación existente
- Modificar los campos necesarios
- Guardar los cambios realizados

---

#### **ID: #5**

**Título:** Generar informes de progreso

**Narrativa:**

- **Como** docente
- **Quiero** poder generar informes sobre el progreso de mis estudiantes
- **Para** evaluar su rendimiento y ajustar mis planificaciones.

**Criterios de aceptación:**  
El usuario debe poder:

- Seleccionar el periodo de evaluación
- Elegir las asignaturas
- Descargar o visualizar el informe generado

---

#### **ID: #6**

**Título:** Recibir notificaciones

**Narrativa:**

- **Como** usuario
- **Quiero** recibir notificaciones sobre mis planificaciones
- **Para** estar al tanto de las fechas importantes y actividades.

**Criterios de aceptación:**  
El usuario debe recibir:

- Recordatorios de fechas de entrega
- Notificaciones sobre cambios en las planificaciones

### Use Cases

#### UC1

**Título:** Registro de usuario  
**Actor:** Directora  
**Referencias:** RF1  
**Imágenes asociadas:** N/A  
**Precondición:** La maestra no debe estar registrada en el sistema.  
**Postcondición:** La cuenta se crea y permite iniciar sesión en el sistema.

**Curso normal:**

| Acción de los actores                               | Respuesta del sistema                                        |
| --------------------------------------------------- | ------------------------------------------------------------ |
| **1.** La directora accede al sistema.              | **2.** El sistema ofrece la opción de "Registrar maestra/o". |
| **3.** La directora selecciona "Registrar".         | **4.** El sistema muestra un formulario de registro.         |
| **5.** La directora completa y envía el formulario. | **6.** El sistema valida los datos y confirma el registro.   |

**Cursos alternativos:**

**5.1 -** Si los datos ingresados son inválidos o ya existen en el sistema, se muestra un mensaje de error y se vuelve al paso 4.

---

#### UC2

**Título:** Creación de planificación semanal  
**Actor:** Maestra  
**Referencias:** RF2  
**Imágenes asociadas:** N/A  
**Precondición:** La maestra debe estar autenticada.  
**Postcondición:** La planificación semanal se guarda en el sistema.

**Curso normal:**

| Acción de los actores                                                                                              | Respuesta del sistema                                                        |
| ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| **1.** La maestra selecciona "Nueva planificación".                                                                | **2.** El sistema muestra un formulario para crear la planificación semanal. |
| **3.** La maestra selecciona la información de la planificación (unidades curriculares, competencias, contenidos). | **4.** El sistema guarda la planificación y confirma su creación.            |

**Cursos alternativos:**

**3.1 -** Si faltan campos obligatorios, el sistema muestra un mensaje de error y vuelve al paso 2.

---

#### UC3

**Título:** Alineación de planificación con programas de ANEP  
**Actor:** Maestra  
**Referencias:** RF3  
**Imágenes asociadas:** N/A  
**Precondición:** La maestra debe estar autenticada y haber creado una planificación.  
**Postcondición:** La planificación queda alineada con los programas de ANEP.

**Curso normal:**

| Acción de los actores                                           | Respuesta del sistema                                             |
| --------------------------------------------------------------- | ----------------------------------------------------------------- |
| **1.** La maestra accede a una planificación guardada.          | **2.** El sistema muestra la opción de "Alinear con ANEP".        |
| **3.** La maestra selecciona competencias y criterios de logro. | **4.** El sistema guarda la alineación con los programas de ANEP. |

**Cursos alternativos:**

**3.1 -** Si no se seleccionan competencias o criterios, el sistema muestra un mensaje de error y vuelve al paso 2.

---

#### UC4

**Título:** Registro y seguimiento del progreso de estudiantes  
**Actor:** Maestra  
**Referencias:** RF4  
**Imágenes asociadas:** N/A  
**Precondición:** La maestra debe estar autenticada y haber evaluado a los estudiantes.  
**Postcondición:** El progreso de los estudiantes se registra y puede visualizarse.

**Curso normal:**

| Acción de los actores                                | Respuesta del sistema                                                         |
| ---------------------------------------------------- | ----------------------------------------------------------------------------- |
| **1.** La maestra accede a la sección de evaluación. | **2.** El sistema muestra los criterios de logro asociados a cada estudiante. |
| **3.** La maestra ingresa las evaluaciones.          | **4.** El sistema registra los datos y permite su seguimiento.                |

---

#### UC5

**Título:** Generación de reportes de progreso  
**Actor:** Maestra  
**Referencias:** RF5  
**Imágenes asociadas:** N/A  
**Precondición:** El sistema debe tener evaluaciones registradas.  
**Postcondición:** Se genera un reporte detallado del progreso de los estudiantes.

**Curso normal:**

| Acción de los actores                               | Respuesta del sistema                                            |
| --------------------------------------------------- | ---------------------------------------------------------------- |
| **1.** La maestra selecciona "Generar reporte".     | **2.** El sistema muestra opciones para personalizar el reporte. |
| **3.** La maestra selecciona las opciones deseadas. | **4.** El sistema genera y muestra el reporte.                   |

### Bocetos de IU

**Lluvia de ideas:**

Ventanas necesarias:

- Home
  - Botón de preparación de clase
  - Vista de planificaciones
    - Ver la planificación específica
  - Seguimiento de alumnos
- Preparación de clase
- Ingreso
  - Login (Profesor y Administrador)
  - Sign up (Administrador)
- Gestion de usuarios (Administrador)
- Alineación con ANEP

A partir de los casos de uso identificados, decidimos elaborar diferentes prototipos de manera que sea posible visualizar y comunicar las ideas iniciales de diseño de una forma más agradable y sencilla, por lo que serán de gran utilidad a la hora de validar nuestro proyecto (si bien nos ayudan a plantear los casos de uso de una manera más sólida y consistente, no nos centramos únicamente en eso, sino que realizamos algunos bocetos adicionales que utilizaremos para la validación con personas no involucradas en el proyecto).

Es importante aclarar que los bocetos de interfaz de usuario fueron realizados con la herramienta de diseño y colaboración en línea Figma (https://www.figma.com/).

Además, para facilitar una mejor comprensión del flujo de la aplicación, hemos desarrollado un **prototipo interactivo** del usuario administrador que puede explorarse [aquí](https://www.figma.com/proto/aPEpFLix3tr6H04wuwMVDu/Untitled?node-id=1-2&starting-point-node-id=1%3A2) y otro del usuario común que puede explorarse [aquí](https://www.figma.com/proto/RSAhSMO8CChL0GhJIEauWa/Untitled?node-id=1-20&node-type=canvas&t=cEn7ZT6QKHxtPa5V-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1). Estos prototipos permiten navegar entre las distintas vistas de la aplicación y experimentar las interacciones tal como se han diseñado en la etapa inicial.

| Inicio de sesión (N°1)                                           | Crear cuenta (N°2)                                          |
| ---------------------------------------------------------------- | ----------------------------------------------------------- |
| ![Inicio de sesión](../especificacion/bocetos/inicio_sesion.png) | ![Crear cuenta](../especificacion/bocetos/crear_cuenta.png) |

| Restablecer password (N°3)                                              | Gestión de Usuarios (Perspectiva Administrador) (N°4)                             |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --- |
| ![Restablecer password](../especificacion/bocetos/restablecer_pass.png) | ![Gestión de Usuarios (Admin)](../especificacion/bocetos/gestion_de_usuarios.png) |     |

| Home (Perspectiva Usuario) (N°5)                              | Home (Perspectiva Administrador) (N°6)              |
| ------------------------------------------------------------- | --------------------------------------------------- |
| ![Home (Usuario)](../especificacion/bocetos/home_usuario.png) | ![Home (Admin)](../especificacion/bocetos/home.png) |

| Crear planificación (Perspectiva Usuario) (N°7)                                             | Crear planificación (Perspectiva Administrador) (N°8)                             |
| ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| ![Crear planificación (Usuario)](../especificacion/bocetos/crear_planificacion_usuario.png) | ![Crear planificación (Admin)](../especificacion/bocetos/crear_planificacion.png) |

| Alineación con ANEP (Perspectiva Usuario) (N°9)                                         | Alineación con ANEP (Perspectiva Administrador) (N°10)                          |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| ![Alineación con ANEP (Usuario)](../especificacion/bocetos/alineacion_anep_usuario.png) | ![Alineación con ANEP (Usuario)](../especificacion/bocetos/alineacion_anep.png) |

| Seguimiento de Alumnos (Perspectiva Usuario) (N°11)                                            | Seguimiento de Alumnos (Perspectiva Administrador) (N°12)                            |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| ![Seguimiento de Alumnos (Usuario)](../especificacion/bocetos/seguimiento_alumnos_usuario.png) | ![Seguimiento de Alumnos (Admin)](../especificacion/bocetos/seguimiento_alumnos.png) |

## Validación y verificación

### Verificación

Para verificar se decidió primero evaluar mediante preguntas autoreflexivas (checklists) en grupo para evaluar el progreso del proyecto respecto a los requerimientos.

> Se marcará con un ✅ si el proyecto "pasa de forma exitosa" la prueba (pregunta)

1. Completitud:

- [x] _¿Se encuentran todos los requerimientos correctamente priorizados?_
- [x] _¿Son todas las clases de usuarios identificados y sus características descritas?_
- [x] _¿Respeta la especificación la estructura y apartados del estándar?_
- [x] _¿Se identifican y describen las dependencias con otros sistemas?_
- [x] _¿Están todas las características de calidad tenidas en cuenta en la especificación?_

2. Verificabilidad y no ambigüedad:

- [x] _¿Tiene cada requerimiento una única interpretación?_
- [x] _¿Puede ser cada requerimiento verificado por alguna prueba, demostración, revisión o análisis?_

3. Correctitud y consistencia:

- [x] _¿Están los requerimientos escritos en forma consistente y a un nivel de detalle adecuado?_
- [x] _¿Existe duplicación de requerimientos o conflicto entre requerimientos?_
- [x] _¿Está cada requerimiento dentro del alcance del problema a resolver?_
- [x] _¿Evitan los requerimientos incluir aspectos de diseño o implementación de la solución?_

4. Trazabilidad:

- [x] _¿Puede cada requerimiento ser identificado correctamente y en forma única?_
- [x] _¿Se referencian correctamente los requerimientos entre sí?_
- [x] _¿Puede cada requerimiento ser referenciado hasta su origen (alguna necesidad de los stakeholders)?_

Ahora se llevará a cabo la misma estrategia respecto a los casos de uso.

- [x] _¿Cumple el caso de uso un único objetivo o tarea?_
- [x] _¿Es su objetivo un resultado medible para el usuario?_
- [x] _¿Queda claro qué actor(es) participan y benefician del caso de uso?_
- [x] _¿Existe una secuencia lógica en los pasos que permita entender la transacción entre actor y sistema?_
- [x] _¿Es el nivel de abstracción de las transacciones adecuado para el caso de uso?_
- [x] _¿Está el caso de uso libre de detalles de diseño e implementación de posibles soluciones?_
- [x] _¿Se documentan todos los posibles cursos alternativos y excepcionales?_
- [x] _¿Existen pre y pos condiciones que contextualicen correctamente el caso de uso?_

#### RF1: Registro de usuario

- **Actor:** Maestra
- **Descripción:** Verificar que las maestras pueden registrarse utilizando un nombre único y contraseña válidos, y que el sistema valida correctamente los datos de registro.
- **Método de verificación:** Pruebas de registro automatizadas y manuales.
- **Resultado esperado:** El registro es exitoso cuando se ingresan datos válidos, y se muestra un error si los datos ya están en uso.

#### RF2: Creación de planificación semanal

- **Actor:** Maestra
- **Descripción:** Verificar que las maestras puedan crear planificaciones semanales, organizando unidades curriculares, competencias, y contenidos por día de la semana.
- **Método de verificación:** Pruebas funcionales de la creación de planificaciones.
- **Resultado esperado:** La planificación se guarda correctamente y se puede consultar y editar sin problemas.

#### RF3: Alineación con los programas de ANEP

- **Actor:** Maestra
- **Descripción:** Verificar que las planificaciones se alinean con las competencias y criterios de logro de los programas de ANEP.
- **Método de verificación:** Revisión de la funcionalidad de vinculación de unidades curriculares con ANEP.
- **Resultado esperado:** Las unidades curriculares pueden vincularse correctamente a los criterios de ANEP sin errores.

#### RF4: Registro y seguimiento del progreso de estudiantes

- **Actor:** Maestra
- **Descripción:** Verificar que las maestras puedan registrar el progreso de los estudiantes y ver su evolución en base a criterios de logro.
- **Método de verificación:** Pruebas de ingreso y visualización de evaluaciones.
- **Resultado esperado:** El progreso de los estudiantes se registra y muestra correctamente en relación con las competencias establecidas.

#### RF5: Generación de reportes de progreso

- **Actor:** Maestra
- **Descripción:** Verificar que los reportes de progreso de los estudiantes se generen correctamente, mostrando información sobre el cumplimiento de criterios de logro y competencias.
- **Método de verificación:** Pruebas de generación de reportes con diferentes configuraciones.
- **Resultado esperado:** Los reportes se generan con la información correcta, sin errores ni datos faltantes.

#### RF6: Acceso desde múltiples dispositivos

- **Actor:** Maestra
- **Descripción:** Verificar que el sistema funcione correctamente en diferentes dispositivos (computadora, tablet, móvil) y que la información esté sincronizada.
- **Método de verificación:** Pruebas de acceso desde distintos dispositivos.
- **Resultado esperado:** El sistema sincroniza correctamente los datos entre dispositivos sin pérdida de información.

#### RF9: Notificaciones y recordatorios

- **Actor:** Maestra
- **Descripción:** Verificar que el sistema envíe notificaciones y recordatorios a las maestras sobre tareas pendientes y fechas importantes.
- **Método de verificación:** Pruebas de envío de notificaciones y simulación de fechas límite.
- **Resultado esperado:** Las notificaciones se envían a tiempo y de manera adecuada.

### Validación

#### V1: Creación de usuario

- **Actor:** Maestra
- **Descripción:** Se valida que el sistema permite a las maestras registrarse correctamente y acceder a su cuenta con las credenciales proporcionadas.
- **Método de validación:** Pruebas de usuario, simulación de registros, y análisis de logs.
- **Resultado esperado:** La maestra se registra exitosamente y puede acceder al sistema sin problemas.

#### V2: Creación de planificación semanal

- **Actor:** Maestra
- **Descripción:** Se valida que las maestras pueden crear y gestionar planificaciones semanales de acuerdo con el programa curricular y las unidades planificadas para la semana.
- **Método de validación:** Simulación de planificaciones, entrevistas con maestras, pruebas con datos reales.
- **Resultado esperado:** La planificación se crea correctamente y puede visualizarse y editarse sin errores.

#### V3: Alineación con los programas de ANEP

- **Actor:** Maestra
- **Descripción:** Se valida que el sistema permite vincular correctamente las unidades curriculares con los programas de ANEP, asegurando que las planificaciones cumplen con los lineamientos.
- **Método de validación:** Comparación de las planificaciones con los programas de ANEP, entrevistas con maestras.
- **Resultado esperado:** La planificación refleja correctamente los criterios de logro y competencias de ANEP.

#### V4: Interfaz intuitiva

- **Actor:** Maestra
- **Descripción:** Se valida que la interfaz del sistema es fácil de usar y no requiere una curva de aprendizaje extensa.
- **Método de validación:** Pruebas con maestras y análisis de usabilidad.
- **Resultado esperado:** Las maestras pueden navegar fácilmente por el sistema y completar sus tareas sin dificultades.

#### V5: Reportes de progreso de estudiantes

- **Actor:** Maestra
- **Descripción:** Se valida que el sistema genera reportes de progreso de estudiantes, basados en criterios de logro, de manera clara y precisa.
- **Método de validación:** Pruebas de generación de reportes con datos de ejemplo.
- **Resultado esperado:** Los reportes son precisos y proporcionan una visión clara del progreso de los estudiantes.

---

## Reflexión

#### Anderson

En el obligatorio, vivimos una experiencia bastante enriquecedora. Nos encontramos ante la oportunidad de aplicar todos los conocimientos adquiridos a lo largo del curso, especialmente en el ámbito de las técnicas de elicitación. Todos participamos activamente en cada aspecto de la tarea, lo que nos brindó una visión completa y nos permitió enfrentar juntos los desafíos.  
Aprendimos de manera práctica la importancia de una planificación previa para anticipar posibles contratiempos y optimizar nuestros esfuerzos.

#### Cristhian

Por mi parte, pienso que todo lo que hemos hecho hasta ahora en este proyecto es una gran experiencia, y más que experiencia, un proceso muy interesante, en el cual algunos por primera vez vivimos todos los pasos formales que existen previo a la programación de un software como tal, en los que se ve lo fundamental que son para que todo sea más fluido y a su vez organizado al igual que prolijo.
Ahora más que nunca sabemos que un proyecto de creación de software no es directamente empezar a programar, si no que conlleva mucha investigacion, y eso nos permite tener una visión más clara del futuro del proyecto.

### Detalle del trabajo individual

![1](../evolucion/Commits/1.png)

![2](../evolucion/Commits/2.png)

### Técnicas aplicadas y aprendizajes

### Aprendizajes

El desarrollo de esta aplicación nos permitió aplicar los conceptos y herramientas aprendidos durante el curso, lo que resultó en una mejora significativa en nuestro aprendizaje. En particular, profundizamos en el uso de Git y GitHub, siguiendo buenas prácticas de versionado y gestión de ramas, lo que fue clave para mantener el control del proyecto.

La recolección de requisitos fue un desafío importante, ya que implicó aplicar técnicas de elicitación para obtener información de maestras y otros stakeholders, lo que amplió nuestro conocimiento en el área de análisis de requerimientos. Además, el uso de herramientas como Canva y Figma facilitó la creación de prototipos navegables y el diseño de la interfaz, permitiendo una mejor visualización de las funcionalidades del sistema.

En resumen, este proyecto no solo consolidó nuestro aprendizaje técnico, sino que también nos brindó una sólida base para futuros desarrollos. El trabajo en equipo fue esencial y nos ayudó a comprender la importancia de la colaboración en proyectos de esta envergadura.

### Técnicas aplicadas

1. **Análisis de requisitos funcionales y no funcionales:**  
   Durante la fase de documentación, se aplicaron técnicas de recolección y análisis de requisitos, asegurando que tanto los requerimientos funcionales como los no funcionales fueran identificados claramente. Esto incluyó entrevistas con maestras y la revisión de los estándares de ANEP.

2. **Especificación detallada de casos de uso:**  
   Se elaboraron casos de uso detallados para cada funcionalidad clave del sistema. Estas especificaciones ayudan a definir claramente los roles de los actores y los flujos normales y alternativos para cada operación del sistema, lo que facilita la futura implementación.

3. **Modelado de procesos educativos:**  
   A lo largo de la documentación, se aprendieron técnicas para modelar los procesos de planificación educativa, como la creación de cronogramas semanales y el alineamiento con los programas de la ANEP. Este conocimiento es clave para garantizar que el sistema refleje con precisión el flujo de trabajo de las maestras.

4. **Uso de diagramas UML:**  
   Para describir la arquitectura inicial del sistema y sus interacciones, se utilizaron diagramas UML, como diagramas de casos de uso, de clases y de actividades. Esto permitió una visión más clara y estructurada de cómo interactuarán los diferentes componentes del sistema.

5. **Definición de reglas de negocio:**  
   Se realizó una investigación exhaustiva para definir las reglas de negocio que regirán el funcionamiento del sistema, tales como la validación de las competencias educativas, el manejo de usuarios, y la creación de planificaciones basadas en los requerimientos de ANEP.

6. **Priorización y gestión de requisitos:**  
   Se utilizaron técnicas de priorización para clasificar los requerimientos del sistema según su importancia y urgencia. Aprendimos a aplicar el modelo MoSCoW (Must, Should, Could, Won’t), lo que permitió enfocar los esfuerzos en las funcionalidades más críticas para las maestras y administradores.

7. **Validación de requisitos con stakeholders:**  
   Durante el proceso de documentación, se realizaron revisiones de los requerimientos con maestras y otros stakeholders del proyecto para validar que la solución propuesta cubriera las necesidades reales del entorno educativo, lo que ayudó a evitar malentendidos en futuras fases del desarrollo.

8. **Gestión de riesgos en la documentación:**  
   Se identificaron y documentaron los riesgos asociados con la implementación del sistema, tales como problemas de usabilidad o sincronización entre dispositivos. Esto permitirá preparar un plan de mitigación para abordar esos riesgos en la fase de desarrollo.

9. **Estructuración de la documentación técnica:**  
   Se aprendieron técnicas para estructurar y organizar la documentación técnica, asegurando que cada sección (requisitos, casos de uso, reglas de negocio, etc.) esté bien categorizada, accesible y clara para los desarrolladores y futuros usuarios.

10. **Retroalimentación constante y ajuste de requisitos:**  
    Un aprendizaje importante fue la importancia de mantener un ciclo constante de retroalimentación con los futuros usuarios y otros stakeholders, ajustando la documentación a medida que surgen nuevos insights y necesidades durante el proceso de análisis y diseño.
