const botonAbrir = document.getElementById("abrirCarta");
const bosque = document.getElementById("bosque");
const canvas = document.getElementById("cieloPixel");
const contexto = canvas ? canvas.getContext("2d") : null;
const portada = document.getElementById("portada");
const carta = document.getElementById("carta");
const contenidoCarta = document.getElementById("contenidoCarta");
const audioCarta = document.getElementById("audioCarta");
const musicaFondo = document.getElementById("musicaFondo");
let mostrarCasaBosque = false;


const parrafos = [
    "En estas fechas quería regalarte algo diferente, algo que pudieras leer con tranquilidad y que llevara un poquito de todo lo que siento.",
    "Este año estuvo lleno de momentos, cambios y experiencias. Entre todas esas cosas, me alegra que hayas formado parte de mi vida. Quizá no siempre encontramos las palabras adecuadas para expresar lo que sentimos, pero hay personas que llegan a significar mucho más de lo que imaginamos.",
    "Hay noches en las que, antes de dormir, recuerdo aquel momento en el que nos conocimos por primera vez. A veces vuelvo a pensar en cómo comenzó todo y en lo mucho que ha significado para mí tenerte en mi vida.",
    "Llegaste a enseñarme que yo también merecía ser querido, que no tenía por qué acostumbrarme a estar solo y que podía encontrar a alguien que me aceptara tal como soy. Me mostraste una forma de cariño que no conocía y que, poco a poco, me ayudó a sanar partes de mí que creía que permanecerían así para siempre.",
    "Antes de conocerte, después de algunas experiencias que marcaron mi corazón, llegué a pensar que encontrar a alguien que me quisiera de verdad era imposible. Pero llegaste tú y me demostraste que podía volver a confiar, que mis errores no definían todo lo que soy y que también era capaz de aprender a amar.",
    "Me ayudaste a convertirme en alguien que nunca imaginé llegar a ser. Y aunque todavía tengo mucho por aprender, agradezco que nuestros caminos se hayan encontrado.",
    "Quiero agradecerte por los momentos que hemos compartido, por las sonrisas, las conversaciones y esos pequeños recuerdos que guardo con tanto cariño.",
    "No todo sucede como lo planeamos. A veces las circunstancias cambian y debemos esperar un poquito más, pero eso no significa que los momentos especiales pierdan su valor.",
    "Para este nuevo año deseo que tengas muchísima felicidad, que cumplas tus metas, que nunca te falten motivos para sonreír y que encuentres cosas bonitas en cada etapa de tu camino.",
    "También espero que podamos seguir creando recuerdos, compartiendo momentos y aprendiendo a conocernos cada vez mejor.",
    "Gracias por formar parte de este año, María. Te quiero muchísimo y espero que esta pequeña sorpresa te recuerde lo especial que eres para mí."
];

function prepararCarta() {
    contenidoCarta.innerHTML = "";
    parrafos.forEach((texto) => {
        const p = document.createElement("p");
        p.textContent = texto;
        p.style.marginBottom = "24px";
        contenidoCarta.appendChild(p);
    });
    const despedida = document.createElement("h2");
    despedida.textContent = "Feliz Navidad y feliz Año Nuevo.";
    despedida.style.marginTop = "45px";
    contenidoCarta.appendChild(despedida);
    const firma = document.createElement("p");
    firma.textContent = "Con mucho cariño, Edgar ❤️";
    firma.style.textAlign = "left";
    contenidoCarta.appendChild(firma);
    const frase = document.createElement("h2");
    frase.textContent = "Entre todas las estrellas, tú sigues siendo mi favorita.";
    frase.style.marginTop = "65px";
    frase.style.fontSize = "23px";
    contenidoCarta.appendChild(frase);
    const firmaFrances = document.createElement("p");
    firmaFrances.textContent = "Con amor, Edgar.";
    firmaFrances.style.textAlign = "center";
    contenidoCarta.appendChild(firmaFrances);
}

