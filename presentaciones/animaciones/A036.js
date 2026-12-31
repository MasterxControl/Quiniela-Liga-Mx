export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A036 — CARTAS VOLTEÁNDOSE 🃏
    Una mesa oscura aparece.
    Varias cartas entran y se voltean una a una.
    Las cartas muestran destellos dorados y finalmente
    todas se alinean; la carta central se voltea y revela
    JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a036-contenedor">
            <div class="a036-mesa"></div>
            <div class="a036-brillo"></div>

            <div class="a036-cartas">
                <div class="a036-carta carta-1">
                    <div class="a036-frente">◆</div>
                    <div class="a036-reverso"></div>
                </div>
                <div class="a036-carta carta-2">
                    <div class="a036-frente">✦</div>
                    <div class="a036-reverso"></div>
                </div>
                <div class="a036-carta carta-3">
                    <div class="a036-frente">♠</div>
                    <div class="a036-reverso"></div>
                </div>
                <div class="a036-carta carta-4">
                    <div class="a036-frente">✧</div>
                    <div class="a036-reverso"></div>
                </div>
                <div class="a036-carta carta-5">
                    <div class="a036-frente">★</div>
                    <div class="a036-reverso"></div>
                </div>
            </div>

            <div class="a036-presentacion">
                <div class="a036-titulo">JORNADA</div>
                <div class="a036-numero">${numeroJornada}</div>
                <div class="a036-subtitulo">Liga MX</div>
            </div>

            <div class="a036-destellos"></div>
            <div class="a036-flash"></div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a036-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background:
                radial-gradient(
                    ellipse at 50% 42%,
                    #24272c 0%,
                    #0b0d11 58%,
                    #020304 100%
                );
            font-family: Arial, sans-serif;
            perspective: 1100px;
            pointer-events: none;
        }

        .a036-mesa {
            position: absolute;
            left: 50%;
            top: 56%;
            width: 900px;
            height: 420px;
            transform:
                translate(-50%,-50%)
                rotateX(62deg);
            border-radius: 50%;
            background:
                radial-gradient(
                    ellipse,
                    #20252a 0%,
                    #101317 60%,
                    #050607 100%
                );
            box-shadow:
                0 35px 70px rgba(0,0,0,.85),
                inset 0 0 60px rgba(0,0,0,.8);
            opacity: 0;
        }

        .a036-brillo {
            position: absolute;
            left: 50%;
            top: 48%;
            width: 560px;
            height: 220px;
            transform: translate(-50%,-50%);
            border-radius: 50%;
            background:
                radial-gradient(
                    ellipse,
                    rgba(255,214,90,.13),
                    transparent 68%
                );
            filter: blur(14px);
            opacity: 0;
        }

        .a036-cartas {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 700px;
            height: 340px;
            transform:
                translate(-50%,-50%)
                rotateX(8deg);
            transform-style: preserve-3d;
            z-index: 10;
        }

        .a036-carta {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 138px;
            height: 205px;
            margin-left: -69px;
            margin-top: -102px;
            border-radius: 13px;
            transform-style: preserve-3d;
            opacity: 0;
            box-shadow:
                0 18px 28px rgba(0,0,0,.65);
        }

        .carta-1 {
            transform:
                translate(-255px,35px)
                rotate(-20deg)
                rotateY(180deg);
        }

        .carta-2 {
            transform:
                translate(-130px,-12px)
                rotate(-10deg)
                rotateY(180deg);
        }

        .carta-3 {
            transform:
                translate(0,-25px)
                rotateY(180deg);
        }

        .carta-4 {
            transform:
                translate(130px,-12px)
                rotate(10deg)
                rotateY(180deg);
        }

        .carta-5 {
            transform:
                translate(255px,35px)
                rotate(20deg)
                rotateY(180deg);
        }

        .a036-frente,
        .a036-reverso {
            position: absolute;
            inset: 0;
            border-radius: 13px;
            backface-visibility: hidden;
        }

        .a036-frente {
            display: flex;
            align-items: center;
            justify-content: center;
            background:
                linear-gradient(
                    145deg,
                    #fffdf4,
                    #e8e2d3
                );
            border: 4px solid #d3a536;
            color: #b68118;
            font-size: 55px;
            font-weight: 900;
            box-shadow:
                inset 0 0 0 4px rgba(255,255,255,.8);
        }

        .a036-frente::before {
            content: "";
            position: absolute;
            inset: 10px;
            border: 1px solid rgba(184,129,24,.45);
            border-radius: 7px;
        }

        .a036-reverso {
            transform: rotateY(180deg);
            background:
                repeating-linear-gradient(
                    45deg,
                    #171b20 0 7px,
                    #252b31 7px 14px
                );
            border: 4px solid #d3a536;
            box-shadow:
                inset 0 0 0 5px #101317,
                inset 0 0 0 7px #d3a536;
        }

        .a036-reverso::after {
            content: "✦";
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%,-50%);
            color: #e3b746;
            font-size: 45px;
            text-shadow:
                0 0 14px rgba(255,213,79,.8);
        }

        .a036-presentacion {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 100%;
            text-align: center;
            transform:
                translate(-50%,-50%)
                scale(.08);
            opacity: 0;
            z-index: 50;
            color: #fff7dc;
            text-shadow:
                0 5px 12px rgba(0,0,0,.95),
                0 0 20px rgba(255,213,79,.7);
        }

        .a036-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a036-numero {
            margin-top: 8px;
            font-size: 300px;
            font-weight: 900;
            line-height: .82;
            color: #f0c64f;
            text-shadow:
                0 5px 0 #79570f,
                0 10px 22px rgba(0,0,0,.95),
                0 0 18px rgba(255,220,100,.8),
                0 0 42px rgba(255,194,45,.45);
        }

        .a036-subtitulo {
            margin-top: 24px;
            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;
            color: #ffd54f;
            text-shadow:
                0 0 10px rgba(255,213,79,.8);
        }

        .a036-destello {
            position: absolute;
            left: 50%;
            top: 50%;
            width: var(--tam);
            height: var(--tam);
            margin-left: calc(var(--tam) / -2);
            margin-top: calc(var(--tam) / -2);
            border-radius: 50%;
            background: #fff3b0;
            box-shadow:
                0 0 7px #fff,
                0 0 18px rgba(255,213,79,.8);
            opacity: 0;
            z-index: 55;
        }

        .a036-flash {
            position: absolute;
            inset: 0;
            background: #fff8dc;
            opacity: 0;
            z-index: 60;
        }
    `;

    contenedor.appendChild(estilo);

    const mesa = contenedor.querySelector(".a036-mesa");
    const brillo = contenedor.querySelector(".a036-brillo");
    const cartas = [...contenedor.querySelectorAll(".a036-carta")];
    const presentacion = contenedor.querySelector(".a036-presentacion");
    const destellosContenedor = contenedor.querySelector(".a036-destellos");
    const flash = contenedor.querySelector(".a036-flash");

    await Promise.all([
        mesa.animate(
            [
                { opacity: 0, transform: "translate(-50%,-50%) rotateX(62deg) scale(.75)" },
                { opacity: 1, transform: "translate(-50%,-50%) rotateX(62deg) scale(1)" }
            ],
            { duration: 900, easing: "ease-out", fill: "forwards" }
        ).finished,

        brillo.animate(
            [{ opacity: 0 }, { opacity: 1 }],
            { duration: 1000, fill: "forwards" }
        ).finished
    ]);

    for (let i = 0; i < cartas.length; i++) {
        const carta = cartas[i];

        const baseTransforms = [
            "translate(-255px,35px) rotate(-20deg)",
            "translate(-130px,-12px) rotate(-10deg)",
            "translate(0,-25px) rotate(0deg)",
            "translate(130px,-12px) rotate(10deg)",
            "translate(255px,35px) rotate(20deg)"
        ];

        await carta.animate(
            [
                {
                    opacity: 0,
                    transform:
                        `${baseTransforms[i]} rotateY(180deg) translateY(80px) scale(.8)`
                },
                {
                    opacity: 1,
                    transform:
                        `${baseTransforms[i]} rotateY(180deg) translateY(0) scale(1)`
                }
            ],
            {
                duration: 500,
                delay: i * 100,
                easing: "cubic-bezier(.15,.85,.2,1)",
                fill: "forwards"
            }
        ).finished;

        await carta.animate(
            [
                {
                    transform:
                        `${baseTransforms[i]} rotateY(180deg)`
                },
                {
                    transform:
                        `${baseTransforms[i]} rotateY(0deg)`
                }
            ],
            {
                duration: 650,
                easing: "cubic-bezier(.2,.8,.2,1)",
                fill: "forwards"
            }
        ).finished;
    }

    await cartas[2].animate(
        [
            {
                transform:
                    "translate(0,-25px) rotateY(0deg) scale(1)"
            },
            {
                transform:
                    "translate(0,-25px) rotateY(180deg) scale(1.08)"
            },
            {
                transform:
                    "translate(0,-25px) rotateY(360deg) scale(1)"
            }
        ],
        {
            duration: 900,
            easing: "ease-in-out",
            fill: "forwards"
        }
    ).finished;

    await flash.animate(
        [
            { opacity: 0 },
            { opacity: .24 },
            { opacity: 0 }
        ],
        {
            duration: 420,
            fill: "forwards"
        }
    ).finished;

    await presentacion.animate(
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
            easing: "cubic-bezier(.12,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    const destellos = [];

    for (let i = 0; i < 22; i++) {
        const d = document.createElement("span");
        d.className = "a036-destello";

        const tam = 2 + (i % 4);
        d.style.setProperty("--tam", `${tam}px`);
        destellosContenedor.appendChild(d);
        destellos.push(d);
    }

    await Promise.all(
        destellos.map((d, i) => {
            const angulo = i * 16.3;
            const distancia = 170 + (i % 6) * 45;
            const x = Math.cos(angulo * Math.PI / 180) * distancia;
            const y = Math.sin(angulo * Math.PI / 180) * distancia * .55;

            return d.animate(
                [
                    { opacity: 0, transform: "translate(0,0) scale(.1)" },
                    { opacity: .9, transform: `translate(${x * .4}px,${y * .4}px) scale(1.4)` },
                    { opacity: 0, transform: `translate(${x}px,${y}px) scale(.1)` }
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

    await new Promise(resolve => setTimeout(resolve, 500));
}
