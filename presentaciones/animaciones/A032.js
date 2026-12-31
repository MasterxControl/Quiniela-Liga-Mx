export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A032 — CINTAS DE CAMPEÓN 🏆🎗️
    Cintas largas y elegantes aparecen desde los laterales.
    Se cruzan, giran y forman una gran composición de celebración.
    Finalmente las cintas se tensan hacia el centro y dejan
    aparecer JORNADA como si fuera el premio principal.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a032-contenedor">

            <div class="a032-brillo"></div>

            <div class="a032-cinta cinta-1"></div>
            <div class="a032-cinta cinta-2"></div>
            <div class="a032-cinta cinta-3"></div>
            <div class="a032-cinta cinta-4"></div>
            <div class="a032-cinta cinta-5"></div>

            <div class="a032-medallon">
                <div class="a032-medallon-borde">
                    <span>🏆</span>
                </div>
            </div>

            <div class="a032-presentacion">
                <div class="a032-titulo">JORNADA</div>
                <div class="a032-numero">${numeroJornada}</div>
                <div class="a032-subtitulo">Liga MX</div>
            </div>

            <div class="a032-destellos"></div>
            <div class="a032-flash"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a032-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            box-sizing: border-box;
            pointer-events: none;

            background:
                radial-gradient(
                    ellipse at 50% 48%,
                    #21170b 0%,
                    #0d0a06 42%,
                    #030302 82%,
                    #000 100%
                );

            font-family: Arial, sans-serif;
        }

        .a032-brillo {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 700px;
            height: 520px;

            transform:
                translate(-50%,-50%)
                scale(.25);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(255,198,55,.24),
                    rgba(255,174,30,.06) 45%,
                    transparent 72%
                );

            filter: blur(25px);

            opacity: 0;
        }

        .a032-cinta {
            position: absolute;

            width: 92px;
            height: 760px;

            left: 50%;
            top: 50%;

            transform-origin: center center;

            border-radius: 28px;

            opacity: 0;

            background:
                linear-gradient(
                    90deg,
                    #7b5413 0%,
                    #d7a83b 18%,
                    #fff0a4 38%,
                    #d4a334 58%,
                    #8a5d13 100%
                );

            box-shadow:
                inset 8px 0 10px rgba(255,255,255,.22),
                inset -9px 0 12px rgba(0,0,0,.35),
                0 0 18px rgba(255,194,45,.22);

            z-index: 12;
        }

        .a032-cinta::before {
            content: "";

            position: absolute;
            left: 18px;
            top: 0;

            width: 9px;
            height: 100%;

            background:
                rgba(255,255,255,.22);

            filter: blur(3px);

            border-radius: 50%;
        }

        .a032-cinta::after {
            content: "";

            position: absolute;

            left: -1px;
            bottom: -1px;

            width: 94px;
            height: 75px;

            background:
                linear-gradient(
                    135deg,
                    transparent 0 48%,
                    #8c6017 49% 51%,
                    transparent 52%
                ),
                linear-gradient(
                    45deg,
                    transparent 0 48%,
                    #8c6017 49% 51%,
                    transparent 52%
                );
        }

        .a032-cinta.cinta-1 {
            transform:
                translate(-50%,-50%)
                rotate(-48deg)
                scale(.15);
        }

        .a032-cinta.cinta-2 {
            transform:
                translate(-50%,-50%)
                rotate(48deg)
                scale(.15);
        }

        .a032-cinta.cinta-3 {
            transform:
                translate(-50%,-50%)
                rotate(-23deg)
                scale(.15);
        }

        .a032-cinta.cinta-4 {
            transform:
                translate(-50%,-50%)
                rotate(23deg)
                scale(.15);
        }

        .a032-cinta.cinta-5 {
            transform:
                translate(-50%,-50%)
                rotate(0deg)
                scale(.12);
        }

        .a032-medallon {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 180px;
            height: 180px;

            transform:
                translate(-50%,-50%)
                scale(.15);

            border-radius: 50%;

            background:
                radial-gradient(
                    circle at 32% 27%,
                    #fff2a7 0%,
                    #d9aa3c 35%,
                    #9a6818 67%,
                    #4d3008 100%
                );

            box-shadow:
                0 0 18px rgba(255,211,79,.75),
                0 0 45px rgba(255,185,38,.4),
                inset 0 0 0 5px rgba(255,239,152,.55),
                inset 0 0 0 12px rgba(116,73,12,.5);

            opacity: 0;

            z-index: 30;
        }

        .a032-medallon-borde {
            position: absolute;
            inset: 18px;

            border:
                3px solid rgba(255,240,153,.65);

            border-radius: 50%;

            display: flex;
            align-items: center;
            justify-content: center;

            box-shadow:
                inset 0 0 15px rgba(255,245,171,.35);
        }

        .a032-medallon-borde span {
            font-size: 62px;

            filter:
                drop-shadow(0 3px 4px rgba(0,0,0,.65));
        }

        .a032-presentacion {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 100%;

            text-align: center;

            transform:
                translate(-50%,-50%)
                scale(.12);

            opacity: 0;

            z-index: 50;

            color: #fff8dc;

            text-shadow:
                0 5px 12px rgba(0,0,0,.95),
                0 0 18px rgba(255,213,79,.8),
                0 0 45px rgba(255,179,33,.5);
        }

        .a032-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a032-numero {
            margin-top: 8px;

            font-size: 300px;
            font-weight: 900;
            line-height: .82;

            color: #fff6c7;

            text-shadow:
                0 6px 0 #8a641e,
                0 10px 22px rgba(0,0,0,.95),
                0 0 15px #fff0a0,
                0 0 40px rgba(255,199,57,.75);
        }

        .a032-subtitulo {
            margin-top: 24px;

            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;

            color: #ffd54f;

            text-shadow:
                0 0 9px rgba(255,213,79,.8);
        }

        .a032-destello {
            position: absolute;

            left: 50%;
            top: 50%;

            width: var(--tam);
            height: var(--tam);

            margin-left:
                calc(var(--tam) / -2);
            margin-top:
                calc(var(--tam) / -2);

            border-radius: 50%;

            background: #fff6bf;

            box-shadow:
                0 0 7px #fff,
                0 0 18px #ffd95a;

            opacity: 0;

            z-index: 55;
        }

        .a032-flash {
            position: absolute;
            inset: 0;

            background: #fff9df;

            opacity: 0;

            z-index: 60;
        }
    `;

    contenedor.appendChild(estilo);

    const brillo =
        contenedor.querySelector(".a032-brillo");

    const cintas =
        [...contenedor.querySelectorAll(".a032-cinta")];

    const medallon =
        contenedor.querySelector(".a032-medallon");

    const presentacion =
        contenedor.querySelector(".a032-presentacion");

    const destellosContenedor =
        contenedor.querySelector(".a032-destellos");

    const flash =
        contenedor.querySelector(".a032-flash");

    /*
    ============================================================
    1. APARECE EL RESPLANDOR DORADO
    ============================================================
    */

    await brillo.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.25)"
            },
            {
                opacity: .8,
                transform:
                    "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 1000,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    2. LAS CINTAS CAEN DESDE ARRIBA Y LOS LATERALES
    ============================================================
    */

    await Promise.all(
        cintas.map((cinta, i) => {

            const angulos =
                [-48, 48, -23, 23, 0];

            const escalaFinal =
                i === 4 ? 1 : 1.05;

            return cinta.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            `translate(
                                ${i === 4 ? 0 : (i % 2 ? 260 : -260)}px,
                                ${i === 4 ? -360 : -260}px
                             )
                             rotate(${angulos[i]}deg)
                             scale(.12)`
                    },
                    {
                        opacity: .95,
                        transform:
                            `translate(
                                ${i === 4 ? 0 : (i % 2 ? 150 : -150)}px,
                                ${i === 4 ? -120 : -70}px
                             )
                             rotate(${angulos[i]}deg)
                             scale(.65)`
                    },
                    {
                        opacity: .9,
                        transform:
                            `translate(0,0)
                             rotate(${angulos[i]}deg)
                             scale(${escalaFinal})`
                    }
                ],
                {
                    duration:
                        1250 + i * 110,
                    delay:
                        i * 110,
                    easing:
                        "cubic-bezier(.15,.85,.18,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    3. LAS CINTAS GIRAN COMO BANDA DE CAMPEÓN
    ============================================================
    */

    await Promise.all(
        cintas.map((cinta, i) => {

            const angulos =
                [-48, 48, -23, 23, 0];

            return cinta.animate(
                [
                    {
                        transform:
                            `translate(0,0)
                             rotate(${angulos[i]}deg)
                             scale(${i === 4 ? 1 : 1.05})`
                    },
                    {
                        transform:
                            `translate(
                                ${i % 2 ? -28 : 28}px,
                                ${i % 2 ? 18 : -18}px
                             )
                             rotate(${angulos[i] + (i % 2 ? 9 : -9)}deg)
                             scale(${i === 4 ? 1.06 : 1.1})`
                    },
                    {
                        transform:
                            `translate(
                                ${i % 2 ? 18 : -18}px,
                                ${i % 2 ? -12 : 12}px
                             )
                             rotate(${angulos[i] + (i % 2 ? -7 : 7)}deg)
                             scale(${i === 4 ? 1 : 1.05})`
                    }
                ],
                {
                    duration:
                        1500 + i * 100,
                    easing: "ease-in-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    4. EL MEDALLÓN APARECE ENTRE LAS CINTAS
    ============================================================
    */

    await medallon.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.12) rotate(-30deg)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1.12) rotate(8deg)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1) rotate(0deg)"
            }
        ],
        {
            duration: 1000,
            easing:
                "cubic-bezier(.15,.9,.2,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    5. LAS CINTAS SE ABREN
    ============================================================
    */

    await Promise.all(
        cintas.map((cinta, i) => {

            const angulos =
                [-48, 48, -23, 23, 0];

            const x =
                i === 4 ? 0 : (i % 2 ? 240 : -240);

            const y =
                i === 4 ? -20 : 30;

            return cinta.animate(
                [
                    {
                        opacity: .9,
                        transform:
                            `translate(0,0)
                             rotate(${angulos[i]}deg)
                             scale(${i === 4 ? 1 : 1.05})`
                    },
                    {
                        opacity: .55,
                        transform:
                            `translate(${x}px,${y}px)
                             rotate(${angulos[i] + (i % 2 ? 16 : -16)}deg)
                             scale(.78)`
                    }
                ],
                {
                    duration:
                        900 + i * 70,
                    easing:
                        "cubic-bezier(.2,.85,.2,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    6. EL MEDALLÓN SE CONVIERTE EN DESTELLO
    ============================================================
    */

    await medallon.animate(
        [
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1)"
            },
            {
                opacity: .85,
                transform:
                    "translate(-50%,-50%) scale(1.35)"
            },
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(2.3)"
            }
        ],
        {
            duration: 700,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    7. APARECE JORNADA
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
            duration: 1200,
            easing:
                "cubic-bezier(.14,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    8. DESTELLOS DORADOS
    ============================================================
    */

    const destellos = [];

    for (let i = 0; i < 26; i++) {

        const d =
            document.createElement("span");

        d.className =
            "a032-destello";

        const tam =
            3 + (i % 4);

        d.style.setProperty(
            "--tam",
            `${tam}px`
        );

        destellosContenedor.appendChild(d);
        destellos.push(d);
    }

    await Promise.all(
        destellos.map((d, i) => {

            const angulo =
                i * 13.85;

            const distancia =
                190 + (i % 6) * 55;

            const x =
                Math.cos(
                    angulo * Math.PI / 180
                ) * distancia;

            const y =
                Math.sin(
                    angulo * Math.PI / 180
                ) * distancia * .62;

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
                                calc(-50% + ${x * .35}px),
                                calc(-50% + ${y * .35}px)
                             )
                             scale(1.5)`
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
                        750 + (i % 5) * 60,
                    delay:
                        i * 16,
                    easing:
                        "ease-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    await flash.animate(
        [
            { opacity: 0 },
            { opacity: .2 },
            { opacity: 0 }
        ],
        {
            duration: 400,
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
