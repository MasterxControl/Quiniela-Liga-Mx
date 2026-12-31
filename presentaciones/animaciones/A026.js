export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A026 — ESPIRAL DE ENERGÍA 🌀
    Una línea de luz nace en el centro.
    Se dibuja formando una espiral cada vez mayor.
    La espiral gira, crece y después se comprime violentamente
    hacia el centro.
    El punto final de energía revela JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a026-contenedor">

            <div class="a026-brillo"></div>

            <svg class="a026-espiral" viewBox="0 0 800 600">
                <defs>
                    <filter id="a026-glow">
                        <feGaussianBlur stdDeviation="5" result="blur"/>
                        <feMerge>
                            <feMergeNode in="blur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>

                <path
                    class="a026-trazo"
                    d="M400 300
                       C405 295 410 305 405 312
                       C390 330 365 315 365 292
                       C365 250 410 225 450 245
                       C505 273 500 350 445 375
                       C360 415 275 365 280 275
                       C285 155 410 100 525 160
                       C665 233 650 430 505 490
                       C320 565 115 455 155 250
                       C190 70 400 15 590 95"
                />
            </svg>

            <div class="a026-centro"></div>

            <div class="a026-presentacion">
                <div class="a026-titulo">JORNADA</div>
                <div class="a026-numero">${numeroJornada}</div>
                <div class="a026-subtitulo">Liga MX</div>
            </div>

            <div class="a026-particulas"></div>

            <div class="a026-flash"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a026-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            box-sizing: border-box;
            pointer-events: none;

            background:
                radial-gradient(
                    ellipse at 50% 50%,
                    #101a20 0%,
                    #071016 42%,
                    #020608 78%,
                    #000 100%
                );

            font-family: Arial, sans-serif;
        }

        .a026-brillo {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 620px;
            height: 470px;

            transform:
                translate(-50%,-50%)
                scale(.25);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(68,226,205,.22),
                    rgba(33,158,157,.06) 45%,
                    transparent 72%
                );

            filter: blur(25px);

            opacity: 0;
        }

        .a026-espiral {
            position: absolute;

            left: 50%;
            top: 50%;

            width: min(88vw, 820px);
            height: min(70vh, 620px);

            transform:
                translate(-50%,-50%)
                rotate(0deg)
                scale(.18);

            overflow: visible;

            opacity: 0;

            z-index: 20;
        }

        .a026-trazo {
            fill: none;

            stroke: #62ffe1;
            stroke-width: 5;

            stroke-linecap: round;
            stroke-linejoin: round;

            filter:
                url(#a026-glow);

            stroke-dasharray: 1550;
            stroke-dashoffset: 1550;

            opacity: .95;
        }

        .a026-trazo::after {
            content: "";
        }

        .a026-centro {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 13px;
            height: 13px;

            transform:
                translate(-50%,-50%)
                scale(.1);

            border-radius: 50%;

            background: #effffb;

            box-shadow:
                0 0 7px #fff,
                0 0 18px #62ffe1,
                0 0 45px rgba(51,240,210,.9);

            opacity: 0;

            z-index: 30;
        }

        .a026-presentacion {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 100%;

            text-align: center;

            transform:
                translate(-50%,-50%)
                scale(.25);

            opacity: 0;

            z-index: 40;

            color: #f3fffc;

            text-shadow:
                0 4px 10px rgba(0,0,0,.95),
                0 0 22px rgba(74,231,210,.55);
        }

        .a026-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a026-numero {
            margin-top: 8px;

            font-size: 300px;
            font-weight: 900;
            line-height: .82;

            color: #effffb;

            text-shadow:
                0 6px 0 #3e756c,
                0 10px 22px rgba(0,0,0,.95),
                0 0 16px #6affdf,
                0 0 38px rgba(57,231,204,.65);
        }

        .a026-subtitulo {
            margin-top: 24px;

            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;

            color: #ffd54f;

            text-shadow:
                0 0 9px rgba(255,213,79,.7);
        }

        .a026-particula {
            position: absolute;

            left: 50%;
            top: 50%;

            width: var(--tam);
            height: var(--tam);

            margin-left:
                calc(var(--tam) / -2);
            margin-top:
                calc(var(--tam) / -2);

            border-radius: 50%;

            background: #dffff8;

            box-shadow:
                0 0 6px #fff,
                0 0 15px #52f3d6;

            opacity: 0;

            z-index: 35;
        }

        .a026-flash {
            position: absolute;
            inset: 0;

            background: #eafffa;

            opacity: 0;

            z-index: 50;
        }
    `;

    contenedor.appendChild(estilo);

    const brillo =
        contenedor.querySelector(".a026-brillo");

    const espiral =
        contenedor.querySelector(".a026-espiral");

    const trazo =
        contenedor.querySelector(".a026-trazo");

    const centro =
        contenedor.querySelector(".a026-centro");

    const presentacion =
        contenedor.querySelector(".a026-presentacion");

    const particulasContenedor =
        contenedor.querySelector(".a026-particulas");

    const flash =
        contenedor.querySelector(".a026-flash");

    /*
    ============================================================
    1. NACE EL PUNTO
    ============================================================
    */

    await Promise.all([
        brillo.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(.25)"
                },
                {
                    opacity: .75,
                    transform:
                        "translate(-50%,-50%) scale(1)"
                },
                {
                    opacity: .42,
                    transform:
                        "translate(-50%,-50%) scale(.9)"
                }
            ],
            {
                duration: 900,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished,

        centro.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(.1)"
                },
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) scale(2.2)"
                },
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) scale(1)"
                }
            ],
            {
                duration: 600,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    2. LA LÍNEA DIBUJA LA ESPIRAL
    ============================================================
    */

    await espiral.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) rotate(-40deg) scale(.18)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) rotate(0deg) scale(1)"
            }
        ],
        {
            duration: 700,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    await trazo.animate(
        [
            {
                strokeDashoffset: 1550
            },
            {
                strokeDashoffset: 0
            }
        ],
        {
            duration: 2400,
            easing: "cubic-bezier(.15,.75,.2,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    3. LA ESPIRAL GIRA
    ============================================================
    */

    await espiral.animate(
        [
            {
                transform:
                    "translate(-50%,-50%) rotate(0deg) scale(1)"
            },
            {
                transform:
                    "translate(-50%,-50%) rotate(360deg) scale(1.04)"
            },
            {
                transform:
                    "translate(-50%,-50%) rotate(720deg) scale(1)"
            }
        ],
        {
            duration: 1800,
            easing: "ease-in-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    4. LA ESPIRAL SE CONTRAE
    ============================================================
    */

    await espiral.animate(
        [
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1) rotate(720deg)"
            },
            {
                opacity: .8,
                transform:
                    "translate(-50%,-50%) scale(.65) rotate(1000deg)"
            },
            {
                opacity: .35,
                transform:
                    "translate(-50%,-50%) scale(.15) rotate(1260deg)"
            },
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.02) rotate(1400deg)"
            }
        ],
        {
            duration: 1200,
            easing: "cubic-bezier(.7,0,.9,.35)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    5. TODO REGRESA AL CENTRO
    ============================================================
    */

    await centro.animate(
        [
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(5)"
            },
            {
                opacity: .8,
                transform:
                    "translate(-50%,-50%) scale(2)"
            }
        ],
        {
            duration: 500,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    6. EXPLOSIÓN DE PARTÍCULAS
    ============================================================
    */

    const particulas = [];

    for (let i = 0; i < 28; i++) {

        const p =
            document.createElement("span");

        p.className =
            "a026-particula";

        const tam =
            3 + (i % 4);

        p.style.setProperty(
            "--tam",
            `${tam}px`
        );

        particulasContenedor.appendChild(p);
        particulas.push(p);
    }

    await Promise.all(
        particulas.map((p, i) => {

            const angulo =
                i * 12.857;

            const distancia =
                170 + (i % 6) * 65;

            const x =
                Math.cos(
                    angulo * Math.PI / 180
                ) * distancia;

            const y =
                Math.sin(
                    angulo * Math.PI / 180
                ) * distancia;

            return p.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            "translate(-50%,-50%) scale(.1)"
                    },
                    {
                        opacity: 1,
                        transform:
                            "translate(-50%,-50%) scale(1.4)"
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(
                                calc(-50% + ${x}px),
                                calc(-50% + ${y}px)
                             )
                             scale(.1)`
                    }
                ],
                {
                    duration:
                        650 + (i % 5) * 70,
                    delay:
                        i * 10,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    7. APARECE JORNADA
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.12)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1.08)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 1100,
            easing: "cubic-bezier(.14,.9,.18,1)",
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
            duration: 450,
            fill: "forwards"
        }
    ).finished;

    await new Promise(
        resolve => setTimeout(resolve, 1100)
    );

    /*
    ============================================================
    8. SALIDA
    ============================================================
    */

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

    await new Promise(
        resolve => setTimeout(resolve, 500)
    );
}
