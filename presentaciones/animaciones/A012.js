export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A012 — EXPLOSIÓN
    La pantalla queda en calma...
    una pequeña chispa aparece...
    BOOM 💥
    la onda expansiva limpia la escena
    y la Jornada queda revelada.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a012-contenedor">

            <div class="a012-destellos">
                <span></span><span></span><span></span>
                <span></span><span></span><span></span>
            </div>

            <div class="a012-chispa">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
            </div>

            <div class="a012-explosion">
                <div class="a012-nucleo"></div>
                <div class="a012-anillo"></div>
                <div class="a012-onda"></div>
                <div class="a012-onda a012-onda-2"></div>
            </div>

            <div class="a012-particulas">
                ${Array.from({length: 34}, (_, i) =>
                    `<span style="--i:${i}"></span>`
                ).join("")}
            </div>

            <div class="a012-humo">
                <span></span><span></span><span></span>
            </div>

            <div class="a012-presentacion">
                <div class="a012-titulo">JORNADA</div>
                <div class="a012-numero">${numeroJornada}</div>
                <div class="a012-subtitulo">Liga MX</div>
            </div>

            <div class="a012-flash"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a012-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            box-sizing: border-box;
            pointer-events: none;
            font-family: Arial, sans-serif;
            background:
                radial-gradient(circle at 50% 55%,
                    #30333a 0%,
                    #15171c 34%,
                    #07080b 72%,
                    #020204 100%);
        }

        .a012-contenedor::before {
            content: "";
            position: absolute;
            inset: 0;
            background:
                radial-gradient(circle at 50% 55%,
                    rgba(255,160,55,.10),
                    transparent 25%),
                linear-gradient(
                    to bottom,
                    rgba(255,255,255,.03),
                    transparent 45%
                );
        }

        .a012-destellos {
            position: absolute;
            inset: 0;
            z-index: 3;
        }

        .a012-destellos span {
            position: absolute;
            width: 4px;
            height: 4px;
            border-radius: 50%;
            background: #ffd27a;
            box-shadow: 0 0 10px #ff9d27;
            opacity: 0;
        }

        .a012-destellos span:nth-child(1) { left: 18%; top: 30%; }
        .a012-destellos span:nth-child(2) { left: 31%; top: 65%; }
        .a012-destellos span:nth-child(3) { left: 73%; top: 28%; }
        .a012-destellos span:nth-child(4) { left: 82%; top: 62%; }
        .a012-destellos span:nth-child(5) { left: 61%; top: 18%; }
        .a012-destellos span:nth-child(6) { left: 39%; top: 24%; }

        .a012-chispa {
            position: absolute;
            left: 50%;
            top: 53%;
            width: 40px;
            height: 40px;
            z-index: 12;
            transform: translate(-50%, -50%);
        }

        .a012-chispa span {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 5px;
            height: 65px;
            transform-origin: 50% 100%;
            transform:
                translate(-50%, -100%)
                rotate(calc(var(--r, 0deg)))
                scaleY(.05);
            border-radius: 50%;
            background: linear-gradient(to top, transparent, #fff3b0, #ff8c18);
            box-shadow: 0 0 12px #ff9c2b;
            opacity: 0;
        }

        .a012-chispa span:nth-child(1) { --r: 0deg; }
        .a012-chispa span:nth-child(2) { --r: 45deg; }
        .a012-chispa span:nth-child(3) { --r: 90deg; }
        .a012-chispa span:nth-child(4) { --r: 135deg; }
        .a012-chispa span:nth-child(5) { --r: 180deg; }
        .a012-chispa span:nth-child(6) { --r: 225deg; }
        .a012-chispa span:nth-child(7) { --r: 270deg; }
        .a012-chispa span:nth-child(8) { --r: 315deg; }

        .a012-explosion {
            position: absolute;
            left: 50%;
            top: 53%;
            width: 20px;
            height: 20px;
            transform: translate(-50%, -50%);
            z-index: 15;
        }

        .a012-nucleo {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            transform: translate(-50%, -50%);
            background: #fff8d2;
            box-shadow:
                0 0 15px #fff4a0,
                0 0 35px #ffb02e,
                0 0 75px #ff6b00;
            opacity: 0;
        }

        .a012-anillo,
        .a012-onda {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 30px;
            height: 30px;
            border: 5px solid rgba(255,178,48,.8);
            border-radius: 50%;
            transform: translate(-50%, -50%) scale(.1);
            opacity: 0;
            box-shadow: 0 0 18px rgba(255,120,10,.65);
        }

        .a012-onda-2 {
            border-width: 3px;
            border-color: rgba(255,224,135,.6);
        }

        .a012-particulas {
            position: absolute;
            inset: 0;
            z-index: 16;
        }

        .a012-particulas span {
            position: absolute;
            left: 50%;
            top: 53%;
            width: calc(4px + (var(--i) % 4) * 2px);
            height: calc(4px + (var(--i) % 4) * 2px);
            border-radius: 50%;
            background: #e9b56a;
            box-shadow: 0 0 8px rgba(255,157,40,.75);
            opacity: 0;
        }

        .a012-humo {
            position: absolute;
            inset: 0;
            z-index: 18;
            opacity: 0;
        }

        .a012-humo span {
            position: absolute;
            left: 50%;
            top: 54%;
            width: 180px;
            height: 110px;
            border-radius: 50%;
            background: rgba(55,57,61,.7);
            filter: blur(22px);
            transform: translate(-50%, -50%) scale(.25);
        }

        .a012-humo span:nth-child(2) {
            margin-left: -120px;
            margin-top: 45px;
        }

        .a012-humo span:nth-child(3) {
            margin-left: 130px;
            margin-top: 35px;
        }

        .a012-presentacion {
            position: absolute;
            left: 50%;
            top: 52%;
            width: 100%;
            z-index: 25;
            text-align: center;
            color: #fff4d3;
            opacity: 0;
            transform: translate(-50%, -50%) scale(.65);
            text-shadow:
                0 4px 10px rgba(0,0,0,.95),
                0 0 24px rgba(255,183,61,.55);
        }

        .a012-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a012-numero {
            margin-top: 8px;
            font-size: 300px;
            font-weight: 900;
            line-height: .82;
            color: #e8b85f;
            text-shadow:
                0 7px 0 #70441f,
                0 12px 25px rgba(0,0,0,.9),
                0 0 30px rgba(255,194,91,.5);
        }

        .a012-subtitulo {
            margin-top: 22px;
            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;
            color: #ffd54f;
        }

        .a012-flash {
            position: absolute;
            inset: 0;
            z-index: 40;
            background: #fff8d8;
            opacity: 0;
            pointer-events: none;
        }
    `;

    contenedor.appendChild(estilo);

    const chispa = contenedor.querySelector(".a012-chispa");
    const nucleo = contenedor.querySelector(".a012-nucleo");
    const anillo = contenedor.querySelector(".a012-anillo");
    const ondas = contenedor.querySelectorAll(".a012-onda");
    const particulas = [...contenedor.querySelectorAll(".a012-particulas span")];
    const humo = contenedor.querySelector(".a012-humo");
    const humoSpans = [...humo.children];
    const presentacion = contenedor.querySelector(".a012-presentacion");
    const flash = contenedor.querySelector(".a012-flash");
    const destellos = [...contenedor.querySelectorAll(".a012-destellos span")];

    // Pequeños destellos antes de la explosión.
    await Promise.all(
        destellos.map((el, i) =>
            el.animate(
                [
                    { opacity: 0, transform: "scale(.2)" },
                    { opacity: .8, transform: "scale(1.4)" },
                    { opacity: 0, transform: "scale(.3)" }
                ],
                {
                    duration: 650,
                    delay: i * 95,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished
        )
    );

    // La chispa central crece rápidamente.
    await Promise.all(
        [...chispa.children].map((el, i) =>
            el.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            "translate(-50%,-100%) rotate(var(--r)) scaleY(.05)"
                    },
                    {
                        opacity: 1,
                        transform:
                            "translate(-50%,-100%) rotate(var(--r)) scaleY(1)"
                    },
                    {
                        opacity: 0,
                        transform:
                            "translate(-50%,-100%) rotate(var(--r)) scaleY(1.35)"
                    }
                ],
                {
                    duration: 500,
                    delay: i * 20,
                    easing: "cubic-bezier(.2,.9,.2,1)",
                    fill: "forwards"
                }
            ).finished
        )
    );

    // ¡BOOM!
    await Promise.all([
        nucleo.animate(
            [
                { opacity: 0, transform: "translate(-50%,-50%) scale(.2)" },
                { opacity: 1, transform: "translate(-50%,-50%) scale(5)" },
                { opacity: .7, transform: "translate(-50%,-50%) scale(9)" },
                { opacity: 0, transform: "translate(-50%,-50%) scale(13)" }
            ],
            {
                duration: 750,
                easing: "cubic-bezier(.15,.85,.2,1)",
                fill: "forwards"
            }
        ).finished,

        anillo.animate(
            [
                { opacity: 0, transform: "translate(-50%,-50%) scale(.1)" },
                { opacity: 1, transform: "translate(-50%,-50%) scale(3)" },
                { opacity: .8, transform: "translate(-50%,-50%) scale(13)" },
                { opacity: 0, transform: "translate(-50%,-50%) scale(25)" }
            ],
            {
                duration: 1000,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished,

        ondas[1].animate(
            [
                { opacity: 0, transform: "translate(-50%,-50%) scale(.1)" },
                { opacity: .8, transform: "translate(-50%,-50%) scale(2)" },
                { opacity: .5, transform: "translate(-50%,-50%) scale(9)" },
                { opacity: 0, transform: "translate(-50%,-50%) scale(19)" }
            ],
            {
                duration: 1300,
                delay: 120,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished
    ]);

    // Partículas salen disparadas desde el centro.
    await Promise.all(
        particulas.map((el, i) => {
            const angle = i * 10.6 + (i % 3) * 8;
            const distance = 300 + (i % 7) * 75;
            const x = Math.cos(angle * Math.PI / 180) * distance;
            const y = Math.sin(angle * Math.PI / 180) * distance;

            return el.animate(
                [
                    {
                        opacity: 0,
                        transform: "translate(-50%,-50%) scale(.2)"
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(calc(-50% + ${x * .55}px), calc(-50% + ${y * .55}px)) scale(1)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(.35)`
                    }
                ],
                {
                    duration: 1100 + (i % 6) * 80,
                    delay: i * 12,
                    easing: "cubic-bezier(.15,.75,.2,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    // Humo que queda después de la explosión.
    await Promise.all(
        humoSpans.map((el, i) =>
            el.animate(
                [
                    {
                        opacity: 0,
                        transform: "translate(-50%,-50%) scale(.2)"
                    },
                    {
                        opacity: .55,
                        transform:
                            `translate(-50%, calc(-50% - ${i * 20}px)) scale(1)`
                    },
                    {
                        opacity: .25,
                        transform:
                            `translate(-50%, calc(-50% - ${110 + i * 30}px)) scale(1.45)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(-50%, calc(-50% - ${220 + i * 35}px)) scale(1.8)`
                    }
                ],
                {
                    duration: 1800,
                    delay: i * 120,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished
        )
    );

    // La explosión limpia la pantalla y revela la Jornada.
    await presentacion.animate(
        [
            {
                opacity: 0,
                transform: "translate(-50%,-50%) scale(.45)"
            },
            {
                opacity: 1,
                transform: "translate(-50%,-50%) scale(1.08)"
            },
            {
                opacity: 1,
                transform: "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 1100,
            easing: "cubic-bezier(.2,.9,.2,1)",
            fill: "forwards"
        }
    ).finished;

    await new Promise(resolve => setTimeout(resolve, 900));

    await flash.animate(
        [
            { opacity: 0 },
            { opacity: .55 },
            { opacity: 0 }
        ],
        {
            duration: 650,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    await presentacion.animate(
        [
            {
                opacity: 1,
                transform: "translate(-50%,-50%) scale(1)"
            },
            {
                opacity: .8,
                transform: "translate(-50%,-50%) scale(1.05)"
            },
            {
                opacity: 0,
                transform: "translate(-50%,-50%) scale(1.14)"
            }
        ],
        {
            duration: 850,
            easing: "ease-in",
            fill: "forwards"
        }
    ).finished;

    await new Promise(resolve => setTimeout(resolve, 600));
}
