const musica = document.getElementById("musicaFondo");
const control = document.getElementById("controlMusica");

musica.volume = 1.0;

// Activar música
async function iniciarMusica() {
    try {
        await musica.play();
        control.textContent = "Music: On";
    } catch (error) {
        console.log("Couldn't play music:", error);
    }
}

// Pausar y reanudar
control.addEventListener("click", async () => {
    if (musica.paused) {
        await iniciarMusica();
    } else {
        musica.pause();
        control.textContent = "Music: Of";
    }
});