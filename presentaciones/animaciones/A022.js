export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A022 — MARCADOR ELECTRÓNICO 📺⚽
    Un marcador de estadio se enciende segmento por segmento.
    Primero despierta la pantalla, aparecen los indicadores,
    los números digitales recorren la pantalla y finalmente
    el marcador fija JORNADA + número.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a022-contenedor">

            <div class="a022-luz"></div>

            <div class="a022-tablero">

                <div class="a022-marco">

                    <div class="a022-led-top"></div>

                    <div class="a022-pantalla">

                        <div class="a022-linea-superior">
                            <span>ESTADIO</span>
                            <span>EN VIVO</span>
                        </div>

                        <div class="a022-display">
                            <div class="a022-digital-titulo">JORNADA</div>
                            <div class="a022-digital-numero">${numeroJornada}</div>
                            <div class="a022-digital-subtitulo">LIGA MX</div>
                        </div>

                        <div class="a022-linea-inferior">
                            <span>00:00</span>
                            <span>MX</span>
                        </div>

                    </div>

                    <div class="a022-led-bottom"></div>

                </div>

            </div>

            <div class="a022-reflejo"></div>

            <div class="a022-presentacion">
                <div class="a022-titulo">JORNADA</div>
                <div class="a022-numero">${numeroJornada}</div>
                <div class="a022-subtitulo">Liga MX</div>
            </div>

            <div class="a022-destellos"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a022-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            box-sizing: border-box;
            pointer-events: none;
            font-family: Arial, sans-serif;

            background:
                radial-gradient(
                    ellipse at 50% 46%,
                    #182b39 0%,
                    #0c171f 42%,
                    #04090d 78%,
                    #010204 100%
                );
        }

        .a022-luz {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 760px;
            height: 480px;

            transform:
                translate(-50%, -50%)
                scale(.45);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(92,192,232,.20),
                    rgba(48,117,151,.06) 48%,
                    transparent 72%
                );

            filter: blur(22px);
            opacity: 0;
        }

        .a022-tablero {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 760px;
            height: 410px;

            transform:
                translate(-50%, -50%)
                scale(.72)
                perspective(900px)
                rotateX(4deg);

            z-index: 15;
            opacity: 0;
        }

        .a022-marco {
            position: absolute;
            inset: 0;

            border-radius: 24px;

            background:
                linear-gradient(
                    145deg,
                    #454b4f 0%,
                    #171b1e 22%,
                    #080a0c 58%,
                    #33393d 100%
                );

            border:
                9px solid #252a2d;

            box-shadow:
                inset 0 0 0 3px #656c70,
                inset 0 0 0 9px #111416,
                0 20px 45px rgba(0,0,0,.8),
                0 0 35px rgba(66,177,220,.13);

            box-sizing: border-box;
        }

        .a022-pantalla {
            position: absolute;

            left: 34px;
            right: 34px;
            top: 40px;
            bottom: 40px;

            border-radius: 10px;

            background:
                radial-gradient(
                    ellipse at 50% 45%,
                    #172d38 0%,
                    #07151c 52%,
                    #02080c 100%
                );

            border:
                3px solid #0e1214;

            box-shadow:
                inset 0 0 25px rgba(0,0,0,.9),
                inset 0 0 70px rgba(27,126,157,.12);

            overflow: hidden;
        }

        .a022-pantalla::before {
            content: "";

            position: absolute;
            inset: 0;

            background:
                repeating-linear-gradient(
                    to bottom,
                    rgba(255,255,255,.025) 0px,
                    rgba(255,255,255,.025) 2px,
                    transparent 3px,
                    transparent 7px
                );

            opacity: .8;
        }

        .a022-linea-superior,
        .a022-linea-inferior {
            position: absolute;
            left: 25px;
            right: 25px;

            display: flex;
            justify-content: space-between;

            font-size: 14px;
            font-weight: 900;
            letter-spacing: 3px;

            color: #76d5ee;

            opacity: 0;

            text-shadow:
                0 0 7px rgba(91,211,239,.8);
        }

        .a022-linea-superior {
            top: 17px;
        }

        .a022-linea-inferior {
            bottom: 14px;
        }

        .a022-display {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 100%;

            transform:
                translate(-50%, -50%);

            text-align: center;

            opacity: 0;
        }

        .a022-digital-titulo {
            font-size: 34px;
            font-weight: 900;
            letter-spacing: 9px;

            color: #c8f7ff;

            text-shadow:
                0 0 6px #70d9ef,
                0 0 18px rgba(63,187,220,.7);
        }

        .a022-digital-numero {
            margin-top: 4px;

            font-family:
                "Courier New",
                monospace;

            font-size: 190px;
            font-weight: 900;
            line-height: .78;

            color: #8deaff;

            letter-spacing: 5px;

            text-shadow:
                0 0 5px #7fe9ff,
                0 0 16px rgba(52,201,238,.9),
                0 0 35px rgba(28,132,167,.65);
        }

        .a022-digital-subtitulo {
            margin-top: 18px;

            font-size: 23px;
            font-weight: 900;
            letter-spacing: 7px;

            color: #ffd75d;

            text-shadow:
                0 0 7px rgba(255,213,79,.8);
        }

        .a022-led-top,
        .a022-led-bottom {
            position: absolute;

            left: 55px;
            right: 55px;

            height: 5px;

            border-radius: 8px;

            background: #64d8ed;

            box-shadow:
                0 0 8px #64d8ed,
                0 0 20px rgba(78,208,235,.8);

            opacity: 0;
        }

        .a022-led-top {
            top: 19px;
        }

        .a022-led-bottom {
            bottom: 19px;
        }

        .a022-reflejo {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 700px;
            height: 35px;

            transform:
                translate(-50%, 205px)
                scale(.6);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(67,194,228,.28),
                    transparent 72%
                );

            filter: blur(9px);
            opacity: 0;
        }

        .a022-presentacion {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 100%;

            text-align: center;

            transform:
                translate(-50%, -50%)
                scale(.45);

            opacity: 0;

            z-index: 35;

            color: #f5f5f5;

            text-shadow:
                0 4px 10px rgba(0,0,0,.95),
                0 0 25px rgba(105,211,235,.5);
        }

        .a022-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a022-numero {
            margin-top: 8px;

            font-size: 300px;
            font-weight: 900;
            line-height: .82;

            color: #e8f8ff;

            text-shadow:
                0 6px 0 #5e7780,
                0 10px 22px rgba(0,0,0,.9),
                0 0 30px rgba(101,211,238,.5);
        }

        .a022-subtitulo {
            margin-top: 24px;

            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;

            color: #ffd54f;

            text-shadow:
                0 0 9px rgba(255,213,79,.65);
        }

        .a022-destello {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 6px;
            height: 6px;

            border-radius: 50%;

            background: #dfffff;

            box-shadow:
                0 0 8px #dfffff,
                0 0 18px #68dff3;

            opacity: 0;

            z-index: 45;
        }
    `;

    contenedor.appendChild(estilo);

    const luz =
        contenedor.querySelector(".a022-luz");

    const tablero =
        contenedor.querySelector(".a022-tablero");

    const superiores =
        contenedor.querySelector(".a022-linea-superior");

    const inferiores =
        contenedor.querySelector(".a022-linea-inferior");

    const display =
        contenedor.querySelector(".a022-display");

    const leds =
        contenedor.querySelectorAll(
            ".a022-led-top, .a022-led-bottom"
        );

    const reflejo =
        contenedor.querySelector(".a022-reflejo");

    const presentacion =
        contenedor.querySelector(".a022-presentacion");

    const numeroDigital =
        contenedor.querySelector(".a022-digital-numero");

    const destellosContenedor =
        contenedor.querySelector(".a022-destellos");

    /*
    ============================================================
    1. SE ENCIENDE EL ESTADIO
    ============================================================
    */

    await luz.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.4)"
            },
            {
                opacity: .8,
                transform:
                    "translate(-50%,-50%) scale(1.05)"
            },
            {
                opacity: .45,
                transform:
                    "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 900,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    2. MARCADOR ENTRA DESDE ARRIBA
    ============================================================
    */

    await tablero.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) translateY(-230px) scale(.6) perspective(900px) rotateX(15deg)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) translateY(20px) scale(.75) perspective(900px) rotateX(-2deg)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) translateY(0) scale(.72) perspective(900px) rotateX(4deg)"
            }
        ],
        {
            duration: 1100,
            easing: "cubic-bezier(.16,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    3. LUCES DEL MARCADOR
    ============================================================
    */

    await Promise.all(
        [...leds].map((led, i) =>
            led.animate(
                [
                    { opacity: 0, transform: "scaleX(.1)" },
                    { opacity: 1, transform: "scaleX(1.03)" },
                    { opacity: .85, transform: "scaleX(1)" }
                ],
                {
                    duration: 500,
                    delay: i * 100,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    4. TEXTO SUPERIOR / INFERIOR
    ============================================================
    */

    await Promise.all([
        superiores.animate(
            [
                { opacity: 0, transform: "translateX(-50px)" },
                { opacity: 1, transform: "translateX(0)" }
            ],
            {
                duration: 500,
                fill: "forwards"
            }
        ).finished,

        inferiores.animate(
            [
                { opacity: 0, transform: "translateX(50px)" },
                { opacity: 1, transform: "translateX(0)" }
            ],
            {
                duration: 500,
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    5. NÚMEROS DIGITALES RECORREN EL MARCADOR
    ============================================================
    */

    const lecturas = [
        "8",
        "17",
        "42",
        "73",
        "09",
        "31",
        "66",
        "00"
    ];

    for (const lectura of lecturas) {

        numeroDigital.textContent = lectura;

        await display.animate(
            [
                {
                    opacity: .15,
                    transform:
                        "translate(-50%,-50%) translateY(-12px)"
                },
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) translateY(0)"
                }
            ],
            {
                duration: 170,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished;
    }

    /*
    ============================================================
    6. APARECE LA JORNADA EN EL MARCADOR
    ============================================================
    */

    numeroDigital.textContent =
        String(numeroJornada);

    await display.animate(
        [
            {
                opacity: .2,
                transform:
                    "translate(-50%,-50%) scale(.85)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1.06)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 700,
            easing: "cubic-bezier(.15,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    7. PARPADEO DE MARCADOR
    ============================================================
    */

    await Promise.all([
        display.animate(
            [
                { opacity: 1 },
                { opacity: .25 },
                { opacity: 1 },
                { opacity: .45 },
                { opacity: 1 }
            ],
            {
                duration: 700,
                fill: "forwards"
            }
        ).finished,

        reflejo.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,205px) scale(.5)"
                },
                {
                    opacity: .8,
                    transform:
                        "translate(-50%,205px) scale(1)"
                },
                {
                    opacity: .35,
                    transform:
                        "translate(-50%,205px) scale(1.1)"
                }
            ],
            {
                duration: 850,
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    8. EL MARCADOR SE TRANSFORMA EN LA PRESENTACIÓN
    ============================================================
    */

    await Promise.all([
        tablero.animate(
            [
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) scale(.72)"
                },
                {
                    opacity: .7,
                    transform:
                        "translate(-50%,-50%) scale(.9)"
                },
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(1.15)"
                }
            ],
            {
                duration: 900,
                easing: "ease-in",
                fill: "forwards"
            }
        ).finished,

        presentacion.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(.25)"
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
                duration: 1050,
                easing: "cubic-bezier(.14,.9,.18,1)",
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    9. DESTELLOS DIGITALES
    ============================================================
    */

    const destellos = [];

    for (let i = 0; i < 22; i++) {

        const d =
            document.createElement("span");

        d.className =
            "a022-destello";

        destellosContenedor.appendChild(d);

        destellos.push(d);
    }

    await Promise.all(
        destellos.map((d, i) => {

            const angulo =
                i * 16.36;

            const distancia =
                220 + (i % 5) * 55;

            const x =
                Math.cos(
                    angulo * Math.PI / 180
                ) * distancia;

            const y =
                Math.sin(
                    angulo * Math.PI / 180
                ) * distancia * .58;

            return d.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            "translate(-50%,-50%) scale(.2)"
                    },
                    {
                        opacity: .9,
                        transform:
                            `translate(
                                calc(-50% + ${x * .45}px),
                                calc(-50% + ${y * .45}px)
                             )
                             scale(1.3)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(
                                calc(-50% + ${x}px),
                                calc(-50% + ${y}px)
                             )
                             scale(.2)`
                    }
                ],
                {
                    duration:
                        800 + (i % 4) * 70,
                    delay:
                        i * 18,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    await new Promise(
        resolve => setTimeout(resolve, 1050)
    );

    /*
    ============================================================
    10. SALIDA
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
                    "translate(-50%,-50%) scale(1.1)"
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
