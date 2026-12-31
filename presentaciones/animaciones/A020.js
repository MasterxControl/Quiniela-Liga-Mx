export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A020 — CUENTA REGRESIVA ⏳
    Una cuenta regresiva dramática llega a cero.
    El cero explota en luz y desde él aparece JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a020-contenedor">

            <div class="a020-luz"></div>

            <div class="a020-cuenta">
                <div class="a020-numero-cuenta">5</div>
            </div>

            <div class="a020-anillo"></div>

            <div class="a020-onda"></div>

            <div class="a020-presentacion">
                <div class="a020-titulo">JORNADA</div>
                <div class="a020-numero">${numeroJornada}</div>
                <div class="a020-subtitulo">Liga MX</div>
            </div>

            <div class="a020-destellos"></div>

            <div class="a020-flash"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a020-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            box-sizing: border-box;
            pointer-events: none;
            font-family: Arial, sans-serif;

            background:
                radial-gradient(
                    circle at 50% 50%,
                    #241d17 0%,
                    #15110e 42%,
                    #060504 78%,
                    #010101 100%
                );
        }

        .a020-luz {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 650px;
            height: 450px;

            transform:
                translate(-50%, -50%)
                scale(.35);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(255,204,102,.22),
                    rgba(202,142,46,.06) 45%,
                    transparent 72%
                );

            filter: blur(20px);
            opacity: 0;
        }

        .a020-cuenta {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 360px;
            height: 360px;

            transform:
                translate(-50%, -50%);

            z-index: 15;

            display: flex;
            align-items: center;
            justify-content: center;
        }

        .a020-numero-cuenta {
            font-size: 250px;
            font-weight: 900;
            line-height: 1;

            color: #f4e7c8;

            text-shadow:
                0 5px 0 #775a2f,
                0 10px 25px rgba(0,0,0,.95),
                0 0 35px rgba(255,202,99,.5);

            transform: scale(1);
        }

        .a020-anillo {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 310px;
            height: 310px;

            transform:
                translate(-50%, -50%)
                scale(.6);

            border-radius: 50%;

            border:
                4px solid rgba(222,174,83,.7);

            box-shadow:
                0 0 12px rgba(240,190,90,.45),
                inset 0 0 15px rgba(240,190,90,.12);

            opacity: 0;

            z-index: 10;
        }

        .a020-onda {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 40px;
            height: 40px;

            transform:
                translate(-50%, -50%)
                scale(.2);

            border-radius: 50%;

            border:
                3px solid rgba(255,220,140,.8);

            opacity: 0;
            z-index: 12;
        }

        .a020-presentacion {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 100%;

            text-align: center;

            transform:
                translate(-50%, -50%)
                scale(.45);

            opacity: 0;

            z-index: 30;

            color: #f4f4f4;

            text-shadow:
                0 4px 10px rgba(0,0,0,.95),
                0 0 25px rgba(224,180,91,.55);
        }

        .a020-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a020-numero {
            margin-top: 8px;

            font-size: 300px;
            font-weight: 900;
            line-height: .82;

            color: #dfdfdf;

            text-shadow:
                0 6px 0 #555,
                0 10px 22px rgba(0,0,0,.9),
                0 0 30px rgba(222,183,102,.45);
        }

        .a020-subtitulo {
            margin-top: 24px;

            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;

            color: #ffd54f;

            text-shadow:
                0 0 9px rgba(255,213,79,.65);
        }

        .a020-destello {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 7px;
            height: 7px;

            border-radius: 50%;

            background: #fff3c5;

            box-shadow:
                0 0 8px #fff3c5,
                0 0 20px #e0ad55;

            opacity: 0;

            z-index: 40;
        }

        .a020-flash {
            position: absolute;
            inset: 0;

            background: #fff7dc;

            opacity: 0;

            z-index: 50;
        }
    `;

    contenedor.appendChild(estilo);

    const luz =
        contenedor.querySelector(".a020-luz");

    const cuenta =
        contenedor.querySelector(".a020-cuenta");

    const numeroCuenta =
        contenedor.querySelector(".a020-numero-cuenta");

    const anillo =
        contenedor.querySelector(".a020-anillo");

    const onda =
        contenedor.querySelector(".a020-onda");

    const presentacion =
        contenedor.querySelector(".a020-presentacion");

    const destellosContenedor =
        contenedor.querySelector(".a020-destellos");

    const flash =
        contenedor.querySelector(".a020-flash");

    /*
    ============================================================
    1. SE ENCIENDE EL ESCENARIO
    ============================================================
    */

    await luz.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.35)"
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
    2. APARECE EL 5
    ============================================================
    */

    await cuenta.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(1.5)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(.9)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 650,
            easing: "cubic-bezier(.16,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    3. CUENTA REGRESIVA
    ============================================================
    */

    const numeros = ["5", "4", "3", "2", "1"];

    for (const numero of numeros) {

        numeroCuenta.textContent = numero;

        await numeroCuenta.animate(
            [
                {
                    opacity: .3,
                    transform: "scale(1.45)"
                },
                {
                    opacity: 1,
                    transform: "scale(.92)"
                },
                {
                    opacity: 1,
                    transform: "scale(1)"
                }
            ],
            {
                duration: 620,
                easing: "cubic-bezier(.15,.9,.2,1)",
                fill: "forwards"
            }
        ).finished;

        await new Promise(
            resolve => setTimeout(resolve, 180)
        );
    }

    /*
    ============================================================
    4. EL CERO
    ============================================================
    */

    numeroCuenta.textContent = "0";

    await numeroCuenta.animate(
        [
            {
                opacity: .5,
                transform: "scale(1.5)"
            },
            {
                opacity: 1,
                transform: "scale(1)"
            },
            {
                opacity: 1,
                transform: "scale(1.12)"
            }
        ],
        {
            duration: 650,
            easing: "cubic-bezier(.15,.9,.2,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    5. ANILLO SE CARGA
    ============================================================
    */

    await anillo.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.55) rotate(0deg)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1.05) rotate(180deg)"
            },
            {
                opacity: .8,
                transform:
                    "translate(-50%,-50%) scale(1) rotate(360deg)"
            }
        ],
        {
            duration: 850,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    6. ¡CERO! EXPLOTA
    ============================================================
    */

    await Promise.all([
        numeroCuenta.animate(
            [
                {
                    opacity: 1,
                    transform: "scale(1.12)"
                },
                {
                    opacity: 1,
                    transform: "scale(1.7)"
                },
                {
                    opacity: 0,
                    transform: "scale(2.5)"
                }
            ],
            {
                duration: 520,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished,

        anillo.animate(
            [
                {
                    opacity: .8,
                    transform:
                        "translate(-50%,-50%) scale(1) rotate(360deg)"
                },
                {
                    opacity: .65,
                    transform:
                        "translate(-50%,-50%) scale(1.8) rotate(500deg)"
                },
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(3.2) rotate(650deg)"
                }
            ],
            {
                duration: 650,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished,

        onda.animate(
            [
                {
                    opacity: .9,
                    transform:
                        "translate(-50%,-50%) scale(.2)"
                },
                {
                    opacity: .65,
                    transform:
                        "translate(-50%,-50%) scale(8)"
                },
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(13)"
                }
            ],
            {
                duration: 700,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished,

        flash.animate(
            [
                { opacity: 0 },
                { opacity: .72 },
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
    7. PARTÍCULAS DEL CERO
    ============================================================
    */

    const destellos = [];

    for (let i = 0; i < 28; i++) {

        const d =
            document.createElement("span");

        d.className =
            "a020-destello";

        destellosContenedor.appendChild(d);

        destellos.push(d);
    }

    await Promise.all(
        destellos.map((d, i) => {

            const angulo =
                i * 12.857;

            const distancia =
                170 + (i % 7) * 65;

            const x =
                Math.cos(
                    angulo * Math.PI / 180
                ) * distancia;

            const y =
                Math.sin(
                    angulo * Math.PI / 180
                ) * distancia;

            return d.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            "translate(-50%,-50%) scale(.2)"
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(
                                calc(-50% + ${x * .45}px),
                                calc(-50% + ${y * .45}px)
                             )
                             scale(1.5)`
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
                        800 + (i % 5) * 60,
                    delay:
                        i * 12,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    8. JORNADA SALE DEL CERO
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.18) rotate(-180deg)"
            },
            {
                opacity: .8,
                transform:
                    "translate(-50%,-50%) scale(.72) rotate(-60deg)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1.08) rotate(8deg)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1) rotate(0deg)"
            }
        ],
        {
            duration: 1250,
            easing: "cubic-bezier(.14,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    await new Promise(
        resolve => setTimeout(resolve, 1050)
    );

    /*
    ============================================================
    9. SALIDA
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1) rotate(0deg)"
            },
            {
                opacity: .8,
                transform:
                    "translate(-50%,-50%) scale(1.04) rotate(-3deg)"
            },
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(1.12) rotate(-7deg)"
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
