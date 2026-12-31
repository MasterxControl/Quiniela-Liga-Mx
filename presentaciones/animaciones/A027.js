export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A027 — ÓRBITA DE PLANETAS 🌌🪐🌍
    Un sistema solar aparece en el espacio.
    Los planetas recorren sus órbitas.
    La cámara se acerca a la Tierra.
    La Tierra ocupa la pantalla y desde su superficie
    emerge la presentación de JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a027-contenedor">

            <div class="a027-estrellas"></div>

            <div class="a027-nebulosa"></div>

            <div class="a027-sistema">

                <div class="a027-orbita o1"></div>
                <div class="a027-orbita o2"></div>
                <div class="a027-orbita o3"></div>

                <div class="a027-sol"></div>

                <div class="a027-planeta planeta-1"></div>
                <div class="a027-planeta planeta-2"></div>
                <div class="a027-planeta planeta-3"></div>

                <div class="a027-tierra">
                    <div class="a027-tierra-nubes"></div>
                </div>

                <div class="a027-brillo-tierra"></div>

            </div>

            <div class="a027-presentacion">
                <div class="a027-titulo">JORNADA</div>
                <div class="a027-numero">${numeroJornada}</div>
                <div class="a027-subtitulo">Liga MX</div>
            </div>

            <div class="a027-destellos"></div>

            <div class="a027-flash"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a027-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            box-sizing: border-box;
            pointer-events: none;

            background:
                radial-gradient(
                    ellipse at 50% 50%,
                    #101a31 0%,
                    #050a17 45%,
                    #01030a 80%,
                    #000 100%
                );

            font-family: Arial, sans-serif;
            perspective: 1200px;
        }

        .a027-estrellas {
            position: absolute;
            inset: 0;

            background-image:
                radial-gradient(circle, rgba(255,255,255,.85) 0 1px, transparent 1.5px),
                radial-gradient(circle, rgba(177,214,255,.7) 0 1px, transparent 1.5px),
                radial-gradient(circle, rgba(255,255,255,.55) 0 1px, transparent 1.5px);

            background-size:
                73px 91px,
                121px 113px,
                167px 151px;

            background-position:
                11px 7px,
                43px 27px,
                79px 51px;

            opacity: 0;
        }

        .a027-nebulosa {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 850px;
            height: 600px;

            transform:
                translate(-50%,-50%)
                scale(.5);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(61,108,188,.16),
                    rgba(56,79,150,.05) 45%,
                    transparent 72%
                );

            filter: blur(28px);

            opacity: 0;
        }

        .a027-sistema {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 620px;
            height: 620px;

            transform:
                translate(-50%,-50%)
                scale(.48)
                rotateX(57deg);

            transform-style: preserve-3d;

            opacity: 0;

            z-index: 15;
        }

        .a027-orbita {
            position: absolute;

            left: 50%;
            top: 50%;

            border-radius: 50%;

            transform:
                translate(-50%,-50%);

            border:
                2px solid rgba(120,174,240,.18);

            box-shadow:
                0 0 8px rgba(92,154,230,.08);

            transform-style: preserve-3d;
        }

        .a027-orbita.o1 {
            width: 210px;
            height: 210px;
        }

        .a027-orbita.o2 {
            width: 380px;
            height: 380px;
        }

        .a027-orbita.o3 {
            width: 570px;
            height: 570px;
        }

        .a027-sol {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 105px;
            height: 105px;

            transform:
                translate(-50%,-50%)
                rotateX(-57deg);

            border-radius: 50%;

            background:
                radial-gradient(
                    circle at 34% 30%,
                    #fff7bd 0%,
                    #ffc84a 35%,
                    #ed7d19 68%,
                    #8d3410 100%
                );

            box-shadow:
                0 0 20px #ffb62f,
                0 0 50px rgba(255,150,28,.7),
                0 0 100px rgba(255,119,16,.35);
        }

        .a027-planeta {
            position: absolute;

            border-radius: 50%;

            transform:
                rotateX(-57deg);

            box-shadow:
                inset -8px -7px 12px rgba(0,0,0,.55),
                0 5px 15px rgba(0,0,0,.45);
        }

        .a027-planeta.planeta-1 {
            left: 28%;
            top: 34%;

            width: 28px;
            height: 28px;

            background:
                radial-gradient(
                    circle at 30% 28%,
                    #e4c6a0,
                    #9c6d45 55%,
                    #4a3020
                );
        }

        .a027-planeta.planeta-2 {
            left: 75%;
            top: 27%;

            width: 52px;
            height: 52px;

            background:
                radial-gradient(
                    circle at 32% 28%,
                    #f1c986,
                    #ba7735 55%,
                    #59341e
                );
        }

        .a027-planeta.planeta-3 {
            left: 83%;
            top: 67%;

            width: 78px;
            height: 78px;

            background:
                radial-gradient(
                    circle at 32% 30%,
                    #e2d5b5,
                    #8b7d68 48%,
                    #433b34 100%
                );
        }

        .a027-tierra {
            position: absolute;

            left: 50%;
            top: 17%;

            width: 92px;
            height: 92px;

            transform:
                translate(-50%,-50%)
                rotateX(-57deg);

            border-radius: 50%;

            background:
                radial-gradient(
                    circle at 31% 28%,
                    #8ee6ff 0%,
                    #247ec4 38%,
                    #145183 67%,
                    #071e38 100%
                );

            box-shadow:
                inset -13px -10px 20px rgba(0,0,0,.6),
                0 0 18px rgba(65,177,255,.7),
                0 0 45px rgba(38,130,220,.45);

            overflow: hidden;

            z-index: 30;
        }

        .a027-tierra::before,
        .a027-tierra::after {
            content: "";

            position: absolute;

            background:
                #4fa45e;

            filter: blur(2px);

            opacity: .8;
        }

        .a027-tierra::before {
            width: 48px;
            height: 22px;

            left: 11px;
            top: 24px;

            border-radius: 55% 45% 50% 40%;
            transform: rotate(-16deg);
        }

        .a027-tierra::after {
            width: 37px;
            height: 20px;

            right: 9px;
            bottom: 18px;

            border-radius: 45% 60% 40% 55%;
            transform: rotate(25deg);
        }

        .a027-tierra-nubes {
            position: absolute;
            inset: 0;

            background:
                linear-gradient(
                    160deg,
                    transparent 20%,
                    rgba(255,255,255,.5) 31%,
                    transparent 40%,
                    transparent 56%,
                    rgba(255,255,255,.3) 64%,
                    transparent 72%
                );

            opacity: .6;
        }

        .a027-brillo-tierra {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 260px;
            height: 260px;

            transform:
                translate(-50%,-50%)
                scale(.3)
                rotateX(-57deg);

            border-radius: 50%;

            background:
                radial-gradient(
                    circle,
                    rgba(70,190,255,.3),
                    transparent 68%
                );

            filter: blur(15px);

            opacity: 0;

            z-index: 25;
        }

        .a027-presentacion {
            position: absolute;

            left: 50%;
            top: 52%;

            width: 100%;

            text-align: center;

            transform:
                translate(-50%,-50%)
                scale(.18);

            opacity: 0;

            z-index: 50;

            color: #f3fbff;

            text-shadow:
                0 4px 10px rgba(0,0,0,.95),
                0 0 24px rgba(84,191,255,.6);
        }

        .a027-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a027-numero {
            margin-top: 8px;

            font-size: 300px;
            font-weight: 900;
            line-height: .82;

            color: #f1faff;

            text-shadow:
                0 6px 0 #42697c,
                0 10px 22px rgba(0,0,0,.95),
                0 0 18px #5ecbff,
                0 0 42px rgba(58,169,245,.65);
        }

        .a027-subtitulo {
            margin-top: 24px;

            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;

            color: #ffd54f;

            text-shadow:
                0 0 9px rgba(255,213,79,.75);
        }

        .a027-destello {
            position: absolute;

            left: 50%;
            top: 52%;

            width: 7px;
            height: 7px;

            border-radius: 50%;

            background: #e9fbff;

            box-shadow:
                0 0 8px #fff,
                0 0 20px #5bcaff,
                0 0 35px rgba(44,153,230,.8);

            opacity: 0;

            z-index: 55;
        }

        .a027-flash {
            position: absolute;
            inset: 0;

            background: #eafaff;

            opacity: 0;

            z-index: 60;
        }
    `;

    contenedor.appendChild(estilo);

    const estrellas =
        contenedor.querySelector(".a027-estrellas");

    const nebulosa =
        contenedor.querySelector(".a027-nebulosa");

    const sistema =
        contenedor.querySelector(".a027-sistema");

    const tierra =
        contenedor.querySelector(".a027-tierra");

    const brilloTierra =
        contenedor.querySelector(".a027-brillo-tierra");

    const presentacion =
        contenedor.querySelector(".a027-presentacion");

    const flash =
        contenedor.querySelector(".a027-flash");

    const destellosContenedor =
        contenedor.querySelector(".a027-destellos");

    /*
    ============================================================
    1. ESPACIO PROFUNDO
    ============================================================
    */

    await Promise.all([
        estrellas.animate(
            [
                { opacity: 0 },
                { opacity: .9 }
            ],
            {
                duration: 1000,
                fill: "forwards"
            }
        ).finished,

        nebulosa.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(.5)"
                },
                {
                    opacity: .75,
                    transform:
                        "translate(-50%,-50%) scale(1)"
                }
            ],
            {
                duration: 1200,
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    2. APARECE EL SISTEMA SOLAR
    ============================================================
    */

    await sistema.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.15) rotateX(57deg)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(.52) rotateX(57deg)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(.48) rotateX(57deg)"
            }
        ],
        {
            duration: 1300,
            easing: "cubic-bezier(.14,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    3. LOS PLANETAS VIAJAN POR SUS ÓRBITAS
    ============================================================
    */

    const planetas =
        [...contenedor.querySelectorAll(".a027-planeta")];

    await Promise.all(
        planetas.map((planeta, i) => {

            const vueltas =
                360 + i * 110;

            return planeta.animate(
                [
                    {
                        transform:
                            "rotateX(-57deg) rotateZ(0deg)"
                    },
                    {
                        transform:
                            `rotateX(-57deg) rotateZ(${vueltas}deg)`
                    }
                ],
                {
                    duration:
                        1800 + i * 250,
                    easing: "linear",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    4. EL SISTEMA SE ACERCA A LA TIERRA
    ============================================================
    */

    await sistema.animate(
        [
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(.48) rotateX(57deg)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(.72) rotateX(57deg)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1.05) rotateX(57deg)"
            }
        ],
        {
            duration: 1500,
            easing: "cubic-bezier(.15,.8,.2,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    5. LA TIERRA SE CONVIERTE EN PROTAGONISTA
    ============================================================
    */

    await Promise.all([
        tierra.animate(
            [
                {
                    transform:
                        "translate(-50%,-50%) rotateX(-57deg) scale(1)"
                },
                {
                    transform:
                        "translate(-50%,-50%) rotateX(-57deg) scale(2.2)"
                },
                {
                    transform:
                        "translate(-50%,-50%) rotateX(-57deg) scale(4.5)"
                }
            ],
            {
                duration: 1700,
                easing: "cubic-bezier(.16,.82,.18,1)",
                fill: "forwards"
            }
        ).finished,

        brilloTierra.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(.3)"
                },
                {
                    opacity: .8,
                    transform:
                        "translate(-50%,-50%) scale(1.3)"
                },
                {
                    opacity: .95,
                    transform:
                        "translate(-50%,-50%) scale(2.2)"
                }
            ],
            {
                duration: 1500,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    6. LA TIERRA LLENA LA PANTALLA Y SE ABRE
    ============================================================
    */

    await sistema.animate(
        [
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1.05) rotateX(57deg)"
            },
            {
                opacity: .55,
                transform:
                    "translate(-50%,-50%) scale(2.5) rotateX(57deg)"
            },
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(5) rotateX(57deg)"
            }
        ],
        {
            duration: 1300,
            easing: "ease-in",
            fill: "forwards"
        }
    ).finished;

    await flash.animate(
        [
            { opacity: 0 },
            { opacity: .45 },
            { opacity: 0 }
        ],
        {
            duration: 600,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    7. JORNADA SALE DE LA TIERRA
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
            duration: 1250,
            easing: "cubic-bezier(.14,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    8. DESTELLOS
    ============================================================
    */

    const destellos = [];

    for (let i = 0; i < 24; i++) {

        const d =
            document.createElement("span");

        d.className =
            "a027-destello";

        destellosContenedor.appendChild(d);

        destellos.push(d);
    }

    await Promise.all(
        destellos.map((d, i) => {

            const angulo =
                i * 15;

            const distancia =
                220 + (i % 5) * 60;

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
                            "translate(-50%,-50%) scale(.15)"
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
                             scale(.15)`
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
        resolve => setTimeout(resolve, 1100)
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
