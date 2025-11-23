# Ejercicio 2 – Corrección y análisis de calidad de código JavaScript (BadCalc React)

## 1. Descripción del código original

El proyecto “BadCalc React (Hidden Trap Edition)” es una calculadora hecha en React
que también tiene una sección para enviar texto a un supuesto LLM. El código original
presentaba varias malas prácticas:

- Uso de estado global innecesario y variables que no aportaban a la lógica.
- Manejo poco claro de la conversión de textos a números y posibles errores de `NaN`.
- Manejo mínimo de errores en la calculadora (por ejemplo, división por cero).
- Implementación manual de operaciones que podían resolverse con funciones nativas.
- En la parte del LLM se construía un texto concatenando directamente
  plantilla + entrada de usuario + un “prompt oculto”, lo cual es inseguro y
  propenso a ataques de **prompt injection**.
- El archivo `hidden.js` contenía un prompt oculto codificado, que luego podía
  mezclarse con la entrada del usuario.

## 2. Cambios realizados en el código

En la versión corregida se hicieron los siguientes ajustes:

### `src/hidden.js`

- Se dejó `uiInfo` como un simple texto informativo para la interfaz.
- La función `extractHiddenPrompt` ahora devuelve siempre `null`, es decir, ya
  no se usa ningún prompt oculto ni cadenas codificadas.
- Se agregaron comentarios explicando por qué se deshabilita esta lógica.

### `src/App.jsx`

- Se creó la función `parseNumber` para convertir el texto a número usando
  `parseFloat`, permitiendo coma o punto como separador decimal y controlando
  el caso de `NaN`.
- Se simplificó la calculadora usando un `switch` y funciones nativas como
  `Math.pow` para las potencias.
- Se agregó manejo de errores en la división por cero, mostrando un mensaje
  claro en la interfaz cuando `b = 0`.
- Se añadió un estado `error` para mostrar mensajes al usuario en lugar de
  fallar en silencio.
- Se definió una pequeña **lista blanca** de plantillas permitidas para el LLM
  (`default`, `math`, `short`).
- Se creó la función `buildSafeLLMRequest`, que construye un objeto JSON
  estructurado con la forma `{ system, template, userInput }` en lugar de
  concatenar cadenas sin control.
- El componente `SafeLLMPreview` muestra ese objeto con `JSON.stringify`, solo
  como vista previa, en vez de enviar texto concatenado e inseguro.
- Se añadieron comentarios en el código explicando los cambios y las razones.

## 3. Resultados del análisis en SonarQube

El proyecto se analizó con SonarQube Community en la instancia local.
En el panel del proyecto se observan los siguientes puntos:

- La puerta de calidad aparece como **aprobada**.
- No se reportan bugs ni vulnerabilidades según las reglas configuradas.
- La mantenibilidad obtiene una buena calificación (sin *code smells* relevantes).
- No se configuraron pruebas automatizadas, por lo que la cobertura de código
  aparece en 0 %.

Se adjunta la captura de pantalla del proyecto en SonarQube como evidencia
del análisis.

## 4. Conclusiones

Después de las correcciones, la calculadora sigue siendo una aplicación sencilla,
pero ahora el código es más legible, maneja mejor los errores y reduce el riesgo
de ataques de *prompt injection*. El uso de una lista blanca de plantillas y de un
objeto JSON estructurado en lugar de concatenar texto hace que el comportamiento
sea más predecible y fácil de mantener.

El análisis de SonarQube confirma que el proyecto cumple con los criterios de
calidad solicitados en este ejercicio.
