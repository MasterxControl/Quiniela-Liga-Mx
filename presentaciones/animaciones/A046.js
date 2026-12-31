export async function ejecutar(contenedor, numeroJornada) {
    /*
    ============================================================
    A046 — GRIETA EN EL PISO
    El suelo recibe un impacto, una grieta se extiende, aparece
    luz desde abajo y la Jornada emerge desde la abertura.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a046-contenedor">
            <div class="a046-piso"></div>
            <div class="a046-grieta">
                <span class="r1"></span>
                <span class="r2"></span>
                <span class="r3"></span>
                <span class="r4"></span>
                <span class="r5"></span>
                <span class="r6"></span>
                <span class="r7"></span>
                <span class="r8"></span>
            </div>
            <div class="a046-luz"></div>
            <div class="a046-particulas"></div>

            <div class="a046-presentacion">
                <div class="a046-titulo">JORNADA</div>
                <div class="a046-numero">${numeroJornada}</div>
                <div class="a046-subtitulo">Liga MX</div>
            </div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a046-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background:
                linear-gradient(
                    to bottom,
                    #07090d 0%,
                    #10151c 52%,
                    #18130f 53%,
                    #090705 100%
                );
            font-family: Arial, sans-serif;
            pointer-events: none;
        }

        .a046-piso {
            position: absolute;
            left: -10%;
            right: -10%;
            top: 52%;
            bottom: -15%;
            transform:
                perspective(650px)
                rotateX(61deg);
            transform-origin: center top;
            background:
                radial-gradient(
                    ellipse at 50% 5%,
                    rgba(90,72,52,.42),
                    transparent 48%
                ),
                repeating-linear-gradient(
                    0deg,
                    rgba(255,255,255,.035) 0 2px,
                    transparent 2px 54px
                ),
                repeating-linear-gradient(
                    90deg,
                    rgba(255,255,255,.025) 0 2px,
                    transparent 2px 68px
                ),
                #211a15;
            box-shadow:
                inset 0 25px 40px rgba(0,0,0,.65);
        }

        .a046-grieta {
            position: absolute;
            left: 50%;
            top: 51%;
            width: 30px;
            height: 310px;
            margin-left: -15px;
            transform-origin: 50% 0;
            transform: rotate(-9deg) scaleY(0);
            z-index: 20;
        }

        .a046-grieta span {
            position: absolute;
            height: 7px;
            border-radius: 10px;
            background: #050302;
            box-shadow:
                0 0 4px #000,
                0 1px 2px rgba(255,255,255,.1);
            transform-origin: left center;
        }

        .a046-grieta .r1 {
            width: 145px;
            left: 14px;
            top: 0;
            transform: rotate(12deg);
        }

        .a046-grieta .r2 {
            width: 110px;
            left: 7px;
            top: 38px;
            transform: rotate(-30deg);
        }

        .a046-grieta .r3 {
            width: 150px;
            left: -90px;
            top: 79px;
            transform: rotate(28deg);
        }

        .a046-grieta .r4 {
            width: 115px;
            left: 5px;
            top: 112px;
            transform: rotate(-9deg);
        }

        .a046-grieta .r5 {
            width: 130px;
            left: -74px;
            top: 158px;
            transform: rotate(-31deg);
        }

        .a046-grieta .r6 {
            width: 105px;
            left: 10px;
            top: 194px;
            transform: rotate(22deg);
        }

        .a046-grieta .r7 {
            width: 90px;
            left: -65px;
            top: 235px;
            transform: rotate(-20deg);
        }

        .a046-grieta .r8 {
            width: 80px;
            left: 5px;
            top: 275px;
            transform: rotate(18deg);
        }

        .a046-luz {
            position: absolute;
            left: 50%;
            top: 52%;
            width: 210px;
            height: 430px;
            margin-left: -105px;
            margin-top: -10px;
            background:
                linear-gradient(
                    to top,
                    rgba(255,188,47,.95),
                    rgba(255,225,121,.55) 35%,
                    transparent 80%
                );
            filter: blur(14px);
            opacity: 0;
            transform: scaleX(.08);
            z-index: 12;
            mix-blend-mode: screen;
        }

        .a046-particulas {
            position: absolute;
            left: 50%;
            top: 52%;
            width: 10px;
            height: 10px;
            z-index: 35;
        }

        .a046-particulas i {
            position: absolute;
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: #ffd76b;
            box-shadow: 0 0 10px #ffb52d;
        }

        .a046-presentacion {
            position: absolute;
            left: 50%;
            top: 47%;
            width: 100%;
            text-align: center;
            transform:
                translate(-50%,-50%)
                translateY(170px)
                scale(.12);
            opacity: 0;
            z-index: 70;
            color: #fff7df;
            text-shadow:
                0 7px 18px rgba(0,0,0,.95),
                0 0 25px rgba(255,220,100,.65);
        }

        .a046-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a046-numero {
            margin-top: 8px;
            font-size: 300px;
            font-weight: 900;
            line-height: .82;
            color: #ffd34e;
            text-shadow:
                0 6px 0 #76500b,
                0 13px 25px rgba(0,0,0,.95),
                0 0 20px rgba(255,220,110,.9),
                0 0 55px rgba(255,165,25,.5);
        }

        .a046-subtitulo {
            margin-top: 24px;
            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;
            color: #ffe08a;
        }
    `;

    contenedor.appendChild(estilo);

    const piso = contenedor.querySelector(".a046-piso");
    const grieta = contenedor.querySelector(".a046-grieta");
    const luz = contenedor.querySelector(".a046-luz");
    const particulas = contenedor.querySelector(".a046-particulas");
    const presentacion = contenedor.querySelector(".a046-presentacion");

    // Crear polvo y fragmentos.
    for (let i = 0; i < 28; i++) {
        const p = document.createElement("i");
        p.style.left = `${(Math.random() - .5) * 300}px`;
        p.style.top = `${Math.random() * 60}px`;
        particulas.appendChild(p);
    }

    // Oscurecimiento inicial / aparición del piso.
    await piso.animate(
        [
            { opacity: 0, transform: "perspective(650px) rotateX(61deg) scale(1.08)" },
            { opacity: 1, transform: "perspective(650px) rotateX(61deg) scale(1)" }
        ],
        {
            duration: 800,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    // Pequeño temblor antes del impacto.
    await contenedor.animate(
        [
            { transform: "translateX(0)" },
            { transform: "translateX(-4px)" },
            { transform: "translateX(5px)" },
            { transform: "translateX(-3px)" },
            { transform: "translateX(0)" }
        ],
        {
            duration: 420,
            easing: "ease-in-out"
        }
    ).finished;

    // La grieta nace en el centro y se ramifica.
    await grieta.animate(
        [
            { transform: "rotate(-9deg) scaleY(0)" },
            { transform: "rotate(-9deg) scaleY(.42)" },
            { transform: "rotate(-9deg) scaleY(1)" }
        ],
        {
            duration: 1050,
            easing: "cubic-bezier(.2,.9,.2,1)",
            fill: "forwards"
        }
    ).finished;

    // La luz aparece desde abajo.
    await luz.animate(
        [
            {
                opacity: 0,
                transform: "scaleX(.08)"
            },
            {
                opacity: .9,
                transform: "scaleX(1)"
            },
            {
                opacity: 1,
                transform: "scaleX(.72)"
            }
        ],
        {
            duration: 850,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    // Polvo sale disparado de la grieta.
    await Promise.all(
        [...particulas.children].map((p, i) => {
            const x = parseFloat(p.style.left) || 0;
            const y = parseFloat(p.style.top) || 0;
            const dx = x * 1.7 + (Math.random() - .5) * 90;
            const dy = -80 - Math.random() * 190;

            return p.animate(
                [
                    {
                        opacity: 0,
                        transform: "translate(0,0) scale(.4)"
                    },
                    {
                        opacity: .95,
                        transform:
                            `translate(${dx}px,${dy}px) scale(1)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(${dx * 1.25}px,${dy - 70}px) scale(.2)`
                    }
                ],
                {
                    duration: 900 + (i % 6) * 70,
                    delay: i * 10,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    // La luz se concentra justo en el centro.
    await luz.animate(
        [
            {
                opacity: 1,
                transform: "scaleX(.72)"
            },
            {
                opacity: 1,
                transform: "scaleX(.35)"
            },
            {
                opacity: 1,
                transform: "scaleX(.12)"
            }
        ],
        {
            duration: 650,
            easing: "cubic-bezier(.2,.85,.2,1)",
            fill: "forwards"
        }
    ).finished;

    // Jornada emerge desde la grieta.
    await presentacion.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) translateY(170px) scale(.12)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) translateY(-15px) scale(1.1)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) translateY(0) scale(1)"
            }
        ],
        {
            duration: 1150,
            easing: "cubic-bezier(.1,.9,.16,1)",
            fill: "forwards"
        }
    ).finished;

    // Destello final de la grieta.
    await luz.animate(
        [
            {
                opacity: 1,
                transform: "scaleX(.12)"
            },
            {
                opacity: .5,
                transform: "scaleX(1.7)"
            },
            {
                opacity: 0,
                transform: "scaleX(2.5)"
            }
        ],
        {
            duration: 650,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    await new Promise(resolve => setTimeout(resolve, 1100));

    // Cierre.
    await presentacion.animate(
        [
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) translateY(0) scale(1)"
            },
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) translateY(-12px) scale(1.08)"
            }
        ],
        {
            duration: 700,
            easing: "ease-in",
            fill: "forwards"
        }
    ).finished;

    await grieta.animate(
        [
            {
                opacity: 1,
                transform: "rotate(-9deg) scaleY(1)"
            },
            {
                opacity: 0,
                transform: "rotate(-9deg) scaleY(1.05)"
            }
        ],
        {
            duration: 500,
            fill: "forwards"
        }
    ).finished;

    await new Promise(resolve => setTimeout(resolve, 350));
}
