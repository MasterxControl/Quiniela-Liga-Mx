export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A040 — ONDAS DE ENERGÍA ⚡
    La energía nace en el centro y genera ondas expansivas.
    Varias pulsaciones recorren la pantalla mientras el núcleo
    se intensifica. La energía termina concentrándose y revela
    JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a040-contenedor">
            <div class="a040-fondo"></div>
            <div class="a040-nucleo">
                <div class="a040-nucleo-centro"></div>
            </div>

            <div class="a040-ondas"></div>
            <div class="a040-particulas"></div>

            <div class="a040-presentacion">
                <div class="a040-titulo">JORNADA</div>
                <div class="a040-numero">${numeroJornada}</div>
                <div class="a040-subtitulo">Liga MX</div>
            </div>

            <div class="a040-flash"></div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a040-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background:
                radial-gradient(
                    circle at 50% 50%,
                    #202b38 0%,
                    #0b1017 48%,
                    #020304 100%
                );
            font-family: Arial, sans-serif;
            pointer-events: none;
        }

        .a040-fondo {
            position: absolute;
            inset: -20%;
            background:
                radial-gradient(
                    circle at 50% 50%,
                    rgba(70,190,255,.18),
                    transparent 20%
                ),
                radial-gradient(
                    circle at 50% 50%,
                    rgba(255,213,79,.10),
                    transparent 38%
                );
            filter: blur(14px);
            opacity: 0;
        }

        .a040-nucleo {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 150px;
            height: 150px;
            margin-left: -75px;
            margin-top: -75px;
            border-radius: 50%;
            background:
                radial-gradient(
                    circle,
                    #fff 0%,
                    #bdeeff 13%,
                    #58cfff 31%,
                    #168dcc 53%,
                    #07517e 70%,
                    transparent 72%
                );
            filter: blur(.5px);
            opacity: 0;
            box-shadow:
                0 0 25px rgba(76,203,255,.9),
                0 0 70px rgba(25,161,239,.65),
                0 0 140px rgba(25,161,239,.35);
            z-index: 20;
        }

        .a040-nucleo-centro {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 34px;
            height: 34px;
            margin-left: -17px;
            margin-top: -17px;
            border-radius: 50%;
            background: #ffffff;
            box-shadow:
                0 0 12px #fff,
                0 0 28px #8fe4ff,
                0 0 60px rgba(83,208,255,.9);
        }

        .a040-onda {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 90px;
            height: 90px;
            margin-left: -45px;
            margin-top: -45px;
            border-radius: 50%;
            border: 5px solid rgba(85,207,255,.9);
            box-shadow:
                0 0 15px rgba(66,197,255,.85),
                inset 0 0 15px rgba(66,197,255,.35);
            opacity: 0;
            transform: scale(.05);
            z-index: 12;
        }

        .a040-onda::after {
            content: "";
            position: absolute;
            inset: 13px;
            border-radius: 50%;
            border: 2px solid rgba(255,224,112,.4);
        }

        .a040-particula {
            position: absolute;
            left: 50%;
            top: 50%;
            width: var(--tam);
            height: var(--tam);
            margin-left: calc(var(--tam) / -2);
            margin-top: calc(var(--tam) / -2);
            border-radius: 50%;
            background: #e8f9ff;
            box-shadow:
                0 0 8px #fff,
                0 0 18px rgba(83,208,255,.9);
            opacity: 0;
            z-index: 25;
        }

        .a040-presentacion {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 100%;
            text-align: center;
            transform:
                translate(-50%,-50%)
                scale(.05);
            opacity: 0;
            z-index: 60;
            color: #fff7dc;
            text-shadow:
                0 5px 13px rgba(0,0,0,.95),
                0 0 22px rgba(255,213,79,.75);
        }

        .a040-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a040-numero {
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

        .a040-subtitulo {
            margin-top: 24px;
            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;
            color: #ffd54f;
            text-shadow:
                0 0 10px rgba(255,213,79,.8);
        }

        .a040-flash {
            position: absolute;
            inset: 0;
            background: #effcff;
            opacity: 0;
            z-index: 70;
        }
    `;

    contenedor.appendChild(estilo);

    const fondo = contenedor.querySelector(".a040-fondo");
    const nucleo = contenedor.querySelector(".a040-nucleo");
    const ondasContenedor = contenedor.querySelector(".a040-ondas");
    const particulasContenedor = contenedor.querySelector(".a040-particulas");
    const presentacion = contenedor.querySelector(".a040-presentacion");
    const flash = contenedor.querySelector(".a040-flash");

    /*
    ============================================================
    1. CARGA DEL CAMPO DE ENERGÍA
    ============================================================
    */

    await fondo.animate(
        [
            { opacity: 0 },
            { opacity: .85 }
        ],
        {
            duration: 1000,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    2. CREAR ONDAS
    ============================================================
    */

    const ondas = [];

    for (let i = 0; i < 7; i++) {
        const onda = document.createElement("div");
        onda.className = "a040-onda";
        ondasContenedor.appendChild(onda);
        ondas.push(onda);
    }

    /*
    ============================================================
    3. NÚCLEO PULSANDO
    ============================================================
    */

    const nucleoAnimacion = nucleo.animate(
        [
            {
                opacity: 0,
                transform: "scale(.15)"
            },
            {
                opacity: 1,
                transform: "scale(1)"
            },
            {
                opacity: 1,
                transform: "scale(1.22)"
            },
            {
                opacity: 1,
                transform: "scale(.92)"
            },
            {
                opacity: 1,
                transform: "scale(1.16)"
            }
        ],
        {
            duration: 2500,
            easing: "cubic-bezier(.15,.85,.18,1)",
            fill: "forwards"
        }
    );

    /*
    ============================================================
    4. ONDAS EXPANSIVAS
    ============================================================
    */

    const ondasAnimacion = Promise.all(
        ondas.map((onda, i) =>
            onda.animate(
                [
                    {
                        opacity: 0,
                        transform: "scale(.05)"
                    },
                    {
                        opacity: .95,
                        transform: "scale(.9)"
                    },
                    {
                        opacity: .65,
                        transform: "scale(2.8)"
                    },
                    {
                        opacity: 0,
                        transform: "scale(6.2)"
                    }
                ],
                {
                    duration: 1900,
                    delay: i * 270,
                    easing: "cubic-bezier(.12,.55,.18,1)",
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    5. PARTÍCULAS IMPULSADAS POR LA ENERGÍA
    ============================================================
    */

    const particulas = [];

    for (let i = 0; i < 42; i++) {
        const p = document.createElement("span");
        p.className = "a040-particula";

        const tam = 2 + (i % 4);
        p.style.setProperty("--tam", `${tam}px`);

        particulasContenedor.appendChild(p);
        particulas.push(p);
    }

    await Promise.all([
        nucleoAnimacion.finished,
        ondasAnimacion,
        Promise.all(
            particulas.map((p, i) => {
                const angulo =
                    (i * 137.5) * Math.PI / 180;

                const distancia =
                    180 + (i % 9) * 58;

                const x = Math.cos(angulo) * distancia;
                const y = Math.sin(angulo) * distancia * .58;

                return p.animate(
                    [
                        {
                            opacity: 0,
                            transform:
                                "translate(0,0) scale(.1)"
                        },
                        {
                            opacity: .95,
                            transform:
                                `translate(${x*.22}px,
                                           ${y*.22}px)
                                 scale(1.3)`
                        },
                        {
                            opacity: 0,
                            transform:
                                `translate(${x}px,
                                           ${y}px)
                                 scale(.15)`
                        }
                    ],
                    {
                        duration: 1500 + (i % 7) * 90,
                        delay: i * 18,
                        easing: "cubic-bezier(.1,.7,.15,1)",
                        fill: "forwards"
                    }
                ).finished;
            })
        )
    ]);

    /*
    ============================================================
    6. CONTRACCIÓN — TODA LA ENERGÍA VUELVE AL CENTRO
    ============================================================
    */

    await Promise.all(
        particulas.map((p, i) => {
            const angulo =
                (i * 137.5) * Math.PI / 180;

            const distancia =
                170 + (i % 9) * 48;

            const x = Math.cos(angulo) * distancia;
            const y = Math.sin(angulo) * distancia * .58;

            return p.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            `translate(${x}px,${y}px) scale(.1)`
                    },
                    {
                        opacity: .9,
                        transform:
                            "translate(0,0) scale(1.3)"
                    },
                    {
                        opacity: 0,
                        transform:
                            "translate(0,0) scale(.1)"
                    }
                ],
                {
                    duration: 850,
                    delay: i * 10,
                    easing: "cubic-bezier(.4,0,.2,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    7. GRAN PULSO Y REVELACIÓN
    ============================================================
    */

    await nucleo.animate(
        [
            {
                opacity: 1,
                transform: "scale(1.15)"
            },
            {
                opacity: 1,
                transform: "scale(1.65)"
            },
            {
                opacity: .7,
                transform: "scale(2.2)"
            }
        ],
        {
            duration: 650,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    await flash.animate(
        [
            { opacity: 0 },
            { opacity: .34 },
            { opacity: 0 }
        ],
        {
            duration: 420,
            fill: "forwards"
        }
    ).finished;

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
