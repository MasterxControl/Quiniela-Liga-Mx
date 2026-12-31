export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A014 — CRISTALES ROMPIÉNDOSE
    La pantalla se convierte en cristal.
    Aparecen grietas desde el centro y el cristal
    se rompe en fragmentos que revelan la Jornada.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a014-contenedor">

            <div class="a014-brillo"></div>

            <div class="a014-cristal">
                <div class="a014-grieta a014-g1"></div>
                <div class="a014-grieta a014-g2"></div>
                <div class="a014-grieta a014-g3"></div>
                <div class="a014-grieta a014-g4"></div>
                <div class="a014-grieta a014-g5"></div>
                <div class="a014-grieta a014-g6"></div>
                <div class="a014-grieta a014-g7"></div>
                <div class="a014-grieta a014-g8"></div>
                <div class="a014-grieta a014-g9"></div>
            </div>

            <div class="a014-centro"></div>

            <div class="a014-fragmentos">
                ${Array.from({length: 30}, (_, i) =>
                    `<span style="--i:${i}"></span>`
                ).join("")}
            </div>

            <div class="a014-presentacion">
                <div class="a014-titulo">JORNADA</div>
                <div class="a014-numero">${numeroJornada}</div>
                <div class="a014-subtitulo">Liga MX</div>
            </div>

            <div class="a014-destellos">
                ${Array.from({length: 18}, () => `<span></span>`).join("")}
            </div>

            <div class="a014-flash"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a014-contenedor {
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
                    #dceeff 0%,
                    #86a8c5 28%,
                    #344b61 62%,
                    #101923 100%
                );
        }

        .a014-contenedor::before {
            content: "";
            position: absolute;
            inset: 0;

            background:
                linear-gradient(
                    115deg,
                    rgba(255,255,255,.42),
                    transparent 28%,
                    rgba(255,255,255,.12) 48%,
                    transparent 72%
                );

            opacity: .6;
        }

        .a014-brillo {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 70%;
            height: 70%;

            transform: translate(-50%, -50%) scale(.6);
            border-radius: 50%;

            background:
                radial-gradient(
                    circle,
                    rgba(255,255,255,.75),
                    rgba(188,224,255,.25) 38%,
                    transparent 70%
                );

            filter: blur(12px);
            opacity: 0;
            z-index: 2;
        }

        .a014-cristal {
            position: absolute;
            inset: 0;
            z-index: 10;
        }

        .a014-grieta {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 2px;
            height: 46%;

            transform-origin: 50% 0;
            transform:
                translate(-50%, -100%)
                rotate(var(--r))
                scaleY(0);

            background:
                linear-gradient(
                    to bottom,
                    rgba(255,255,255,.95),
                    rgba(255,255,255,.45),
                    rgba(40,65,90,.7)
                );

            box-shadow:
                0 0 5px rgba(255,255,255,.85),
                0 0 10px rgba(145,205,255,.5);

            opacity: 0;
        }

        .a014-g1 { --r: 0deg; height: 43%; }
        .a014-g2 { --r: 38deg; height: 36%; }
        .a014-g3 { --r: 76deg; height: 40%; }
        .a014-g4 { --r: 115deg; height: 34%; }
        .a014-g5 { --r: 154deg; height: 42%; }
        .a014-g6 { --r: 198deg; height: 38%; }
        .a014-g7 { --r: 236deg; height: 43%; }
        .a014-g8 { --r: 278deg; height: 35%; }
        .a014-g9 { --r: 320deg; height: 40%; }

        .a014-grieta::after {
            content: "";
            position: absolute;
            left: 0;
            top: 45%;
            width: 100%;
            height: 55%;
            transform: rotate(7deg);
            transform-origin: top;
            background: inherit;
        }

        .a014-centro {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 22px;
            height: 22px;

            border-radius: 50%;

            transform:
                translate(-50%, -50%)
                scale(.1);

            background: #ffffff;

            box-shadow:
                0 0 12px #ffffff,
                0 0 30px #a9dcff,
                0 0 65px rgba(116,190,255,.8);

            opacity: 0;
            z-index: 12;
        }

        .a014-fragmentos {
            position: absolute;
            inset: 0;
            z-index: 20;
        }

        .a014-fragmentos span {
            position: absolute;
            left: 50%;
            top: 50%;

            width: calc(22px + (var(--i) % 5) * 13px);
            height: calc(30px + (var(--i) % 6) * 15px);

            clip-path: polygon(
                50% 0%,
                100% 32%,
                72% 100%,
                18% 78%,
                0% 25%
            );

            background:
                linear-gradient(
                    135deg,
                    rgba(255,255,255,.95),
                    rgba(165,205,235,.58),
                    rgba(61,93,121,.4)
                );

            border: 1px solid rgba(255,255,255,.6);

            box-shadow:
                0 0 10px rgba(210,235,255,.6);

            opacity: 0;
        }

        .a014-presentacion {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 100%;

            transform:
                translate(-50%, -50%)
                scale(.5);

            opacity: 0;
            z-index: 30;

            text-align: center;

            color: #ffffff;

            text-shadow:
                0 4px 10px rgba(0,0,0,.9),
                0 0 20px rgba(190,225,255,.8),
                0 0 40px rgba(100,175,255,.45);
        }

        .a014-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a014-numero {
            margin-top: 8px;

            font-size: 300px;
            font-weight: 900;
            line-height: .82;

            color: #e9f6ff;

            text-shadow:
                0 6px 0 #6686a0,
                0 10px 22px rgba(0,0,0,.8),
                0 0 30px rgba(190,230,255,.8);
        }

        .a014-subtitulo {
            margin-top: 24px;

            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;

            color: #ffd54f;

            text-shadow:
                0 0 9px rgba(255,213,79,.65);
        }

        .a014-destellos {
            position: absolute;
            inset: 0;
            z-index: 35;
        }

        .a014-destellos span {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 5px;
            height: 5px;

            border-radius: 50%;

            background: #ffffff;

            box-shadow:
                0 0 8px #ffffff,
                0 0 18px #9ed8ff;

            opacity: 0;
        }

        .a014-flash {
            position: absolute;
            inset: 0;

            background: #ffffff;

            opacity: 0;
            z-index: 50;
        }
    `;

    contenedor.appendChild(estilo);

    const brillo = contenedor.querySelector(".a014-brillo");
    const grietas = [...contenedor.querySelectorAll(".a014-grieta")];
    const centro = contenedor.querySelector(".a014-centro");
    const fragmentos = [...contenedor.querySelectorAll(".a014-fragmentos span")];
    const presentacion = contenedor.querySelector(".a014-presentacion");
    const destellos = [...contenedor.querySelectorAll(".a014-destellos span")];
    const flash = contenedor.querySelector(".a014-flash");

    // ----------------------------------------------------------
    // 1. EL CRISTAL APARECE
    // ----------------------------------------------------------

    await brillo.animate(
        [
            {
                opacity: 0,
                transform: "translate(-50%,-50%) scale(.5)"
            },
            {
                opacity: .75,
                transform: "translate(-50%,-50%) scale(1.1)"
            },
            {
                opacity: .45,
                transform: "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 1100,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    // ----------------------------------------------------------
    // 2. PRIMERA GRIETA
    // ----------------------------------------------------------

    await grietas[0].animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-100%) rotate(var(--r)) scaleY(0)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-100%) rotate(var(--r)) scaleY(.55)"
            },
            {
                opacity: .9,
                transform:
                    "translate(-50%,-100%) rotate(var(--r)) scaleY(1)"
            }
        ],
        {
            duration: 650,
            easing: "cubic-bezier(.2,.9,.2,1)",
            fill: "forwards"
        }
    ).finished;

    // ----------------------------------------------------------
    // 3. LAS GRIETAS SE RAMIFICAN
    // ----------------------------------------------------------

    await Promise.all(
        grietas.slice(1).map((el, i) =>
            el.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            "translate(-50%,-100%) rotate(var(--r)) scaleY(0)"
                    },
                    {
                        opacity: .9,
                        transform:
                            "translate(-50%,-100%) rotate(var(--r)) scaleY(.35)"
                    },
                    {
                        opacity: 1,
                        transform:
                            "translate(-50%,-100%) rotate(var(--r)) scaleY(1)"
                    }
                ],
                {
                    duration: 500,
                    delay: i * 75,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished
        )
    );

    // ----------------------------------------------------------
    // 4. EL CENTRO SE ILUMINA
    // ----------------------------------------------------------

    await centro.animate(
        [
            {
                opacity: 0,
                transform: "translate(-50%,-50%) scale(.1)"
            },
            {
                opacity: 1,
                transform: "translate(-50%,-50%) scale(2)"
            },
            {
                opacity: .9,
                transform: "translate(-50%,-50%) scale(4)"
            }
        ],
        {
            duration: 600,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    // ----------------------------------------------------------
    // 5. ¡CRACK! EL CRISTAL EXPLOTA
    // ----------------------------------------------------------

    await Promise.all(
        fragmentos.map((el, i) => {

            const angle =
                (i * 137.5) % 360;

            const distance =
                280 + (i % 8) * 75;

            const x =
                Math.cos(angle * Math.PI / 180) * distance;

            const y =
                Math.sin(angle * Math.PI / 180) * distance;

            const rotation =
                (i % 2 === 0 ? 1 : -1) *
                (160 + (i % 5) * 55);

            return el.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            "translate(-50%,-50%) scale(.3) rotate(0deg)"
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(calc(-50% + ${x * .35}px),
                                       calc(-50% + ${y * .35}px))
                             scale(1)
                             rotate(${rotation * .35}deg)`
                    },
                    {
                        opacity: .55,
                        transform:
                            `translate(calc(-50% + ${x}px),
                                       calc(-50% + ${y}px))
                             scale(.65)
                             rotate(${rotation}deg)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(calc(-50% + ${x * 1.45}px),
                                       calc(-50% + ${y * 1.45}px))
                             scale(.3)
                             rotate(${rotation * 1.4}deg)`
                    }
                ],
                {
                    duration:
                        1200 + (i % 7) * 80,
                    delay:
                        (i % 6) * 20,
                    easing:
                        "cubic-bezier(.15,.75,.2,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    // ----------------------------------------------------------
    // 6. DESTELLOS DE VIDRIO
    // ----------------------------------------------------------

    await Promise.all(
        destellos.map((el, i) => {

            const angle = i * 20;
            const distance = 250 + (i % 4) * 55;

            const x =
                Math.cos(angle * Math.PI / 180) * distance;

            const y =
                Math.sin(angle * Math.PI / 180) * distance * .6;

            return el.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            "translate(-50%,-50%) scale(.2)"
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(calc(-50% + ${x}px),
                                       calc(-50% + ${y}px))
                             scale(1.5)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(calc(-50% + ${x * 1.35}px),
                                       calc(-50% + ${y * 1.35}px))
                             scale(.2)`
                    }
                ],
                {
                    duration: 850 + (i % 4) * 80,
                    delay: i * 25,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    // ----------------------------------------------------------
    // 7. APARECE LA JORNADA ENTRE LOS FRAGMENTOS
    // ----------------------------------------------------------

    await presentacion.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.45)"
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
            easing: "cubic-bezier(.2,.9,.2,1)",
            fill: "forwards"
        }
    ).finished;

    await new Promise(resolve => setTimeout(resolve, 850));

    // ----------------------------------------------------------
    // 8. DESTELLO FINAL
    // ----------------------------------------------------------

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

    // ----------------------------------------------------------
    // 9. DESAPARECE LA PRESENTACIÓN
    // ----------------------------------------------------------

    await presentacion.animate(
        [
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1)"
            },
            {
                opacity: .8,
                transform:
                    "translate(-50%,-50%) scale(1.04)"
            },
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(1.13)"
            }
        ],
        {
            duration: 900,
            easing: "ease-in",
            fill: "forwards"
        }
    ).finished;

    await new Promise(resolve => setTimeout(resolve, 650));
}
