// Registra o suporte de instalação do Studio Eid Carla.
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("Não foi possível ativar o modo instalável:", error);
    });
  });
}