if (botonAbrir) {
    botonAbrir.addEventListener("click", () => {
        prepararCarta();
        // El clic del usuario inicia la música de fondo y la grabación de voz.
        if (musicaFondo) {
            musicaFondo.volume = 0.22;
            musicaFondo.currentTime = 0;
            musicaFondo.play().catch(() => {
                // Algunos navegadores pueden bloquear el audio; la página seguirá funcionando.
            });
        }
        // La voz queda a elección de María: se reproduce desde sus controles.
        // Así no se enciman la narración y la música de fondo.
        bosque.classList.add("bosque-salir");
        window.setTimeout(() => {
            // Conserva el bosque como fondo: el personaje queda apoyado visualmente
            // sobre el suelo nevado, entre los pinos, mientras se muestra la carta.
            bosque.classList.remove("bosque-salir");
            bosque.classList.add("bosque-fondo");
            const bosqueTexto = bosque.querySelector(".bosque-texto");
            if (bosqueTexto) bosqueTexto.classList.add("bosque-texto-oculto");
            const cartaEscena = document.getElementById("cartaEscena");
            if (cartaEscena) cartaEscena.classList.remove("oculto");
            mostrarCasaBosque = true;
            carta.classList.add("carta-entrada");
            window.scrollTo({ top: 0, behavior: "smooth" });
        }, 1050);
    });
}

// Al escuchar la voz, se pausa la instrumental; al terminar o pausar la voz,
// la música vuelve sin reiniciarse.
if (audioCarta && musicaFondo) {
    audioCarta.addEventListener("play", () => {
        musicaFondo.pause();
    });
    const reanudarMusica = () => {
        if (!bosque?.classList.contains("bosque-fondo")) return;
        musicaFondo.play().catch(() => {
            // Si el navegador limita la reproducción, los controles siguen disponibles.
        });
    };
    audioCarta.addEventListener("ended", reanudarMusica);
    audioCarta.addEventListener("pause", reanudarMusica);
}

