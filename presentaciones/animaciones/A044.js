export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A044 — PIXELS FORMANDO EL NÚMERO 🟦
    Una pantalla oscura cobra vida con pequeños píxeles.
    Primero aparecen dispersos, después se organizan como una
    matriz digital y finalmente convergen hasta construir el
    número de la jornada. El número queda formado por miles
    de puntos luminosos y luego se disuelve nuevamente.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a044-contenedor">
            <div class="a044-brillo"></div>
            <div class="a044-pixeles"></div>

            <div class="a044-presentacion">
                <div class="a044-titulo">JORNADA</div>
                <div class="a044-numero">${numeroJornada}</div>
                <div class="a044-subtitulo">Liga MX</div>
            </div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a044-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background:
                radial-gradient(
                    circle at 50% 50%,
                    #18202c 0%,
                    #080c12 48%,
                    #010204 100%
                );
            font-family: Arial, sans-serif;
            pointer-events: none;
        }

        .a044-brillo {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 500px;
            height: 500px;
            margin: -250px;
            border-radius: 50%;
            background:
                radial-gradient(
                    circle,
                    rgba(70,190,255,.22),
                    rgba(40,130,220,.08) 35%,
                    transparent 70%
                );
            opacity: 0;
            transform: scale(.2);
        }

        .a044-pixel {
            position: absolute;
            width: 7px;
            height: 7px;
            border-radius: 1px;
            background: #65d7ff;
            box-shadow:
                0 0 4px #65d7ff,
                0 0 10px rgba(70,195,255,.65);
            opacity: 0;
            z-index: 20;
        }

        .a044-pixel.dorado {
            background: #ffd75a;
            box-shadow:
                0 0 4px #ffd75a,
                0 0 11px rgba(255,205,60,.7);
        }

        .a044-presentacion {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 100%;
            text-align: center;
            transform:
                translate(-50%,-50%)
                scale(.05);
            opacity: 0;
            z-index: 50;
            color: #fff8df;
            text-shadow:
                0 5px 13px rgba(0,0,0,.95),
                0 0 25px rgba(75,205,255,.7);
        }

        .a044-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a044-numero {
            margin-top: 8px;
            font-size: 300px;
            font-weight: 900;
            line-height: .82;
            color: #efc74e;
            text-shadow:
                0 5px 0 #79550d,
                0 10px 22px rgba(0,0,0,.95),
                0 0 18px rgba(255,224,112,.8),
                0 0 42px rgba(255,190,38,.5);
        }

        .a044-subtitulo {
            margin-top: 24px;
            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;
            color: #ffd54f;
            text-shadow:
                0 0 10px rgba(255,213,79,.8);
        }
    `;

    contenedor.appendChild(estilo);

    const pixeles = contenedor.querySelector(".a044-pixeles");
    const brillo = contenedor.querySelector(".a044-brillo");
    const presentacion = contenedor.querySelector(".a044-presentacion");

    /*
    ============================================================
    1. MATRIZ DEL NÚMERO
    ============================================================
    */

    const numero = String(numeroJornada);

    const fuente = {
        "0": [
            "01110",
            "11011",
            "11011",
            "11011",
            "11011",
            "11011",
            "01110"
        ],
        "1": [
            "00100",
            "01100",
            "00100",
            "00100",
            "00100",
            "00100",
            "01110"
        ],
        "2": [
            "01110",
            "11011",
            "00011",
            "00110",
            "01100",
            "11000",
            "11111"
        ],
        "3": [
            "11110",
            "00011",
            "00011",
            "01110",
            "00011",
            "00011",
            "11110"
        ],
        "4": [
            "00011",
            "00111",
            "01111",
            "11011",
            "11111",
            "00011",
            "00011"
        ],
        "5": [
            "11111",
            "11000",
            "11000",
            "11110",
            "00011",
            "00011",
            "11110"
        ],
        "6": [
            "01110",
            "11000",
            "11000",
            "11110",
            "11011",
            "11011",
            "01110"
        ],
        "7": [
            "11111",
            "00011",
            "00110",
            "00110",
            "01100",
            "01100",
            "01100"
        ],
        "8": [
            "01110",
            "11011",
            "11011",
            "01110",
            "11011",
            "11011",
            "01110"
        ],
        "9": [
            "01110",
            "11011",
            "11011",
            "01111",
            "00011",
            "00011",
            "01110"
        ]
    };

    const pixelSize = 12;
    const separacion = 3;

    let anchoTotal = 0;
    const patrones = [];

    numero.split("").forEach((digito, indice) => {
        const patron = fuente[digito] || fuente["0"];
        const ancho = patron[0].length;

        patrones.push({
            patron,
            x: anchoTotal
        });

        anchoTotal += ancho + separacion;
    });

    anchoTotal -= separacion;

    const filas = 7;
    const escala = 4;

    const anchoVisual = anchoTotal * pixelSize * escala;
    const altoVisual = filas * pixelSize * escala;

    const origenX = -anchoVisual / 2;
    const origenY = -altoVisual / 2;

    const objetivos = [];

    patrones.forEach((obj, indiceDigito) => {
        obj.patron.forEach((fila, y) => {
            [...fila].forEach((activo, x) => {
                if (activo === "1") {
                    objetivos.push({
                        x:
                            origenX +
                            (obj.x + x) *
                            pixelSize *
                            escala,
                        y:
                            origenY +
                            y *
                            pixelSize *
                            escala,
                        digito: indiceDigito
                    });
                }
            });
        });
    });

    /*
    ============================================================
    2. CREAR PÍXELES DISPERSOS
    ============================================================
    */

    const total = Math.max(170, objetivos.length * 3);
    const elementos = [];

    for (let i = 0; i < total; i++) {
        const pixel = document.createElement("div");
        pixel.className =
            "a044-pixel" +
            (i % 17 === 0 ? " dorado" : "");

        const angulo = Math.random() * Math.PI * 2;
        const radio =
            180 +
            Math.random() * 520;

        const x = Math.cos(angulo) * radio;
        const y = Math.sin(angulo) * radio;

        pixel.style.left =
            `calc(50% + ${x}px)`;
        pixel.style.top =
            `calc(50% + ${y}px)`;

        pixeles.appendChild(pixel);
        elementos.push(pixel);
    }

    /*
    ============================================================
    3. APARECEN COMO POLVO DIGITAL
    ============================================================
    */

    await Promise.all(
        elementos.map((pixel, i) =>
            pixel.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            `scale(.1) rotate(0deg)`
                    },
                    {
                        opacity:
                            .25 + (i % 5) * .12,
                        transform:
                            `scale(1) rotate(90deg)`
                    }
                ],
                {
                    duration: 420,
                    delay: (i % 45) * 9,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    4. LOS PÍXELES CORREN HACIA SU POSICIÓN
    ============================================================
    */

    await Promise.all(
        elementos.map((pixel, i) => {

            const objetivo =
                objetivos[i % objetivos.length];

            const rect =
                pixel.getBoundingClientRect();

            const actualX =
                rect.left +
                rect.width / 2;

            const actualY =
                rect.top +
                rect.height / 2;

            const centroX =
                window.innerWidth / 2;

            const centroY =
                window.innerHeight / 2;

            const objetivoX =
                centroX + objetivo.x;

            const objetivoY =
                centroY + objetivo.y;

            const dx = objetivoX - actualX;
            const dy = objetivoY - actualY;

            const rebote =
                (i % 2 === 0 ? 1 : -1) *
                (20 + (i % 7) * 5);

            return pixel.animate(
                [
                    {
                        opacity: .45 + (i % 4) * .1,
                        transform:
                            "translate(0,0) scale(1)"
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(
                                ${dx * .65 + rebote}px,
                                ${dy * .65 - rebote}px
                            )
                            scale(1.25)`
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(
                                ${dx}px,
                                ${dy}px
                            )
                            scale(1)`
                    }
                ],
                {
                    duration:
                        950 +
                        (i % 11) * 65,
                    delay:
                        (i % 30) * 15,
                    easing:
                        "cubic-bezier(.12,.85,.12,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    5. PULSO DE ACTIVACIÓN
    ============================================================
    */

    await brillo.animate(
        [
            {
                opacity: 0,
                transform: "scale(.2)"
            },
            {
                opacity: .8,
                transform: "scale(.85)"
            },
            {
                opacity: .42,
                transform: "scale(1.2)"
            }
        ],
        {
            duration: 800,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    await Promise.all(
        elementos.map((pixel, i) =>
            pixel.animate(
                [
                    {
                        filter:
                            "brightness(1)",
                        transform:
                            "translate(0,0) scale(1)"
                    },
                    {
                        filter:
                            "brightness(2.4)",
                        transform:
                            "translate(0,0) scale(1.45)"
                    },
                    {
                        filter:
                            "brightness(1.2)",
                        transform:
                            "translate(0,0) scale(1)"
                    }
                ],
                {
                    duration: 450,
                    delay: (i % 18) * 18,
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    6. REVELACIÓN DEL TÍTULO
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.05)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1.1)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 1100,
            easing:
                "cubic-bezier(.12,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    await new Promise(resolve =>
        setTimeout(resolve, 1100)
    );

    /*
    ============================================================
    7. EL NÚMERO SE DESARMA EN PÍXELES
    ============================================================
    */

    await Promise.all(
        elementos.map((pixel, i) => {

            const angulo =
                Math.random() *
                Math.PI * 2;

            const distancia =
                100 +
                Math.random() * 420;

            return pixel.animate(
                [
                    {
                        opacity: 1,
                        transform:
                            "translate(0,0) scale(1)"
                    },
                    {
                        opacity: .85,
                        transform:
                            `translate(
                                ${Math.cos(angulo) * distancia}px,
                                ${Math.sin(angulo) * distancia}px
                            )
                            scale(.7)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(
                                ${Math.cos(angulo) * distancia * 1.35}px,
                                ${Math.sin(angulo) * distancia * 1.35}px
                            )
                            scale(.1)`
                    }
                ],
                {
                    duration:
                        850 +
                        (i % 9) * 45,
                    delay:
                        (i % 35) * 10,
                    easing: "ease-in",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    await presentacion.animate(
        [
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1)"
            },
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(1.12)"
            }
        ],
        {
            duration: 650,
            easing: "ease-in",
            fill: "forwards"
        }
    ).finished;

    await new Promise(resolve =>
        setTimeout(resolve, 450)
    );
}
