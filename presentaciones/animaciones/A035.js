export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A035 — PAPEL DOBLÁNDOSE / ORIGAMI 📄
    Una hoja aparece suspendida.
    Sus pliegues se forman uno a uno, cambiando la silueta
    hasta convertirse en una figura geométrica.
    Los dobleces convergen y la hoja finalmente se abre
    para revelar JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a035-contenedor">

            <div class="a035-sombra"></div>

            <div class="a035-papel">
                <div class="a035-pliegue p1"></div>
                <div class="a035-pliegue p2"></div>
                <div class="a035-pliegue p3"></div>
                <div class="a035-pliegue p4"></div>
                <div class="a035-pliegue p5"></div>
                <div class="a035-pliegue p6"></div>
                <div class="a035-pliegue p7"></div>
                <div class="a035-pliegue p8"></div>
            </div>

            <div class="a035-centro">
                <div class="a035-titulo">JORNADA</div>
                <div class="a035-numero">${numeroJornada}</div>
                <div class="a035-subtitulo">Liga MX</div>
            </div>

            <div class="a035-destellos"></div>
            <div class="a035-flash"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a035-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background:
                radial-gradient(
                    ellipse at 50% 45%,
                    #e8e3d7 0%,
                    #a9a59d 48%,
                    #4b4a48 100%
                );
            font-family: Arial, sans-serif;
            pointer-events: none;
        }

        .a035-sombra {
            position: absolute;
            left: 50%;
            top: 55%;
            width: 540px;
            height: 150px;
            transform:
                translate(-50%,-50%)
                scale(.2);
            border-radius: 50%;
            background: rgba(0,0,0,.5);
            filter: blur(28px);
            opacity: 0;
        }

        .a035-papel {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 420px;
            height: 540px;
            transform:
                translate(-50%,-50%)
                rotate(-5deg)
                scale(.08);
            opacity: 0;
            background:
                linear-gradient(
                    135deg,
                    #fffdf5 0%,
                    #eee9dc 48%,
                    #c9c3b5 100%
                );
            clip-path:
                polygon(
                    50% 0%,
                    100% 22%,
                    88% 100%,
                    12% 100%,
                    0% 22%
                );
            box-shadow:
                0 30px 50px rgba(0,0,0,.45);
            z-index: 10;
        }

        .a035-papel::before {
            content: "";
            position: absolute;
            inset: 0;
            background:
                linear-gradient(
                    135deg,
                    transparent 0 49.4%,
                    rgba(85,80,68,.28) 49.7%,
                    rgba(255,255,255,.5) 50.2%,
                    transparent 50.8%
                );
            opacity: .8;
        }

        .a035-pliegue {
            position: absolute;
            background:
                linear-gradient(
                    135deg,
                    #fffef8,
                    #d6d0c2
                );
            transform-origin: center;
            opacity: 0;
            box-shadow:
                inset 0 0 15px rgba(0,0,0,.08);
        }

        .a035-pliegue::after {
            content: "";
            position: absolute;
            inset: 0;
            background:
                linear-gradient(
                    135deg,
                    rgba(255,255,255,.55),
                    transparent 48%
                );
        }

        .a035-pliegue.p1 {
            left: 0;
            top: 0;
            width: 50%;
            height: 50%;
            clip-path: polygon(0 0,100% 0,100% 100%);
            transform-origin: 100% 100%;
        }

        .a035-pliegue.p2 {
            right: 0;
            top: 0;
            width: 50%;
            height: 50%;
            clip-path: polygon(0 0,100% 0,0 100%);
            transform-origin: 0 100%;
        }

        .a035-pliegue.p3 {
            left: 0;
            bottom: 0;
            width: 50%;
            height: 50%;
            clip-path: polygon(0 100%,100% 0,0 0);
            transform-origin: 100% 0;
        }

        .a035-pliegue.p4 {
            right: 0;
            bottom: 0;
            width: 50%;
            height: 50%;
            clip-path: polygon(100% 100%,100% 0,0 100%);
            transform-origin: 0 0;
        }

        .a035-pliegue.p5,
        .a035-pliegue.p6,
        .a035-pliegue.p7,
        .a035-pliegue.p8 {
            width: 100%;
            height: 100%;
            inset: 0;
            background: transparent;
            border: 1px solid rgba(90,84,72,.18);
            box-shadow: none;
        }

        .a035-pliegue.p5 {
            clip-path: polygon(0 0,50% 50%,0 100%);
        }

        .a035-pliegue.p6 {
            clip-path: polygon(100% 0,50% 50%,100% 100%);
        }

        .a035-pliegue.p7 {
            clip-path: polygon(0 0,100% 0,50% 50%);
        }

        .a035-pliegue.p8 {
            clip-path: polygon(0 100%,100% 100%,50% 50%);
        }

        .a035-centro {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 100%;
            text-align: center;
            transform:
                translate(-50%,-50%)
                scale(.08);
            opacity: 0;
            z-index: 40;
            color: #27251f;
            text-shadow:
                0 4px 9px rgba(255,255,255,.7),
                0 0 15px rgba(255,255,255,.45);
        }

        .a035-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a035-numero {
            margin-top: 8px;
            font-size: 300px;
            font-weight: 900;
            line-height: .82;
            color: #d3a22f;
            text-shadow:
                0 5px 0 #76530f,
                0 10px 22px rgba(0,0,0,.4),
                0 0 18px rgba(255,225,120,.65);
        }

        .a035-subtitulo {
            margin-top: 24px;
            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;
            color: #c48f1e;
            text-shadow:
                0 1px 0 #fff,
                0 0 8px rgba(196,143,30,.35);
        }

        .a035-destello {
            position: absolute;
            left: 50%;
            top: 50%;
            width: var(--tam);
            height: var(--tam);
            margin-left: calc(var(--tam) / -2);
            margin-top: calc(var(--tam) / -2);
            border-radius: 50%;
            background: #fff8d5;
            box-shadow:
                0 0 7px #fff,
                0 0 18px rgba(255,213,79,.7);
            opacity: 0;
            z-index: 45;
        }

        .a035-flash {
            position: absolute;
            inset: 0;
            background: #fffdf1;
            opacity: 0;
            z-index: 60;
        }
    `;

    contenedor.appendChild(estilo);

    const sombra = contenedor.querySelector(".a035-sombra");
    const papel = contenedor.querySelector(".a035-papel");
    const pliegues = [...contenedor.querySelectorAll(".a035-pliegue")];
    const centro = contenedor.querySelector(".a035-centro");
    const destellosContenedor = contenedor.querySelector(".a035-destellos");
    const flash = contenedor.querySelector(".a035-flash");

    /*
    ============================================================
    1. LA HOJA APARECE
    ============================================================
    */

    await Promise.all([
        sombra.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(.2)"
                },
                {
                    opacity: .55,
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

        papel.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) rotate(-18deg) scale(.08)"
                },
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) rotate(-5deg) scale(1.04)"
                },
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) rotate(-5deg) scale(1)"
                }
            ],
            {
                duration: 1200,
                easing: "cubic-bezier(.14,.9,.18,1)",
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    2. PRIMEROS DOBLECES
    ============================================================
    */

    const posiciones = [
        "rotateY(-145deg)",
        "rotateY(145deg)",
        "rotateX(145deg)",
        "rotateX(-145deg)"
    ];

    for (let i = 0; i < 4; i++) {

        const pliegue = pliegues[i];

        await pliegue.animate(
            [
                {
                    opacity: 0,
                    transform:
                        `${posiciones[i]} scale(.2)`
                },
                {
                    opacity: .9,
                    transform:
                        `${posiciones[i]} scale(1)`
                },
                {
                    opacity: 0,
                    transform:
                        `${posiciones[i]} scale(.98)`
                }
            ],
            {
                duration: 750,
                easing: "cubic-bezier(.2,.8,.2,1)",
                fill: "forwards"
            }
        ).finished;
    }

    /*
    ============================================================
    3. LOS PLIEGUES INTERNOS FORMAN UN ORIGAMI
    ============================================================
    */

    await Promise.all(
        pliegues.slice(4).map((pliegue, i) =>
            pliegue.animate(
                [
                    {
                        opacity: 0
                    },
                    {
                        opacity: .75
                    },
                    {
                        opacity: .28
                    }
                ],
                {
                    duration: 900,
                    delay: i * 120,
                    easing: "ease-in-out",
                    fill: "forwards"
                }
            ).finished
        )
    );

    await papel.animate(
        [
            {
                transform:
                    "translate(-50%,-50%) rotate(-5deg) scale(1)"
            },
            {
                transform:
                    "translate(-50%,-50%) rotate(8deg) scale(.74)"
            },
            {
                transform:
                    "translate(-50%,-50%) rotate(-2deg) scale(.52)"
            },
            {
                transform:
                    "translate(-50%,-50%) rotate(0deg) scale(.34)"
            }
        ],
        {
            duration: 1500,
            easing: "cubic-bezier(.25,.8,.25,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    4. EL ORIGAMI SE ABRE DE GOLPE
    ============================================================
    */

    await papel.animate(
        [
            {
                transform:
                    "translate(-50%,-50%) rotate(0deg) scale(.34)"
            },
            {
                transform:
                    "translate(-50%,-50%) rotate(-8deg) scale(.72)"
            },
            {
                transform:
                    "translate(-50%,-50%) rotate(3deg) scale(1.08)"
            },
            {
                transform:
                    "translate(-50%,-50%) rotate(0deg) scale(1)"
            }
        ],
        {
            duration: 1100,
            easing: "cubic-bezier(.12,.95,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    5. EL PAPEL SE DESPLIEGA Y DEJA EL CENTRO LIMPIO
    ============================================================
    */

    await flash.animate(
        [
            { opacity: 0 },
            { opacity: .28 },
            { opacity: 0 }
        ],
        {
            duration: 420,
            fill: "forwards"
        }
    ).finished;

    await centro.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.08)"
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

    /*
    ============================================================
    6. DESTELLOS SOBRE LOS PLIEGUES
    ============================================================
    */

    const destellos = [];

    for (let i = 0; i < 22; i++) {

        const d = document.createElement("span");
        d.className = "a035-destello";

        const tam = 2 + (i % 4);
        d.style.setProperty("--tam", `${tam}px`);

        destellosContenedor.appendChild(d);
        destellos.push(d);
    }

    await Promise.all(
        destellos.map((d, i) => {

            const angulo = i * 16.3;
            const distancia = 170 + (i % 6) * 48;

            const x =
                Math.cos(angulo * Math.PI / 180) * distancia;

            const y =
                Math.sin(angulo * Math.PI / 180) * distancia * .6;

            return d.animate(
                [
                    {
                        opacity: 0,
                        transform: "translate(0,0) scale(.1)"
                    },
                    {
                        opacity: .9,
                        transform:
                            `translate(${x * .4}px,${y * .4}px) scale(1.4)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(${x}px,${y}px) scale(.1)`
                    }
                ],
                {
                    duration: 650 + (i % 5) * 70,
                    delay: i * 14,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    await new Promise(resolve => setTimeout(resolve, 1100));

    /*
    ============================================================
    7. SALIDA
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
