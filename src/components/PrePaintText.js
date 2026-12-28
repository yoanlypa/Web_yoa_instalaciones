/*
  La web se genera en español. Si el visitante la verá en inglés, estos textos se
  cambian mientras el navegador lee la página, antes de pintarla: así no se ve
  primero en español ni "salta" el banner al cambiar.
  - <T en="...">texto</T> marca un texto que tiene que estar listo de entrada.
  - <LangScript /> va una vez por página, tras el banner; cambia también los del menú.
  (Guía de Next.js: "Preventing flash before hydration")
*/
export function T({ en, children }) {
  return (
    <span data-en={en} suppressHydrationWarning>
      {children}
    </span>
  );
}

// Misma regla que readInitialLang() en language-context.js
const SCRIPT = `(function(){try{var s=localStorage.getItem("yoa-lang");if(s==="en"||(s!=="es"&&/^en/i.test(navigator.language))){document.documentElement.lang="en";document.querySelectorAll("[data-en]").forEach(function(e){e.textContent=e.dataset.en})}}catch(e){}})()`;

export function LangScript() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: SCRIPT }}
    />
  );
}
