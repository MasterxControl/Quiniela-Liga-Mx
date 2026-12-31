export async function ejecutar(contenedor, numeroJornada) {
    /*
    ============================================================
    A047 — IMÁN ATRAYENDO PIEZAS 🧲
    Piezas metálicas vuelan hacia un imán central. Cada llegada
    produce una chispa y, al final, las piezas se reorganizan
    visualmente para revelar la Jornada.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a047-contenedor">
            <div class="a047-halo"></div>
            <div class="a047-lineas"></div>
            <div class="a047-imán">
                <div class="a047-imán-cuerpo">
                    <div class="a047-imán-n"></div>
                    <div class="a047-imán-s"></div>
                </div>
            </div>
            <div class="a047-piezas"></div>
            <div class="a047-chispas"></div>

            <div class="a047-presentacion">
                <div class="a047-titulo">JORNADA</div>
                <div class="a047-numero">${numeroJornada}</div>
                <div class="a047-subtitulo">Liga MX</div>
            </div>
        </div>
    `;

    const estilo = document.createElement("style");
    estilo.textContent = `
        .a047-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background:
                radial-gradient(circle at 50% 50%,
                    #172331 0%,
                    #080d14 42%,
                    #020306 100%);
            font-family: Arial, sans-serif;
            pointer-events: none;
        }

        .a047-halo {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 520px;
            height: 520px;
            margin: -260px;
            border-radius: 50%;
            background:
                radial-gradient(circle,
                    rgba(90,180,255,.16),
                    rgba(60,130,200,.05) 45%,
                    transparent 70%);
            opacity: 0;
            transform: scale(.35);
        }

        .a047-lineas {
            position: absolute;
            inset: 0;
            opacity: 0;
            background:
                repeating-radial-gradient(circle at 50% 50%,
                    transparent 0 75px,
                    rgba(110,190,255,.06) 77px 79px);
        }

        .a047-imán {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 210px;
            height: 250px;
            margin: -125px -105px;
            z-index: 25;
            opacity: 0;
            transform: translateY(180px) scale(.45) rotate(-12deg);
            filter: drop-shadow(0 15px 22px rgba(0,0,0,.65));
        }

        .a047-imán-cuerpo {
            position: absolute;
            left: 25px;
            top: 12px;
            width: 160px;
            height: 220px;
            border-radius: 45px 45px 25px 25px;
            border: 7px solid #161b20;
            background:
                linear-gradient(90deg,
                    #d91e2b 0 42%,
                    #eeeeee 42% 58%,
                    #2d65c7 58% 100%);
            box-shadow:
                inset 0 0 16px rgba(255,255,255,.25),
                0 0 22px rgba(100,170,255,.18);
        }

        .a047-imán-n,
        .a047-imán-s {
            position: absolute;
            bottom: -12px;
            width: 54px;
            height: 35px;
            border-radius: 7px;
            background: #c8d0d6;
            border: 5px solid #15191d;
        }

        .a047-imán-n {
            left: 15px;
        }

        .a047-imán-s {
            right: 15px;
        }

        .a047-piezas {
            position: absolute;
            inset: 0;
            z-index: 35;
        }

        .a047-pieza {
            position: absolute;
            width: 30px;
            height: 18px;
            border-radius: 4px;
            background:
                linear-gradient(135deg,#f3f7fa,#7e8b94 55%,#dce3e7);
            border: 2px solid #4b565e;
            box-shadow:
                inset 0 1px 2px rgba(255,255,255,.8),
                0 4px 9px rgba(0,0,0,.65);
            transform-origin: center;
        }

        .a047-pieza::after {
            content: "";
            position: absolute;
            left: 7px;
            top: 4px;
            width: 12px;
            height: 7px;
            border-radius: 50%;
            border: 2px solid rgba(70,80,90,.65);
        }

        .a047-chispa {
            position: absolute;
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: #d9f4ff;
            box-shadow:
                0 0 8px #8fdcff,
                0 0 18px rgba(100,200,255,.8);
        }

        .a047-presentacion {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 100%;
            text-align: center;
            transform: translate(-50%,-50%) scale(.06);
            opacity: 0;
            z-index: 80;
            color: #f4fbff;
            text-shadow:
                0 6px 18px rgba(0,0,0,.95),
                0 0 24px rgba(120,205,255,.7);
        }

        .a047-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a047-numero {
            margin-top: 8px;
            font-size: 300px;
            font-weight: 900;
            line-height: .82;
            color: #e6f6ff;
            text-shadow:
                0 6px 0 #647b8a,
                0 12px 25px rgba(0,0,0,.95),
                0 0 22px rgba(170,230,255,.9),
                0 0 55px rgba(70,180,255,.55);
        }

        .a047-subtitulo {
            margin-top: 24px;
            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;
            color: #d8f2ff;
        }
    `;

    contenedor.appendChild(estilo);

    const halo = contenedor.querySelector(".a047-halo");
    const lineas = contenedor.querySelector(".a047-lineas");
    const iman = contenedor.querySelector(".a047-imán");
    const piezas = contenedor.querySelector(".a047-piezas");
    const chispas = contenedor.querySelector(".a047-chispas");
    const presentacion = contenedor.querySelector(".a047-presentacion");

    /*
    ============================================================
    CREAR PIEZAS
    ============================================================
    */

    const piezasCreadas = [];

    for (let i = 0; i < 24; i++) {
        const pieza = document.createElement("div");
        pieza.className = "a047-pieza";

        const angulo = (Math.PI * 2 * i / 24) + (Math.random() - .5) * .35;
        const radioX = 340 + Math.random() * 260;
        const radioY = 180 + Math.random() * 210;

        const x = 50 + Math.cos(angulo) * radioX / 10;
        const y = 50 + Math.sin(angulo) * radioY / 10;

        pieza.style.left = `${Math.max(2, Math.min(95, x))}%`;
        pieza.style.top = `${Math.max(5, Math.min(91, y))}%`;
        pieza.style.transform =
            `rotate(${(Math.random() - .5) * 100}deg)`;

        piezas.appendChild(pieza);
        piezasCreadas.push(pieza);
    }

    /*
    ============================================================
    1. EL IMÁN APARECE
    ============================================================
    */

    await Promise.all([
        halo.animate(
            [
                { opacity: 0, transform: "scale(.3)" },
                { opacity: .85, transform: "scale(1)" }
            ],
            { duration: 900, easing: "ease-out", fill: "forwards" }
        ).finished,

        lineas.animate(
            [{ opacity: 0 }, { opacity: .75 }],
            { duration: 850, fill: "forwards" }
        ).finished,

        iman.animate(
            [
                {
                    opacity: 0,
                    transform: "translateY(180px) scale(.45) rotate(-12deg)"
                },
                {
                    opacity: 1,
                    transform: "translateY(-12px) scale(1.05) rotate(5deg)"
                },
                {
                    opacity: 1,
                    transform: "translateY(0) scale(1) rotate(0deg)"
                }
            ],
            {
                duration: 1100,
                easing: "cubic-bezier(.12,.9,.18,1)",
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    2. PRIMER TIRÓN
    ============================================================
    */

    await iman.animate(
        [
            { transform: "translate(0,0) rotate(0deg)" },
            { transform: "translate(0,-18px) rotate(-4deg)" },
            { transform: "translate(0,0) rotate(0deg)" }
        ],
        {
            duration: 600,
            easing: "ease-in-out"
        }
    ).finished;

    /*
    ============================================================
    3. PIEZAS SON ATRAÍDAS
    ============================================================
    */

    const rectContenedor = contenedor.getBoundingClientRect();
    const centroX = rectContenedor.width / 2;
    const centroY = rectContenedor.height / 2;

    for (let i = 0; i < piezasCreadas.length; i++) {
        const pieza = piezasCreadas[i];

        const rect = pieza.getBoundingClientRect();
        const px = rect.left + rect.width / 2;
        const py = rect.top + rect.height / 2;

        const dx = centroX - px;
        const dy = centroY - py;

        await pieza.animate(
            [
                {
                    transform:
                        `${pieza.style.transform} translate(0,0) scale(1)`
                },
                {
                    transform:
                        `translate(${dx * .18}px,${dy * .18}px)
                         rotate(${(i % 2 ? 180 : -180)}deg)
                         scale(1.12)`
                },
                {
                    transform:
                        `translate(${dx * .9}px,${dy * .9}px)
                         rotate(${(i % 2 ? 420 : -420)}deg)
                         scale(.9)`
                },
                {
                    transform:
                        `translate(${dx}px,${dy}px)
                         rotate(${(i % 2 ? 520 : -520)}deg)
                         scale(.2)`
                }
            ],
            {
                duration: 1050 + (i % 7) * 90,
                delay: (i % 6) * 75,
                easing: "cubic-bezier(.18,.78,.18,1)",
                fill: "forwards"
            }
        ).finished;

        /*
        Pequeña chispa por cada pieza absorbida.
        */
        const chispa = document.createElement("div");
        chispa.className = "a047-chispa";
        chispa.style.left = `${50 + (Math.random() - .5) * 8}%`;
        chispa.style.top = `${50 + (Math.random() - .5) * 10}%`;
        chispas.appendChild(chispa);

        chispa.animate(
            [
                {
                    opacity: 0,
                    transform: "scale(.2) translate(0,0)"
                },
                {
                    opacity: 1,
                    transform:
                        `scale(1.8) translate(${(Math.random()-.5)*25}px,${(Math.random()-.5)*25}px)`
                },
                {
                    opacity: 0,
                    transform: "scale(.1) translate(0,0)"
                }
            ],
            {
                duration: 430,
                fill: "forwards"
            }
        );
    }

    /*
    ============================================================
    4. EL IMÁN SE MUEVE Y HACE UN ÚLTIMO TIRÓN
    ============================================================
    */

    await iman.animate(
        [
            {
                transform: "translate(0,0) rotate(0deg) scale(1)"
            },
            {
                transform: "translateX(-95px) rotate(-12deg) scale(1.04)"
            },
            {
                transform: "translateX(105px) rotate(12deg) scale(1.04)"
            },
            {
                transform: "translateX(0) rotate(0deg) scale(1.08)"
            }
        ],
        {
            duration: 1250,
            easing: "cubic-bezier(.2,.8,.2,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    5. TODA LA ENERGÍA SE CONCENTRA
    ============================================================
    */

    await halo.animate(
        [
            { opacity: .85, transform: "scale(1)" },
            { opacity: 1, transform: "scale(.55)" },
            { opacity: 1, transform: "scale(.25)" }
        ],
        {
            duration: 700,
            easing: "ease-in",
            fill: "forwards"
        }
    ).finished;

    await iman.animate(
        [
            {
                transform: "translate(0,0) rotate(0deg) scale(1.08)"
            },
            {
                transform: "translateY(-15px) rotate(0deg) scale(1.22)"
            },
            {
                transform: "translateY(-30px) rotate(0deg) scale(.35)"
            }
        ],
        {
            duration: 850,
            easing: "cubic-bezier(.15,.85,.15,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    6. JORNADA APARECE
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity: 0,
                transform: "translate(-50%,-50%) scale(.06)"
            },
            {
                opacity: 1,
                transform: "translate(-50%,-50%) scale(1.12)"
            },
            {
                opacity: 1,
                transform: "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 1150,
            easing: "cubic-bezier(.1,.9,.15,1)",
            fill: "forwards"
        }
    ).finished;

    await halo.animate(
        [
            {
                opacity: 1,
                transform: "scale(.25)"
            },
            {
                opacity: .55,
                transform: "scale(1.25)"
            },
            {
                opacity: 0,
                transform: "scale(2)"
            }
        ],
        {
            duration: 850,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    await new Promise(resolve => setTimeout(resolve, 1100));

    /*
    ============================================================
    7. CIERRE
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity: 1,
                transform: "translate(-50%,-50%) scale(1)"
            },
            {
                opacity: 0,
                transform: "translate(-50%,-50%) scale(1.08)"
            }
        ],
        {
            duration: 700,
            easing: "ease-in",
            fill: "forwards"
        }
    ).finished;

    await Promise.all([
        lineas.animate(
            [{ opacity: .75 }, { opacity: 0 }],
            { duration: 600, fill: "forwards" }
        ).finished,
        iman.animate(
            [{ opacity: 1 }, { opacity: 0 }],
            { duration: 500, fill: "forwards" }
        ).finished
    ]);

    await new Promise(resolve => setTimeout(resolve, 350));
}
