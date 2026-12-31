export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A034 — TINTA EXPANDIÉNDOSE 🖋️
    Una gota de tinta cae sobre una superficie clara.
    La tinta se expande lentamente, forma ondas y manchas,
    cubre el lienzo y finalmente el centro queda limpio para
    revelar JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a034-contenedor">
            <div class="a034-lienzo"></div>
            <div class="a034-onda onda-1"></div>
            <div class="a034-onda onda-2"></div>
            <div class="a034-onda onda-3"></div>
            <div class="a034-tinta"></div>
            <div class="a034-gota"></div>

            <div class="a034-presentacion">
                <div class="a034-titulo">JORNADA</div>
                <div class="a034-numero">${numeroJornada}</div>
                <div class="a034-subtitulo">Liga MX</div>
            </div>

            <div class="a034-destellos"></div>
            <div class="a034-flash"></div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a034-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background: #dedbd3;
            font-family: Arial, sans-serif;
            pointer-events: none;
        }

        .a034-lienzo {
            position: absolute;
            inset: 0;
            background:
                radial-gradient(
                    ellipse at 50% 50%,
                    #f5f2ea 0%,
                    #ddd9d0 68%,
                    #bcb8ae 100%
                );
        }

        .a034-gota {
            position: absolute;
            left: 50%;
            top: -85px;
            width: 46px;
            height: 68px;
            margin-left: -23px;
            border-radius: 55% 55% 60% 60%;
            background:
                radial-gradient(
                    circle at 35% 25%,
                    #59606a 0%,
                    #15191f 28%,
                    #020407 72%
                );
            box-shadow:
                0 12px 18px rgba(0,0,0,.25);
            opacity: 0;
            z-index: 12;
        }

        .a034-tinta {
            position: absolute;
            left: 50%;
            top: 51%;
            width: 80px;
            height: 80px;
            margin: -40px;
            border-radius: 50%;
            background:
                radial-gradient(
                    circle,
                    #030508 0%,
                    #0b0f14 52%,
                    rgba(8,12,17,.7) 72%,
                    transparent 74%
                );
            transform: scale(.05);
            opacity: 0;
            z-index: 10;
            filter: blur(.2px);
        }

        .a034-onda {
            position: absolute;
            left: 50%;
            top: 51%;
            width: 70px;
            height: 70px;
            margin: -35px;
            border: 5px solid rgba(8,12,17,.72);
            border-radius: 50%;
            transform: scale(.1);
            opacity: 0;
            z-index: 9;
        }

        .a034-onda.onda-2 {
            border-width: 3px;
        }

        .a034-onda.onda-3 {
            border-width: 2px;
        }

        .a034-presentacion {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 100%;
            text-align: center;
            transform:
                translate(-50%,-50%)
                scale(.1);
            opacity: 0;
            z-index: 50;
            color: #171b20;
            text-shadow:
                0 4px 10px rgba(255,255,255,.8),
                0 0 18px rgba(255,255,255,.75);
        }

        .a034-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a034-numero {
            margin-top: 8px;
            font-size: 300px;
            font-weight: 900;
            line-height: .82;
            color: #171b20;
            text-shadow:
                0 5px 0 #69717a,
                0 9px 20px rgba(0,0,0,.35),
                0 0 16px rgba(0,0,0,.2);
        }

        .a034-subtitulo {
            margin-top: 24px;
            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;
            color: #c28c20;
            text-shadow:
                0 1px 0 #fff,
                0 0 8px rgba(194,140,32,.25);
        }

        .a034-mancha {
            position: absolute;
            left: var(--x);
            top: var(--y);
            width: var(--w);
            height: var(--h);
            margin-left: calc(var(--w) / -2);
            margin-top: calc(var(--h) / -2);
            border-radius: 47% 53% 62% 38% / 44% 37% 63% 56%;
            background: #070a0e;
            opacity: 0;
            transform: scale(.1) rotate(var(--rot));
            filter: blur(var(--blur));
            z-index: 8;
        }

        .a034-destello {
            position: absolute;
            left: 50%;
            top: 50%;
            width: var(--tam);
            height: var(--tam);
            margin-left: calc(var(--tam) / -2);
            margin-top: calc(var(--tam) / -2);
            border-radius: 50%;
            background: #fff;
            box-shadow:
                0 0 7px #fff,
                0 0 16px rgba(255,255,255,.8);
            opacity: 0;
            z-index: 55;
        }

        .a034-flash {
            position: absolute;
            inset: 0;
            background: #fff;
            opacity: 0;
            z-index: 60;
        }
    `;

    contenedor.appendChild(estilo);

    const gota = contenedor.querySelector(".a034-gota");
    const tinta = contenedor.querySelector(".a034-tinta");
    const ondas = [...contenedor.querySelectorAll(".a034-onda")];
    const presentacion = contenedor.querySelector(".a034-presentacion");
    const destellosContenedor = contenedor.querySelector(".a034-destellos");
    const flash = contenedor.querySelector(".a034-flash");

    /*
    ============================================================
    1. LA GOTA CAE
    ============================================================
    */

    await gota.animate(
        [
            {
                opacity: 0,
                transform: "translateY(0) scale(.7)"
            },
            {
                opacity: 1,
                transform: "translateY(300px) scale(1)"
            },
            {
                opacity: 1,
                transform: "translateY(650px) scale(1)"
            }
        ],
        {
            duration: 1200,
            easing: "cubic-bezier(.15,.7,.2,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    2. IMPACTO Y PRIMERA EXPANSIÓN
    ============================================================
    */

    await Promise.all([
        tinta.animate(
            [
                {
                    opacity: 0,
                    transform: "scale(.05)"
                },
                {
                    opacity: 1,
                    transform: "scale(1)"
                },
                {
                    opacity: .95,
                    transform: "scale(5)"
                },
                {
                    opacity: .9,
                    transform: "scale(11)"
                }
            ],
            {
                duration: 1400,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished,

        ...ondas.map((onda, i) =>
            onda.animate(
                [
                    {
                        opacity: 0,
                        transform: "scale(.1)"
                    },
                    {
                        opacity: .7,
                        transform: `scale(${5 + i * 2})`
                    },
                    {
                        opacity: 0,
                        transform: `scale(${12 + i * 3})`
                    }
                ],
                {
                    duration: 1500 + i * 260,
                    delay: i * 150,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished
        )
    ]);

    /*
    ============================================================
    3. MANCHAS IRREGULARES SALEN DEL CENTRO
    ============================================================
    */

    const manchas = [];

    for (let i = 0; i < 24; i++) {
        const m = document.createElement("span");
        m.className = "a034-mancha";

        const angulo = i * 15;
        const distancia = 100 + (i % 8) * 75;

        const x = 50 + Math.cos(angulo * Math.PI / 180) * distancia / 12;
        const y = 51 + Math.sin(angulo * Math.PI / 180) * distancia / 9;

        const w = 45 + (i % 7) * 18;
        const h = 30 + (i % 6) * 17;

        m.style.setProperty("--x", `${x}%`);
        m.style.setProperty("--y", `${y}%`);
        m.style.setProperty("--w", `${w}px`);
        m.style.setProperty("--h", `${h}px`);
        m.style.setProperty("--rot", `${angulo + 25}deg`);
        m.style.setProperty("--blur", `${i % 4}px`);

        contenedor.appendChild(m);
        manchas.push(m);
    }

    await Promise.all(
        manchas.map((m, i) =>
            m.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            `scale(.1) rotate(${i * 15}deg)`
                    },
                    {
                        opacity: .78,
                        transform:
                            `scale(1) rotate(${i * 15 + 25}deg)`
                    }
                ],
                {
                    duration: 650 + (i % 6) * 80,
                    delay: i * 18,
                    easing: "cubic-bezier(.15,.8,.2,1)",
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    4. LA TINTA CUBRE CASI TODO EL LIENZO
    ============================================================
    */

    await tinta.animate(
        [
            {
                transform: "scale(11)",
                opacity: .9
            },
            {
                transform: "scale(18)",
                opacity: .95
            },
            {
                transform: "scale(25)",
                opacity: .92
            }
        ],
        {
            duration: 1100,
            easing: "ease-in-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    5. LA TINTA SE ABRE EN EL CENTRO
       Y REVELA JORNADA
    ============================================================
    */

    await flash.animate(
        [
            { opacity: 0 },
            { opacity: .3 },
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
            duration: 1200,
            easing: "cubic-bezier(.12,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    6. PEQUEÑAS GOTAS DE TINTA ALREDEDOR
    ============================================================
    */

    const destellos = [];

    for (let i = 0; i < 20; i++) {
        const d = document.createElement("span");
        d.className = "a034-destello";

        const tam = 2 + (i % 4);
        d.style.setProperty("--tam", `${tam}px`);

        destellosContenedor.appendChild(d);
        destellos.push(d);
    }

    await Promise.all(
        destellos.map((d, i) => {
            const angulo = i * 18;
            const distancia = 190 + (i % 5) * 45;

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
                        opacity: .8,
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
                    delay: i * 15,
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
