export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A029 — AURORA 🌌✨
    Un cielo polar oscuro aparece.
    Bandas de luz verde, turquesa y violeta comienzan a bailar.
    La aurora crece desde el horizonte, se mueve como una
    cortina de luz y finalmente se concentra en el centro
    para revelar JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a029-contenedor">

            <div class="a029-estrellas"></div>
            <div class="a029-luna"></div>

            <div class="a029-horizonte">
                <i class="a029-montana m1"></i>
                <i class="a029-montana m2"></i>
                <i class="a029-montana m3"></i>
                <i class="a029-montana m4"></i>
            </div>

            <div class="a029-aurora">
                <div class="a029-cortina c1"></div>
                <div class="a029-cortina c2"></div>
                <div class="a029-cortina c3"></div>
                <div class="a029-cortina c4"></div>
                <div class="a029-cortina c5"></div>
            </div>

            <div class="a029-reflejo"></div>

            <div class="a029-presentacion">
                <div class="a029-titulo">JORNADA</div>
                <div class="a029-numero">${numeroJornada}</div>
                <div class="a029-subtitulo">Liga MX</div>
            </div>

            <div class="a029-particulas"></div>
            <div class="a029-flash"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a029-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            box-sizing: border-box;
            pointer-events: none;

            background:
                linear-gradient(
                    to bottom,
                    #020611 0%,
                    #061322 46%,
                    #0a1a25 72%,
                    #020607 100%
                );

            font-family: Arial, sans-serif;
        }

        .a029-estrellas {
            position: absolute;
            inset: 0;
            opacity: 0;

            background-image:
                radial-gradient(circle, rgba(255,255,255,.9) 0 1px, transparent 1.5px),
                radial-gradient(circle, rgba(180,225,255,.7) 0 1px, transparent 1.5px),
                radial-gradient(circle, rgba(255,255,255,.55) 0 1px, transparent 1.5px);

            background-size:
                71px 89px,
                127px 119px,
                173px 157px;

            background-position:
                9px 11px,
                41px 29px,
                77px 61px;
        }

        .a029-luna {
            position: absolute;
            right: 13%;
            top: 12%;

            width: 72px;
            height: 72px;

            border-radius: 50%;

            background:
                radial-gradient(
                    circle at 34% 30%,
                    #fffdf0,
                    #d7d9d0 62%,
                    #818a88 100%
                );

            box-shadow:
                0 0 22px rgba(218,240,234,.25);

            opacity: 0;
        }

        .a029-horizonte {
            position: absolute;
            inset: 0;
            z-index: 20;
        }

        .a029-montana {
            position: absolute;
            bottom: 18%;

            width: 0;
            height: 0;

            border-left: 170px solid transparent;
            border-right: 170px solid transparent;
            border-bottom: 210px solid #03090d;

            filter:
                drop-shadow(0 -8px 10px rgba(0,0,0,.8));
        }

        .a029-montana::after {
            content: "";

            position: absolute;
            left: -18px;
            top: 150px;

            width: 36px;
            height: 70px;

            background: #020607;
        }

        .a029-montana.m1 {
            left: -12%;
            transform: scale(1.25);
        }

        .a029-montana.m2 {
            left: 17%;
            bottom: 17%;
            transform: scale(.92);
        }

        .a029-montana.m3 {
            right: 13%;
            bottom: 18%;
            transform: scale(1.08);
        }

        .a029-montana.m4 {
            right: -12%;
            bottom: 17%;
            transform: scale(1.3);
        }

        .a029-aurora {
            position: absolute;
            left: 50%;
            top: 10%;

            width: 110%;
            height: 66%;

            transform:
                translateX(-50%)
                scaleY(.2);

            opacity: 0;
            z-index: 12;

            filter: blur(1px);
        }

        .a029-cortina {
            position: absolute;
            top: -10%;
            bottom: -12%;

            width: 24%;

            transform-origin: top center;

            border-radius:
                0 0 50% 50%;

            opacity: .7;

            filter: blur(7px);
        }

        .a029-cortina::after {
            content: "";

            position: absolute;
            inset: 0;

            background:
                linear-gradient(
                    to bottom,
                    rgba(255,255,255,.1),
                    rgba(255,255,255,.32) 38%,
                    transparent 82%
                );

            filter: blur(8px);
        }

        .a029-cortina.c1 {
            left: 0%;
            background:
                linear-gradient(
                    175deg,
                    transparent 0 18%,
                    rgba(53,255,190,.85) 42%,
                    rgba(35,196,168,.35) 74%,
                    transparent 92%
                );
            transform: rotate(8deg) skewX(-10deg);
        }

        .a029-cortina.c2 {
            left: 19%;
            background:
                linear-gradient(
                    170deg,
                    transparent 0 15%,
                    rgba(70,244,218,.72) 42%,
                    rgba(44,177,194,.3) 75%,
                    transparent 94%
                );
            transform: rotate(-7deg) skewX(12deg);
        }

        .a029-cortina.c3 {
            left: 39%;
            background:
                linear-gradient(
                    168deg,
                    transparent 0 12%,
                    rgba(144,255,197,.78) 40%,
                    rgba(77,202,216,.35) 68%,
                    rgba(132,93,255,.22) 82%,
                    transparent 95%
                );
            transform: rotate(5deg) skewX(-8deg);
        }

        .a029-cortina.c4 {
            left: 60%;
            background:
                linear-gradient(
                    170deg,
                    transparent 0 15%,
                    rgba(82,238,210,.7) 42%,
                    rgba(99,140,255,.34) 72%,
                    transparent 94%
                );
            transform: rotate(-8deg) skewX(10deg);
        }

        .a029-cortina.c5 {
            left: 79%;
            background:
                linear-gradient(
                    176deg,
                    transparent 0 18%,
                    rgba(57,255,186,.78) 43%,
                    rgba(51,177,177,.3) 76%,
                    transparent 94%
                );
            transform: rotate(7deg) skewX(-11deg);
        }

        .a029-reflejo {
            position: absolute;
            left: 50%;
            bottom: 9%;

            width: 80%;
            height: 23%;

            transform:
                translateX(-50%)
                scaleY(.25);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(59,255,202,.18),
                    transparent 68%
                );

            filter: blur(18px);

            opacity: 0;
            z-index: 8;
        }

        .a029-presentacion {
            position: absolute;
            left: 50%;
            top: 49%;

            width: 100%;

            text-align: center;

            transform:
                translate(-50%,-50%)
                scale(.16);

            opacity: 0;
            z-index: 45;

            color: #f2fffb;

            text-shadow:
                0 4px 12px rgba(0,0,0,.95),
                0 0 20px rgba(78,255,213,.7),
                0 0 45px rgba(62,204,191,.4);
        }

        .a029-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a029-numero {
            margin-top: 8px;

            font-size: 300px;
            font-weight: 900;
            line-height: .82;

            color: #effff9;

            text-shadow:
                0 6px 0 #39766c,
                0 10px 22px rgba(0,0,0,.95),
                0 0 18px #68ffe0,
                0 0 42px rgba(56,235,198,.7);
        }

        .a029-subtitulo {
            margin-top: 24px;

            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;

            color: #ffd54f;

            text-shadow:
                0 0 9px rgba(255,213,79,.75);
        }

        .a029-particula {
            position: absolute;

            left: 50%;
            top: 48%;

            width: var(--tam);
            height: var(--tam);

            margin-left:
                calc(var(--tam) / -2);
            margin-top:
                calc(var(--tam) / -2);

            border-radius: 50%;

            background: #dffff8;

            box-shadow:
                0 0 7px #fff,
                0 0 18px #62ffe0;

            opacity: 0;

            z-index: 42;
        }

        .a029-flash {
            position: absolute;
            inset: 0;

            background: #ecfffa;

            opacity: 0;
            z-index: 55;
        }
    `;

    contenedor.appendChild(estilo);

    const estrellas =
        contenedor.querySelector(".a029-estrellas");

    const luna =
        contenedor.querySelector(".a029-luna");

    const aurora =
        contenedor.querySelector(".a029-aurora");

    const cortinas =
        [...contenedor.querySelectorAll(".a029-cortina")];

    const reflejo =
        contenedor.querySelector(".a029-reflejo");

    const presentacion =
        contenedor.querySelector(".a029-presentacion");

    const particulasContenedor =
        contenedor.querySelector(".a029-particulas");

    const flash =
        contenedor.querySelector(".a029-flash");

    /*
    ============================================================
    1. NOCHE POLAR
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

        luna.animate(
            [
                {
                    opacity: 0,
                    transform: "scale(.65)"
                },
                {
                    opacity: .8,
                    transform: "scale(1)"
                }
            ],
            {
                duration: 900,
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    2. NACE LA AURORA DESDE EL HORIZONTE
    ============================================================
    */

    await Promise.all([
        aurora.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translateX(-50%) scaleY(.15)"
                },
                {
                    opacity: .9,
                    transform:
                        "translateX(-50%) scaleY(1)"
                }
            ],
            {
                duration: 1500,
                easing: "cubic-bezier(.2,.85,.18,1)",
                fill: "forwards"
            }
        ).finished,

        reflejo.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translateX(-50%) scaleY(.2)"
                },
                {
                    opacity: .8,
                    transform:
                        "translateX(-50%) scaleY(1)"
                }
            ],
            {
                duration: 1300,
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    3. LAS CORTINAS BAILAN
    ============================================================
    */

    await Promise.all(
        cortinas.map((cortina, i) =>
            cortina.animate(
                [
                    {
                        transform:
                            getComputedStyle(cortina).transform
                    },
                    {
                        transform:
                            `${getComputedStyle(cortina).transform}
                             translateX(${i % 2 ? -18 : 18}px)
                             scaleY(1.08)`
                    },
                    {
                        transform:
                            `${getComputedStyle(cortina).transform}
                             translateX(${i % 2 ? 10 : -10}px)
                             scaleY(.96)`
                    },
                    {
                        transform:
                            `${getComputedStyle(cortina).transform}
                             translateX(${i % 2 ? -8 : 8}px)
                             scaleY(1)`
                    }
                ],
                {
                    duration:
                        1800 + i * 130,
                    delay:
                        i * 90,
                    easing: "ease-in-out",
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    4. LA AURORA SE EXPANDE HACIA EL CENTRO
    ============================================================
    */

    await aurora.animate(
        [
            {
                opacity: .85,
                transform:
                    "translateX(-50%) scale(1)"
            },
            {
                opacity: 1,
                transform:
                    "translateX(-50%) scale(1.12)"
            },
            {
                opacity: .9,
                transform:
                    "translateX(-50%) scale(1.04)"
            }
        ],
        {
            duration: 1300,
            easing: "ease-in-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    5. LAS LUCES BAJAN Y SE REÚNEN
    ============================================================
    */

    await Promise.all(
        cortinas.map((cortina, i) =>
            cortina.animate(
                [
                    {
                        opacity: .7,
                        transform:
                            `${getComputedStyle(cortina).transform}`
                    },
                    {
                        opacity: .95,
                        transform:
                            `${getComputedStyle(cortina).transform}
                             translateY(65px)
                             scaleY(1.12)`
                    },
                    {
                        opacity: .35,
                        transform:
                            `${getComputedStyle(cortina).transform}
                             translateY(130px)
                             scaleY(.7)`
                    }
                ],
                {
                    duration:
                        1100 + i * 80,
                    easing: "cubic-bezier(.25,.85,.2,1)",
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    6. PARTÍCULAS DE LUZ
    ============================================================
    */

    const particulas = [];

    for (let i = 0; i < 30; i++) {

        const p =
            document.createElement("span");

        p.className =
            "a029-particula";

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
                i * 12;

            const distancia =
                170 + (i % 6) * 55;

            const x =
                Math.cos(
                    angulo * Math.PI / 180
                ) * distancia;

            const y =
                Math.sin(
                    angulo * Math.PI / 180
                ) * distancia * .7;

            return p.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            "translate(-50%,-50%) scale(.1)"
                    },
                    {
                        opacity: .95,
                        transform:
                            `translate(
                                calc(-50% + ${x * .35}px),
                                calc(-50% + ${y * .35}px)
                             )
                             scale(1.3)`
                    },
                    {
                        opacity: .8,
                        transform:
                            `translate(
                                calc(-50% + ${x * .15}px),
                                calc(-50% + ${y * .15}px)
                             )
                             scale(.7)`
                    }
                ],
                {
                    duration:
                        900 + (i % 5) * 65,
                    delay:
                        i * 18,
                    easing:
                        "cubic-bezier(.15,.85,.18,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    7. LA AURORA SE CONCENTRA
    ============================================================
    */

    await aurora.animate(
        [
            {
                opacity: .9,
                transform:
                    "translateX(-50%) scale(1.04)"
            },
            {
                opacity: .65,
                transform:
                    "translateX(-50%) scale(.82)"
            },
            {
                opacity: .18,
                transform:
                    "translateX(-50%) scale(.38)"
            }
        ],
        {
            duration: 1050,
            easing: "cubic-bezier(.55,.05,.8,.35)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    8. JORNADA NACE DE LA LUZ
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

    await flash.animate(
        [
            { opacity: 0 },
            { opacity: .25 },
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
