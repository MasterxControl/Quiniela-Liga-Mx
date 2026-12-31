export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A016 — CUBOS FORMANDO EL NÚMERO 🧊
    Cubos tridimensionales aparecen flotando, giran en el aire
    y se acomodan hasta construir la silueta de la Jornada.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a016-contenedor">

            <div class="a016-luz-fondo"></div>

            <div class="a016-cubos"></div>

            <div class="a016-brillo-numero"></div>

            <div class="a016-presentacion">
                <div class="a016-titulo">JORNADA</div>
                <div class="a016-numero">${numeroJornada}</div>
                <div class="a016-subtitulo">Liga MX</div>
            </div>

            <div class="a016-destellos"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a016-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            box-sizing: border-box;
            pointer-events: none;
            perspective: 900px;
            font-family: Arial, sans-serif;

            background:
                radial-gradient(
                    circle at 50% 48%,
                    #263b58 0%,
                    #142337 38%,
                    #070e1a 73%,
                    #02050a 100%
                );
        }

        .a016-luz-fondo {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 65%;
            height: 65%;
            transform: translate(-50%, -50%) scale(.6);
            border-radius: 50%;

            background:
                radial-gradient(
                    circle,
                    rgba(113,183,244,.25),
                    rgba(70,130,195,.08) 42%,
                    transparent 72%
                );

            filter: blur(20px);
            opacity: 0;
        }

        .a016-cubos {
            position: absolute;
            inset: 0;
            z-index: 15;
            transform-style: preserve-3d;
        }

        .a016-cubo {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 25px;
            height: 25px;

            box-sizing: border-box;

            background:
                linear-gradient(
                    135deg,
                    #f3faff 0%,
                    #b9d8ef 43%,
                    #6d94b5 100%
                );

            border: 1px solid rgba(255,255,255,.7);

            box-shadow:
                inset 3px 3px 6px rgba(255,255,255,.35),
                inset -4px -4px 7px rgba(31,61,88,.3),
                0 5px 12px rgba(0,0,0,.45),
                0 0 8px rgba(140,205,255,.28);

            opacity: 0;

            transform-style: preserve-3d;
        }

        .a016-cubo::before,
        .a016-cubo::after {
            content: "";
            position: absolute;
            box-sizing: border-box;
            border: 1px solid rgba(255,255,255,.28);
        }

        .a016-cubo::before {
            left: 100%;
            top: 3px;
            width: 7px;
            height: 100%;
            transform-origin: left;
            transform: skewY(-38deg);
            background: linear-gradient(
                to bottom,
                #7e9fbb,
                #4f718d
            );
        }

        .a016-cubo::after {
            left: 3px;
            bottom: 100%;
            width: 100%;
            height: 7px;
            transform-origin: bottom;
            transform: skewX(-38deg);
            background: linear-gradient(
                to right,
                #dff1ff,
                #91b4cf
            );
        }

        .a016-brillo-numero {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 580px;
            height: 400px;

            transform:
                translate(-50%, -50%)
                scale(.55);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(178,225,255,.3),
                    rgba(93,160,218,.08) 45%,
                    transparent 72%
                );

            filter: blur(18px);
            opacity: 0;
            z-index: 10;
        }

        .a016-presentacion {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 100%;

            text-align: center;

            transform:
                translate(-50%, -50%)
                scale(.78);

            opacity: 0;
            z-index: 30;

            color: #f4f9ff;

            text-shadow:
                0 4px 10px rgba(0,0,0,.95),
                0 0 24px rgba(151,211,255,.7);
        }

        .a016-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a016-numero {
            margin-top: 8px;

            font-size: 300px;
            font-weight: 900;
            line-height: .82;

            color: #e9f5ff;

            text-shadow:
                0 6px 0 #617f9a,
                0 10px 22px rgba(0,0,0,.88),
                0 0 32px rgba(157,215,255,.7);
        }

        .a016-subtitulo {
            margin-top: 24px;

            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;

            color: #ffd54f;

            text-shadow:
                0 0 9px rgba(255,213,79,.65);
        }

        .a016-destello {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 6px;
            height: 6px;

            border-radius: 50%;

            background: #ffffff;

            box-shadow:
                0 0 8px #ffffff,
                0 0 18px #8dccff;

            opacity: 0;
            z-index: 40;
        }
    `;

    contenedor.appendChild(estilo);

    const cubosContenedor =
        contenedor.querySelector(".a016-cubos");

    const luzFondo =
        contenedor.querySelector(".a016-luz-fondo");

    const brilloNumero =
        contenedor.querySelector(".a016-brillo-numero");

    const presentacion =
        contenedor.querySelector(".a016-presentacion");

    const destellosContenedor =
        contenedor.querySelector(".a016-destellos");

    /*
    ------------------------------------------------------------
    GENERAR SILUETA DEL NÚMERO
    ------------------------------------------------------------
    */

    const canvas = document.createElement("canvas");

    canvas.width = 900;
    canvas.height = 430;

    const ctx =
        canvas.getContext(
            "2d",
            { willReadFrequently: true }
        );

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.font = "900 300px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffffff";

    ctx.fillText(
        String(numeroJornada),
        canvas.width / 2,
        canvas.height / 2 + 8
    );

    const pixels =
        ctx.getImageData(
            0,
            0,
            canvas.width,
            canvas.height
        ).data;

    const paso = 29;
    const objetivos = [];

    for (
        let y = 15;
        y < canvas.height - 15;
        y += paso
    ) {

        for (
            let x = 15;
            x < canvas.width - 15;
            x += paso
        ) {

            const index =
                (y * canvas.width + x) * 4;

            if (pixels[index + 3] > 120) {

                objetivos.push({
                    x: x - canvas.width / 2,
                    y: y - canvas.height / 2
                });

            }
        }
    }

    const maxCubos = 115;

    let seleccionados = objetivos;

    if (objetivos.length > maxCubos) {

        seleccionados = [];

        const salto =
            objetivos.length / maxCubos;

        for (
            let i = 0;
            i < maxCubos;
            i++
        ) {
            seleccionados.push(
                objetivos[
                    Math.floor(i * salto)
                ]
            );
        }
    }

    /*
    ------------------------------------------------------------
    CREAR CUBOS
    ------------------------------------------------------------
    */

    const cubos = [];

    seleccionados.forEach((objetivo, i) => {

        const cubo =
            document.createElement("span");

        cubo.className = "a016-cubo";

        cubosContenedor.appendChild(cubo);

        cubos.push({
            elemento: cubo,
            objetivo,
            indice: i
        });
    });

    /*
    ------------------------------------------------------------
    1. LUZ DE FONDO
    ------------------------------------------------------------
    */

    await luzFondo.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.45)"
            },
            {
                opacity: .85,
                transform:
                    "translate(-50%,-50%) scale(1.05)"
            },
            {
                opacity: .55,
                transform:
                    "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 1100,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ------------------------------------------------------------
    2. CUBOS FLOTANDO EN EL ESPACIO
    ------------------------------------------------------------
    */

    await Promise.all(
        cubos.map(({ elemento, indice }) => {

            const angulo =
                (indice * 137.5) % 360;

            const distancia =
                340 + (indice % 9) * 60;

            const x =
                Math.cos(
                    angulo * Math.PI / 180
                ) * distancia;

            const y =
                Math.sin(
                    angulo * Math.PI / 180
                ) * distancia * .62;

            const z =
                80 + (indice % 6) * 45;

            const rx =
                80 + (indice % 5) * 35;

            const ry =
                (indice % 2 === 0 ? 1 : -1) *
                (90 + (indice % 4) * 30);

            elemento.style.left = "50%";
            elemento.style.top = "50%";

            return elemento.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            `translate(-50%,-50%)
                             translate3d(${x}px,${y}px,${z}px)
                             rotateX(${rx}deg)
                             rotateY(${ry}deg)
                             rotateZ(35deg)
                             scale(.35)`
                    },
                    {
                        opacity: .95,
                        transform:
                            `translate(-50%,-50%)
                             translate3d(${x * .82}px,${y * .82}px,${z * .45}px)
                             rotateX(${rx * .65}deg)
                             rotateY(${ry * .65}deg)
                             rotateZ(15deg)
                             scale(1)`
                    }
                ],
                {
                    duration:
                        750 + (indice % 7) * 70,
                    delay:
                        (indice % 16) * 28,
                    easing:
                        "cubic-bezier(.2,.78,.2,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    await new Promise(resolve => setTimeout(resolve, 250));

    /*
    ------------------------------------------------------------
    3. LOS CUBOS SE LANZAN HACIA SU POSICIÓN
    ------------------------------------------------------------
    */

    await Promise.all(
        cubos.map(({ elemento, objetivo, indice }) => {

            const reboteX =
                objetivo.x +
                (indice % 2 === 0 ? 1 : -1) *
                (55 + (indice % 5) * 14);

            const reboteY =
                objetivo.y -
                40 -
                (indice % 4) * 12;

            const profundidad =
                (indice % 5) * 18;

            return elemento.animate(
                [
                    {
                        opacity: 1,
                        transform:
                            "translate(-50%,-50%) scale(1)"
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(-50%,-50%)
                             translate3d(
                                ${reboteX}px,
                                ${reboteY}px,
                                ${profundidad}px
                             )
                             rotateX(${90 + indice % 3 * 25}deg)
                             rotateY(${indice % 2 ? -30 : 30}deg)
                             rotateZ(${indice % 2 ? -10 : 10}deg)
                             scale(1.05)`
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(-50%,-50%)
                             translate3d(
                                ${objetivo.x}px,
                                ${objetivo.y}px,
                                0px
                             )
                             rotateX(0deg)
                             rotateY(0deg)
                             rotateZ(0deg)
                             scale(1)`
                    }
                ],
                {
                    duration:
                        900 + (indice % 6) * 60,
                    delay:
                        indice * 17,
                    easing:
                        "cubic-bezier(.16,.9,.2,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ------------------------------------------------------------
    4. EL NÚMERO DE CUBOS QUEDA FORMADO
    ------------------------------------------------------------
    */

    await brilloNumero.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.6)"
            },
            {
                opacity: .85,
                transform:
                    "translate(-50%,-50%) scale(1.08)"
            },
            {
                opacity: .35,
                transform:
                    "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 900,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ------------------------------------------------------------
    5. BRILLO PASANDO POR LOS CUBOS
    ------------------------------------------------------------
    */

    await Promise.all(
        cubos.map(({ elemento, indice }) =>
            elemento.animate(
                [
                    {
                        filter: "brightness(1)"
                    },
                    {
                        filter: "brightness(1.8)"
                    },
                    {
                        filter: "brightness(1)"
                    }
                ],
                {
                    duration: 480,
                    delay: indice * 6,
                    easing: "ease-in-out",
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ------------------------------------------------------------
    6. APARECE LA PRESENTACIÓN
    ------------------------------------------------------------
    */

    await presentacion.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.72)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1.06)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 1050,
            easing: "cubic-bezier(.2,.9,.2,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ------------------------------------------------------------
    7. DESTELLOS
    ------------------------------------------------------------
    */

    const cantidadDestellos = 18;

    const destellos = [];

    for (let i = 0; i < cantidadDestellos; i++) {

        const d =
            document.createElement("span");

        d.className = "a016-destello";

        destellosContenedor.appendChild(d);

        destellos.push(d);
    }

    await Promise.all(
        destellos.map((d, i) => {

            const angulo =
                i * 20;

            const distancia =
                240 + (i % 4) * 55;

            const x =
                Math.cos(
                    angulo * Math.PI / 180
                ) * distancia;

            const y =
                Math.sin(
                    angulo * Math.PI / 180
                ) * distancia * .58;

            return d.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            "translate(-50%,-50%) scale(.2)"
                    },
                    {
                        opacity: .9,
                        transform:
                            `translate(
                                calc(-50% + ${x}px),
                                calc(-50% + ${y}px)
                             )
                             scale(1.3)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(
                                calc(-50% + ${x * 1.3}px),
                                calc(-50% + ${y * 1.3}px)
                             )
                             scale(.2)`
                    }
                ],
                {
                    duration:
                        850 + (i % 4) * 70,
                    delay:
                        i * 28,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    await new Promise(resolve => setTimeout(resolve, 1000));

    /*
    ------------------------------------------------------------
    8. SALIDA
    ------------------------------------------------------------
    */

    await Promise.all([
        presentacion.animate(
            [
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) scale(1)"
                },
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(1.1)"
                }
            ],
            {
                duration: 850,
                easing: "ease-in",
                fill: "forwards"
            }
        ).finished,

        Promise.all(
            cubos.map(({ elemento, indice }) =>
                elemento.animate(
                    [
                        {
                            opacity: 1,
                            transform:
                                "translate(-50%,-50%) scale(1)"
                        },
                        {
                            opacity: 0,
                            transform:
                                `translate(-50%,-50%)
                                 translate(
                                    ${(indice % 2 ? 1 : -1) * (80 + indice * 3)}px,
                                    ${-100 - (indice % 6) * 35}px
                                 )
                                 rotateX(${90 + indice * 20}deg)
                                 rotateY(${indice * 25}deg)
                                 scale(.25)`
                        }
                    ],
                    {
                        duration:
                            800 + (indice % 5) * 60,
                        delay:
                            (indice % 12) * 18,
                        easing: "ease-in",
                        fill: "forwards"
                    }
                ).finished
            )
        )
    ]);

    await new Promise(resolve => setTimeout(resolve, 500));
}
