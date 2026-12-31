export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A025 — LÁSER 🔴
    Un haz láser aparece en la oscuridad.
    Recorre la pantalla, rebota y corta el espacio.
    Varios haces se cruzan y finalmente "dibujan" JORNADA
    con líneas de luz.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a025-contenedor">

            <div class="a025-atmosfera"></div>

            <div class="a025-laser laser-1"></div>
            <div class="a025-laser laser-2"></div>
            <div class="a025-laser laser-3"></div>

            <div class="a025-punto"></div>

            <div class="a025-rejilla"></div>

            <div class="a025-presentacion">
                <div class="a025-titulo">JORNADA</div>
                <div class="a025-numero">${numeroJornada}</div>
                <div class="a025-subtitulo">Liga MX</div>
            </div>

            <div class="a025-destellos"></div>

            <div class="a025-flash"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a025-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            box-sizing: border-box;
            pointer-events: none;

            background:
                radial-gradient(
                    ellipse at 50% 50%,
                    #11141b 0%,
                    #07090e 42%,
                    #020307 78%,
                    #000 100%
                );

            font-family: Arial, sans-serif;
        }

        .a025-atmosfera {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 700px;
            height: 500px;

            transform:
                translate(-50%,-50%)
                scale(.35);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(255,34,45,.16),
                    rgba(197,17,30,.04) 45%,
                    transparent 72%
                );

            filter: blur(24px);

            opacity: 0;
        }

        .a025-laser {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 4px;
            height: 620px;

            transform-origin: 50% 50%;

            background:
                linear-gradient(
                    to bottom,
                    transparent,
                    rgba(255,50,57,.35) 15%,
                    #ff454c 45%,
                    #fff 50%,
                    #ff3039 55%,
                    rgba(255,50,57,.35) 85%,
                    transparent
                );

            box-shadow:
                0 0 5px #ff3039,
                0 0 14px rgba(255,40,50,.85),
                0 0 30px rgba(255,25,35,.4);

            opacity: 0;
        }

        .a025-laser::after {
            content: "";

            position: absolute;
            left: 50%;
            top: 0;

            width: 18px;
            height: 100%;

            transform:
                translateX(-50%);

            background:
                linear-gradient(
                    to bottom,
                    transparent,
                    rgba(255,30,40,.15),
                    transparent
                );

            filter: blur(6px);
        }

        .laser-1 {
            transform:
                translate(-50%,-50%)
                rotate(68deg)
                scaleY(.15);
        }

        .laser-2 {
            transform:
                translate(-50%,-50%)
                rotate(-64deg)
                scaleY(.15);
        }

        .laser-3 {
            transform:
                translate(-50%,-50%)
                rotate(0deg)
                scaleY(.15);
        }

        .a025-punto {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 16px;
            height: 16px;

            transform:
                translate(-50%,-50%)
                scale(.1);

            border-radius: 50%;

            background: #fff;

            box-shadow:
                0 0 8px #fff,
                0 0 20px #ff3b43,
                0 0 50px rgba(255,31,43,.9);

            opacity: 0;
            z-index: 20;
        }

        .a025-rejilla {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 720px;
            height: 440px;

            transform:
                translate(-50%,-50%)
                perspective(600px)
                rotateX(58deg)
                scale(.6);

            background:
                repeating-linear-gradient(
                    90deg,
                    transparent 0 39px,
                    rgba(255,38,48,.055) 40px 41px
                ),
                repeating-linear-gradient(
                    0deg,
                    transparent 0 39px,
                    rgba(255,38,48,.055) 40px 41px
                );

            opacity: 0;
        }

        .a025-presentacion {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 100%;

            text-align: center;

            transform:
                translate(-50%,-50%)
                scale(.35);

            opacity: 0;

            z-index: 35;

            color: #fff;

            text-shadow:
                0 4px 10px rgba(0,0,0,.95),
                0 0 18px rgba(255,54,63,.75);
        }

        .a025-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;

            color: #fff;
        }

        .a025-numero {
            margin-top: 8px;

            font-size: 300px;
            font-weight: 900;
            line-height: .82;

            color: #fff;

            text-shadow:
                0 6px 0 #7a252b,
                0 10px 22px rgba(0,0,0,.95),
                0 0 12px #fff,
                0 0 30px #ff343e,
                0 0 65px rgba(255,29,40,.7);
        }

        .a025-subtitulo {
            margin-top: 24px;

            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;

            color: #ffd54f;

            text-shadow:
                0 0 9px rgba(255,213,79,.75);
        }

        .a025-destello {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 6px;
            height: 6px;

            border-radius: 50%;

            background: #fff;

            box-shadow:
                0 0 7px #fff,
                0 0 17px #ff303a,
                0 0 30px rgba(255,25,40,.8);

            opacity: 0;

            z-index: 45;
        }

        .a025-flash {
            position: absolute;
            inset: 0;

            background: #fff;

            opacity: 0;

            z-index: 50;
        }
    `;

    contenedor.appendChild(estilo);

    const atmosfera =
        contenedor.querySelector(".a025-atmosfera");

    const lasers =
        [...contenedor.querySelectorAll(".a025-laser")];

    const punto =
        contenedor.querySelector(".a025-punto");

    const rejilla =
        contenedor.querySelector(".a025-rejilla");

    const presentacion =
        contenedor.querySelector(".a025-presentacion");

    const destellosContenedor =
        contenedor.querySelector(".a025-destellos");

    const flash =
        contenedor.querySelector(".a025-flash");

    /*
    ============================================================
    1. SE ENCIENDE LA ATMÓSFERA
    ============================================================
    */

    await Promise.all([
        atmosfera.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(.35)"
                },
                {
                    opacity: .8,
                    transform:
                        "translate(-50%,-50%) scale(1.1)"
                },
                {
                    opacity: .4,
                    transform:
                        "translate(-50%,-50%) scale(1)"
                }
            ],
            {
                duration: 900,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished,

        rejilla.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) perspective(600px) rotateX(58deg) scale(.45)"
                },
                {
                    opacity: .7,
                    transform:
                        "translate(-50%,-50%) perspective(600px) rotateX(58deg) scale(1)"
                }
            ],
            {
                duration: 1100,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    2. PRIMER LÁSER
    ============================================================
    */

    await lasers[0].animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) rotate(68deg) scaleY(.05)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) rotate(68deg) scaleY(1.15)"
            },
            {
                opacity: .75,
                transform:
                    "translate(-50%,-50%) rotate(68deg) scaleY(1)"
            }
        ],
        {
            duration: 850,
            easing: "cubic-bezier(.15,.85,.2,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    3. SEGUNDO LÁSER CRUZA AL PRIMERO
    ============================================================
    */

    await lasers[1].animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) rotate(-64deg) scaleY(.05)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) rotate(-64deg) scaleY(1.15)"
            },
            {
                opacity: .75,
                transform:
                    "translate(-50%,-50%) rotate(-64deg) scaleY(1)"
            }
        ],
        {
            duration: 800,
            easing: "cubic-bezier(.15,.85,.2,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    4. EL PUNTO CENTRAL SE CARGA
    ============================================================
    */

    await punto.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.1)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(2)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1)"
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
    5. TERCER LÁSER: CORTE HORIZONTAL
    ============================================================
    */

    await lasers[2].animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) rotate(90deg) scaleY(.02)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) rotate(90deg) scaleY(1.25)"
            },
            {
                opacity: .8,
                transform:
                    "translate(-50%,-50%) rotate(90deg) scaleY(1)"
            }
        ],
        {
            duration: 650,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    6. LOS LÁSERES BARRERÁN EL ESPACIO
    ============================================================
    */

    await Promise.all(
        lasers.map((laser, i) => {

            const rotaciones = [
                68,
                -64,
                90
            ];

            return laser.animate(
                [
                    {
                        transform:
                            `translate(-50%,-50%)
                             rotate(${rotaciones[i]}deg)
                             scaleY(1)`
                    },
                    {
                        transform:
                            `translate(-50%,-50%)
                             rotate(${rotaciones[i] + (i === 2 ? 180 : 120)}deg)
                             scaleY(1)`
                    },
                    {
                        transform:
                            `translate(-50%,-50%)
                             rotate(${rotaciones[i] + (i === 2 ? 180 : 120)}deg)
                             scaleY(.08)`
                    }
                ],
                {
                    duration:
                        1000 + i * 100,
                    easing: "ease-in-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    7. EL PUNTO DISPARA LA REVELACIÓN
    ============================================================
    */

    await Promise.all([
        punto.animate(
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
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(10)"
                }
            ],
            {
                duration: 650,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished,

        flash.animate(
            [
                { opacity: 0 },
                { opacity: .65 },
                { opacity: 0 }
            ],
            {
                duration: 500,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    8. APARECE JORNADA COMO TEXTO LÁSER
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.15)"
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
            duration: 1150,
            easing: "cubic-bezier(.13,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    9. PARTÍCULAS LÁSER
    ============================================================
    */

    const destellos = [];

    for (let i = 0; i < 26; i++) {

        const d =
            document.createElement("span");

        d.className =
            "a025-destello";

        destellosContenedor.appendChild(d);

        destellos.push(d);
    }

    await Promise.all(
        destellos.map((d, i) => {

            const angulo =
                i * 13.85;

            const distancia =
                220 + (i % 6) * 55;

            const x =
                Math.cos(
                    angulo * Math.PI / 180
                ) * distancia;

            const y =
                Math.sin(
                    angulo * Math.PI / 180
                ) * distancia * .6;

            return d.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            "translate(-50%,-50%) scale(.1)"
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(
                                calc(-50% + ${x * .45}px),
                                calc(-50% + ${y * .45}px)
                             )
                             scale(1.4)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(
                                calc(-50% + ${x}px),
                                calc(-50% + ${y}px)
                             )
                             scale(.15)`
                    }
                ],
                {
                    duration:
                        750 + (i % 5) * 60,
                    delay:
                        i * 16,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    await new Promise(
        resolve => setTimeout(resolve, 1100)
    );

    /*
    ============================================================
    10. SALIDA
    ============================================================
    */

    await Promise.all([
        presentacion.animate(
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
        ).finished,

        rejilla.animate(
            [
                { opacity: .6 },
                { opacity: 0 }
            ],
            {
                duration: 700,
                fill: "forwards"
            }
        ).finished
    ]);

    await new Promise(
        resolve => setTimeout(resolve, 500)
    );
}
