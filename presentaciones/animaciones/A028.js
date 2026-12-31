export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A028 — COMETA ☄️
    Un cometa cruza el espacio desde el fondo.
    Su cola se extiende y atraviesa el cielo.
    Pasa muy cerca de la Tierra sin impactarla.
    Al rodearla, su cola deja un arco luminoso que se
    concentra sobre el planeta y revela JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a028-contenedor">

            <div class="a028-estrellas"></div>
            <div class="a028-nebulosa"></div>

            <div class="a028-tierra">
                <div class="a028-nube n1"></div>
                <div class="a028-nube n2"></div>
                <div class="a028-nube n3"></div>
            </div>

            <div class="a028-halo-tierra"></div>

            <div class="a028-cometa">

                <div class="a028-cola">
                    <i></i><i></i><i></i><i></i><i></i>
                </div>

                <div class="a028-cabeza">
                    <div class="a028-corona"></div>
                </div>

            </div>

            <div class="a028-arco"></div>

            <div class="a028-presentacion">
                <div class="a028-titulo">JORNADA</div>
                <div class="a028-numero">${numeroJornada}</div>
                <div class="a028-subtitulo">Liga MX</div>
            </div>

            <div class="a028-destellos"></div>

            <div class="a028-flash"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a028-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            box-sizing: border-box;
            pointer-events: none;

            background:
                radial-gradient(
                    ellipse at 55% 48%,
                    #13213d 0%,
                    #071126 40%,
                    #020611 75%,
                    #000105 100%
                );

            font-family: Arial, sans-serif;
        }

        .a028-estrellas {
            position: absolute;
            inset: 0;

            background-image:
                radial-gradient(circle, rgba(255,255,255,.9) 0 1px, transparent 1.5px),
                radial-gradient(circle, rgba(178,215,255,.75) 0 1px, transparent 1.5px),
                radial-gradient(circle, rgba(255,255,255,.5) 0 1px, transparent 1.5px);

            background-size:
                67px 83px,
                109px 127px,
                173px 149px;

            background-position:
                13px 9px,
                31px 43px,
                77px 21px;

            opacity: 0;
        }

        .a028-nebulosa {
            position: absolute;

            left: 55%;
            top: 47%;

            width: 850px;
            height: 550px;

            transform:
                translate(-50%,-50%)
                scale(.45);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(67,126,214,.16),
                    rgba(64,92,170,.05) 45%,
                    transparent 72%
                );

            filter: blur(30px);

            opacity: 0;
        }

        .a028-tierra {
            position: absolute;

            left: 63%;
            top: 55%;

            width: 165px;
            height: 165px;

            transform:
                translate(-50%,-50%)
                scale(.72);

            border-radius: 50%;

            background:
                radial-gradient(
                    circle at 31% 27%,
                    #8ce9ff 0%,
                    #2785c9 35%,
                    #155283 65%,
                    #061c35 100%
                );

            box-shadow:
                inset -25px -18px 30px rgba(0,0,0,.62),
                0 0 22px rgba(72,181,255,.65),
                0 0 65px rgba(45,139,230,.42);

            overflow: hidden;

            opacity: 0;

            z-index: 15;
        }

        .a028-tierra::before {
            content: "";

            position: absolute;

            width: 78px;
            height: 42px;

            left: 18px;
            top: 37px;

            border-radius: 55% 40% 50% 35%;

            background: #4d9e5c;

            transform: rotate(-17deg);

            filter: blur(1px);

            opacity: .82;
        }

        .a028-tierra::after {
            content: "";

            position: absolute;

            width: 61px;
            height: 34px;

            right: 13px;
            bottom: 31px;

            border-radius: 42% 58% 38% 55%;

            background: #438e52;

            transform: rotate(21deg);

            filter: blur(1px);

            opacity: .8;
        }

        .a028-nube {
            position: absolute;

            height: 13px;

            border-radius: 20px;

            background:
                rgba(255,255,255,.6);

            filter: blur(3px);

            opacity: .65;
        }

        .a028-nube.n1 {
            width: 75px;
            left: 28px;
            top: 72px;
            transform: rotate(12deg);
        }

        .a028-nube.n2 {
            width: 55px;
            right: 20px;
            top: 47px;
            transform: rotate(-20deg);
        }

        .a028-nube.n3 {
            width: 68px;
            left: 56px;
            bottom: 48px;
            transform: rotate(8deg);
        }

        .a028-halo-tierra {
            position: absolute;

            left: 63%;
            top: 55%;

            width: 290px;
            height: 290px;

            transform:
                translate(-50%,-50%)
                scale(.35);

            border-radius: 50%;

            background:
                radial-gradient(
                    circle,
                    rgba(66,185,255,.28),
                    transparent 68%
                );

            filter: blur(16px);

            opacity: 0;

            z-index: 10;
        }

        .a028-cometa {
            position: absolute;

            left: -25%;
            top: 25%;

            width: 560px;
            height: 160px;

            transform:
                rotate(-17deg)
                scale(.65);

            z-index: 25;

            opacity: 0;
        }

        .a028-cola {
            position: absolute;

            right: 58px;
            top: 50%;

            width: 470px;
            height: 120px;

            transform:
                translateY(-50%);

            border-radius: 100% 10% 10% 100%;

            background:
                linear-gradient(
                    to right,
                    rgba(219,255,255,.9),
                    rgba(105,221,255,.5) 24%,
                    rgba(67,168,255,.16) 62%,
                    transparent
                );

            filter: blur(5px);

            opacity: .75;

            transform-origin: right center;
        }

        .a028-cola::after {
            content: "";

            position: absolute;
            inset: 18px 0 18px 25px;

            background:
                linear-gradient(
                    to right,
                    rgba(255,255,255,.8),
                    rgba(122,232,255,.18),
                    transparent
                );

            filter: blur(9px);

            border-radius: 50%;
        }

        .a028-cola i {
            position: absolute;

            right: 55px;
            top: 50%;

            width: 390px;
            height: 2px;

            transform-origin: right center;

            background:
                linear-gradient(
                    to left,
                    rgba(255,255,255,.9),
                    rgba(104,225,255,.45),
                    transparent
                );

            box-shadow:
                0 0 7px rgba(116,229,255,.8);

            opacity: .7;
        }

        .a028-cola i:nth-child(1) {
            transform: translateY(-30px) rotate(-5deg);
        }

        .a028-cola i:nth-child(2) {
            transform: translateY(-14px) rotate(3deg);
        }

        .a028-cola i:nth-child(3) {
            transform: translateY(0) rotate(-2deg);
        }

        .a028-cola i:nth-child(4) {
            transform: translateY(15px) rotate(4deg);
        }

        .a028-cola i:nth-child(5) {
            transform: translateY(29px) rotate(-4deg);
        }

        .a028-cabeza {
            position: absolute;

            right: 25px;
            top: 50%;

            width: 92px;
            height: 92px;

            transform:
                translateY(-50%);

            border-radius: 50%;

            background:
                radial-gradient(
                    circle at 32% 28%,
                    #ffffff 0%,
                    #bfffff 22%,
                    #6de3ff 48%,
                    #1c83c4 78%,
                    #0b355a 100%
                );

            box-shadow:
                0 0 12px #fff,
                0 0 28px #67e5ff,
                0 0 65px rgba(65,188,255,.9);

            z-index: 5;
        }

        .a028-cabeza::after {
            content: "";

            position: absolute;

            left: 15px;
            top: 13px;

            width: 35px;
            height: 25px;

            border-radius: 50%;

            background: rgba(255,255,255,.7);

            filter: blur(5px);
        }

        .a028-corona {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 155px;
            height: 155px;

            transform:
                translate(-50%,-50%);

            border-radius: 50%;

            background:
                radial-gradient(
                    circle,
                    rgba(137,237,255,.3),
                    transparent 68%
                );

            filter: blur(8px);
        }

        .a028-arco {
            position: absolute;

            left: 63%;
            top: 55%;

            width: 480px;
            height: 290px;

            transform:
                translate(-50%,-50%)
                rotate(-18deg)
                scale(.35);

            border:
                4px solid rgba(110,228,255,.8);

            border-left-color: transparent;
            border-bottom-color: transparent;

            border-radius: 50%;

            box-shadow:
                0 0 10px rgba(92,222,255,.75),
                0 0 28px rgba(52,174,240,.45);

            opacity: 0;

            z-index: 28;
        }

        .a028-presentacion {
            position: absolute;

            left: 50%;
            top: 51%;

            width: 100%;

            text-align: center;

            transform:
                translate(-50%,-50%)
                scale(.18);

            opacity: 0;

            z-index: 50;

            color: #f3fcff;

            text-shadow:
                0 4px 10px rgba(0,0,0,.95),
                0 0 24px rgba(88,211,255,.65);
        }

        .a028-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a028-numero {
            margin-top: 8px;

            font-size: 300px;
            font-weight: 900;
            line-height: .82;

            color: #f1fbff;

            text-shadow:
                0 6px 0 #426b7d,
                0 10px 22px rgba(0,0,0,.95),
                0 0 18px #62d9ff,
                0 0 42px rgba(48,173,239,.7);
        }

        .a028-subtitulo {
            margin-top: 24px;

            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;

            color: #ffd54f;

            text-shadow:
                0 0 9px rgba(255,213,79,.75);
        }

        .a028-destello {
            position: absolute;

            left: 63%;
            top: 55%;

            width: 7px;
            height: 7px;

            border-radius: 50%;

            background: #efffff;

            box-shadow:
                0 0 8px #fff,
                0 0 20px #68e2ff,
                0 0 38px rgba(44,173,240,.9);

            opacity: 0;

            z-index: 55;
        }

        .a028-flash {
            position: absolute;
            inset: 0;

            background: #effcff;

            opacity: 0;

            z-index: 60;
        }
    `;

    contenedor.appendChild(estilo);

    const estrellas =
        contenedor.querySelector(".a028-estrellas");

    const nebulosa =
        contenedor.querySelector(".a028-nebulosa");

    const tierra =
        contenedor.querySelector(".a028-tierra");

    const halo =
        contenedor.querySelector(".a028-halo-tierra");

    const cometa =
        contenedor.querySelector(".a028-cometa");

    const arco =
        contenedor.querySelector(".a028-arco");

    const presentacion =
        contenedor.querySelector(".a028-presentacion");

    const flash =
        contenedor.querySelector(".a028-flash");

    const cola =
        contenedor.querySelector(".a028-cola");

    /*
    ============================================================
    1. ESPACIO
    ============================================================
    */

    await Promise.all([
        estrellas.animate(
            [
                { opacity: 0 },
                { opacity: .9 }
            ],
            {
                duration: 900,
                fill: "forwards"
            }
        ).finished,

        nebulosa.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(.45)"
                },
                {
                    opacity: .75,
                    transform:
                        "translate(-50%,-50%) scale(1)"
                }
            ],
            {
                duration: 1100,
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    2. LA TIERRA APARECE A LA DISTANCIA
    ============================================================
    */

    await Promise.all([
        tierra.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(.25)"
                },
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) scale(.72)"
                }
            ],
            {
                duration: 1000,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished,

        halo.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(.2)"
                },
                {
                    opacity: .7,
                    transform:
                        "translate(-50%,-50%) scale(1)"
                }
            ],
            {
                duration: 1000,
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    3. EL COMETA ENTRA
    ============================================================
    */

    await cometa.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-650px,-100px) rotate(-17deg) scale(.45)"
            },
            {
                opacity: 1,
                transform:
                    "translate(20px,-20px) rotate(-17deg) scale(.72)"
            },
            {
                opacity: 1,
                transform:
                    "translate(210px,35px) rotate(-17deg) scale(.8)"
            }
        ],
        {
            duration: 1900,
            easing: "cubic-bezier(.12,.72,.2,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    4. EL COMETA PASA MUY CERCA
    ============================================================
    */

    await cometa.animate(
        [
            {
                transform:
                    "translate(210px,35px) rotate(-17deg) scale(.8)"
            },
            {
                transform:
                    "translate(310px,115px) rotate(-17deg) scale(.95)"
            },
            {
                transform:
                    "translate(430px,180px) rotate(-17deg) scale(1.05)"
            }
        ],
        {
            duration: 1200,
            easing: "ease-in-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    5. LA COLA RODEA A LA TIERRA
    ============================================================
    */

    await arco.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) rotate(-18deg) scale(.3)"
            },
            {
                opacity: .9,
                transform:
                    "translate(-50%,-50%) rotate(-18deg) scale(1)"
            },
            {
                opacity: .55,
                transform:
                    "translate(-50%,-50%) rotate(-18deg) scale(1.08)"
            }
        ],
        {
            duration: 1000,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    await halo.animate(
        [
            { opacity: .65 },
            { opacity: 1 },
            { opacity: .6 }
        ],
        {
            duration: 850,
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    6. EL COMETA DESAPARECE EN EL ESPACIO
    ============================================================
    */

    await cometa.animate(
        [
            {
                opacity: 1,
                transform:
                    "translate(430px,180px) rotate(-17deg) scale(1.05)"
            },
            {
                opacity: .75,
                transform:
                    "translate(720px,330px) rotate(-17deg) scale(1.15)"
            },
            {
                opacity: 0,
                transform:
                    "translate(1050px,510px) rotate(-17deg) scale(1.3)"
            }
        ],
        {
            duration: 1200,
            easing: "ease-in",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    7. EL ARCO SE CONCENTRA SOBRE LA TIERRA
    ============================================================
    */

    await arco.animate(
        [
            {
                opacity: .6,
                transform:
                    "translate(-50%,-50%) rotate(-18deg) scale(1.08)"
            },
            {
                opacity: .95,
                transform:
                    "translate(-50%,-50%) rotate(-18deg) scale(.72)"
            },
            {
                opacity: .35,
                transform:
                    "translate(-50%,-50%) rotate(-18deg) scale(.35)"
            }
        ],
        {
            duration: 1050,
            easing: "cubic-bezier(.25,.8,.15,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    8. LA TIERRA SE ACERCA
    ============================================================
    */

    await Promise.all([
        tierra.animate(
            [
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) scale(.72)"
                },
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) scale(1.45)"
                },
                {
                    opacity: .35,
                    transform:
                        "translate(-50%,-50%) scale(3.2)"
                }
            ],
            {
                duration: 1250,
                easing: "cubic-bezier(.16,.85,.18,1)",
                fill: "forwards"
            }
        ).finished,

        halo.animate(
            [
                { opacity: .6 },
                { opacity: 1 },
                { opacity: 0 }
            ],
            {
                duration: 1200,
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    9. JORNADA NACE DE LA TIERRA
    ============================================================
    */

    await flash.animate(
        [
            { opacity: 0 },
            { opacity: .35 },
            { opacity: 0 }
        ],
        {
            duration: 500,
            fill: "forwards"
        }
    ).finished;

    await presentacion.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.1)"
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
            duration: 1250,
            easing: "cubic-bezier(.14,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    10. DESTELLOS
    ============================================================
    */

    const destellosContenedor =
        contenedor.querySelector(".a028-destellos");

    const destellos = [];

    for (let i = 0; i < 24; i++) {

        const d =
            document.createElement("span");

        d.className =
            "a028-destello";

        destellosContenedor.appendChild(d);
        destellos.push(d);
    }

    await Promise.all(
        destellos.map((d, i) => {

            const angulo =
                i * 15;

            const distancia =
                210 + (i % 5) * 58;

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
                                calc(-50% + ${x * .4}px),
                                calc(-50% + ${y * .4}px)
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
                             scale(.1)`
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
    11. SALIDA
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
