export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A013 — POLVO MÁGICO ✨
    Un polvo luminoso aparece desde los bordes,
    gira alrededor del centro y termina formando
    la presentación de la Jornada.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a013-contenedor">

            <div class="a013-brillo-fondo"></div>

            <div class="a013-polvo">
                ${Array.from({length: 70}, (_, i) =>
                    `<span style="--i:${i}"></span>`
                ).join("")}
            </div>

            <div class="a013-remolino">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
            </div>

            <div class="a013-destello-central"></div>

            <div class="a013-presentacion">
                <div class="a013-titulo">JORNADA</div>
                <div class="a013-numero">${numeroJornada}</div>
                <div class="a013-subtitulo">Liga MX</div>
            </div>

            <div class="a013-chispas-finales">
                ${Array.from({length: 20}, () => `<span></span>`).join("")}
            </div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a013-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            box-sizing: border-box;
            pointer-events: none;
            font-family: Arial, sans-serif;

            background:
                radial-gradient(
                    circle at 50% 52%,
                    #162447 0%,
                    #090f20 42%,
                    #03050d 78%,
                    #010207 100%
                );
        }

        .a013-brillo-fondo {
            position: absolute;
            left: 50%;
            top: 52%;
            width: 55%;
            height: 55%;
            transform: translate(-50%, -50%);
            border-radius: 50%;

            background:
                radial-gradient(
                    circle,
                    rgba(121,182,255,.22) 0%,
                    rgba(91,112,255,.10) 32%,
                    transparent 70%
                );

            filter: blur(18px);
            opacity: 0;
        }

        .a013-polvo {
            position: absolute;
            inset: 0;
            z-index: 10;
        }

        .a013-polvo span {
            position: absolute;
            left: 50%;
            top: 52%;

            width: calc(3px + (var(--i) % 4) * 2px);
            height: calc(3px + (var(--i) % 4) * 2px);

            border-radius: 50%;

            background:
                radial-gradient(
                    circle,
                    #ffffff 0%,
                    #b9dcff 38%,
                    #6ba8ff 68%,
                    transparent 100%
                );

            box-shadow:
                0 0 7px rgba(150,205,255,.95),
                0 0 16px rgba(91,145,255,.65);

            opacity: 0;
        }

        .a013-remolino {
            position: absolute;
            left: 50%;
            top: 52%;

            width: 520px;
            height: 300px;

            transform:
                translate(-50%, -50%)
                rotate(-8deg)
                scale(.25);

            opacity: 0;
            z-index: 15;
        }

        .a013-remolino span {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 100%;
            height: 100px;

            border:
                3px solid rgba(128,190,255,.5);

            border-left-color: transparent;
            border-right-color: transparent;

            border-radius: 50%;

            filter: blur(2px);

            transform:
                translate(-50%, -50%)
                rotate(calc(var(--r, 0deg)));
        }

        .a013-remolino span:nth-child(1) { --r: 0deg; }
        .a013-remolino span:nth-child(2) { --r: 18deg; }
        .a013-remolino span:nth-child(3) { --r: -18deg; }
        .a013-remolino span:nth-child(4) { --r: 36deg; }

        .a013-destello-central {
            position: absolute;
            left: 50%;
            top: 52%;

            width: 20px;
            height: 20px;

            border-radius: 50%;

            transform:
                translate(-50%, -50%)
                scale(.1);

            background: #ffffff;

            box-shadow:
                0 0 12px #ffffff,
                0 0 30px #9ed0ff,
                0 0 70px #5d9dff,
                0 0 120px rgba(70,130,255,.7);

            opacity: 0;
            z-index: 20;
        }

        .a013-presentacion {
            position: absolute;
            left: 50%;
            top: 52%;

            width: 100%;

            text-align: center;

            transform:
                translate(-50%, -50%)
                scale(.6);

            opacity: 0;

            z-index: 25;

            color: #f3f8ff;

            text-shadow:
                0 4px 10px rgba(0,0,0,.9),
                0 0 22px rgba(119,188,255,.75),
                0 0 45px rgba(77,130,255,.45);
        }

        .a013-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a013-numero {
            margin-top: 8px;

            font-size: 300px;
            font-weight: 900;
            line-height: .82;

            color: #d9ecff;

            text-shadow:
                0 6px 0 #4a73a2,
                0 10px 22px rgba(0,0,0,.9),
                0 0 28px rgba(127,195,255,.8);
        }

        .a013-subtitulo {
            margin-top: 24px;

            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;

            color: #ffd54f;

            text-shadow:
                0 0 9px rgba(255,213,79,.65);
        }

        .a013-chispas-finales {
            position: absolute;
            inset: 0;
            z-index: 30;
        }

        .a013-chispas-finales span {
            position: absolute;

            left: 50%;
            top: 52%;

            width: 5px;
            height: 5px;

            border-radius: 50%;

            background: #ffffff;

            box-shadow:
                0 0 9px #a8d7ff,
                0 0 18px #6faeff;

            opacity: 0;
        }
    `;

    contenedor.appendChild(estilo);

    const fondo =
        contenedor.querySelector(".a013-brillo-fondo");

    const polvo =
        [...contenedor.querySelectorAll(".a013-polvo span")];

    const remolino =
        contenedor.querySelector(".a013-remolino");

    const destello =
        contenedor.querySelector(".a013-destello-central");

    const presentacion =
        contenedor.querySelector(".a013-presentacion");

    const chispas =
        [...contenedor.querySelectorAll(".a013-chispas-finales span")];

    // ----------------------------------------------------------
    // 1. APARECE EL BRILLO MÁGICO
    // ----------------------------------------------------------

    await fondo.animate(
        [
            { opacity: 0, transform: "translate(-50%,-50%) scale(.45)" },
            { opacity: .9, transform: "translate(-50%,-50%) scale(1.05)" },
            { opacity: .65, transform: "translate(-50%,-50%) scale(1)" }
        ],
        {
            duration: 1200,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    // ----------------------------------------------------------
    // 2. EL POLVO ENTRA DESDE TODA LA PANTALLA
    // ----------------------------------------------------------

    await Promise.all(
        polvo.map((el, i) => {

            const angle =
                (i * 137.5) % 360;

            const distance =
                430 + (i % 8) * 65;

            const x =
                Math.cos(angle * Math.PI / 180) *
                distance;

            const y =
                Math.sin(angle * Math.PI / 180) *
                distance * .62;

            const giro =
                i % 2 === 0 ? 360 : -360;

            return el.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            `translate(${x}px, ${y}px) scale(.15)`
                    },
                    {
                        opacity: .9,
                        transform:
                            `translate(${x * .42}px, ${y * .42}px) scale(1)`
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(0,0) scale(1.15)`
                    }
                ],
                {
                    duration:
                        1250 + (i % 9) * 85,
                    delay:
                        (i % 15) * 25,
                    easing:
                        "cubic-bezier(.18,.78,.2,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    // ----------------------------------------------------------
    // 3. SE FORMA EL REMOLINO
    // ----------------------------------------------------------

    await remolino.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.2) rotate(-30deg)"
            },
            {
                opacity: .7,
                transform:
                    "translate(-50%,-50%) scale(.75) rotate(35deg)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1.15) rotate(100deg)"
            },
            {
                opacity: .65,
                transform:
                    "translate(-50%,-50%) scale(1.35) rotate(155deg)"
            }
        ],
        {
            duration: 1500,
            easing: "cubic-bezier(.2,.8,.2,1)",
            fill: "forwards"
        }
    ).finished;

    // ----------------------------------------------------------
    // 4. EL POLVO SE CONCENTRA EN EL CENTRO
    // ----------------------------------------------------------

    await Promise.all(
        polvo.map((el, i) => {

            const angle =
                (i * 137.5) % 360;

            const distance =
                190 + (i % 6) * 24;

            const x =
                Math.cos(angle * Math.PI / 180) *
                distance;

            const y =
                Math.sin(angle * Math.PI / 180) *
                distance * .55;

            return el.animate(
                [
                    {
                        opacity: 1,
                        transform: "translate(0,0) scale(1)"
                    },
                    {
                        opacity: .9,
                        transform:
                            `translate(${x}px, ${y}px) scale(.8)`
                    },
                    {
                        opacity: .65,
                        transform:
                            `translate(0,0) scale(.45)`
                    }
                ],
                {
                    duration:
                        1050 + (i % 7) * 70,
                    delay:
                        (i % 12) * 20,
                    easing:
                        "cubic-bezier(.25,.8,.2,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    // ----------------------------------------------------------
    // 5. DESTELLO CENTRAL
    // ----------------------------------------------------------

    await destello.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.1)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(4)"
            },
            {
                opacity: .75,
                transform:
                    "translate(-50%,-50%) scale(7)"
            },
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(10)"
            }
        ],
        {
            duration: 850,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    // ----------------------------------------------------------
    // 6. APARECE LA JORNADA
    // ----------------------------------------------------------

    await presentacion.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.55)"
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

    // ----------------------------------------------------------
    // 7. PEQUEÑAS CHISPAS ALREDEDOR
    // ----------------------------------------------------------

    await Promise.all(
        chispas.map((el, i) => {

            const angle =
                i * 18;

            const distance =
                260 + (i % 4) * 45;

            const x =
                Math.cos(angle * Math.PI / 180) *
                distance;

            const y =
                Math.sin(angle * Math.PI / 180) *
                distance * .58;

            return el.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            "translate(-50%,-50%) scale(.2)"
                    },
                    {
                        opacity: .9,
                        transform:
                            `translate(calc(-50% + ${x}px),
                                       calc(-50% + ${y}px))
                             scale(1.2)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(calc(-50% + ${x * 1.35}px),
                                       calc(-50% + ${y * 1.35}px))
                             scale(.25)`
                    }
                ],
                {
                    duration:
                        900 + (i % 5) * 90,
                    delay:
                        i * 25,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    await new Promise(resolve => setTimeout(resolve, 800));

    // ----------------------------------------------------------
    // 8. EL POLVO SE DISPERSA Y SE VA
    // ----------------------------------------------------------

    await Promise.all(
        polvo.map((el, i) => {

            const angle =
                (i * 137.5) % 360;

            const distance =
                300 + (i % 7) * 70;

            const x =
                Math.cos(angle * Math.PI / 180) *
                distance;

            const y =
                Math.sin(angle * Math.PI / 180) *
                distance * .65;

            return el.animate(
                [
                    {
                        opacity: .65,
                        transform: "translate(0,0) scale(.45)"
                    },
                    {
                        opacity: .35,
                        transform:
                            `translate(${x}px, ${y}px) scale(.75)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(${x * 1.45}px,
                                       ${y * 1.45}px)
                             scale(.2)`
                    }
                ],
                {
                    duration:
                        1100 + (i % 6) * 80,
                    delay:
                        (i % 10) * 30,
                    easing: "ease-in",
                    fill: "forwards"
                }
            ).finished;
        })
    );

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
                opacity: .85,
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

    await new Promise(resolve => setTimeout(resolve, 600));
}
