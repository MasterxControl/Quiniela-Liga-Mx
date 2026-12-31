export async function ejecutar(contenedor, numeroJornada) {
    /*
    ============================================================
    A048 — GLOBO EXPLOTANDO 🎈💥
    Un globo enorme aparece, se infla progresivamente, explota
    con un destello y libera fragmentos/confeti que revelan
    la Jornada.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a048-contenedor">
            <div class="a048-resplandor"></div>

            <div class="a048-hilo">
                <span></span>
            </div>

            <div class="a048-globo">
                <div class="a048-brillo"></div>
                <div class="a048-nudo"></div>
            </div>

            <div class="a048-fragmentos"></div>
            <div class="a048-confeti"></div>
            <div class="a048-flash"></div>

            <div class="a048-presentacion">
                <div class="a048-titulo">JORNADA</div>
                <div class="a048-numero">${numeroJornada}</div>
                <div class="a048-subtitulo">Liga MX</div>
            </div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a048-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background:
                radial-gradient(circle at 50% 42%,
                    #25213a 0%,
                    #0d0b18 45%,
                    #020207 100%);
            font-family: Arial, sans-serif;
            pointer-events: none;
        }

        .a048-resplandor {
            position: absolute;
            left: 50%;
            top: 43%;
            width: 650px;
            height: 650px;
            margin: -325px;
            border-radius: 50%;
            background:
                radial-gradient(circle,
                    rgba(255,105,145,.22),
                    rgba(170,70,120,.08) 45%,
                    transparent 72%);
            opacity: 0;
            transform: scale(.35);
        }

        .a048-globo {
            position: absolute;
            left: 50%;
            top: 43%;
            width: 300px;
            height: 360px;
            margin-left: -150px;
            margin-top: -180px;
            border-radius: 52% 48% 50% 50% / 55% 55% 45% 45%;
            background:
                radial-gradient(circle at 32% 23%,
                    #fff 0%,
                    #ffb6d0 7%,
                    #ff4f91 27%,
                    #e41465 67%,
                    #970c46 100%);
            box-shadow:
                inset -28px -35px 55px rgba(95,0,48,.4),
                inset 18px 15px 35px rgba(255,255,255,.18),
                0 25px 45px rgba(0,0,0,.55),
                0 0 35px rgba(255,60,135,.25);
            z-index: 20;
            opacity: 0;
            transform: scale(.08) rotate(-3deg);
        }

        .a048-brillo {
            position: absolute;
            left: 54px;
            top: 48px;
            width: 45px;
            height: 105px;
            border-radius: 50%;
            transform: rotate(27deg);
            background:
                linear-gradient(
                    90deg,
                    rgba(255,255,255,.85),
                    rgba(255,255,255,.08)
                );
            filter: blur(2px);
        }

        .a048-nudo {
            position: absolute;
            left: 133px;
            bottom: -21px;
            width: 35px;
            height: 34px;
            background: #b80e51;
            clip-path: polygon(0 0,100% 0,76% 100%,50% 72%,24% 100%);
        }

        .a048-hilo {
            position: absolute;
            left: 50%;
            top: 60%;
            width: 2px;
            height: 250px;
            background: rgba(225,225,235,.5);
            transform-origin: top center;
            opacity: 0;
            z-index: 10;
        }

        .a048-hilo span {
            position: absolute;
            inset: 0;
            border-left: 1px dashed rgba(255,255,255,.25);
        }

        .a048-fragmentos,
        .a048-confeti {
            position: absolute;
            inset: 0;
            z-index: 40;
        }

        .a048-fragmento {
            position: absolute;
            left: 50%;
            top: 43%;
            width: 18px;
            height: 28px;
            border-radius: 5px 12px 4px 10px;
            background:
                linear-gradient(135deg,#ff74a9,#b80c50);
            box-shadow: 0 4px 9px rgba(0,0,0,.45);
            opacity: 0;
        }

        .a048-confeti-pieza {
            position: absolute;
            left: 50%;
            top: 43%;
            width: 11px;
            height: 25px;
            border-radius: 3px;
            opacity: 0;
            background: #ffd54a;
        }

        .a048-flash {
            position: absolute;
            inset: 0;
            background: #fff;
            opacity: 0;
            z-index: 90;
        }

        .a048-presentacion {
            position: absolute;
            left: 50%;
            top: 48%;
            width: 100%;
            text-align: center;
            transform:
                translate(-50%,-50%)
                scale(.04);
            opacity: 0;
            z-index: 80;
            color: #fff8fc;
            text-shadow:
                0 7px 18px rgba(0,0,0,.95),
                0 0 28px rgba(255,120,175,.8);
        }

        .a048-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a048-numero {
            margin-top: 8px;
            font-size: 300px;
            font-weight: 900;
            line-height: .82;
            color: #ffe3ee;
            text-shadow:
                0 6px 0 #9c315c,
                0 12px 25px rgba(0,0,0,.95),
                0 0 22px rgba(255,150,195,.9),
                0 0 58px rgba(255,55,135,.55);
        }

        .a048-subtitulo {
            margin-top: 24px;
            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;
            color: #ffd8e8;
        }
    `;

    contenedor.appendChild(estilo);

    const resplandor = contenedor.querySelector(".a048-resplandor");
    const globo = contenedor.querySelector(".a048-globo");
    const hilo = contenedor.querySelector(".a048-hilo");
    const fragmentos = contenedor.querySelector(".a048-fragmentos");
    const confeti = contenedor.querySelector(".a048-confeti");
    const flash = contenedor.querySelector(".a048-flash");
    const presentacion = contenedor.querySelector(".a048-presentacion");

    /*
    ============================================================
    CREAR FRAGMENTOS Y CONFETI
    ============================================================
    */

    const fragmentosCreados = [];
    const confetiCreado = [];

    for (let i = 0; i < 30; i++) {
        const pieza = document.createElement("div");
        pieza.className = "a048-fragmento";

        const escala = .55 + Math.random() * .8;
        pieza.style.transform = `scale(${escala}) rotate(${Math.random() * 180}deg)`;

        fragmentos.appendChild(pieza);
        fragmentosCreados.push(pieza);
    }

    for (let i = 0; i < 42; i++) {
        const pieza = document.createElement("div");
        pieza.className = "a048-confeti-pieza";

        pieza.style.background =
            i % 4 === 0 ? "#ffe16a" :
            i % 4 === 1 ? "#67d9ff" :
            i % 4 === 2 ? "#ff6eae" :
            "#b99cff";

        confeti.appendChild(pieza);
        confetiCreado.push(pieza);
    }

    /*
    ============================================================
    1. APARECE EL GLOBO
    ============================================================
    */

    await Promise.all([
        resplandor.animate(
            [
                { opacity: 0, transform: "scale(.35)" },
                { opacity: .8, transform: "scale(1)" }
            ],
            {
                duration: 900,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished,

        hilo.animate(
            [
                { opacity: 0, transform: "rotate(-2deg) scaleY(.5)" },
                { opacity: .7, transform: "rotate(1deg) scaleY(1)" }
            ],
            {
                duration: 650,
                fill: "forwards"
            }
        ).finished,

        globo.animate(
            [
                {
                    opacity: 0,
                    transform: "scale(.08) rotate(-3deg)"
                },
                {
                    opacity: 1,
                    transform: "scale(1.04) rotate(3deg)"
                },
                {
                    opacity: 1,
                    transform: "scale(1) rotate(-2deg)"
                }
            ],
            {
                duration: 1100,
                easing: "cubic-bezier(.12,.9,.18,1)",
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    2. BALANCEO
    ============================================================
    */

    await globo.animate(
        [
            { transform: "scale(1) rotate(-2deg) translateY(0)" },
            { transform: "scale(1.015) rotate(4deg) translateY(-8px)" },
            { transform: "scale(1) rotate(-4deg) translateY(5px)" },
            { transform: "scale(1.01) rotate(2deg) translateY(-4px)" },
            { transform: "scale(1) rotate(-2deg) translateY(0)" }
        ],
        {
            duration: 1450,
            easing: "ease-in-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    3. SE INFLA — CADA VEZ MÁS
    ============================================================
    */

    await globo.animate(
        [
            {
                transform: "scale(1) rotate(-2deg)",
                filter: "brightness(1)"
            },
            {
                transform: "scale(1.08) rotate(2deg)",
                filter: "brightness(1.03)"
            },
            {
                transform: "scale(1.18) rotate(-2deg)",
                filter: "brightness(1.08)"
            },
            {
                transform: "scale(1.31) rotate(2deg)",
                filter: "brightness(1.12)"
            },
            {
                transform: "scale(1.46) rotate(-1deg)",
                filter: "brightness(1.18)"
            }
        ],
        {
            duration: 1750,
            easing: "cubic-bezier(.25,.7,.25,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    4. TENSIÓN FINAL
    ============================================================
    */

    await globo.animate(
        [
            { transform: "scale(1.46) rotate(-1deg)" },
            { transform: "scale(1.50) rotate(2deg)" },
            { transform: "scale(1.45) rotate(-2deg)" },
            { transform: "scale(1.53) rotate(1deg)" },
            { transform: "scale(1.49) rotate(0deg)" }
        ],
        {
            duration: 650,
            easing: "ease-in-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    5. ¡PUM!
    ============================================================
    */

    await Promise.all([
        globo.animate(
            [
                {
                    opacity: 1,
                    transform: "scale(1.49) rotate(0deg)"
                },
                {
                    opacity: 1,
                    transform: "scale(1.62) rotate(0deg)"
                },
                {
                    opacity: 0,
                    transform: "scale(.08) rotate(8deg)"
                }
            ],
            {
                duration: 230,
                easing: "ease-in",
                fill: "forwards"
            }
        ).finished,

        flash.animate(
            [
                { opacity: 0 },
                { opacity: .95 },
                { opacity: 0 }
            ],
            {
                duration: 300,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished,

        resplandor.animate(
            [
                { opacity: .8, transform: "scale(1)" },
                { opacity: 1, transform: "scale(1.8)" },
                { opacity: 0, transform: "scale(2.7)" }
            ],
            {
                duration: 650,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    6. FRAGMENTOS SALEN DISPARADOS
    ============================================================
    */

    await Promise.all(
        fragmentosCreados.map((pieza, i) => {
            const angulo = Math.PI * 2 * i / fragmentosCreados.length;
            const distancia = 180 + Math.random() * 360;
            const dx = Math.cos(angulo) * distancia;
            const dy = Math.sin(angulo) * distancia;

            return pieza.animate(
                [
                    {
                        opacity: 0,
                        transform: "translate(0,0) scale(.2) rotate(0deg)"
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(${dx*.45}px,${dy*.45}px)
                             scale(1.1)
                             rotate(${180 + Math.random()*180}deg)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(${dx}px,${dy}px)
                             scale(.45)
                             rotate(${500 + Math.random()*300}deg)`
                    }
                ],
                {
                    duration: 850 + (i % 7) * 55,
                    delay: (i % 5) * 18,
                    easing: "cubic-bezier(.12,.75,.18,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    7. CONFETI LLENA LA ESCENA
    ============================================================
    */

    await Promise.all(
        confetiCreado.map((pieza, i) => {
            const x = (Math.random() - .5) * 1000;
            const y = -80 - Math.random() * 220;
            const finalY = 100 + Math.random() * 520;

            return pieza.animate(
                [
                    {
                        opacity: 0,
                        transform: "translate(0,0) rotate(0deg)"
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(${x*.25}px,${y + finalY*.35}px)
                             rotate(${180 + i*17}deg)`
                    },
                    {
                        opacity: .9,
                        transform:
                            `translate(${x}px,${finalY}px)
                             rotate(${540 + i*23}deg)`
                    }
                ],
                {
                    duration: 1250 + (i % 8) * 60,
                    delay: (i % 6) * 40,
                    easing: "cubic-bezier(.18,.7,.2,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    8. JORNADA APARECE ENTRE LOS RESTOS
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity: 0,
                transform: "translate(-50%,-50%) scale(.04)"
            },
            {
                opacity: 1,
                transform: "translate(-50%,-50%) scale(1.12)"
            },
            {
                opacity: 1,
                transform: "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 1150,
            easing: "cubic-bezier(.1,.9,.16,1)",
            fill: "forwards"
        }
    ).finished;

    await new Promise(resolve => setTimeout(resolve, 1150));

    /*
    ============================================================
    9. CIERRE
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity: 1,
                transform: "translate(-50%,-50%) scale(1)"
            },
            {
                opacity: 0,
                transform: "translate(-50%,-50%) scale(1.08)"
            }
        ],
        {
            duration: 700,
            easing: "ease-in",
            fill: "forwards"
        }
    ).finished;

    await Promise.all([
        hilo.animate(
            [{ opacity: .7 }, { opacity: 0 }],
            { duration: 500, fill: "forwards" }
        ).finished,

        confeti.animate(
            [{ opacity: 1 }, { opacity: 0 }],
            { duration: 650, fill: "forwards" }
        ).finished
    ]);

    await new Promise(resolve => setTimeout(resolve, 350));
}