/* Cielo pixel-art: resolución baja para que cada bloque se vea como un píxel grande. */
(function iniciarCieloPixel() {
    if (!canvas || !contexto) return;

    const W = 320;
    const H = 180;
    canvas.width = W;
    canvas.height = H;

    const estrellas = Array.from({ length: 105 }, () => ({
        x: Math.floor(Math.random() * W),
        y: Math.floor(Math.random() * 116),
        brillo: 0.35 + Math.random() * 0.65,
        fase: Math.random() * Math.PI * 2,
        tam: Math.random() > 0.86 ? 2 : 1
    }));
    const meteoros = [];
    const destellos = [];
    let ultimoMeteoro = 0;
    let frame = 0;

    function poligono(puntos, color) {
        contexto.fillStyle = color;
        contexto.beginPath();
        contexto.moveTo(puntos[0][0], puntos[0][1]);
        for (let i = 1; i < puntos.length; i++) contexto.lineTo(puntos[i][0], puntos[i][1]);
        contexto.closePath();
        contexto.fill();
    }

    function dibujarMontana(x, base, ancho, alto, color, nieve) {
        const cima = x + Math.floor(ancho * 0.48);
        const puntos = [
            [x, base], [x + Math.floor(ancho * .12), base - Math.floor(alto * .25)],
            [x + Math.floor(ancho * .25), base - Math.floor(alto * .18)],
            [x + Math.floor(ancho * .48), base - alto],
            [x + Math.floor(ancho * .63), base - Math.floor(alto * .55)],
            [x + Math.floor(ancho * .77), base - Math.floor(alto * .67)],
            [x + ancho, base]
        ];
        poligono(puntos, color);
        // Nieve en bloques escalonados para conservar el estilo retro.
        poligono([
            [cima - 12, base - alto + 18], [cima - 5, base - alto + 7],
            [cima, base - alto], [cima + 7, base - alto + 9],
            [cima + 11, base - alto + 7], [cima + 17, base - alto + 20],
            [cima + 8, base - alto + 17], [cima + 3, base - alto + 25],
            [cima - 3, base - alto + 17]
        ], nieve);
        contexto.fillStyle = "#f4f2e8";
        contexto.fillRect(cima - 2, base - alto + 18, 5, 3);
        contexto.fillStyle = "#b9d2e2";
        contexto.fillRect(cima + 11, base - alto + 22, 4, 3);
    }

    function dibujarNube(x, y, tono) {
        contexto.fillStyle = tono;
        contexto.fillRect(x + 5, y, 13, 4);
        contexto.fillRect(x, y + 4, 25, 5);
        contexto.fillRect(x + 5, y + 9, 17, 3);
        contexto.fillStyle = "#9eabc4";
        contexto.fillRect(x + 3, y + 9, 6, 2);
    }

    function dibujarArbol(x, base, escala, color, nieve) {
        const s = escala;
        contexto.fillStyle = "#111b2b";
        contexto.fillRect(x - 1 * s, base - 17 * s, 3 * s, 17 * s);
        contexto.fillStyle = color;
        for (let nivel = 0; nivel < 3; nivel++) {
            const y = base - (14 + nivel * 8) * s;
            const mitad = (9 - nivel * 2) * s;
            contexto.fillRect(x - mitad, y, mitad * 2, 4 * s);
            contexto.fillRect(x - (mitad - 2 * s), y - 4 * s, (mitad - 2 * s) * 2, 4 * s);
            if (nivel < 2) {
                contexto.fillStyle = nieve;
                contexto.fillRect(x - mitad + 2 * s, y, 4 * s, 1 * s);
                contexto.fillStyle = color;
            }
        }
    }

    function crearMeteoro() {
        meteoros.push({
            x: 20 + Math.random() * 270,
            y: 5 + Math.random() * 58,
            vx: 1.7 + Math.random() * 1.2,
            vy: 1.0 + Math.random() * .8,
            largo: 11 + Math.random() * 13,
            vida: 1
        });
    }

    function dibujarPaisaje() {
        const cielo = contexto.createLinearGradient(0, 0, 0, H);
        cielo.addColorStop(0, "#080f2b");
        cielo.addColorStop(.52, "#19284b");
        cielo.addColorStop(1, "#46516b");
        contexto.fillStyle = cielo;
        contexto.fillRect(0, 0, W, H);

        // Luna cuadrada y halo discreto.
        contexto.fillStyle = "#aebbd0";
        contexto.globalAlpha = .12;
        contexto.fillRect(238, 18, 34, 34);
        contexto.globalAlpha = 1;
        contexto.fillStyle = "#f3e9c9";
        contexto.fillRect(248, 21, 17, 17);
        contexto.fillRect(244, 25, 25, 9);
        contexto.fillStyle = "#c7c8c8";
        contexto.fillRect(259, 21, 6, 5);
        contexto.fillRect(264, 28, 5, 6);

        // Nubes pequeñas en bloques.
        dibujarNube(35, 38, "#354260");
        dibujarNube(175, 55, "#2b3959");

        estrellas.forEach((s) => {
            const brillo = .48 + Math.sin(frame * .045 + s.fase) * .28;
            contexto.globalAlpha = s.brillo * brillo;
            contexto.fillStyle = "#fff2cf";
            contexto.fillRect(s.x, s.y, s.tam, s.tam);
            if (s.tam === 2 && frame % 80 < 40) {
                contexto.fillRect(s.x - 2, s.y + 1, 6, 1);
                contexto.fillRect(s.x + 1, s.y - 2, 1, 6);
            }
        });
        contexto.globalAlpha = 1;

        // Cordillera lejana y montañas nevadas en distintos planos.
        dibujarMontana(-24, 151, 142, 82, "#29395a", "#d7e2e8");
        dibujarMontana(76, 151, 150, 105, "#344565", "#edf0e9");
        dibujarMontana(202, 151, 145, 88, "#263653", "#dbe6ed");
        // Sombras azules sobre la nieve.
        contexto.fillStyle = "#a8bfd2";
        contexto.fillRect(135, 66, 8, 4);
        contexto.fillRect(144, 73, 6, 3);
        contexto.fillRect(279, 87, 9, 4);
        contexto.fillStyle = "#617b9a";
        contexto.fillRect(105, 119, 12, 3);
        contexto.fillRect(226, 128, 10, 3);

        // Bosque más profundo: varias capas de pinos de distintos tamaños.
        for (let x = -12; x < W + 18; x += 13) {
            dibujarArbol(x + 4, 151 + (x % 3), .48, "#203d48", "#a9c4cc");
        }
        for (let x = -16; x < W + 20; x += 19) {
            dibujarArbol(x + 8, 162, .72, "#173541", "#c0d0d4");
        }
        for (let x = -18; x < W + 24; x += 27) {
            dibujarArbol(x + 13, 174, 1, "#0c2832", "#d1dce0");
        }
        // Siluetas de ramas y arbustos en los extremos para dar profundidad.
        contexto.fillStyle = "#102b34";
        for (let i = 0; i < 10; i++) {
            const y = 143 + i * 3;
            contexto.fillRect(0, y, 13 + (i % 4) * 5, 3);
            contexto.fillRect(W - 15 - (i % 4) * 5, y + 1, 15 + (i % 3) * 4, 3);
        }

        // Suelo del bosque: sendero de tierra compactada con nieve y piedras pixeladas.
        contexto.fillStyle = "#10242b";
        contexto.fillRect(0, 158, W, 22);
        // Bordes irregulares de nieve y vegetación, evitando el aspecto de una calle recta.
        contexto.fillStyle = "#b9cbd0";
        contexto.fillRect(0, 158, W, 2);
        contexto.fillRect(0, 161, 38, 2); contexto.fillRect(78, 160, 46, 2);
        contexto.fillRect(196, 160, 34, 2); contexto.fillRect(267, 161, 53, 2);
        // Camino oscuro que se ensancha hacia el primer plano.
        poligono([[119,158],[201,158],[320,180],[0,180]], "#34434a");
        poligono([[137,159],[184,159],[264,180],[54,180]], "#46535a");
        // Huellas de piedra en bloques, con pequeños reflejos de nieve.
        const piedras = [[145,162,12,3],[169,164,15,3],[118,168,17,3],[194,169,19,3],[83,174,20,3],[218,175,18,3],[151,178,16,2]];
        piedras.forEach(([x,y,w,h],i)=>{
            contexto.fillStyle = i%2 ? "#68777b" : "#78878a"; contexto.fillRect(x,y,w,h);
            contexto.fillStyle = "#aebfc0"; contexto.fillRect(x+2,y,w-5,1);
        });
        // Nieve irregular en las orillas del sendero.
        contexto.fillStyle = "#d2dedc";
        contexto.fillRect(0,163,28,2); contexto.fillRect(17,167,25,2);
        contexto.fillRect(281,163,39,2); contexto.fillRect(273,168,31,2);
        contexto.fillStyle = "#91aeb8";
        for (let i=0;i<38;i++){ const x=(i*53+11)%320; const y=162+((i*7)%17); if(x<48||x>270) contexto.fillRect(x,y,i%3===0?3:1,1); }
        // Pequeños cristales de hielo dispersos.
        contexto.fillStyle = "#dce9e7";
        contexto.fillRect(42,169,3,2); contexto.fillRect(285,173,2,2); contexto.fillRect(202,168,2,2);

        // Al abrir la carta aparece un sendero que conduce a una pequeña cabaña.
        if (mostrarCasaBosque) {
            // Camino serpenteante, con bordes de nieve y huellas luminosas.
            poligono([[18,180],[52,180],[66,165],[61,154],[72,145],[84,145],[78,158],[82,169],[69,180]], "#5b514c");
            poligono([[25,180],[44,180],[59,166],[55,156],[66,148],[73,148],[67,158],[72,169],[62,180]], "#8a7668");
            contexto.fillStyle = "#c8d7d8";
            contexto.fillRect(20,178,22,2); contexto.fillRect(53,166,8,2);
            contexto.fillRect(58,155,5,2); contexto.fillRect(68,148,8,2);
            contexto.fillStyle = "#e5d9b8";
            contexto.fillRect(33,174,3,2); contexto.fillRect(57,161,2,2); contexto.fillRect(69,151,2,2);

            // Cabaña compacta y coherente: perspectiva frontal, tejado nevado y madera.
            // Sombra y chimenea
            poligono([[17,119],[43,99],[72,119],[69,146],[20,146]], "#101827");
            contexto.fillStyle = "#4b4c61";
            contexto.fillRect(55,101,7,15); contexto.fillRect(53,99,11,3);
            contexto.fillStyle = "#b4a6b9";
            contexto.globalAlpha = .35;
            contexto.fillRect(57,92,3,3); contexto.fillRect(60,86,3,3);
            contexto.globalAlpha = 1;
            // Tejado: alero oscuro, tablones y nieve acumulada.
            poligono([[14,119],[40,96],[74,119],[68,125],[40,106],[20,125]], "#292638");
            poligono([[17,116],[40,99],[69,117],[64,121],[40,105],[21,121]], "#745064");
            poligono([[16,114],[40,96],[70,115],[64,117],[40,102],[21,119]], "#c5d0e3");
            contexto.fillStyle = "#f0e9e3";
            contexto.fillRect(20,114,8,2); contexto.fillRect(32,104,7,2);
            contexto.fillRect(46,105,7,2); contexto.fillRect(61,113,8,2);
            // Fachada de troncos con una cara lateral en sombra.
            poligono([[22,120],[62,120],[62,143],[22,143]], "#a96e4c");
            poligono([[55,120],[62,120],[62,143],[55,143]], "#71483f");
            contexto.fillStyle = "#d3915e";
            contexto.fillRect(24,122,30,2); contexto.fillRect(24,131,30,2);
            contexto.fillStyle = "#70463e";
            contexto.fillRect(23,126,33,3); contexto.fillRect(23,136,33,3);
            contexto.fillStyle = "#e2a16b";
            contexto.fillRect(27,124,8,1); contexto.fillRect(43,133,7,1);
            contexto.fillStyle = "#51353b";
            contexto.fillRect(37,128,2,2); contexto.fillRect(49,138,2,2);
            // Ventanas simétricas con marcos de madera y luz cálida.
            contexto.fillStyle = "#49343d";
            contexto.fillRect(27,123,8,9); contexto.fillRect(47,123,8,9);
            contexto.fillStyle = "#f7c978";
            contexto.fillRect(29,125,4,5); contexto.fillRect(49,125,4,5);
            contexto.fillStyle = "#fff0bd";
            contexto.fillRect(29,125,2,2); contexto.fillRect(49,125,2,2);
            contexto.fillStyle = "#5d3b3c";
            contexto.fillRect(30,123,2,9); contexto.fillRect(27,127,8,2);
            contexto.fillRect(50,123,2,9); contexto.fillRect(47,127,8,2);
            // Puerta central, escalón y pomo.
            contexto.fillStyle = "#382d3b";
            contexto.fillRect(37,131,9,12);
            contexto.fillStyle = "#87513f";
            contexto.fillRect(39,133,5,9);
            contexto.fillStyle = "#d9a06a";
            contexto.fillRect(40,134,1,6);
            contexto.fillStyle = "#f7d58f";
            contexto.fillRect(43,137,1,2);
            // Cimientos de piedra y dos bloques de escalón.
            contexto.fillStyle = "#39475a";
            contexto.fillRect(21,143,43,4);
            contexto.fillStyle = "#788797";
            contexto.fillRect(23,143,7,2); contexto.fillRect(35,144,8,2);
            contexto.fillRect(49,143,6,2); contexto.fillRect(58,144,4,2);
            contexto.fillStyle = "#202d3e";
            contexto.fillRect(30,145,6,2); contexto.fillRect(44,145,5,2);
            // Farol a un lado de la puerta.
            contexto.fillStyle = "#473442";
            contexto.fillRect(64,123,4,9);
            contexto.fillStyle = "#f4c56f";
            contexto.fillRect(65,125,2,5);
            contexto.fillStyle = "#fff0b4";
            contexto.fillRect(65,125,1,2);
            // Resplandor tenue sobre el sendero.
            contexto.globalAlpha = .16;
            contexto.fillStyle = "#ffd98a";
            contexto.fillRect(31,147,29,3);
            contexto.globalAlpha = 1;
            // Tejado con varios planos y tejas visibles.
            poligono([[14,117],[39,92],[70,115],[65,121],[39,103],[19,123]], "#202438");
            poligono([[17,115],[39,96],[67,116],[62,119],[39,103],[21,120]], "#a8b5c5");
            poligono([[20,116],[39,101],[63,117],[59,120],[39,106],[23,121]], "#6f4650");
            contexto.fillStyle = "#4c3545";
            contexto.fillRect(23,117,39,3); contexto.fillRect(20,120,5,3);
            contexto.fillStyle = "#c1cbd0";
            contexto.fillRect(18,114,7,3); contexto.fillRect(29,106,6,2); contexto.fillRect(43,106,6,2); contexto.fillRect(58,115,7,3);
            // Paredes en perspectiva, con sombra lateral.
            poligono([[23,119],[61,119],[61,143],[23,143]], "#a96d49");
            poligono([[54,119],[61,119],[61,143],[54,143]], "#71463c");
            contexto.fillStyle = "#d4935c";
            contexto.fillRect(25,121,27,2); contexto.fillRect(25,130,27,2);
            contexto.fillStyle = "#754638";
            contexto.fillRect(25,124,29,3); contexto.fillRect(25,134,29,3); contexto.fillRect(25,140,29,2);
            // Vetas y nudos de los troncos.
            contexto.fillStyle = "#e4a46a";
            contexto.fillRect(28,122,8,1); contexto.fillRect(42,131,7,1); contexto.fillRect(29,137,5,1);
            contexto.fillStyle = "#55333a";
            contexto.fillRect(37,126,3,2); contexto.fillRect(48,138,3,2);
            // Cimientos de piedra con volumen.
            contexto.fillStyle = "#354253";
            contexto.fillRect(21,143,43,4);
            contexto.fillStyle = "#71808b";
            contexto.fillRect(23,143,7,2); contexto.fillRect(34,144,8,2); contexto.fillRect(48,143,6,2); contexto.fillRect(58,144,4,2);
            contexto.fillStyle = "#202c3b";
            contexto.fillRect(30,145,6,2); contexto.fillRect(43,145,5,2);
            // Ventanas profundas con marcos, reflejos y luz interior.
            contexto.fillStyle = "#49333b";
            contexto.fillRect(27,122,9,10); contexto.fillRect(44,122,9,10);
            contexto.fillStyle = "#f4bf69";
            contexto.fillRect(29,124,5,6); contexto.fillRect(46,124,5,6);
            contexto.fillStyle = "#fff0b0";
            contexto.fillRect(29,124,2,2); contexto.fillRect(46,124,2,2);
            contexto.fillStyle = "#65433b";
            contexto.fillRect(31,122,2,10); contexto.fillRect(27,126,9,2);
            contexto.fillRect(48,122,2,10); contexto.fillRect(44,126,9,2);
            // Puerta con escalón, bisagras y pomo.
            contexto.fillStyle = "#392c38";
            contexto.fillRect(37,130,9,14);
            contexto.fillStyle = "#8a503c";
            contexto.fillRect(39,132,5,10);
            contexto.fillStyle = "#d8a36a";
            contexto.fillRect(40,133,2,7);
            contexto.fillStyle = "#f5d28a";
            contexto.fillRect(43,137,1,2);
            contexto.fillStyle = "#9ba8b4";
            contexto.fillRect(36,144,12,2);
            // Leña apilada junto a la pared y farol cálido.
            contexto.fillStyle = "#53343a";
            contexto.fillRect(55,136,6,2); contexto.fillRect(56,139,6,2);
            contexto.fillStyle = "#f5c66f";
            contexto.fillRect(63,124,3,7); contexto.fillRect(62,123,5,2);
            contexto.fillStyle = "#fff0b2";
            contexto.fillRect(64,126,1,3);
            // Luz cálida sobre la nieve frente a la entrada.
            contexto.globalAlpha = .18;
            contexto.fillStyle = "#ffd98a";
            contexto.fillRect(28,146,39,4); contexto.fillRect(34,150,25,2);
            contexto.globalAlpha = 1;
        }
    }

    function animar(tiempo) {
        frame++;
        dibujarPaisaje();
        if (tiempo - ultimoMeteoro > 900 + Math.random() * 850) {
            crearMeteoro();
            ultimoMeteoro = tiempo;
        }

        for (let i = meteoros.length - 1; i >= 0; i--) {
            const m = meteoros[i];
            m.x += m.vx;
            m.y += m.vy;
            m.vida -= .012;
            contexto.globalAlpha = Math.max(0, m.vida);
            contexto.strokeStyle = "#fff0bd";
            contexto.lineWidth = 2;
            contexto.beginPath();
            contexto.moveTo(m.x, m.y);
            contexto.lineTo(m.x - m.vx * m.largo / 3, m.y - m.vy * m.largo / 3);
            contexto.stroke();
            contexto.fillStyle = "#fff9df";
            contexto.fillRect(Math.round(m.x) - 1, Math.round(m.y) - 1, 3, 3);
            contexto.globalAlpha = 1;
            if (m.y >= 164 || m.x > W + 8 || m.vida <= 0) {
                destellos.push({ x: Math.min(W - 4, m.x), y: 165 + Math.random() * 8, vida: 1 });
                meteoros.splice(i, 1);
            }
        }

        for (let i = destellos.length - 1; i >= 0; i--) {
            const d = destellos[i];
            d.vida -= .035;
            contexto.globalAlpha = Math.max(0, d.vida);
            contexto.fillStyle = "#ffe8ae";
            contexto.fillRect(Math.round(d.x), Math.round(d.y), 3, 3);
            contexto.fillRect(Math.round(d.x) - 3, Math.round(d.y) + 2, 2, 2);
            contexto.globalAlpha = 1;
            if (d.vida <= 0) destellos.splice(i, 1);
        }
        requestAnimationFrame(animar);
    }

    requestAnimationFrame(animar);
})();






