export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A041 — HEXÁGONOS DIGITALES 🔷
    Una red de hexágonos aparece como una interfaz digital.
    Los módulos se encienden en secuencia, recorren la pantalla,
    convergen hacia el centro y forman un núcleo luminoso.
    El núcleo se abre y revela JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a041-contenedor">
            <div class="a041-grid"></div>
            <div class="a041-vignette"></div>
            <div class="a041-nucleo"></div>
            <div class="a041-hexagonos"></div>

            <div class="a041-presentacion">
                <div class="a041-titulo">JORNADA</div>
                <div class="a041-numero">${numeroJornada}</div>
                <div class="a041-subtitulo">Liga MX</div>
            </div>

            <div class="a041-flash"></div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a041-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background:
                radial-gradient(
                    circle at 50% 50%,
                    #132b38 0%,
                    #07131a 48%,
                    #010406 100%
                );
            font-family: Arial, sans-serif;
            pointer-events: none;
        }

        .a041-grid {
            position: absolute;
            inset: -10%;
            opacity: 0;
            background:
                linear-gradient(
                    30deg,
                    rgba(57,198,255,.08) 12%,
                    transparent 12.5%,
                    transparent 87%,
                    rgba(57,198,255,.08) 87.5%,
                    rgba(57,198,255,.08)
                ),
                linear-gradient(
                    150deg,
                    rgba(57,198,255,.08) 12%,
                    transparent 12.5%,
                    transparent 87%,
                    rgba(57,198,255,.08) 87.5%,
                    rgba(57,198,255,.08)
                );
            background-size: 92px 158px;
            filter: blur(.3px);
            transform: scale(1.1);
        }

        .a041-vignette {
            position: absolute;
            inset: 0;
            background:
                radial-gradient(
                    circle,
                    transparent 35%,
                    rgba(0,0,0,.78) 100%
                );
        }

        .a041-hexagono {
            position: absolute;
            width: 82px;
            height: 94px;
            clip-path: polygon(
                25% 3%,
                75% 3%,
                100% 50%,
                75% 97%,
                25% 97%,
                0 50%
            );
            background:
                linear-gradient(
                    145deg,
                    #9beaff,
                    #168dbb 48%,
                    #063e5a
                );
            opacity: 0;
            filter:
                drop-shadow(0 0 5px rgba(58,204,255,.85))
                drop-shadow(0 0 18px rgba(26,160,220,.5));
            transform-style: preserve-3d;
            z-index: 15;
        }

        .a041-hexagono::before {
            content: "";
            position: absolute;
            inset: 5px;
            clip-path: inherit;
            background:
                linear-gradient(
                    145deg,
                    #09222d,
                    #0b1720 60%,
                    #061017
                );
        }

        .a041-hexagono::after {
            content: "";
            position: absolute;
            left: 50%;
            top: 50%;
            width: 8px;
            height: 8px;
            margin: -4px;
            border-radius: 50%;
            background: #8deaff;
            box-shadow:
                0 0 8px #fff,
                0 0 18px #32c8ff,
                0 0 30px rgba(50,200,255,.8);
        }

        .a041-nucleo {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 210px;
            height: 210px;
            margin: -105px;
            border-radius: 50%;
            background:
                radial-gradient(
                    circle,
                    rgba(176,244,255,.95) 0%,
                    rgba(45,194,243,.55) 16%,
                    rgba(19,123,166,.2) 42%,
                    transparent 68%
                );
            box-shadow:
                0 0 35px rgba(45,194,243,.65),
                0 0 100px rgba(45,194,243,.3);
            opacity: 0;
            transform: scale(.1);
            z-index: 10;
        }

        .a041-presentacion {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 100%;
            text-align: center;
            transform:
                translate(-50%,-50%)
                scale(.05);
            opacity: 0;
            z-index: 70;
            color: #fff8df;
            text-shadow:
                0 5px 13px rgba(0,0,0,.95),
                0 0 22px rgba(67,205,255,.75);
        }

        .a041-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a041-numero {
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

        .a041-subtitulo {
            margin-top: 24px;
            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;
            color: #ffd54f;
            text-shadow:
                0 0 10px rgba(255,213,79,.8);
        }

        .a041-flash {
            position: absolute;
            inset: 0;
            background: #dff9ff;
            opacity: 0;
            z-index: 80;
        }
    `;

    contenedor.appendChild(estilo);

    const grid = contenedor.querySelector(".a041-grid");
    const nucleo = contenedor.querySelector(".a041-nucleo");
    const hexContenedor = contenedor.querySelector(".a041-hexagonos");
    const presentacion = contenedor.querySelector(".a041-presentacion");
    const flash = contenedor.querySelector(".a041-flash");

    await grid.animate(
        [
            { opacity: 0, transform: "scale(1.18)" },
            { opacity: .75, transform: "scale(1)" }
        ],
        {
            duration: 900,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    1. CREAR HEXÁGONOS COMO RED DIGITAL
    ============================================================
    */

    const hexagonos = [];

    const posiciones = [
        [-330,-170], [-220,-220], [-105,-245], [20,-230], [145,-205], [270,-155],
        [-390,-45], [-275,-75], [-155,-95], [-30,-105], [95,-90], [215,-65], [345,-35],
        [-365,90], [-245,55], [-125,45], [0,55], [125,48], [245,70], [365,105],
        [-300,205], [-175,175], [-50,185], [75,180], [200,195], [320,225]
    ];

    posiciones.forEach((pos, i) => {
        const h = document.createElement("div");
        h.className = "a041-hexagono";
        h.style.left = `calc(50% + ${pos[0]}px)`;
        h.style.top = `calc(50% + ${pos[1]}px)`;

        const escala = .55 + (i % 4) * .13;
        h.dataset.escala = escala;

        hexContenedor.appendChild(h);
        hexagonos.push(h);
    });

    /*
    ============================================================
    2. ENCENDIDO SECUENCIAL
    ============================================================
    */

    await Promise.all(
        hexagonos.map((h, i) =>
            h.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            `scale(.1) rotate(45deg)`
                    },
                    {
                        opacity: .35,
                        transform:
                            `scale(${h.dataset.escala}) rotate(0deg)`
                    },
                    {
                        opacity: i % 5 === 0 ? .95 : .65,
                        transform:
                            `scale(${h.dataset.escala}) rotate(0deg)`
                    }
                ],
                {
                    duration: 620,
                    delay: i * 45,
                    easing: "cubic-bezier(.12,.8,.2,1)",
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    3. NÚCLEO SE ACTIVA
    ============================================================
    */

    await nucleo.animate(
        [
            {
                opacity: 0,
                transform: "scale(.1)"
            },
            {
                opacity: .8,
                transform: "scale(.85)"
            },
            {
                opacity: 1,
                transform: "scale(1.18)"
            },
            {
                opacity: .85,
                transform: "scale(1)"
            }
        ],
        {
            duration: 1050,
            easing: "cubic-bezier(.12,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    4. HEXÁGONOS VIAJAN HACIA EL CENTRO
    ============================================================
    */

    await Promise.all(
        hexagonos.map((h, i) => {
            const x = posiciones[i][0];
            const y = posiciones[i][1];

            const angulo = (i * 43) * Math.PI / 180;
            const radio = 18 + (i % 5) * 8;

            const destinoX = Math.cos(angulo) * radio;
            const destinoY = Math.sin(angulo) * radio;

            return h.animate(
                [
                    {
                        opacity: i % 5 === 0 ? .95 : .65,
                        transform:
                            `translate(0,0)
                             scale(${h.dataset.escala})
                             rotate(0deg)`
                    },
                    {
                        opacity: .9,
                        transform:
                            `translate(${(destinoX-x)*.55}px,
                                       ${(destinoY-y)*.55}px)
                             scale(.82)
                             rotate(180deg)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(${destinoX-x}px,
                                       ${destinoY-y}px)
                             scale(.18)
                             rotate(360deg)`
                    }
                ],
                {
                    duration: 1200 + (i % 6) * 70,
                    delay: i * 18,
                    easing: "cubic-bezier(.2,.85,.12,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    5. NÚCLEO SE TRANSFORMA EN PORTAL
    ============================================================
    */

    await nucleo.animate(
        [
            {
                opacity: .85,
                transform: "scale(1)"
            },
            {
                opacity: 1,
                transform: "scale(1.75)"
            },
            {
                opacity: .5,
                transform: "scale(2.35)"
            }
        ],
        {
            duration: 700,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    await flash.animate(
        [
            { opacity: 0 },
            { opacity: .28 },
            { opacity: 0 }
        ],
        {
            duration: 400,
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    6. REVELACIÓN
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
            duration: 1200,
            easing: "cubic-bezier(.12,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    await new Promise(resolve => setTimeout(resolve, 1100));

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
            duration: 850,
            easing: "ease-in",
            fill: "forwards"
        }
    ).finished;

    await new Promise(resolve => setTimeout(resolve, 500));
}
