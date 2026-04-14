// FUNCIÓN PARA ABRIR EL SOBRE
function openEnvelope() {
    const env = document.getElementById('envelope');
    const wrapper = document.getElementById('envelope-wrapper');
    const main = document.getElementById('invitation-main');

    // Inicia animación de apertura de solapa
    env.classList.add('open');

    // Transición de salida del sobre y entrada de invitación
    setTimeout(() => {
        wrapper.style.opacity = '0';
        setTimeout(() => {
            wrapper.style.display = 'none';
            main.style.display = 'flex';
            setTimeout(() => {
                main.style.opacity = '1';
            }, 50);
        }, 800);
    }, 800);
}

// LÓGICA DEL CONTADOR
const eventDate = new Date('2026-10-25T21:00:00').getTime();

setInterval(function() {
    const now = new Date().getTime();
    const diff = eventDate - now;

    // Si la fecha ya pasó
    if (diff < 0) {
        document.getElementById("timer").innerHTML = "¡ES HOY!";
        return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById("days").innerText = d < 10 ? '0' + d : d;
    document.getElementById("hours").innerText = h < 10 ? '0' + h : h;
    document.getElementById("mins").innerText = m < 10 ? '0' + m : m;
}, 1000);


// logica de boton de musica
const btn = document.getElementById('playBtn');
const musica = document.getElementById('miMusica');

btn.addEventListener('click', () => {
    if (musica.paused) {
        musica.play();
        btn.innerHTML = '<span class="icono">||</span> PAUSE';
    } else {
        musica.pause();
        btn.innerHTML = '<span class="icono">▶</span> DALE PLAY';
    }
});

// 1. Establecemos la fecha final (18 de Julio de 2026)
    const fechaMeta = new Date("July 18, 2026 00:00:00").getTime();

    // 2. Creamos la función que se repite cada 1 segundo (1000 ms)
    const actualizarContador = setInterval(function() {
        
        const ahora = new Date().getTime();
        const distancia = fechaMeta - ahora;

        // 3. Cálculos matemáticos para convertir milisegundos a tiempo real
        const d = Math.floor(distancia / (1000 * 60 * 60 * 24));
        const h = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distancia % (1000 * 60)) / 1000);

        // 4. Inyectamos los números en el HTML
        document.getElementById("days").innerHTML = d;
        document.getElementById("hours").innerHTML = h;
        document.getElementById("mins").innerHTML = m;
        document.getElementById("secs").innerHTML = s; // <--- ¡Aquí ocurre la magia!

        // 5. Si la fecha ya pasó
        if (distancia < 0) {
            clearInterval(actualizarContador);
            document.getElementById("timer").innerHTML = "¡EL EVENTO HA COMENZADO!";
        }
    }, 1000); // El "1000" le dice al navegador: "repite esto cada 1 segundo"