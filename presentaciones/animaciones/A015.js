export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A015 — ROMPECABEZAS QUE FORMA EL NÚMERO 🧩
    Las piezas llegan desordenadas y se acomodan
    específicamente para construir la silueta de la Jornada.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a015-contenedor">

            <div class="a015-fondo"></div>

            <div class="a015-resplandor"></div>

            <div class="a015-piezas"></div>

            <div class="a015-presentacion">
                <div class="a015-titulo">JORNADA</div>
                <div class="a015-numero">${numeroJornada}</div>
                <div class="a015-subtitulo">Liga MX</div>
            </div>

            <div class="a015-destellos"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a015-contenedor {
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
                    #263b57 0%,
                    #142237 38%,
                    #080f1c 75%,
                    #03060c 100%
                );
        }

        .a015-fondo {
            position: absolute;
            inset: 0;

            background:
                radial-gradient(
                    ellipse at 50% 52%,
                    rgba(125,185,235,.18),
                    transparent 58%
                );

            opacity: .9;
        }

        .a015-resplandor {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 620px;
            height: 380px;

            transform: translate(-50%, -50%) scale(.5);
            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(170,220,255,.28),
                    rgba(90,155,220,.08) 48%,
                    transparent 72%
                );

            filter: blur(18px);
            opacity: 0;
            z-index: 8;
        }

        .a015-piezas {
            position: absolute;
            inset: 0;
            z-index: 15;
        }

        .a015-pieza {
            position: absolute;

            width: 30px;
            height: 30px;

            box-sizing: border-box;

            border: 1px solid rgba(255,255,255,.72);
            border-radius: 5px;

            background:
                linear-gradient(
                    145deg,
                    #eef8ff 0%,
                    #b9d8ef 45%,
                    #7198b9 100%
                );

            box-shadow:
                inset 0 0 7px rgba(255,255,255,.45),
                0 4px 10px rgba(0,0,0,.4);

            opacity: 0;

            transform:
                translate(-50%, -50%)
                scale(.65)
                rotate(0deg);
        }

        .a015-pieza::after {
            content: "";
            position: absolute;

            left: 50%;
            top: 50%;

            width: 6px;
            height: 6px;

            transform: translate(-50%, -50%);

            border-radius: 50%;

            background: rgba(255,255,255,.55);
            box-shadow: 0 0 7px rgba(255,255,255,.5);
        }

        .a015-presentacion {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 100%;

            text-align: center;

            transform:
                translate(-50%, -50%)
                scale(.8);

            opacity: 0;

            z-index: 25;

            color: #f5faff;

            text-shadow:
                0 4px 10px rgba(0,0,0,.95),
                0 0 24px rgba(145,205,255,.7);
        }

        .a015-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a015-numero {
            margin-top: 8px;

            font-size: 300px;
            font-weight: 900;
            line-height: .82;

            color: #e7f4ff;

            text-shadow:
                0 6px 0 #607e99,
                0 10px 22px rgba(0,0,0,.85),
                0 0 32px rgba(155,215,255,.65);
        }

        .a015-subtitulo {
            margin-top: 24px;

            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;

            color: #ffd54f;

            text-shadow:
                0 0 9px rgba(255,213,79,.65);
        }

        .a015-destello {
            position: absolute;

            width: 7px;
            height: 7px;

            border-radius: 50%;

            background: #ffffff;

            box-shadow:
                0 0 8px #ffffff,
                0 0 18px #8fd0ff;

            opacity: 0;

            z-index: 30;
        }
    `;

    contenedor.appendChild(estilo);

    const piezasContenedor =
        contenedor.querySelector(".a015-piezas");

    const resplandor =
        contenedor.querySelector(".a015-resplandor");

    const presentacion =
        contenedor.querySelector(".a015-presentacion");

    /*
    ------------------------------------------------------------
    GENERAR LA SILUETA REAL DEL NÚMERO
    ------------------------------------------------------------
    Usamos un canvas invisible para detectar dónde hay píxeles
    del número. Así funciona automáticamente con 5, 6, 7...
    y también con 10, 11, 12, etc.
    */

    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 430;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.font = "900 300px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffffff";

    ctx.fillText(
        String(numeroJornada),
        canvas.width / 2,
        canvas.height / 2 + 8
    );

    const imagen =
        ctx.getImageData(
            0,
            0,
            canvas.width,
            canvas.height
        ).data;

    /*
    ------------------------------------------------------------
    MUESTREAR PUNTOS DEL NÚMERO
    ------------------------------------------------------------
    Cada punto será una pieza del rompecabezas.
    */

    const tamano = 27;
    const objetivos = [];

    for (let y = 20; y < canvas.height - 20; y += tamano) {

        for (let x = 20; x < canvas.width - 20; x += tamano) {

            const index =
                (y * canvas.width + x) * 4;

            const alpha = imagen[index + 3];

            if (alpha > 120) {

                objetivos.push({
                    x: x - canvas.width / 2,
                    y: y - canvas.height / 2
                });

            }
        }
    }

    /*
    Limitamos la cantidad para mantener la animación ligera,
    pero conservamos suficientes piezas para que el número
    sea claramente reconocible.
    */

    const maxPiezas = 105;

    let seleccionados = objetivos;

    if (objetivos.length > maxPiezas) {

        seleccionados = [];

        const paso =
            objetivos.length / maxPiezas;

        for (let i = 0; i < maxPiezas; i++) {

            seleccionados.push(
                objetivos[
                    Math.floor(i * paso)
                ]
            );
        }
    }

    /*
    ------------------------------------------------------------
    CREAR LAS PIEZAS
    ------------------------------------------------------------
    */

    const piezas = [];

    seleccionados.forEach((objetivo, i) => {

        const pieza =
            document.createElement("span");

        pieza.className = "a015-pieza";

        piezasContenedor.appendChild(pieza);

        piezas.push({
            elemento: pieza,
            objetivo,
            indice: i
        });
    });

    /*
    ------------------------------------------------------------
    1. LAS PIEZAS APARECEN DESORDENADAS
    ------------------------------------------------------------
    */

    await Promise.all(
        piezas.map(({ elemento, indice }) => {

            const lado =
                indice % 2 === 0 ? -1 : 1;

            const x =
                lado *
                (330 + (indice % 9) * 70);

            const y =
                ((indice * 83) % 700) - 350;

            const rotacion =
                (indice % 2 === 0 ? 1 : -1) *
                (35 + (indice % 5) * 12);

            elemento.style.left = "50%";
            elemento.style.top = "50%";

            return elemento.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            `translate(-50%,-50%)
                             translate(${x}px,${y}px)
                             rotate(${rotacion}deg)
                             scale(.45)`
                    },
                    {
                        opacity: .95,
                        transform:
                            `translate(-50%,-50%)
                             translate(${x * .82}px,${y * .82}px)
                             rotate(${rotacion * .65}deg)
                             scale(1)`
                    }
                ],
                {
                    duration:
                        700 + (indice % 7) * 65,
                    delay:
                        (indice % 18) * 30,
                    easing:
                        "cubic-bezier(.2,.8,.2,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ------------------------------------------------------------
    2. PAUSA MUY CORTA
    ------------------------------------------------------------
    */

    await new Promise(resolve => setTimeout(resolve, 250));

    /*
    ------------------------------------------------------------
    3. LAS PIEZAS EMPIEZAN A ARMAR EL NÚMERO
    ------------------------------------------------------------
    */

    await Promise.all(
        piezas.map(({ elemento, objetivo, indice }) => {

            const distanciaExtra =
                80 + (indice % 5) * 25;

            const direccion =
                indice % 2 === 0 ? 1 : -1;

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
                             translate(
                                ${objetivo.x + direccion * distanciaExtra}px,
                                ${objetivo.y - 30}px
                             )
                             rotate(${direccion * 8}deg)
                             scale(1)`
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(-50%,-50%)
                             translate(
                                ${objetivo.x}px,
                                ${objetivo.y}px
                             )
                             rotate(0deg)
                             scale(1)`
                    }
                ],
                {
                    duration:
                        850 + (indice % 6) * 55,
                    delay:
                        indice * 18,
                    easing:
                        "cubic-bezier(.18,.88,.18,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ------------------------------------------------------------
    4. EL NÚMERO YA ESTÁ COMPLETO
    ------------------------------------------------------------
    */

    await resplandor.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.65)"
            },
            {
                opacity: .8,
                transform:
                    "translate(-50%,-50%) scale(1.08)"
            },
            {
                opacity: .3,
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
    5. BRILLO QUE RECORRE EL NÚMERO
    ------------------------------------------------------------
    */

    await Promise.all(
        piezas.map(({ elemento, indice }) => {

            return elemento.animate(
                [
                    {
                        filter: "brightness(1)"
                    },
                    {
                        filter: "brightness(1.75)"
                    },
                    {
                        filter: "brightness(1)"
                    }
                ],
                {
                    duration: 500,
                    delay: indice * 7,
                    easing: "ease-in-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ------------------------------------------------------------
    6. APARECE LA PRESENTACIÓN ENCIMA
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
    7. PAUSA PARA DISFRUTAR EL RESULTADO
    ------------------------------------------------------------
    */

    await new Promise(resolve => setTimeout(resolve, 1100));

    /*
    ------------------------------------------------------------
    8. DESAPARECE TODO SUAVEMENTE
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
                        "translate(-50%,-50%) scale(1.08)"
                }
            ],
            {
                duration: 800,
                easing: "ease-in",
                fill: "forwards"
            }
        ).finished,

        Promise.all(
            piezas.map(({ elemento, indice }) =>
                elemento.animate(
                    [
                        { opacity: 1 },
                        { opacity: .45 },
                        { opacity: 0 }
                    ],
                    {
                        duration: 700,
                        delay: (indice % 20) * 18,
                        easing: "ease-in",
                        fill: "forwards"
                    }
                ).finished
            )
        )
    ]);

    await new Promise(resolve => setTimeout(resolve, 500));
}
