export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A015 — ROMPECABEZAS ARMÁNDOSE 🧩
    Una animación suave:
    las piezas aparecen dispersas, flotan y encajan
    progresivamente hasta formar la presentación.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a015-contenedor">

            <div class="a015-fondo"></div>

            <div class="a015-rompecabezas">
                ${Array.from({length: 24}, (_, i) =>
                    `<span style="--i:${i}"></span>`
                ).join("")}
            </div>

            <div class="a015-brillo"></div>

            <div class="a015-presentacion">
                <div class="a015-titulo">JORNADA</div>
                <div class="a015-numero">${numeroJornada}</div>
                <div class="a015-subtitulo">Liga MX</div>
            </div>

            <div class="a015-destellos">
                ${Array.from({length: 14}, () => `<span></span>`).join("")}
            </div>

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
                    circle at 50% 48%,
                    #253958 0%,
                    #111d31 38%,
                    #070d18 72%,
                    #03060b 100%
                );
        }

        .a015-fondo {
            position: absolute;
            inset: 0;

            background:
                radial-gradient(
                    ellipse at 50% 54%,
                    rgba(111,167,221,.18),
                    transparent 55%
                );

            opacity: .8;
        }

        .a015-rompecabezas {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 600px;
            height: 390px;

            transform:
                translate(-50%, -50%);

            z-index: 12;
        }

        .a015-rompecabezas span {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 82px;
            height: 64px;

            border-radius: 7px;

            background:
                linear-gradient(
                    145deg,
                    #dcecff 0%,
                    #a8c9e7 42%,
                    #6c8eae 100%
                );

            border:
                2px solid rgba(255,255,255,.62);

            box-shadow:
                inset 0 0 10px rgba(255,255,255,.28),
                0 6px 13px rgba(0,0,0,.38);

            opacity: 0;

            transform:
                translate(-50%, -50%)
                rotate(0deg)
                scale(.82);
        }

        /*
        Distribución final de las piezas.
        */

        .a015-rompecabezas span:nth-child(1)  { --x:-2; --y:-2; }
        .a015-rompecabezas span:nth-child(2)  { --x:-1; --y:-2; }
        .a015-rompecabezas span:nth-child(3)  { --x:0;  --y:-2; }
        .a015-rompecabezas span:nth-child(4)  { --x:1;  --y:-2; }
        .a015-rompecabezas span:nth-child(5)  { --x:2;  --y:-2; }

        .a015-rompecabezas span:nth-child(6)  { --x:-2; --y:-1; }
        .a015-rompecabezas span:nth-child(7)  { --x:-1; --y:-1; }
        .a015-rompecabezas span:nth-child(8)  { --x:0;  --y:-1; }
        .a015-rompecabezas span:nth-child(9)  { --x:1;  --y:-1; }
        .a015-rompecabezas span:nth-child(10) { --x:2;  --y:-1; }

        .a015-rompecabezas span:nth-child(11) { --x:-2; --y:0; }
        .a015-rompecabezas span:nth-child(12) { --x:-1; --y:0; }
        .a015-rompecabezas span:nth-child(13) { --x:0;  --y:0; }
        .a015-rompecabezas span:nth-child(14) { --x:1;  --y:0; }
        .a015-rompecabezas span:nth-child(15) { --x:2;  --y:0; }

        .a015-rompecabezas span:nth-child(16) { --x:-2; --y:1; }
        .a015-rompecabezas span:nth-child(17) { --x:-1; --y:1; }
        .a015-rompecabezas span:nth-child(18) { --x:0;  --y:1; }
        .a015-rompecabezas span:nth-child(19) { --x:1;  --y:1; }
        .a015-rompecabezas span:nth-child(20) { --x:2;  --y:1; }

        .a015-rompecabezas span:nth-child(21) { --x:-2; --y:2; }
        .a015-rompecabezas span:nth-child(22) { --x:-1; --y:2; }
        .a015-rompecabezas span:nth-child(23) { --x:0;  --y:2; }
        .a015-rompecabezas span:nth-child(24) { --x:1;  --y:2; }

        .a015-brillo {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 520px;
            height: 360px;

            transform:
                translate(-50%, -50%)
                scale(.5);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(255,255,255,.38),
                    rgba(127,184,232,.16) 42%,
                    transparent 72%
                );

            filter: blur(18px);

            opacity: 0;
            z-index: 18;
        }

        .a015-presentacion {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 100%;

            transform:
                translate(-50%, -50%)
                scale(.72);

            opacity: 0;

            z-index: 25;

            text-align: center;

            color: #f4f8ff;

            text-shadow:
                0 4px 10px rgba(0,0,0,.9),
                0 0 22px rgba(160,210,255,.7);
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

            color: #e8f4ff;

            text-shadow:
                0 6px 0 #627e99,
                0 10px 22px rgba(0,0,0,.8),
                0 0 30px rgba(160,215,255,.65);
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

        .a015-destellos {
            position: absolute;
            inset: 0;
            z-index: 30;
        }

        .a015-destellos span {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 5px;
            height: 5px;

            border-radius: 50%;

            background: #ffffff;

            box-shadow:
                0 0 8px #ffffff,
                0 0 17px #9fd6ff;

            opacity: 0;
        }
    `;

    contenedor.appendChild(estilo);

    const piezas =
        [...contenedor.querySelectorAll(".a015-rompecabezas span")];

    const brillo =
        contenedor.querySelector(".a015-brillo");

    const presentacion =
        contenedor.querySelector(".a015-presentacion");

    const destellos =
        [...contenedor.querySelectorAll(".a015-destellos span")];

    const piezaW = 86;
    const piezaH = 68;

    // ----------------------------------------------------------
    // 1. LAS PIEZAS APARECEN DISPERSAS
    // ----------------------------------------------------------

    await Promise.all(
        piezas.map((pieza, i) => {

            const angulo = (i * 149) % 360;
            const distancia = 300 + (i % 7) * 70;

            const x =
                Math.cos(angulo * Math.PI / 180) *
                distancia;

            const y =
                Math.sin(angulo * Math.PI / 180) *
                distancia * .65;

            const rotacion =
                (i % 2 === 0 ? 1 : -1) *
                (25 + (i % 4) * 12);

            return pieza.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            `translate(-50%,-50%)
                             translate(${x}px,${y}px)
                             rotate(${rotacion}deg)
                             scale(.55)`
                    },
                    {
                        opacity: .9,
                        transform:
                            `translate(-50%,-50%)
                             translate(${x * .9}px,${y * .9}px)
                             rotate(${rotacion * .7}deg)
                             scale(.85)`
                    }
                ],
                {
                    duration:
                        850 + (i % 6) * 90,
                    delay:
                        i * 35,
                    easing:
                        "cubic-bezier(.2,.75,.2,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    // ----------------------------------------------------------
    // 2. LAS PIEZAS EMPIEZAN A ACERCARSE
    // ----------------------------------------------------------

    await Promise.all(
        piezas.map((pieza, i) => {

            const x =
                Number(pieza.style.getPropertyValue("--x")) *
                piezaW;

            const y =
                Number(pieza.style.getPropertyValue("--y")) *
                piezaH;

            const rotacion =
                ((i % 3) - 1) * 7;

            return pieza.animate(
                [
                    {
                        opacity: .9,
                        transform:
                            pieza.style.transform ||
                            "translate(-50%,-50%)"
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(-50%,-50%)
                             translate(${x * .28}px,${y * .28}px)
                             rotate(${rotacion}deg)
                             scale(.94)`
                    }
                ],
                {
                    duration:
                        900 + (i % 5) * 75,
                    delay:
                        (i % 8) * 35,
                    easing:
                        "cubic-bezier(.22,.8,.2,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    // ----------------------------------------------------------
    // 3. ENCAJAN UNA A UNA
    // ----------------------------------------------------------

    await Promise.all(
        piezas.map((pieza, i) => {

            const x =
                Number(pieza.style.getPropertyValue("--x")) *
                piezaW;

            const y =
                Number(pieza.style.getPropertyValue("--y")) *
                piezaH;

            return pieza.animate(
                [
                    {
                        opacity: 1,
                        transform:
                            `translate(-50%,-50%)
                             translate(${x * .28}px,${y * .28}px)
                             rotate(${((i % 3) - 1) * 7}deg)
                             scale(.94)`
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(-50%,-50%)
                             translate(${x}px,${y}px)
                             rotate(0deg)
                             scale(1)`
                    }
                ],
                {
                    duration:
                        650 + (i % 4) * 55,
                    delay:
                        i * 55,
                    easing:
                        "cubic-bezier(.2,.9,.2,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    // ----------------------------------------------------------
    // 4. BRILLO SOBRE EL ROMPECABEZAS COMPLETO
    // ----------------------------------------------------------

    await brillo.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.65)"
            },
            {
                opacity: .75,
                transform:
                    "translate(-50%,-50%) scale(1.05)"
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

    // ----------------------------------------------------------
    // 5. LAS PIEZAS SE DESVANECEN SUAVEMENTE
    // ----------------------------------------------------------

    await Promise.all(
        piezas.map((pieza, i) =>
            pieza.animate(
                [
                    { opacity: 1 },
                    { opacity: .65 },
                    { opacity: 0 }
                ],
                {
                    duration: 700,
                    delay: i * 25,
                    easing: "ease-in",
                    fill: "forwards"
                }
            ).finished
        )
    );

    // ----------------------------------------------------------
    // 6. APARECE LA JORNADA
    // ----------------------------------------------------------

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
                    "translate(-50%,-50%) scale(1.05)"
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

    // ----------------------------------------------------------
    // 7. PEQUEÑOS DESTELLOS
    // ----------------------------------------------------------

    await Promise.all(
        destellos.map((el, i) => {

            const angle = i * 25;
            const distance = 230 + (i % 4) * 50;

            const x =
                Math.cos(angle * Math.PI / 180) * distance;

            const y =
                Math.sin(angle * Math.PI / 180) * distance * .58;

            return el.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            "translate(-50%,-50%) scale(.2)"
                    },
                    {
                        opacity: .85,
                        transform:
                            `translate(calc(-50% + ${x}px),
                                       calc(-50% + ${y}px))
                             scale(1.3)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(calc(-50% + ${x * 1.25}px),
                                       calc(-50% + ${y * 1.25}px))
                             scale(.2)`
                    }
                ],
                {
                    duration:
                        850 + (i % 4) * 70,
                    delay:
                        i * 30,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    await new Promise(resolve => setTimeout(resolve, 850));

    // ----------------------------------------------------------
    // 8. SALIDA SUAVE
    // ----------------------------------------------------------

    await presentacion.animate(
        [
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1)"
            },
            {
                opacity: .75,
                transform:
                    "translate(-50%,-50%) scale(1.035)"
            },
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(1.1)"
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
