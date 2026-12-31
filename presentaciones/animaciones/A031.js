export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A031 — CONFETI 🎉
    El espacio aparece oscuro y silencioso.
    Un primer cañón dispara confeti.
    Después otro y otro, hasta llenar la pantalla.
    El confeti cae, rebota y finalmente se arremolina
    hacia el centro para formar JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a031-contenedor">
            <div class="a031-brillo"></div>
            <div class="a031-canon canon-izq"></div>
            <div class="a031-canon canon-der"></div>
            <div class="a031-confeti"></div>

            <div class="a031-presentacion">
                <div class="a031-titulo">JORNADA</div>
                <div class="a031-numero">${numeroJornada}</div>
                <div class="a031-subtitulo">Liga MX</div>
            </div>

            <div class="a031-flash"></div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a031-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background:
                radial-gradient(
                    ellipse at 50% 45%,
                    #18202c 0%,
                    #080d15 48%,
                    #020408 100%
                );
            font-family: Arial, sans-serif;
            pointer-events: none;
        }

        .a031-brillo {
            position: absolute;
            left: 50%;
            top: 52%;
            width: 760px;
            height: 520px;
            transform: translate(-50%,-50%) scale(.2);
            border-radius: 50%;
            background:
                radial-gradient(
                    ellipse,
                    rgba(255,255,255,.13),
                    transparent 68%
                );
            filter: blur(25px);
            opacity: 0;
        }

        .a031-canon {
            position: absolute;
            bottom: 7%;
            width: 100px;
            height: 46px;
            border-radius: 50%;
            background:
                linear-gradient(
                    to bottom,
                    #2b323a,
                    #0a0e13
                );
            box-shadow:
                0 8px 18px rgba(0,0,0,.8);
            opacity: 0;
            z-index: 15;
        }

        .a031-canon::after {
            content: "";
            position: absolute;
            top: 7px;
            width: 42px;
            height: 30px;
            border-radius: 50%;
            background: #020407;
            box-shadow:
                inset 0 0 12px rgba(255,255,255,.12);
        }

        .a031-canon.canon-izq {
            left: 7%;
            transform: rotate(-17deg);
        }

        .a031-canon.canon-izq::after {
            right: -13px;
        }

        .a031-canon.canon-der {
            right: 7%;
            transform: rotate(17deg);
        }

        .a031-canon.canon-der::after {
            left: -13px;
        }

        .a031-pieza {
            position: absolute;
            left: 50%;
            top: -40px;
            width: var(--w);
            height: var(--h);
            margin-left: calc(var(--w) / -2);
            background: var(--c);
            border-radius: var(--r);
            box-shadow:
                0 1px 3px rgba(0,0,0,.35);
            opacity: 0;
            z-index: 25;
        }

        .a031-presentacion {
            position: absolute;
            left: 50%;
            top: 49%;
            width: 100%;
            text-align: center;
            transform:
                translate(-50%,-50%)
                scale(.15);
            opacity: 0;
            z-index: 45;
            color: #fff;
            text-shadow:
                0 5px 12px rgba(0,0,0,.95),
                0 0 18px rgba(255,255,255,.55);
        }

        .a031-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a031-numero {
            margin-top: 8px;
            font-size: 300px;
            font-weight: 900;
            line-height: .82;
            color: #fff;
            text-shadow:
                0 6px 0 #5d6570,
                0 10px 22px rgba(0,0,0,.95),
                0 0 14px rgba(255,255,255,.8);
        }

        .a031-subtitulo {
            margin-top: 24px;
            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;
            color: #ffd54f;
            text-shadow:
                0 0 9px rgba(255,213,79,.75);
        }

        .a031-flash {
            position: absolute;
            inset: 0;
            background: #fff;
            opacity: 0;
            z-index: 60;
        }
    `;

    contenedor.appendChild(estilo);

    const brillo = contenedor.querySelector(".a031-brillo");
    const cañones = [...contenedor.querySelectorAll(".a031-canon")];
    const confeti = contenedor.querySelector(".a031-confeti");
    const presentacion = contenedor.querySelector(".a031-presentacion");
    const flash = contenedor.querySelector(".a031-flash");

    const colores = [
        "#ff3b30", "#ffd60a", "#34c759",
        "#0a84ff", "#bf5af2", "#ff9f0a",
        "#ff375f", "#64d2ff", "#30d158"
    ];

    await brillo.animate(
        [
            { opacity: 0, transform: "translate(-50%,-50%) scale(.2)" },
            { opacity: .7, transform: "translate(-50%,-50%) scale(1)" }
        ],
        {
            duration: 900,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    1. LOS CAÑONES APARECEN
    ============================================================
    */

    await Promise.all(
        cañones.map((canon, i) =>
            canon.animate(
                [
                    { opacity: 0, transform: i ? "rotate(17deg) scale(.5)" : "rotate(-17deg) scale(.5)" },
                    { opacity: 1, transform: i ? "rotate(17deg) scale(1)" : "rotate(-17deg) scale(1)" }
                ],
                {
                    duration: 500,
                    delay: i * 180,
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    2. PRIMERA EXPLOSIÓN DE CONFETI
    ============================================================
    */

    async function disparar(origenX, origenY, cantidad, retraso) {

        const piezas = [];

        for (let i = 0; i < cantidad; i++) {

            const p = document.createElement("span");
            p.className = "a031-pieza";

            const w = 5 + (i % 5);
            const h = 9 + (i % 7);

            p.style.setProperty("--w", `${w}px`);
            p.style.setProperty("--h", `${h}px`);
            p.style.setProperty("--c", colores[i % colores.length]);
            p.style.setProperty(
                "--r",
                `${i % 3 === 0 ? 50 : 2}px`
            );

            p.style.left = `${origenX}%`;
            p.style.top = `${origenY}%`;

            confeti.appendChild(p);
            piezas.push(p);
        }

        await Promise.all(
            piezas.map((p, i) => {

                const angulo =
                    (i / cantidad) * Math.PI * 2;

                const fuerza =
                    230 + (i % 9) * 30;

                const vx =
                    Math.cos(angulo) * fuerza;

                const vy =
                    -Math.abs(
                        Math.sin(angulo) * fuerza
                    ) - 100;

                const rot =
                    180 + (i % 5) * 120;

                return p.animate(
                    [
                        {
                            opacity: 0,
                            transform:
                                `translate(0,0) rotate(0deg)`
                        },
                        {
                            opacity: 1,
                            transform:
                                `translate(
                                    ${vx * .45}px,
                                    ${vy * .45}px
                                )
                                rotate(${rot}deg)`
                        },
                        {
                            opacity: .95,
                            transform:
                                `translate(
                                    ${vx * .8}px,
                                    ${vy * .15 + 170}px
                                )
                                rotate(${rot * 2}deg)`
                        },
                        {
                            opacity: .8,
                            transform:
                                `translate(
                                    ${vx}px,
                                    ${vy * .05 + 390 + (i % 5) * 20}px
                                )
                                rotate(${rot * 3}deg)`
                        }
                    ],
                    {
                        duration:
                            1500 + (i % 7) * 90,
                        delay:
                            retraso + (i % 8) * 18,
                        easing:
                            "cubic-bezier(.12,.65,.22,1)",
                        fill: "forwards"
                    }
                ).finished;
            })
        );
    }

    await disparar(10, 82, 38, 0);
    await disparar(90, 82, 38, 100);

    /*
    ============================================================
    3. UNA SEGUNDA LLUVIA LLENA LA PANTALLA
    ============================================================
    */

    const lluvia = [];

    for (let i = 0; i < 65; i++) {

        const p = document.createElement("span");
        p.className = "a031-pieza";

        const w = 5 + (i % 5);
        const h = 8 + (i % 8);

        p.style.setProperty("--w", `${w}px`);
        p.style.setProperty("--h", `${h}px`);
        p.style.setProperty("--c", colores[(i + 3) % colores.length]);
        p.style.setProperty("--r", `${i % 2 ? 2 : 50}px`);

        p.style.left = `${8 + (i * 13.7) % 84}%`;
        p.style.top = `${-5 - (i % 7) * 4}%`;

        confeti.appendChild(p);
        lluvia.push(p);
    }

    await Promise.all(
        lluvia.map((p, i) => {

            const x =
                -170 + (i * 73) % 340;

            const y =
                480 + (i % 9) * 28;

            return p.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            "translate(0,0) rotate(0deg)"
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(${x * .3}px,${y * .45}px)
                             rotate(${120 + i * 41}deg)`
                    },
                    {
                        opacity: .85,
                        transform:
                            `translate(${x}px,${y}px)
                             rotate(${360 + i * 57}deg)`
                    }
                ],
                {
                    duration:
                        1600 + (i % 8) * 75,
                    delay:
                        i * 12,
                    easing: "ease-in",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    4. EL CONFETI CAMBIA DE DIRECCIÓN
       Y SE ARREMOLINA HACIA EL CENTRO.
    ============================================================
    */

    const todas =
        [...confeti.querySelectorAll(".a031-pieza")];

    await Promise.all(
        todas.map((p, i) => {

            const angulo =
                i * 0.73;

            const distancia =
                180 + (i % 9) * 35;

            const x =
                Math.cos(angulo) * distancia;

            const y =
                Math.sin(angulo) * distancia;

            return p.animate(
                [
                    {
                        opacity: .8
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(${x}px,${y}px)
                             rotate(${i * 73}deg)`
                    },
                    {
                        opacity: 0,
                        transform:
                            "translate(0,0) rotate(720deg) scale(.2)"
                    }
                ],
                {
                    duration:
                        1250 + (i % 6) * 55,
                    delay:
                        i * 8,
                    easing:
                        "cubic-bezier(.55,.05,.8,.35)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    5. EL CENTRO QUEDA LIBRE Y APARECE JORNADA
    ============================================================
    */

    await flash.animate(
        [
            { opacity: 0 },
            { opacity: .3 },
            { opacity: 0 }
        ],
        {
            duration: 450,
            fill: "forwards"
        }
    ).finished;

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
            duration: 1150,
            easing: "cubic-bezier(.14,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    await new Promise(
        resolve => setTimeout(resolve, 1100)
    );

    /*
    ============================================================
    6. SALIDA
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
