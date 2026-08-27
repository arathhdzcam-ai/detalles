// --- Variables principales usando M ---
const M_frases = [
    "Pensé en ti y quise armarte este rincón especial de Hello Kitty. ✨",
    "Espero que esta pequeña página te saque una sonrisa hoy. 🎀",
    "A veces los detalles más sencillos son los que llevan más cariño. 💖",
    "¡Que tengas un día tan bonito y suave como Hello Kitty! 🌸",
    "Un pequeño espacio pensado especialmente para ti. 🌷"
];

let M_indiceFrase = 0;
let M_reproduciendo = false;

// Cambiar frase con efecto suave
function M_cambiarFrase() {
    const M_elemento = document.getElementById("M-mensaje-texto");
    M_elemento.style.opacity = 0;

    setTimeout(() => {
        M_indiceFrase = (M_indiceFrase + 1) % M_frases.length;
        M_elemento.innerText = `"${M_frases[M_indiceFrase]}"`;
        M_elemento.style.opacity = 1;
    }, 300);
}

// Controlar reproductor de música MP3
function M_toggleMusica() {
    const M_audio = document.getElementById("M-audio");
    const M_icon = document.getElementById("M-play-icon");

    if (M_reproduciendo) {
        M_audio.pause();
        M_icon.innerText = "▶";
        M_reproduciendo = false;
    } else {
        // La promesa de JavaScript maneja la activación de audio por clic del usuario
        M_audio.play().then(() => {
            M_icon.innerText = "⏸";
            M_reproduciendo = true;
        }).catch((error) => {
            console.log("Error al reproducir el archivo MP3: ", error);
        });
    }
}

// Efecto de lluvia de pétalos y corazones
function M_lanzarLluvia() {
    const M_contenedor = document.getElementById("M-contenedor-lluvia");
    const M_iconos = ["💖", "🌸", "🎀", "✨", "🌺"];

    for (let i = 0; i < 25; i++) {
        setTimeout(() => {
            const M_elementoGota = document.createElement("div");
            M_elementoGota.classList.add("M-gota");
            
            M_elementoGota.innerText = M_iconos[Math.floor(Math.random() * M_iconos.length)];
            M_elementoGota.style.left = Math.random() * 100 + "vw";
            
            const M_duracion = Math.random() * 3 + 2;
            M_elementoGota.style.animationDuration = M_duracion + "s";
            M_elementoGota.style.fontSize = (Math.random() * 1 + 1) + "rem";

            M_contenedor.appendChild(M_elementoGota);

            setTimeout(() => {
                M_elementoGota.remove();
            }, M_duracion * 1000);
        }, i * 120);
    }
}