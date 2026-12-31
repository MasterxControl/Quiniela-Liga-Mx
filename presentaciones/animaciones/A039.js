export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A039 — FICHAS DE DOMINÓ 🁢
    Una cadena de fichas de dominó recorre la pantalla.
    Las primeras caen y provocan una reacción en cadena.
    La última ficha cae hacia el centro; detrás de ella
    aparece JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a039-contenedor">
            <div class="a039-superficie"></div>
            <div class="a039-brillo"></div>
            <div class="a039-fichas"></div>

            <div class="a039-presentacion">
                <div class="a039-titulo">JORNADA</div>
                <div class="a039-numero">${numeroJornada}</div>
                <div class="a039-subtitulo">Liga MX</div>
            </div>

            <div class="a039-destellos"></div>
            <div class="a039-flash"></div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a039-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background:
                radial-gradient(
                    ellipse at 50% 45%,
                    #30343a 0%,
                    #111419 58%,
                    #020304 100%
                );
            font-family: Arial, sans-serif;
            perspective: 1100px;
            pointer-events: none;
        }

        .a039-superficie {
            position: absolute;
            left: 50%;
            top: 62%;
            width: 1000px;
            height: 430px;
            transform:
                translate(-50%,-50%)
                rotateX(64deg);
            border-radius: 50%;
            background:
                radial-gradient(
                    ellipse,
                    #282d31 0%,
                    #101317 60%,
                    #040506 100%
                );
            box-shadow:
                0 35px 70px rgba(0,0,0,.85),
                inset 0 0 60px rgba(0,0,0,.85);
            opacity: 0;
        }

        .a039-brillo {
            position: absolute;
            left: 50%;
            top: 53%;
            width: 650px;
            height: 280px;
            transform: translate(-50%,-50%);
            border-radius: 50%;
            background:
                radial-gradient(
                    ellipse,
                    rgba(255,213,79,.13),
                    transparent 70%
                );
            filter: blur(18px);
            opacity: 0;
        }

        .a039-ficha {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 72px;
            height: 150px;
            margin-left: -36px;
            margin-top: -75px;
            transform-style: preserve-3d;
            transform-origin: 50% 100%;
            opacity: 0;
            z-index: 20;
        }

        .a039-cara {
            position: absolute;
            inset: 0;
            border-radius: 8px;
            border: 3px solid #b98a28;
            background:
                linear-gradient(
                    145deg,
                    #f9f4df,
                    #d8d0bc
                );
            box-shadow:
                inset 0 0 0 2px rgba(255,255,255,.65),
                inset 0 0 18px rgba(0,0,0,.13),
                0 12px 20px rgba(0,0,0,.55);
            backface-visibility: hidden;
        }

        .a039-cara::before {
            content: "";
            position: absolute;
            left: 7px;
            right: 7px;
            top: 50%;
            height: 2px;
            background: rgba(118,87,24,.48);
        }

        .a039-punto {
            position: absolute;
            width: 10px;
            height: 10px;
            margin-left: -5px;
            margin-top: -5px;
            border-radius: 50%;
            background: #25272a;
            box-shadow: inset 1px 1px 2px rgba(255,255,255,.35);
        }

        .a039-ficha::after {
            content: "";
            position: absolute;
            left: -4px;
            right: -4px;
            bottom: -8px;
            height: 12px;
            border-radius: 50%;
            background: rgba(0,0,0,.5);
            filter: blur(5px);
            transform: rotateX(70deg);
            z-index: -1;
        }

        .a039-presentacion {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 100%;
            text-align: center;
            transform:
                translate(-50%,-50%)
                scale(.08);
            opacity: 0;
            z-index: 60;
            color: #fff7dc;
            text-shadow:
                0 5px 13px rgba(0,0,0,.95),
                0 0 22px rgba(255,213,79,.75);
        }

        .a039-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a039-numero {
            margin-top: 8px;
            font-size: 300px;
            font-weight: 900;
            line-height: .82;
            color: #efc74e;
            text-shadow:
                0 5px 0 #79550d,
                0 10px 22px rgba(0,0,0,.95),
                0 0 18px rgba(255,224,112,.8),
                0 0 42px rgba(255,190,38,.5);
        }

        .a039-subtitulo {
            margin-top: 24px;
            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;
            color: #ffd54f;
            text-shadow:
                0 0 10px rgba(255,213,79,.8);
        }

        .a039-destello {
            position: absolute;
            left: 50%;
            top: 50%;
            width: var(--tam);
            height: var(--tam);
            margin-left: calc(var(--tam) / -2);
            margin-top: calc(var(--tam) / -2);
            border-radius: 50%;
            background: #fff3ae;
            box-shadow:
                0 0 7px #fff,
                0 0 18px rgba(255,213,79,.8);
            opacity: 0;
            z-index: 65;
        }

        .a039-flash {
            position: absolute;
            inset: 0;
            background: #fff7dc;
            opacity: 0;
            z-index: 70;
        }
    `;

    contenedor.appendChild(estilo);

    const superficie = contenedor.querySelector(".a039-superficie");
    const brillo = contenedor.querySelector(".a039-brillo");
    const fichasContenedor = contenedor.querySelector(".a039-fichas");
    const presentacion = contenedor.querySelector(".a039-presentacion");
    const destellosContenedor = contenedor.querySelector(".a039-destellos");
    const flash = contenedor.querySelector(".a039-flash");

    await Promise.all([
        superficie.animate(
            [
                { opacity: 0, transform: "translate(-50%,-50%) rotateX(64deg) scale(.72)" },
                { opacity: 1, transform: "translate(-50%,-50%) rotateX(64deg) scale(1)" }
            ],
            { duration: 850, easing: "ease-out", fill: "forwards" }
        ).finished,

        brillo.animate(
            [{ opacity: 0 }, { opacity: 1 }],
            { duration: 950, fill: "forwards" }
        ).finished
    ]);

    /*
    ============================================================
    1. CREAR LA CADENA
    ============================================================
    */

    const datos = [
        [-500, 55, -13],
        [-430, 38, -9],
        [-360, 22, -6],
        [-290, 10, -4],
        [-220, 2, -2],
        [-150, -4, 0],
        [-80, -8, 2],
        [0, -10, 0],
        [80, -8, -2],
        [160, -2, 3],
        [240, 10, 5],
        [320, 24, 8],
        [400, 42, 12]
    ];

    const fichas = [];

    datos.forEach((dato, i) => {
        const ficha = document.createElement("div");
        ficha.className = "a039-ficha";

        ficha.innerHTML = `
            <div class="a039-cara">
                <span class="a039-punto" style="left:25%;top:24%"></span>
                <span class="a039-punto" style="left:75%;top:76%"></span>
                ${i % 3 === 0 ? '<span class="a039-punto" style="left:75%;top:24%"></span>' : ''}
                ${i % 4 === 0 ? '<span class="a039-punto" style="left:25%;top:76%"></span>' : ''}
            </div>
        `;

        ficha.style.left = `calc(50% + ${dato[0]}px)`;
        ficha.style.top = `calc(50% + ${dato[1]}px)`;
        fichasContenedor.appendChild(ficha);
        fichas.push(ficha);
    });

    /*
    ============================================================
    2. LAS FICHAS APARECEN
    ============================================================
    */

    await Promise.all(
        fichas.map((ficha, i) => {
            const dato = datos[i];

            return ficha.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            `translateY(-180px)
                             rotateZ(${dato[2]}deg)
                             rotateX(-20deg)
                             scale(.7)`
                    },
                    {
                        opacity: 1,
                        transform:
                            `translateY(0)
                             rotateZ(${dato[2]}deg)
                             rotateX(0deg)
                             scale(1)`
                    }
                ],
                {
                    duration: 550,
                    delay: i * 55,
                    easing: "cubic-bezier(.15,.85,.2,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    3. CAÍDA EN CADENA
    ============================================================
    */

    for (let i = 0; i < fichas.length; i++) {

        const ficha = fichas[i];
        const dato = datos[i];

        await ficha.animate(
            [
                {
                    transform:
                        `rotateZ(${dato[2]}deg)
                         rotateX(0deg)`
                },
                {
                    transform:
                        `translateY(8px)
                         rotateZ(${dato[2]-58}deg)
                         rotateX(0deg)`
                },
                {
                    transform:
                        `translateY(8px)
                         rotateZ(${dato[2]-68}deg)
                         rotateX(0deg)`
                }
            ],
            {
                duration: 230,
                easing: "ease-in",
                fill: "forwards"
            }
        ).finished;
    }

    /*
    ============================================================
    4. EL CENTRO SE VACÍA
    ============================================================
    */

    await Promise.all(
        fichas.map((ficha, i) =>
            ficha.animate(
                [
                    {
                        opacity: 1,
                        transform:
                            "translateY(8px) rotateZ(-68deg) scale(1)"
                    },
                    {
                        opacity: i === 7 ? 1 : 0,
                        transform:
                            i === 7
                                ? "translateY(-35px) rotateZ(0deg) scale(1.15)"
                                : "translateY(60px) rotateZ(100deg) scale(.65)"
                    }
                ],
                {
                    duration: 650,
                    delay: Math.abs(i - 7) * 45,
                    easing: "cubic-bezier(.2,.9,.15,1)",
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    5. DESTELLO + JORNADA
    ============================================================
    */

    await flash.animate(
        [
            { opacity: 0 },
            { opacity: .28 },
            { opacity: 0 }
        ],
        { duration: 420, fill: "forwards" }
    ).finished;

    await presentacion.animate(
        [
            {
                opacity: 0,
                transform: "translate(-50%,-50%) scale(.08)"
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
            duration: 1150,
            easing: "cubic-bezier(.12,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    6. DESTELLOS
    ============================================================
    */

    const destellos = [];

    for (let i = 0; i < 24; i++) {
        const d = document.createElement("span");
        d.className = "a039-destello";

        const tam = 2 + (i % 4);
        d.style.setProperty("--tam", `${tam}px`);
        destellosContenedor.appendChild(d);
        destellos.push(d);
    }

    await Promise.all(
        destellos.map((d, i) => {
            const angulo = i * 15;
            const distancia = 180 + (i % 6) * 48;

            const x = Math.cos(angulo * Math.PI / 180) * distancia;
            const y = Math.sin(angulo * Math.PI / 180) * distancia * .58;

            return d.animate(
                [
                    { opacity: 0, transform: "translate(0,0) scale(.1)" },
                    {
                        opacity: .9,
                        transform:
                            `translate(${x*.35}px,${y*.35}px) scale(1.4)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(${x}px,${y}px) scale(.1)`
                    }
                ],
                {
                    duration: 650 + (i % 5) * 70,
                    delay: i * 13,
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
                transform: "translate(-50%,-50%) scale(1)"
            },
            {
                opacity: 0,
                transform: "translate(-50%,-50%) scale(1.12)"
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
