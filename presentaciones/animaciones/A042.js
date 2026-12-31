export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A042 — MATRIX DE NÚMEROS 🔢
    Una lluvia de números digitales cae sobre la pantalla.
    Las columnas se aceleran, los números convergen al centro
    y forman una descarga luminosa que revela JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a042-contenedor">
            <div class="a042-lluvia"></div>
            <div class="a042-nucleo"></div>

            <div class="a042-presentacion">
                <div class="a042-titulo">JORNADA</div>
                <div class="a042-numero">${numeroJornada}</div>
                <div class="a042-subtitulo">Liga MX</div>
            </div>

            <div class="a042-flash"></div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a042-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background:
                radial-gradient(
                    circle at 50% 50%,
                    #082512 0%,
                    #031008 45%,
                    #010302 100%
                );
            font-family: "Courier New", monospace;
            pointer-events: none;
        }

        .a042-lluvia {
            position: absolute;
            inset: 0;
            overflow: hidden;
            opacity: 0;
        }

        .a042-columna {
            position: absolute;
            top: -180px;
            width: 30px;
            text-align: center;
            font-size: 20px;
            line-height: 24px;
            font-weight: 700;
            white-space: pre;
            color: #31ff73;
            text-shadow:
                0 0 5px #31ff73,
                0 0 12px rgba(49,255,115,.7);
            opacity: .8;
        }

        .a042-columna .a042-cabeza {
            color: #eafff0;
            text-shadow:
                0 0 7px #fff,
                0 0 16px #31ff73;
        }

        .a042-nucleo {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 170px;
            height: 170px;
            margin: -85px;
            border-radius: 50%;
            background:
                radial-gradient(
                    circle,
                    rgba(230,255,239,.98) 0%,
                    rgba(49,255,115,.75) 14%,
                    rgba(20,185,70,.35) 36%,
                    transparent 70%
                );
            box-shadow:
                0 0 25px rgba(49,255,115,.9),
                0 0 75px rgba(49,255,115,.55),
                0 0 150px rgba(49,255,115,.25);
            opacity: 0;
            transform: scale(.05);
            z-index: 30;
        }

        .a042-linea {
            position: absolute;
            left: 50%;
            top: 50%;
            height: 2px;
            transform-origin: left center;
            background: linear-gradient(
                90deg,
                rgba(205,255,220,.95),
                rgba(49,255,115,.7),
                transparent
            );
            box-shadow: 0 0 8px #31ff73;
            opacity: 0;
            z-index: 25;
        }

        .a042-presentacion {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 100%;
            text-align: center;
            transform:
                translate(-50%,-50%)
                scale(.05);
            opacity: 0;
            z-index: 70;
            color: #fff8df;
            text-shadow:
                0 5px 13px rgba(0,0,0,.95),
                0 0 22px rgba(49,255,115,.8);
        }

        .a042-titulo {
            font-family: Arial, sans-serif;
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a042-numero {
            margin-top: 8px;
            font-family: Arial, sans-serif;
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

        .a042-subtitulo {
            margin-top: 24px;
            font-family: Arial, sans-serif;
            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;
            color: #ffd54f;
            text-shadow:
                0 0 10px rgba(255,213,79,.8);
        }

        .a042-flash {
            position: absolute;
            inset: 0;
            background: #effff3;
            opacity: 0;
            z-index: 80;
        }
    `;

    contenedor.appendChild(estilo);

    const lluvia = contenedor.querySelector(".a042-lluvia");
    const nucleo = contenedor.querySelector(".a042-nucleo");
    const presentacion = contenedor.querySelector(".a042-presentacion");
    const flash = contenedor.querySelector(".a042-flash");

    /*
    ============================================================
    1. LLUVIA DIGITAL
    ============================================================
    */

    const caracteres =
        "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const columnas = [];

    for (let i = 0; i < 34; i++) {
        const columna = document.createElement("div");
        columna.className = "a042-columna";

        const cantidad = 8 + (i % 8);
        let html = "";

        for (let j = 0; j < cantidad; j++) {
            const caracter =
                caracteres[
                    Math.floor(Math.random() * caracteres.length)
                ];

            html +=
                `<span class="${j === 0 ? "a042-cabeza" : ""}">
                    ${caracter}
                 </span><br>`;
        }

        columna.innerHTML = html;

        const izquierda =
            (i / 33) * 100 + ((i % 3) - 1) * 1.8;

        columna.style.left = `${izquierda}%`;

        const escala =
            .65 + (i % 5) * .09;

        columna.dataset.escala = escala;

        lluvia.appendChild(columna);
        columnas.push(columna);
    }

    await lluvia.animate(
        [
            { opacity: 0 },
            { opacity: .92 }
        ],
        {
            duration: 700,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    2. CAÍDA DE LAS COLUMNAS
    ============================================================
    */

    await Promise.all(
        columnas.map((columna, i) => {
            const duracion =
                1250 + (i % 7) * 130;

            const distancia =
                850 + (i % 6) * 110;

            return columna.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            `translateY(-160px)
                             scale(${columna.dataset.escala})`
                    },
                    {
                        opacity: .95,
                        transform:
                            `translateY(180px)
                             scale(${columna.dataset.escala})`
                    },
                    {
                        opacity: .8,
                        transform:
                            `translateY(${distancia}px)
                             scale(${columna.dataset.escala})`
                    }
                ],
                {
                    duration: duracion,
                    delay: i * 28,
                    easing: "linear",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    3. ACELERACIÓN — LAS COLUMNAS SE LANZAN AL CENTRO
    ============================================================
    */

    await Promise.all(
        columnas.map((columna, i) => {
            const rect = columna.getBoundingClientRect();
            const centroX =
                window.innerWidth / 2;
            const centroY =
                window.innerHeight / 2;

            const actualX =
                rect.left + rect.width / 2;
            const actualY =
                rect.top + rect.height / 2;

            const x = centroX - actualX;
            const y = centroY - actualY;

            return columna.animate(
                [
                    {
                        opacity: .8,
                        transform:
                            `translate(0,0)
                             scale(${columna.dataset.escala})`
                    },
                    {
                        opacity: .95,
                        transform:
                            `translate(${x*.55}px,${y*.55}px)
                             scale(.85)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(${x}px,${y}px)
                             scale(.12)`
                    }
                ],
                {
                    duration: 850 + (i % 6) * 45,
                    delay: i * 12,
                    easing: "cubic-bezier(.2,.8,.08,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    4. NÚCLEO DIGITAL
    ============================================================
    */

    await nucleo.animate(
        [
            {
                opacity: 0,
                transform: "scale(.05)"
            },
            {
                opacity: .8,
                transform: "scale(.7)"
            },
            {
                opacity: 1,
                transform: "scale(1.25)"
            },
            {
                opacity: .9,
                transform: "scale(1)"
            }
        ],
        {
            duration: 850,
            easing: "cubic-bezier(.1,.9,.15,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    5. RAYOS DE DATOS
    ============================================================
    */

    const lineas = [];

    for (let i = 0; i < 18; i++) {
        const linea = document.createElement("div");
        linea.className = "a042-linea";

        const angulo = i * 20;
        const largo = 150 + (i % 5) * 55;

        linea.style.width = `${largo}px`;
        linea.style.transform =
            `rotate(${angulo}deg)`;

        contenedor.appendChild(linea);
        lineas.push(linea);
    }

    await Promise.all(
        lineas.map((linea, i) =>
            linea.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            `${linea.style.transform} scaleX(.05)`
                    },
                    {
                        opacity: .9,
                        transform:
                            `${linea.style.transform} scaleX(1)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `${linea.style.transform} scaleX(1.3)`
                    }
                ],
                {
                    duration: 620,
                    delay: i * 22,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    6. DESCARGA FINAL
    ============================================================
    */

    await nucleo.animate(
        [
            {
                opacity: .9,
                transform: "scale(1)"
            },
            {
                opacity: 1,
                transform: "scale(1.9)"
            },
            {
                opacity: .35,
                transform: "scale(2.8)"
            }
        ],
        {
            duration: 650,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    await flash.animate(
        [
            { opacity: 0 },
            { opacity: .35 },
            { opacity: 0 }
        ],
        {
            duration: 420,
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    7. JORNADA
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.05)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1.1)"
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
