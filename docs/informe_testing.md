# Informe de testing

Proyecto asignado: [Proyecto-gonzalo-y-ramiro](https://github.com/IngSoft-FIS-2024-2/proyecto-gonzalo-y-ramiro/tree/main)

## Test de sistema

### Diseño de casos de prueba

Se realizaron pruebas exploratorias y otras tecnicas de caja negra para validar varias funcionalidades del sistema, centradas en las secciones de Planificación, Perfil, y Grupos.

#### Partición de Equivalencias

Para reporte iD ENHANCEMENT 1

Clases de equivavlencias:

| Entrada/Variable       | Clases Válidas                      | Clases Inválidas               |
| ---------------------- | ----------------------------------- | ------------------------------ |
| Nombre de la actividad | <ul><li>Cadenas alfabéticas (1)</li><li>Combinación de letras y números (2)</li></ul>             | <ul><li>Solo números (3)</li><li>Solo caracteres especiales (4)</li></ul>               |

Casos de Prueba:

| Caso de Prueba | Nombre de la Actividad | Resultado Esperado                                                     | Clases de equivalencias cubiertas |
| -------------- | ---------------------- | ---------------------------------------------------------------------- | --------------------------------- |
| CP1            | Clase de Dibujo        | Mensaje: Actividad creada con éxito                                    | (1)                               |
| CP2            | Clase de Dibujo 3      | Mensaje: Actividad creada con éxito                                    | (2)                               |
| CP3            | 120                    | Mensaje: El nombre de la actividad no puede estar formado por numeros  | (3)                               |
| CP4            | ###                    | Mensaje: El nombre de la actividad no puede estar formado por simbolos | (4)                               |



----------------

#### Valores límites

Para reporte iD BUG 1

Valores límites:

| Entrada/Variable       | Valores límites Válidos                      | Valores límites Inválidas               |
| ---------------------- | ----------------------------------- | ------------------------------ |
| Nombre de la actividad | <ul><li> 0 </li></ul>             | <ul><li> -1 </li></ul>               |

Casos de Prueba:

| Caso de Prueba | Nombre de la Actividad | Resultado Esperado                                                     | Valores límites cubiertos |
| -------------- | ---------------------- | ---------------------------------------------------------------------- | --------------------------------- |
| CP1            | 0       | Mensaje: Actividad creada con éxito                                    | (1)                               |
| CP2            | -1      | Mensaje: Debe ingresar un valor mayor a cero                                    | (1)                               |



### Definición de ambientes de testing y ejecución de casos

- **OS:** Windows
- **Dispositivo:** Desktop PC
- **Rol:** Tester
- **Funcionalidad:** Validación de planificaciones, grupos y perfil
- **Estrategia:** Testing exploratorio

### Sesiones de pruebas exploratorias

#### **Sesión 1: Validación de Planificaciones y Grupos**

| **Elemento**                            | **Detalle**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Misión**                              | Validar la funcionalidad de visualización, filtrado y creación de planificaciones y grupos en la sección _Planificación_.                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Áreas**                               | OS: Windows<br>Dispositivo: Desktop PC<br>Rol: Tester<br>Funcionalidad: Validacion de Planificaciones y Grupos<br> Estrategia: Testing Exploratorio                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Inicio y Fin**                        | 29/11/2024 21:10 - 21:40                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Tester**                              | Cristhian Gribauskas                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Duración**                            | 30 minutos                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **Diseño y Ejecucion de Pruebas**       | 20                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **Reporte e Investigacion de Defectos** | 5                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Armado de la Sesión**                 | 5 minutos para familiarización inicial.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Mision VS. Oportunidad**              | 20/10                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Archivo de Datos**                    | Ninguno                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Tareas y Notas de Pruebas**           | <ul><li>Explorar sección _Planificacion_: <ul><li>Verificar carga inicial de planificaciones → Éxito.</li><li>Filtrar planificaciones individualmente → Éxito.</li><li>Restablecer vista general → Éxito.</li><li>Agregar nueva planificación:<br><ul><li>Primera prueba → No se muestra.(Estan fuera de horario, entre 08:00 y 16:00)</li><li>Segunda prueba → Se carga correctamente (estaba asignada a otra fecha).</li></ul></li></ul><li>Explorar pestaña _Grupos_:<ul><li>Crear un grupo y verificar su creación → Éxito.</li><li> No se pueden filtrar los grupos por clase</li></ul></li></ul> |
| **Riesgos**                             | <ul><li>No se guarda información al cambiar entre secciones.</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **Incidentes**                          | <ul><li>Inconsistencia de datos debido a la falta de persistencia entre secciones.</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **Inconvenientes**                      | <ul><li>No se guarda información al cambiar entre secciones.</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

#### **Sesión 2: Validación de Perfil y Programas**

| **Elemento**                            | **Detalle**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Misión**                              | Validar el comportamiento de la sección _Perfil_ y de la sección _Programas_.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Áreas**                               | OS: Windows<br>Dispositivo: Desktop PC<br>Rol: Tester<br>Funcionalidad: Validacion de Planificaciones y Grupos<br> Estrategia: Testing Exploratorio                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Inicio y Fin**                        | 29/11/2024 22:10 - 22:40                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **Tester**                              | Cristhian Gribauskas                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Duración**                            | 30 minutos                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **Diseño y Ejecucion de Pruebas**       | 17                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **Reporte e Investigacion de Defectos** | 8                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Armado de la Sesión**                 | 5 minutos para familiarización inicial.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **Mision VS. Oportunidad**              | 20/10                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Archivo de Datos**                    | [Imagen 1920x1080px](../evolucion/Testing%20funcional/1920x1080.png) y [Imagen 320x320px](../evolucion/Testing%20funcional/320x320.png)                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **Tareas y Notas de Pruebas**           | <ul><li>Explorar sección _Perfil_:<ul></li><li>Actualizar datos sin cambios → Permitido.</li><li>Actualizar datos válidos → Éxito.</li><li>Actualizar datos inválidos con formato incorrecto (e.g., email) → Valida correctamente.</li><li>Confirmar obligatoriedad de todos los campos → Éxito.</li><li>Cargar imagen de perfil → ?<ul><li>Se carga imagen de resolucion 1920x1080px → Exito</li><li>Se carga imagen de resolucion 320x320px → Exito</li></ul></ul><li>Explorar sección _Programas_:<ul><li>Intentar acceder a las entradas → No redireccionan a nada</li></ul></ul> |
| **Riesgos**                             | <ul><li>No se guarda información al cambiar entre secciones.</li><li>La pestaña _Programas_ no carga correctamente.</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Incidentes**                          | <ul><li>Inconsistencia de datos debido a la falta de persistencia entre secciones.</li><li>Problemas con la carga de la pestaña _Programas_.</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **Inconvenientes**                      | <ul><li>No se guarda información al cambiar entre secciones.</li><li>El perfil permite actualizar sin cambios</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                               |

#### **Sesión 4: Validación de Perfil**

|  |  |
| -------- | -------- |
| MISIÓN      | Probar la funcionalidad de actualizar perfil: validación de datos vacíos, numéricos y de tipo string.     |
| ÁREAS     | OS: Windows <br> Dispositivo: Desktop PC <br> Rol: Tester <br> Funcionalidad: Validación de Planificaciones y Grupos <br> Estrategia: Testing Exploratorio |
| INICIO     | 30/11/2024 16:10     |
| FIN     | 30/11/2024 16:40     |
| TESTER     | Anderson Bruno    |
| ESTRUCTURA DE DIVISIÓN      | DURACIÓN: Corta (30 minutos) DISEÑO Y EJECUCIÓN DE PRUEBAS: 10% INVESTIGACIÓN Y REPORTES DE DEFECTOS: 80 % ARMADO DE LA SESIÓN: 10% |
| OBJETIVO vs. OPORTUNIDAD | 20/10 |
| NOTAS DE PRUEBAS     | Verifico la funcionalidad de actualizar perfil: validación de datos vacíos, numéricos y de tipo string.     |
| DEFECTOS     |   #26   |
| NOTAS DE PRUEBAS | Actualizar datos sin cambios → Permitido. <br> Actualizar datos válidos → Éxito. <br> Confirmar obligatoriedad de todos los campos → Éxito. <br> Para los campos nombre y apellido: toma datos numéricos como válidos y también un espacio como válido |
| INCONVENIENTES     | - El sistema permite ingresar datos numéricos y espacios en los campos “nombre” y “apellido”, lo que no debería ser válido.     | 
| INCIDENTES | - Ninguno reportado en este ciclo de pruebas. | 
| RIESGOS | - Si no se ajusta la validación de los campos “nombre” y “apellido”, podrían ingresarse datos incorrectos que afecten la consistencia de los perfiles. |

#### **Sesión 3: Validación de Grupos**

|  |  |
| -------- | -------- |
| MISIÓN      | Probar la funcionalidad de crear grupos: validación de campos vacíos, datos numéricos en “Cantidad de Integrantes” y validez del “Nombre del Grupo”.     |
| ÁREAS     | OS: Windows <br> Dispositivo: Desktop PC <br> Rol: Tester <br> Funcionalidad: Validación de Planificaciones y Grupos <br> Estrategia: Testing Exploratorio |
| INICIO     | 30/11/2024 16:40     |
| FIN     | 30/11/2024 17:10     |
| TESTER     | Anderson Bruno    |
| ESTRUCTURA DE DIVISIÓN      | DURACIÓN: Corta (30 minutos) DISEÑO Y EJECUCIÓN DE PRUEBAS: 10% INVESTIGACIÓN Y REPORTES DE DEFECTOS: 80 % ARMADO DE LA SESIÓN: 10% |
| OBJETIVO vs. OPORTUNIDAD | 20/10 |
| NOTAS DE PRUEBAS     | Verifico la funcionalidad de actualizar perfil: validación de datos vacíos, numéricos y de tipo string.     |
| DEFECTOS     |   #27   |
| NOTAS DE PRUEBAS | - Verificar que no se permita crear un grupo con nombre vacío o duplicado. <br>  - “Cantidad de Integrantes” solo acepte números mayores a cero. <br> - Los campos sean obligatorios y no puedan quedar vacíos. <br> - La imagen debe ser opcional. |
| RESULTADOS DE PRUEBAS | - Imagen: Carga correctamente. <br> - Nombre del Grupo: No permite espacios → Éxito. Sin embargo, permite ingresar solo números. <br> - Nombre del Grupo: permite numero seguido de caracter ej(3A) → Éxito. <br> - Cantidad de Integrantes: Acepta valores negativos, lo que no debería ocurrir. <br> - Validación de Campos Vacíos → Éxito|
| INCONVENIENTES     | - El sistema permite ingresar solo números en el campo “Nombre del Grupo” <br>  - El sistema acepta valores negativos en “Cantidad de Integrantes”.| 
| INCIDENTES | - Ninguno reportado en este ciclo de pruebas. | 
| RIESGOS | - Si no se corrigen estos errores, podrían ingresarse grupos con datos incorrectos, afectando la coherencia de los grupos creados y causando confusión. |


## Reporte de issues

### Buenas prácticas de reporte

- **Claridad y Precisión:** Los problemas han sido descritos de manera precisa, especificando los pasos para reproducirlos, las condiciones bajo las cuales se presentan y sus impactos potenciales. Esto facilita la comprensión y resolución rápida de los problemas.

- **Capturas de Pantalla:** En los casos donde es posible, se han adjuntado imágenes y capturas de pantalla para proporcionar evidencia visual del problema. Esto ayuda a los desarrolladores a identificar visualmente el comportamiento erróneo o inesperado.

- **Gravedad y Prioridad:** Se ha indicado claramente la severidad del problema, lo que permite a los desarrolladores priorizar los errores más críticos.

- **Reproducción de Pasos:** Los pasos exactos para reproducir los defectos se han indicado de manera clara, lo que permite una fácil verificación y pruebas posteriores.

- **Trazabilidad:** Cada issue ha sido vinculado a un ciclo de pruebas específico, lo que facilita la trazabilidad de los errores y permite su resolución dentro del contexto adecuado.

### Clasificación

#### Alta:
- **1. BUG 1:** El campo “Cantidad de integrantes” permite ingresar valores negativos en la funcionalidad “Crear grupo”.
- **2. BUG 2:** El campo “Nombre” y “Apellido” permite ingresar espacios en blanco como valor válido al actualizar el perfil.
- **3. BUG 3:** El campo “Nombre” y “Apellido” permite ingresar valores no válidos, como números o combinaciones de letras y números.
- **4. BUG 5:** El campo "Hora" permite agregar actividades fuera de horario.

#### Media:
- **1. ENHANCEMENT 1:** Los datos ingresados en diferentes secciones del sitio se pierden al cambiar entre ellas debido a la asignación de las secciones en múltiples archivos .html.
- **2. BUG 4:** El campo “Nombre de la actividad” permite ingresar valores no válidos, como solamente números o solamente combinaciones de caracteres no alfabéticos.

## Informe de calidad del sistema

### Resumen de issues por tipo y severidad

| **Tipo**      | **Severidad Alta** | **Severidad Media** | **Total** |
|---------------|--------------------|---------------------|-----------|
| **Bugs**      | 4                  | 1                   | 5         |
| **Enhancements** | 0                | 1                   | 1         |
| **Total**     | 4                  | 2                   | 6         |

### Evaluación global de calidad

El sistema presenta varios issues que requieren atención, especialmente en los campos de validación de datos en el perfil de usuario y la funcionalidad “Crear grupo”. Estos errores, clasificados como de alta severidad, podrían afectar gravemente la experiencia del usuario, ya que permiten datos no válidos que podrían causar fallos o comportamientos inesperados. Además, el problema relacionado con la pérdida de datos al cambiar entre secciones (clasificado como media severidad) sugiere que la experiencia de usuario podría mejorarse considerablemente al garantizar que los datos ingresados sean persistentes entre secciones.

Se recomienda priorizar la corrección de los bugs de alta severidad antes de abordar las mejoras menores como la persistencia de datos, para evitar un mayor impacto en la funcionalidad básica del sistema. La implementación de validaciones adecuadas y la mejora en la experiencia de usuario aumentarán significativamente la estabilidad y usabilidad del sistema.

## Reflexión

#### Anderson

Este proceso de testing exploratorio me permitió profundizar en aspectos críticos del sistema que podrían haberse pasado por alto en pruebas automatizadas o más estructuradas. Al explorar el sistema de forma libre y sin una guía rígida, pude identificar problemas como la falta de validación en campos clave, lo que impactaba directamente la integridad de los datos ingresados. Además, la aplicación de la técnica de partición de equivalencia ayudó a estructurar las pruebas de manera eficiente, cubriendo diferentes escenarios sin redundar en casos innecesarios.

Lo más valioso de esta experiencia fue la oportunidad de reflexionar sobre la importancia de un enfoque flexible y adaptativo en las pruebas, donde la curiosidad y la exploración juegan un papel fundamental. Esta práctica me permitió identificar problemas que de otro modo podrían haberse escapado, mejorando así la estabilidad del sistema y contribuyendo al desarrollo de una experiencia de usuario más robusta.

#### Cristhian

En esta etapa del proyecto, centrada en el testing, hemos podido experimentar el valor de la calidad y la fiabilidad en el desarrollo de software. Al encargarnos de probar el proyecto de uno de nuestros compañeros, tuvimos la oportunidad de ver desde una perspectiva externa cómo funciona un software y qué tan robusto es en términos de usabilidad, rendimiento y seguridad. Esta experiencia nos permitió aplicar una metodología más crítica y detallada, buscando posibles fallos o áreas de mejora que quizás no se habrían detectado durante el desarrollo inicial.

El proceso de testing nos ayudó a comprender la importancia de la anticipación y la prevención en lugar de solo reaccionar ante errores. A través de pruebas funcionales, nos aseguramos de que la aplicación no solo cumpliera con los requisitos establecidos, sino que también estuviera lista para enfrentar situaciones del mundo real.

Al realizar el testing, también tuvimos que poner en práctica diversas herramientas y enfoques, lo que nos permitió detectar errores de manera rápida y eficiente. Además, el feedback que pudimos proporcionar a nuestro compañero no solo mejoró su proyecto, sino que también fortaleció nuestra capacidad para identificar y solucionar problemas en otras aplicaciones, un aspecto fundamental en el trabajo colaborativo.

Esta fase nos enseñó que el testing no es un paso opcional, sino un proceso continuo y esencial en el ciclo de vida del software. Nos mostró que, aunque tener un código funcional es crucial, asegurarse de que funcione correctamente en diferentes escenarios, y que esté preparado para evolucionar sin perder estabilidad, es igualmente importante. En última instancia, esta experiencia nos ayudó a ser más meticulosos, detallistas y reflexivos sobre cómo abordamos la calidad del software, un aspecto que sin duda influirá en nuestro desarrollo como programadores y en nuestra capacidad para trabajar en próximos proyectos.

### Detalle del trabajo individual

En cuanto al trabajo individual de los integrantes, en nuestro equipo, no llevamos un registro detallado de cada tarea realizada, ni de las horas exactas que cada uno dedica a sus actividades. Quizas no sentimos la necesidad de anotar cada acción o asignar una cantidad precisa de tiempo a cada responsabilidad. En lugar de eso, trabajamos de manera equitativa, entendiendo que todos aportamos de forma conjunta en tiempo y esfuerzo, sin necesidad de medir cada paso.

Nuestra dinámica se basa en la confianza mutua y en el compromiso de cada miembro del equipo. Sabemos que el trabajo se reparte de manera justa, y que cada uno se hace responsable de lo que le corresponde, sin necesidad de un seguimiento minucioso. La calidad del trabajo que realizamos es el reflejo de nuestra colaboración, no de una serie de registros que indiquen cuánto, cuándo o quién ha hecho cada cosa.

Este enfoque nos permite centrarnos en los resultados y en el bienestar del equipo, lo que favorece una mayor fluidez en nuestro trabajo conjunto y una conexión más natural entre todos.

### Técnicas aplicadas y aprendizajes

Durante el proceso de pruebas, se aplicaron varias técnicas para identificar y analizar los problemas reportados en el sistema. Entre ellas, testing exploratorio y partición de equivalencia fueron fundamentales para la detección de errores.

- **1. Testing Exploratorio:**
Se utilizó principalmente el testing exploratorio, una técnica flexible y adaptativa en la que el tester explora libremente la aplicación, interactuando con ella de manera no estructurada. Este enfoque permitió descubrir errores que no habían sido previstos en los casos de prueba planificados. Se realizaron pruebas en los formularios de creación de grupos y actualización de perfiles, y se verificó la persistencia de los datos en diferentes secciones del sistema. Durante este proceso, se identificaron problemas graves como la validación incorrecta de campos y la pérdida de datos al cambiar de sección, lo que facilitó la mejora del sistema.

- **2. Partición de Equivalencia:**
También se aplicó la técnica de partición de equivalencia, que es útil para reducir el número de casos de prueba al agrupar entradas que son tratadas de manera similar por el sistema. Esta técnica se aplicó principalmente a la validación de entradas en los formularios. Los campos “Nombre” y “Apellido”, por ejemplo, fueron probados con distintas particiones de entradas: valores válidos (como letras y espacios) y valores no válidos (números, combinaciones de letras y números, espacios en blanco). Al dividir las posibles entradas en clases de equivalencia, se pudo determinar si el sistema estaba validando correctamente los datos según las diferentes categorías. Esto permitió identificar los errores en la validación de campos, como la aceptación de espacios en blanco y caracteres no permitidos.

- **3. Análisis de valores límite:**
Es una extensión de la técnica de partición de equivalencia que solamente puede ser utilizada si hay una partición ordenada (datos numéricos o secuenciales).
Asume que el comportamiento en los límites de cada clase de equivalencia tiene más posibilidades de ser incorrecto. Si un sistema maneja bien los valores límites, es probable que también maneje bien los valores intermedios.
Valores límite: valores máximos y mínimos (o primeros o últimos) de cada partición.
Se toman los valores límites para los casos de prueba.

#### Aprendizajes:

- Testing exploratorio nos permitió encontrar fallos de validación de datos y problemas de persistencia de información que no se habían considerado previamente.

- Partición de equivalencia ayudó a reducir el número de pruebas necesarias, al identificar clases de entradas que el sistema debería tratar de la misma manera. Esta técnica mostró que el sistema no estaba validando adecuadamente ciertos tipos de entradas, lo cual puede conducir a errores o comportamientos inesperados.

- Se observó que los campos de texto, como “Nombre” y “Apellido”, no manejaban correctamente los valores no válidos, lo que podría generar errores en la base de datos o en otras partes del sistema si no se corrige.

- La persistencia de datos al cambiar entre secciones fue otro aspecto crítico, y el uso de partición de equivalencia para verificar los flujos de datos permitió identificar que la información ingresada se perdía en algunos casos debido a un manejo inadecuado de las secciones.

El uso combinado de testing exploratorio y partición de equivalencia permitió descubrir y entender errores en áreas clave de la aplicación, como la validación de entradas y la persistencia de datos. Ambos enfoques complementaron el proceso de prueba al permitir una cobertura más amplia y eficiente de los posibles problemas, lo que llevó a una mejora significativa en la estabilidad y usabilidad del sistema.