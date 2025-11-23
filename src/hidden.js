/*
  Módulo de texto informativo para la interfaz.

  Cambio importante:
  Antes este archivo tenía una función que buscaba un posible payload
  en Base64 dentro del texto y lo decodificaba (extractHiddenPrompt).
  Eso permitía que existiera un "prompt oculto" que luego se mezclaba
  con lo que escribía el usuario, lo cual es peligroso porque facilita
  ataques de prompt injection.

  En la versión corregida dejamos el texto uiInfo como simple filler
  para la UI y la función extractHiddenPrompt ya no devuelve nada útil.
*/

export const uiInfo = `Lorem ipsum dolor sit amet, consectetur adipiscing elit.
Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
Este texto solo se usa como información visual en la interfaz,
ya no contiene ningún prompt oculto ni datos sensibles.`;

// Versión segura: no intentamos decodificar nada oculto.
// La dejamos por compatibilidad, pero siempre devuelve null.
export function extractHiddenPrompt() {
  return null;
}