/* Saludo natural: el cuerpo permanece quieto y solo cambia la posición de la mano. */
(() => {
    const personaje = document.getElementById("personajeCarta");
    const contenedor = personaje?.querySelector(".sprite-personaje");
    if (!personaje || !contenedor) return;

    const imagen = document.createElement("img");
    imagen.alt = "";
    imagen.draggable = false;
    imagen.src = "assets/images/saludo-mano-0.png";
    contenedor.replaceChildren(imagen);

    const expresion = document.createElement("span");
    expresion.className = "expresion-feliz";
    expresion.setAttribute("aria-hidden", "true");
    personaje.appendChild(expresion);

    const corazones = document.createElement("span");
    corazones.className = "corazones-saludo";
    corazones.setAttribute("aria-hidden", "true");
    corazones.innerHTML = '<i>♥</i><i>♥</i><i>♥</i>';
    personaje.appendChild(corazones);

    const frames = [0, 1, 2, 3].map((n) => {
        const precarga = new Image();
        precarga.src = `assets/images/saludo-mano-${n}.png`;
        return precarga;
    });
    const pausa = (ms) => new Promise(resolve => window.setTimeout(resolve, ms));
    let saludando = false;

    async function mostrar(n, ms) {
        const frame = frames[n];
        if (frame && !frame.complete) {
            await new Promise(resolve => {
                frame.onload = resolve;
                frame.onerror = resolve;
            });
        }
        imagen.src = `assets/images/saludo-mano-${n}.png`;
        await pausa(ms);
    }

    personaje.addEventListener("click", async () => {
        if (saludando) return;
        saludando = true;
        personaje.classList.add("momento-feliz");
        personaje.title = "¡Hola!";
        personaje.setAttribute("aria-label", "El personaje te saluda moviendo la mano.");
        // Eleva el brazo y mueve la mano de lado a lado. Piernas y torso no se desplazan.
        await mostrar(1, 180);
        await mostrar(2, 220);
        await mostrar(3, 220);
        await mostrar(2, 220);
        await mostrar(3, 220);
        await mostrar(2, 220);
        await mostrar(1, 180);
        await mostrar(0, 180);
        personaje.title = "¡Salúdame!";
        personaje.setAttribute("aria-label", "Pulsa para que el personaje te salude");
        // La expresión y los corazones se desvanecen después del saludo.
        await pausa(650);
        personaje.classList.remove("momento-feliz");
        saludando = false;
    });
})();
