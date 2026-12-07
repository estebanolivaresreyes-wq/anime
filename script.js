const botonTema = document.getElementById("cambiar-tema");

botonTema.addEventListener("click", () => {
    const temaClaro = document.body.classList.toggle("tema-claro");
    botonTema.textContent = temaClaro
        ? "Cambiar a tema oscuro"
        : "Cambiar a tema claro";
});
