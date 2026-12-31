export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A033 — PINCEL PINTANDO EL NÚMERO 🎨
    Un lienzo oscuro aparece vacío.
    Un pincel entra en escena y deja trazos de pintura.
    Los trazos se cruzan hasta construir visualmente
    el número de la jornada.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a033-contenedor">

            <div class="a033-lienzo">
                <div class="a033-textura"></div>
                <div class="a033-trazo trazo-1"></div>
                <div class="a033-trazo trazo-2"></div>
                <div class="a033-trazo trazo-3"></div>
                <div class="a033-trazo trazo-4"></div>
                <div class="a033-pintura-numero">${numeroJornada}</div>
            </div>

            <div class="a033-pincel">
                <div class="a033-mango"></div>
                <div class="a033-metal"></div>
                <div class="a033-cerdas"></div>
            </div>

            <div class="a033-presentacion">
                <div class="a033-titulo">JORNADA</div>
                <div class="a033-numero">${numeroJornada}</div>
                <div class="a033-subtitulo">Liga MX</div>
            </div>

            <div class="a033-salpicaduras"></div>
            <div class="a033-flash"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a033-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background:
                radial-gradient(
                    ellipse at 50% 50%,
                    #20252b 0%,
                    #0b0d10 52%,
                    #020304 100%
                );
            font-family: Arial, sans-serif;
            pointer-events: none;
        }

        .a033-lienzo {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 72%;
            height: 68%;
            transform:
                translate(-50%,-50%)
                rotate(-1deg);
            border-radius: 8px;
            overflow: hidden;
            background:
                linear-gradient(
                    135deg,
                    #17191c,
                    #25282c 45%,
                    #111316
                );
            box-shadow:
                0 25px 70px rgba(0,0,0,.75),
                inset 0 0 60px rgba(0,0,0,.55);
            opacity: 0;
        }

        .a033-textura {
            position: absolute;
            inset: 0;
            opacity: .18;
            background-image:
                repeating-linear-gradient(
                    0deg,
                    transparent 0 5px,
                    rgba(255,255,255,.08) 6px,
                    transparent 7px 12px
                );
        }

        .a033-trazo {
            position: absolute;
            height: 38px;
            border-radius: 50px;
            background:
                linear-gradient(
                    90deg,
                    #6f470c,
                    #d9a934 25%,
                    #fff0a0 48%,
                    #d29b25 72%,
                    #71490d
                );
            box-shadow:
                0 0 14px rgba(255,206,67,.35);
            opacity: 0;
        }

        .a033-trazo.trazo-1 {
            width: 62%;
            left: 19%;
            top: 24%;
            transform: rotate(-8deg);
        }

        .a033-trazo.trazo-2 {
            width: 55%;
            left: 22%;
            top: 44%;
            transform: rotate(7deg);
        }

        .a033-trazo.trazo-3 {
            width: 62%;
            left: 19%;
            top: 65%;
            transform: rotate(-5deg);
        }

        .a033-trazo.trazo-4 {
            width: 34%;
            left: 33%;
            top: 39%;
            transform: rotate(90deg);
        }

        .a033-pintura-numero {
            position: absolute;
            left: 50%;
            top: 50%;
            transform:
                translate(-50%,-50%)
                scale(.2);
            font-size: 280px;
            line-height: .8;
            font-weight: 900;
            color: #e0ad36;
            opacity: 0;
            text-shadow:
                0 5px 0 #754c0e,
                0 0 18px rgba(255,222,117,.45);
            -webkit-text-stroke: 3px #fff0a0;
        }

        .a033-pincel {
            position: absolute;
            left: -18%;
            top: 18%;
            width: 330px;
            height: 100px;
            transform:
                rotate(-22deg)
                scale(.8);
            opacity: 0;
            z-index: 25;
        }

        .a033-mango {
            position: absolute;
            right: 0;
            top: 23px;
            width: 205px;
            height: 34px;
            border-radius: 18px 10px 10px 18px;
            background:
                linear-gradient(
                    to bottom,
                    #d8b06a,
                    #7a4d17 50%,
                    #43290c
                );
            box-shadow:
                0 5px 10px rgba(0,0,0,.55);
        }

        .a033-metal {
            position: absolute;
            left: 78px;
            top: 22px;
            width: 75px;
            height: 38px;
            border-radius: 5px;
            background:
                linear-gradient(
                    to bottom,
                    #d8d8d8,
                    #777,
                    #363636
                );
        }

        .a033-cerdas {
            position: absolute;
            left: 0;
            top: 8px;
            width: 100px;
            height: 66px;
            border-radius: 55% 15% 15% 55%;
            background:
                linear-gradient(
                    90deg,
                    #f5e5a5,
                    #d3a52e 50%,
                    #78510f
                );
            box-shadow:
                inset 7px 0 8px rgba(255,255,255,.3);
        }

        .a033-presentacion {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 100%;
            text-align: center;
            transform:
                translate(-50%,-50%)
                scale(.12);
            opacity: 0;
            z-index: 50;
            color: #fff8df;
            text-shadow:
                0 5px 12px rgba(0,0,0,.95),
                0 0 18px rgba(255,214,86,.7);
        }

        .a033-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a033-numero {
            margin-top: 8px;
            font-size: 300px;
            font-weight: 900;
            line-height: .82;
            color: #fff2ae;
            text-shadow:
                0 6px 0 #815b18,
                0 10px 22px rgba(0,0,0,.95),
                0 0 18px #ffe88b,
                0 0 40px rgba(255,195,47,.65);
        }

        .a033-subtitulo {
            margin-top: 24px;
            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;
            color: #ffd54f;
            text-shadow:
                0 0 9px rgba(255,213,79,.8);
        }

        .a033-salpicadura {
            position: absolute;
            width: var(--tam);
            height: var(--tam);
            left: 50%;
            top: 50%;
            margin-left: calc(var(--tam) / -2);
            margin-top: calc(var(--tam) / -2);
            border-radius: 50%;
            background: var(--c);
            box-shadow: 0 0 8px rgba(255,255,255,.3);
            opacity: 0;
            z-index: 35;
        }

        .a033-flash {
            position: absolute;
            inset: 0;
            background: #fff8d9;
            opacity: 0;
            z-index: 60;
        }
    `;

    contenedor.appendChild(estilo);

    const lienzo = contenedor.querySelector(".a033-lienzo");
    const pincel = contenedor.querySelector(".a033-pincel");
    const trazos = [...contenedor.querySelectorAll(".a033-trazo")];
    const pinturaNumero = contenedor.querySelector(".a033-pintura-numero");
    const presentacion = contenedor.querySelector(".a033-presentacion");
    const salpicadurasContenedor = contenedor.querySelector(".a033-salpicaduras");
    const flash = contenedor.querySelector(".a033-flash");

    /*
    ============================================================
    1. APARECE EL LIENZO
    ============================================================
    */

    await lienzo.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) rotate(-1deg) scale(.92)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) rotate(-1deg) scale(1)"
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
    2. EL PINCEL ENTRA
    ============================================================
    */

    await pincel.animate(
        [
            {
                opacity: 0,
                left: "-20%",
                transform: "rotate(-22deg) scale(.8)"
            },
            {
                opacity: 1,
                left: "17%",
                transform: "rotate(-22deg) scale(1)"
            }
        ],
        {
            duration: 900,
            easing: "cubic-bezier(.15,.8,.2,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    3. EL PINCEL PINTA LOS TRAZOS
    ============================================================
    */

    for (let i = 0; i < trazos.length; i++) {

        const trazo = trazos[i];

        await trazo.animate(
            [
                {
                    opacity: 0,
                    clipPath: "inset(0 100% 0 0)"
                },
                {
                    opacity: .95,
                    clipPath: "inset(0 0 0 0)"
                }
            ],
            {
                duration: 650,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished;

        await pincel.animate(
            [
                {
                    transform:
                        `rotate(${[-22,22,-12,15][i]}deg)
                         translateX(0)`
                },
                {
                    transform:
                        `rotate(${[-22,22,-12,15][i]}deg)
                         translateX(80px)`
                }
            ],
            {
                duration: 350,
                easing: "ease-in-out",
                fill: "forwards"
            }
        ).finished;
    }

    /*
    ============================================================
    4. LA PINTURA SE CONCENTRA Y REVELA EL NÚMERO
    ============================================================
    */

    await pinturaNumero.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.2)"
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
            easing: "cubic-bezier(.12,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    5. SALPICADURAS DE PINTURA
    ============================================================
    */

    const colores = [
        "#d9a934",
        "#f1cf69",
        "#fff0a0",
        "#9d6b17"
    ];

    const salpicaduras = [];

    for (let i = 0; i < 28; i++) {

        const s = document.createElement("span");
        s.className = "a033-salpicadura";

        const tam = 3 + (i % 5);

        s.style.setProperty("--tam", `${tam}px`);
        s.style.setProperty("--c", colores[i % colores.length]);

        salpicadurasContenedor.appendChild(s);
        salpicaduras.push(s);
    }

    await Promise.all(
        salpicaduras.map((s, i) => {

            const angulo = i * 13.2;
            const distancia = 170 + (i % 7) * 45;

            const x =
                Math.cos(angulo * Math.PI / 180) * distancia;

            const y =
                Math.sin(angulo * Math.PI / 180) * distancia * .65;

            return s.animate(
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
                                calc(-50% + ${x * .3}px),
                                calc(-50% + ${y * .3}px)
                             ) scale(1.4)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(
                                calc(-50% + ${x}px),
                                calc(-50% + ${y}px)
                             ) scale(.1)`
                    }
                ],
                {
                    duration: 700 + (i % 5) * 65,
                    delay: i * 15,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    6. TRANSICIÓN A LA PRESENTACIÓN FINAL
    ============================================================
    */

    await flash.animate(
        [
            { opacity: 0 },
            { opacity: .18 },
            { opacity: 0 }
        ],
        {
            duration: 400,
            fill: "forwards"
        }
    ).finished;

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
            duration: 1150,
            easing: "cubic-bezier(.14,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    await new Promise(
        resolve => setTimeout(resolve, 1100)
    );

    /*
    ============================================================
    7. SALIDA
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
