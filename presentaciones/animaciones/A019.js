export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A019 — RELOJ AVANZANDO ⏱️
    Un reloj mecánico marca el paso del tiempo.
    Las manecillas avanzan, los engranes giran y al llegar
    a la hora final, el reloj revela JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a019-contenedor">

            <div class="a019-luz"></div>

            <div class="a019-reloj">

                <div class="a019-borde"></div>

                <div class="a019-marca m12"></div>
                <div class="a019-marca m3"></div>
                <div class="a019-marca m6"></div>
                <div class="a019-marca m9"></div>

                <div class="a019-marca m1"></div>
                <div class="a019-marca m2"></div>
                <div class="a019-marca m4"></div>
                <div class="a019-marca m5"></div>
                <div class="a019-marca m7"></div>
                <div class="a019-marca m8"></div>
                <div class="a019-marca m10"></div>
                <div class="a019-marca m11"></div>

                <div class="a019-manecilla a019-hora"></div>
                <div class="a019-manecilla a019-minuto"></div>
                <div class="a019-segundero"></div>
                <div class="a019-centro"></div>

            </div>

            <div class="a019-engran e1"></div>
            <div class="a019-engran e2"></div>
            <div class="a019-engran e3"></div>

            <div class="a019-tiempo">00:00</div>

            <div class="a019-presentacion">
                <div class="a019-titulo">JORNADA</div>
                <div class="a019-numero">${numeroJornada}</div>
                <div class="a019-subtitulo">Liga MX</div>
            </div>

            <div class="a019-destellos"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a019-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            box-sizing: border-box;
            pointer-events: none;
            font-family: Arial, sans-serif;

            background:
                radial-gradient(
                    circle at 50% 48%,
                    #302b24 0%,
                    #1a1714 40%,
                    #080706 78%,
                    #020202 100%
                );
        }

        .a019-luz {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 650px;
            height: 470px;

            transform:
                translate(-50%, -50%)
                scale(.5);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(232,190,105,.20),
                    rgba(161,112,42,.06) 48%,
                    transparent 73%
                );

            filter: blur(20px);
            opacity: 0;
        }

        .a019-reloj {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 390px;
            height: 390px;

            transform:
                translate(-50%, -50%)
                scale(.72);

            border-radius: 50%;

            background:
                radial-gradient(
                    circle at 35% 28%,
                    #f5e5bc 0%,
                    #c8ad76 42%,
                    #796344 74%,
                    #382c1d 100%
                );

            border: 12px solid #9a7139;

            box-shadow:
                inset 0 0 0 7px #4b351d,
                inset 0 0 0 11px #c79b53,
                0 18px 30px rgba(0,0,0,.8),
                0 0 35px rgba(221,175,83,.15);

            z-index: 15;
        }

        .a019-borde {
            position: absolute;
            inset: 25px;

            border-radius: 50%;

            border: 2px solid rgba(88,61,30,.75);
        }

        .a019-marca {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 5px;
            height: 18px;

            transform-origin: 50% 170px;

            margin-left: -2.5px;
            margin-top: -9px;

            border-radius: 4px;

            background: #4a351f;
        }

        .m12 { transform: rotate(0deg) translateY(-170px); }
        .m1  { transform: rotate(30deg) translateY(-170px); }
        .m2  { transform: rotate(60deg) translateY(-170px); }
        .m3  { transform: rotate(90deg) translateY(-170px); }
        .m4  { transform: rotate(120deg) translateY(-170px); }
        .m5  { transform: rotate(150deg) translateY(-170px); }
        .m6  { transform: rotate(180deg) translateY(-170px); }
        .m7  { transform: rotate(210deg) translateY(-170px); }
        .m8  { transform: rotate(240deg) translateY(-170px); }
        .m9  { transform: rotate(270deg) translateY(-170px); }
        .m10 { transform: rotate(300deg) translateY(-170px); }
        .m11 { transform: rotate(330deg) translateY(-170px); }

        .a019-manecilla {
            position: absolute;

            left: 50%;
            top: 50%;

            transform-origin: 50% 100%;

            border-radius: 5px;

            background:
                linear-gradient(
                    to right,
                    #3b2918,
                    #8d6737,
                    #352516
                );

            box-shadow:
                0 3px 6px rgba(0,0,0,.5);

            z-index: 8;
        }

        .a019-hora {
            width: 10px;
            height: 100px;

            margin-left: -5px;
            margin-top: -100px;

            transform:
                rotate(0deg);
        }

        .a019-minuto {
            width: 7px;
            height: 142px;

            margin-left: -3.5px;
            margin-top: -142px;

            transform:
                rotate(0deg);
        }

        .a019-segundero {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 3px;
            height: 155px;

            margin-left: -1.5px;
            margin-top: -155px;

            transform-origin: 50% 100%;
            transform: rotate(0deg);

            background: #a33f27;

            z-index: 10;
        }

        .a019-centro {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 18px;
            height: 18px;

            transform:
                translate(-50%, -50%);

            border-radius: 50%;

            background:
                radial-gradient(
                    circle at 35% 30%,
                    #e8c77c,
                    #815d2c 65%,
                    #332313
                );

            border: 3px solid #392817;

            z-index: 12;
        }

        .a019-engran {
            position: absolute;

            border-radius: 50%;

            background:
                repeating-conic-gradient(
                    from 0deg,
                    #8c8c8c 0deg 8deg,
                    #454545 8deg 15deg
                );

            border: 4px solid #666;

            box-shadow:
                inset 0 0 0 7px #292929,
                inset 0 0 0 12px #151515,
                0 7px 15px rgba(0,0,0,.7);

            opacity: 0;

            z-index: 8;
        }

        .a019-engran::after {
            content: "";

            position: absolute;
            left: 50%;
            top: 50%;

            width: 28%;
            height: 28%;

            transform:
                translate(-50%, -50%);

            border-radius: 50%;

            background: #555;

            border: 4px solid #222;
        }

        .a019-e1 {
            width: 110px;
            height: 110px;

            left: calc(50% - 255px);
            top: calc(50% + 110px);
        }

        .a019-e2 {
            width: 85px;
            height: 85px;

            left: calc(50% + 175px);
            top: calc(50% - 150px);
        }

        .a019-e3 {
            width: 65px;
            height: 65px;

            left: calc(50% + 210px);
            top: calc(50% + 115px);
        }

        .a019-tiempo {
            position: absolute;

            left: 50%;
            top: calc(50% + 245px);

            transform:
                translateX(-50%);

            font-size: 22px;
            font-weight: 900;
            letter-spacing: 5px;

            color: #e3c681;

            text-shadow:
                0 0 10px rgba(224,180,91,.4);

            opacity: 0;
            z-index: 20;
        }

        .a019-presentacion {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 100%;

            text-align: center;

            transform:
                translate(-50%, -50%)
                scale(.55);

            opacity: 0;

            z-index: 35;

            color: #f4f4f4;

            text-shadow:
                0 4px 10px rgba(0,0,0,.95),
                0 0 25px rgba(219,178,92,.52);
        }

        .a019-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a019-numero {
            margin-top: 8px;

            font-size: 300px;
            font-weight: 900;
            line-height: .82;

            color: #dfdfdf;

            text-shadow:
                0 6px 0 #555,
                0 10px 22px rgba(0,0,0,.9),
                0 0 30px rgba(220,182,103,.4);
        }

        .a019-subtitulo {
            margin-top: 24px;

            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;

            color: #ffd54f;

            text-shadow:
                0 0 9px rgba(255,213,79,.65);
        }

        .a019-destello {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 7px;
            height: 7px;

            border-radius: 50%;

            background: #fff3c7;

            box-shadow:
                0 0 8px #fff3c7,
                0 0 18px #dcae56;

            opacity: 0;

            z-index: 45;
        }
    `;

    contenedor.appendChild(estilo);

    const luz =
        contenedor.querySelector(".a019-luz");

    const reloj =
        contenedor.querySelector(".a019-reloj");

    const hora =
        contenedor.querySelector(".a019-hora");

    const minuto =
        contenedor.querySelector(".a019-minuto");

    const segundo =
        contenedor.querySelector(".a019-segundero");

    const engranes =
        [...contenedor.querySelectorAll(".a019-engran")];

    const tiempo =
        contenedor.querySelector(".a019-tiempo");

    const presentacion =
        contenedor.querySelector(".a019-presentacion");

    const destellosContenedor =
        contenedor.querySelector(".a019-destellos");

    /*
    ============================================================
    1. APARECE EL RELOJ
    ============================================================
    */

    await luz.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.45)"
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

    await reloj.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.55) rotate(-12deg)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1.03) rotate(2deg)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(.72) rotate(0deg)"
            }
        ],
        {
            duration: 1000,
            easing: "cubic-bezier(.18,.9,.2,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    2. ENGRANES DEL RELOJ
    ============================================================
    */

    await Promise.all(
        engranes.map((el, i) =>
            el.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            "scale(.4) rotate(-180deg)"
                    },
                    {
                        opacity: 1,
                        transform:
                            "scale(1) rotate(0deg)"
                    }
                ],
                {
                    duration: 650,
                    delay: i * 100,
                    easing: "cubic-bezier(.2,.85,.2,1)",
                    fill: "forwards"
                }
            ).finished
        )
    );

    await tiempo.animate(
        [
            { opacity: 0 },
            { opacity: 1 }
        ],
        {
            duration: 500,
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    3. EL TIEMPO AVANZA
    ============================================================
    */

    tiempo.textContent = "00:00";

    await Promise.all([
        segundo.animate(
            [
                { transform: "rotate(0deg)" },
                { transform: "rotate(1440deg)" }
            ],
            {
                duration: 2400,
                easing: "linear",
                fill: "forwards"
            }
        ).finished,

        minuto.animate(
            [
                { transform: "rotate(0deg)" },
                { transform: "rotate(120deg)" }
            ],
            {
                duration: 2400,
                easing: "ease-in-out",
                fill: "forwards"
            }
        ).finished,

        hora.animate(
            [
                { transform: "rotate(0deg)" },
                { transform: "rotate(35deg)" }
            ],
            {
                duration: 2400,
                easing: "ease-in-out",
                fill: "forwards"
            }
        ).finished,

        engranes[0].animate(
            [
                { transform: "rotate(0deg)" },
                { transform: "rotate(1080deg)" }
            ],
            {
                duration: 2400,
                easing: "linear",
                fill: "forwards"
            }
        ).finished,

        engranes[1].animate(
            [
                { transform: "rotate(0deg)" },
                { transform: "rotate(-1440deg)" }
            ],
            {
                duration: 2400,
                easing: "linear",
                fill: "forwards"
            }
        ).finished,

        engranes[2].animate(
            [
                { transform: "rotate(0deg)" },
                { transform: "rotate(1800deg)" }
            ],
            {
                duration: 2400,
                easing: "linear",
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    El contador avanza visualmente.
    */

    const lecturas = [
        "00:00",
        "00:12",
        "00:24",
        "00:36",
        "00:48",
        "01:00"
    ];

    for (const lectura of lecturas) {

        tiempo.textContent = lectura;

        await new Promise(
            resolve => setTimeout(resolve, 260)
        );
    }

    /*
    ============================================================
    4. EL RELOJ SE ACELERA
    ============================================================
    */

    await Promise.all([
        segundo.animate(
            [
                { transform: "rotate(1440deg)" },
                { transform: "rotate(3600deg)" }
            ],
            {
                duration: 1000,
                easing: "linear",
                fill: "forwards"
            }
        ).finished,

        minuto.animate(
            [
                { transform: "rotate(120deg)" },
                { transform: "rotate(260deg)" }
            ],
            {
                duration: 1000,
                easing: "ease-in",
                fill: "forwards"
            }
        ).finished,

        hora.animate(
            [
                { transform: "rotate(35deg)" },
                { transform: "rotate(80deg)" }
            ],
            {
                duration: 1000,
                easing: "ease-in",
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    5. ¡EL TIEMPO LLEGA!
    ============================================================
    */

    tiempo.textContent = "01:00";

    await reloj.animate(
        [
            {
                transform:
                    "translate(-50%,-50%) scale(.72)"
            },
            {
                transform:
                    "translate(-50%,-50%) scale(.76)"
            },
            {
                transform:
                    "translate(-50%,-50%) scale(.72)"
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
    6. EL RELOJ SE ABRE Y REVELA LA JORNADA
    ============================================================
    */

    await reloj.animate(
        [
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(.72)"
            },
            {
                opacity: .65,
                transform:
                    "translate(-50%,-50%) scale(.9)"
            },
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(1.2)"
            }
        ],
        {
            duration: 850,
            easing: "ease-in",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    7. PRESENTACIÓN SALE DEL CENTRO DEL RELOJ
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.2) rotate(-90deg)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1.08) rotate(7deg)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1) rotate(0deg)"
            }
        ],
        {
            duration: 1150,
            easing: "cubic-bezier(.16,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    8. DESTELLOS
    ============================================================
    */

    const destellos = [];

    for (let i = 0; i < 18; i++) {

        const d =
            document.createElement("span");

        d.className =
            "a019-destello";

        destellosContenedor.appendChild(d);

        destellos.push(d);
    }

    await Promise.all(
        destellos.map((d, i) => {

            const angulo =
                i * 20;

            const distancia =
                220 + (i % 4) * 55;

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
                                calc(-50% + ${x}px),
                                calc(-50% + ${y}px)
                             )
                             scale(1.3)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(
                                calc(-50% + ${x * 1.25}px),
                                calc(-50% + ${y * 1.25}px)
                             )
                             scale(.2)`
                    }
                ],
                {
                    duration:
                        800 + (i % 4) * 70,
                    delay:
                        i * 25,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    await new Promise(
        resolve => setTimeout(resolve, 1000)
    );

    /*
    ============================================================
    9. SALIDA
    ============================================================
    */

    await Promise.all([
        presentacion.animate(
            [
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) scale(1) rotate(0deg)"
                },
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(1.1) rotate(-5deg)"
                }
            ],
            {
                duration: 850,
                easing: "ease-in",
                fill: "forwards"
            }
        ).finished,

        Promise.all(
            engranes.map((el, i) =>
                el.animate(
                    [
                        { opacity: 1 },
                        {
                            opacity: 0,
                            transform:
                                `scale(.35)
                                 rotate(${i % 2 ? -180 : 180}deg)`
                        }
                    ],
                    {
                        duration:
                            700 + i * 70,
                        delay:
                            i * 45,
                        easing: "ease-in",
                        fill: "forwards"
                    }
                ).finished
            )
        )
    ]);

    await new Promise(
        resolve => setTimeout(resolve, 500)
    );
}
