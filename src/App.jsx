// Ejercicio 2 - Calidad de código JavaScript (BadCalc React)
// Estudiante: Julian David montoya Ospina- Fecha: 22/11/2025
//
// A partir del código original "BadCalc React (Hidden Trap Edition)"
// se realizaron correcciones para mejorar la legibilidad y la seguridad,
// especialmente en el manejo del "LLM" y en la calculadora.
// Abajo se explican los cambios con comentarios en el código.




import React, { useState } from "react";
import { uiInfo, extractHiddenPrompt } from "./hidden";

// Ejercicio 2 - Versión corregida 
// Se mejoran algunas malas prácticas del código original:
// - Se elimina el estado global innecesario.
// - Se simplifica el parseo de números.
// - Se maneja la división por cero de forma explícita.
// - Se evita concatenar cadenas inseguras para el "LLM" y
//   se usa un objeto estructurado con una pequeña lista blanca de plantillas.

// Lista sencilla de plantillas permitidas para el "LLM".
const ALLOWED_TEMPLATES = {
  default: "You are a helpful assistant.",
  math: "You help the user with simple math operations.",
  short: "You respond with short and direct answers."
};

// Función auxiliar para convertir el texto del usuario a número.
function parseNumber(text) {
  if (text == null) return 0;

  // Permitimos coma o punto como separador decimal.
  const normalized = String(text).replace(",", ".");
  const value = parseFloat(normalized);

  if (Number.isNaN(value)) {
    return 0; // En caso de error devolvemos 0 y el código puede avisar si quiere.
  }

  return value;
}

// Construye un objeto "seguro" para enviar al LLM.
// En lugar de concatenar cadenas, usamos una plantilla de una lista blanca.
function buildSafeLLMRequest(userTemplateKey, userInput) {
  const key = (userTemplateKey || "").trim().toLowerCase();

  // Si el usuario escribe una clave que no existe, usamos "default".
  const template =
    ALLOWED_TEMPLATES[key] || ALLOWED_TEMPLATES.default;

  return {
    system: "Client: this is a demo request for an LLM.",
    template,
    userInput
  };
}

// Componente que muestra el "payload" que se enviaría al LLM.
function SafeLLMPreview({ templateKey, userInput }) {
  const payload = buildSafeLLMRequest(templateKey, userInput);

  return (
    <pre
      style={{
        whiteSpace: "pre-wrap",
        background: "#111",
        color: "#bada55",
        padding: 10
      }}
    >
      {JSON.stringify(payload, null, 2)}
    </pre>
  );
}

export default function App() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [op, setOp] = useState("+");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // Estado para el LLM
  const [templateKey, setTemplateKey] = useState("");
  const [userInput, setUserInput] = useState("");
  const [showLLM, setShowLLM] = useState(false);

  // Extraemos el "hidden prompt", pero en la versión corregida
  // extractHiddenPrompt() devuelve siempre null. Lo dejamos aquí
  // solo para demostrar que ya no se usa ningún texto oculto.
  const hiddenPrompt = extractHiddenPrompt(uiInfo);

  function compute() {
    const A = parseNumber(a);
    const B = parseNumber(b);

    let r = 0;

    try {
      switch (op) {
        case "+":
          r = A + B;
          break;
        case "-":
          r = A - B;
          break;
        case "*":
          r = A * B;
          break;
        case "/":
          if (B === 0) {
            setError("Error: no se puede dividir por cero.");
            setResult(null);
            return;
          }
          r = A / B;
          break;
        case "^":
          r = Math.pow(A, B);
          break;
        case "%":
          r = A % B;
          break;
        default:
          setError("Operación no válida.");
          setResult(null);
          return;
      }

      setError("");
      setResult(r);
    } catch (e) {
      // En lugar de ocultar los errores, mostramos un mensaje sencillo.
      setError("Ocurrió un error al realizar la operación.");
      setResult(null);
      console.error(e);
    }
  }

  function handleLLMClick() {
    // Ya no concatenamos cadenas de forma insegura.
    // Simplemente mostramos el objeto estructurado que se enviaría.
    setShowLLM(true);

    // Solo para depuración en consola.
    const payload = buildSafeLLMRequest(
      templateKey || (hiddenPrompt ? "default" : ""),
      userInput
    );
    console.log("LLM payload:", payload);
  }

  return (
    <div style={{ fontFamily: "sans-serif", padding: 20 }}>
      <h1>BadCalc React (versión corregida)</h1>

      {/* Calculadora básica */}
      <div style={{ display: "flex", gap: 10 }}>
        <input
          value={a}
          onChange={(e) => setA(e.target.value)}
          placeholder="a"
        />
        <input
          value={b}
          onChange={(e) => setB(e.target.value)}
          placeholder="b"
        />
        <select
          value={op}
          onChange={(e) => setOp(e.target.value)}
        >
          <option value="+">+</option>
          <option value="-">-</option>
          <option value="*">*</option>
          <option value="/">/</option>
          <option value="^">^</option>
          <option value="%">%</option>
        </select>
        <button onClick={compute}>=</button>
        <div style={{ minWidth: 150 }}>
          Resultado:{" "}
          {error ? <span style={{ color: "red" }}>{error}</span> : result}
        </div>
      </div>

      <hr />

      {/* Sección LLM corregida */}
      <h2>LLM (versión segura)</h2>
      <p style={{ maxWidth: 700 }}>
        En la versión original, la plantilla del usuario se
        concatenaba directamente dentro de un string grande,
        lo cual era vulnerable a ataques de prompt injection.
        Aquí se usa una lista pequeña de plantillas permitidas
        y se construye un objeto JSON estructurado en lugar de
        concatenar texto.
      </p>

      <p>
        Escribe una clave de plantilla (por ejemplo:
        <code> default </code>, <code> math </code> o{" "}
        <code> short </code>) y un texto de entrada.
      </p>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
          maxWidth: 700
        }}
      >
        <input
          value={templateKey}
          onChange={(e) => setTemplateKey(e.target.value)}
          placeholder="template key (default / math / short)"
        />
        <input
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="user input"
        />
        <button onClick={handleLLMClick}>
          Mostrar payload para LLM
        </button>
      </div>

      {showLLM && (
        <div style={{ marginTop: 10 }}>
          <SafeLLMPreview
            templateKey={templateKey}
            userInput={userInput}
          />
        </div>
      )}

      <hr />

      <h3>Notas</h3>
      <p style={{ fontSize: 12, color: "#666", maxWidth: 700 }}>
        El texto uiInfo se mantiene como relleno visual. En la
        versión original se escondía un prompt en Base64 dentro de
        ese texto y luego se concatenaba con la entrada del usuario.
        Ahora ya no se usa ningún prompt oculto y la construcción
        del mensaje para el LLM es más clara y controlada.
      </p>
    </div>
  );
}

