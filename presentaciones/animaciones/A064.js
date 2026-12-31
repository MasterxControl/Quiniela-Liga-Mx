export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A045 — CUBO RUBIK 🧩
    Un cubo tipo Rubik aparece desarmado en piezas.
    Las caras giran, las filas se acomodan y los colores van
    encontrando su lugar. Al completar el cubo, éste gira hacia
    cámara y sus piezas se separan formando la revelación de
    JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a045-contenedor">
            <div class="a045-luz"></div>
            <div class="a045-cubo">
                <div class="a045-cara frente"></div>
                <div class="a045-cara atras"></div>
                <div class="a045-cara derecha"></div>
                <div class="a045-cara izquierda"></div>
                <div class="a045-cara arriba"></div>
                <div class="a045-cara abajo"></div>
            </div>

            <div class="a045-presentacion">
                <div class="a045-titulo">JORNADA</div>
                <div class="a045-numero">${numeroJornada}</div>
                <div class="a045-subtitulo">Liga MX</div>
            </div>

            <div class="a045-flash"></div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a045-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            perspective: 1100px;
            background:
                radial-gradient(
                    circle at 50% 48%,
                    #303039 0%,
                    #111116 48%,
                    #020204 100%
                );
            font-family: Arial, sans-serif;
            pointer-events: none;
        }

        .a045-luz {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 620px;
            height: 620px;
            margin: -310px;
            border-radius: 50%;
            background:
                radial-gradient(
                    circle,
                    rgba(255,255,255,.16),
                    rgba(255,255,255,.035) 42%,
                    transparent 70%
                );
            opacity: 0;
            transform: scale(.4);
        }

        .a045-cubo {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 260px;
            height: 260px;
            margin: -130px;
            transform-style: preserve-3d;
            transform:
                rotateX(-24deg)
                rotateY(-35deg)
                rotateZ(0deg)
                scale(.2);
            opacity: 0;
            z-index: 20;
        }

        .a045-cara {
            position: absolute;
            width: 260px;
            height: 260px;
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            grid-template-rows: repeat(3, 1fr);
            gap: 6px;
            padding: 6px;
            box-sizing: border-box;
            backface-visibility: visible;
        }

        .a045-cara > i {
            display: block;
            border-radius: 5px;
            border: 2px solid rgba(0,0,0,.6);
            box-shadow:
                inset 0 0 9px rgba(255,255,255,.2),
                0 0 4px rgba(0,0,0,.55);
        }

        .frente  { transform: translateZ(130px); }
        .atras   { transform: rotateY(180deg) translateZ(130px); }
        .direita { transform: rotateY(90deg) translateZ(130px); }
        .esquerda{ transform: rotateY(-90deg) translateZ(130px); }
        .acima   { transform: rotateX(90deg) translateZ(130px); }
        .abajo   { transform: rotateX(-90deg) translateZ(130px); }

        .a045-pieza {
            position: absolute;
            width: 82px;
            height: 82px;
            border-radius: 8px;
            border: 3px solid #090909;
            box-sizing: border-box;
            box-shadow:
                inset 0 0 12px rgba(255,255,255,.22),
                0 4px 8px rgba(0,0,0,.65);
            transform-style: preserve-3d;
        }

        .a045-presentacion {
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
                0 0 24px rgba(255,255,255,.5);
        }

        .a045-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a045-numero {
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

        .a045-subtitulo {
            margin-top: 24px;
            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;
            color: #ffd54f;
            text-shadow:
                0 0 10px rgba(255,213,79,.8);
        }

        .a045-flash {
            position: absolute;
            inset: 0;
            background: #fff;
            opacity: 0;
            z-index: 90;
        }
    `;

    contenedor.appendChild(estilo);

    const cubo = contenedor.querySelector(".a045-cubo");
    const luz = contenedor.querySelector(".a045-luz");
    const presentacion =
        contenedor.querySelector(".a045-presentacion");
    const flash = contenedor.querySelector(".a045-flash");

    /*
    ============================================================
    1. CREAR LAS 6 CARAS COMO MINI-CUADRÍCULAS
    ============================================================
    */

    const colores = {
        rojo: "#e52521",
        naranja: "#ff7a18",
        amarillo: "#ffd91a",
        verde: "#19bd52",
        azul: "#1d70d8",
        blanco: "#f4f4f1"
    };

    const nombres = [
        ["rojo","rojo","azul","rojo","amarillo","azul","verde","rojo","amarillo"],
        ["naranja","azul","amarillo","verde","naranja","azul","blanco","verde","rojo"],
        ["amarillo","verde","rojo","azul","blanco","naranja","rojo","amarillo","verde"],
        ["verde","blanco","azul","naranja","rojo","amarillo","azul","verde","blanco"],
        ["azul","amarillo","verde","blanco","naranja","rojo","amarillo","azul","naranja"],
        ["blanco","rojo","naranja","verde","azul","blanco","rojo","verde","amarillo"]
    ];

    const caras = [
        cubo.querySelector(".frente"),
        cubo.querySelector(".atras"),
        cubo.querySelector(".direita"),
        cubo.querySelector(".izquierda"),
        cubo.querySelector(".arriba"),
        cubo.querySelector(".abajo")
    ];

    caras.forEach((cara, caraIndex) => {
        for (let i = 0; i < 9; i++) {
            const pieza = document.createElement("i");
            pieza.style.background =
                colores[nombres[caraIndex][i]];
            cara.appendChild(pieza);
        }
    });

    /*
    ============================================================
    2. ENTRADA DEL CUBO
    ============================================================
    */

    await luz.animate(
        [
            { opacity: 0, transform: "scale(.4)" },
            { opacity: .75, transform: "scale(1)" }
        ],
        {
            duration: 850,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    await cubo.animate(
        [
            {
                opacity: 0,
                transform:
                    "rotateX(-70deg) rotateY(-90deg) scale(.2)"
            },
            {
                opacity: 1,
                transform:
                    "rotateX(-25deg) rotateY(-45deg) scale(1.08)"
            },
            {
                opacity: 1,
                transform:
                    "rotateX(-24deg) rotateY(-35deg) scale(1)"
            }
        ],
        {
            duration: 1100,
            easing: "cubic-bezier(.12,.9,.16,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    3. MEZCLA / GIROS
    ============================================================
    */

    await cubo.animate(
        [
            {
                transform:
                    "rotateX(-24deg) rotateY(-35deg) rotateZ(0deg) scale(1)"
            },
            {
                transform:
                    "rotateX(35deg) rotateY(120deg) rotateZ(8deg) scale(1.03)"
            },
            {
                transform:
                    "rotateX(-30deg) rotateY(225deg) rotateZ(-7deg) scale(1)"
            },
            {
                transform:
                    "rotateX(-24deg) rotateY(325deg) rotateZ(0deg) scale(1)"
            }
        ],
        {
            duration: 1700,
            easing: "cubic-bezier(.45,.05,.35,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    4. GIRO DE RESOLUCIÓN
    ============================================================
    */

    await cubo.animate(
        [
            {
                transform:
                    "rotateX(-24deg) rotateY(325deg) scale(1)"
            },
            {
                transform:
                    "rotateX(-8deg) rotateY(430deg) scale(1.06)"
            },
            {
                transform:
                    "rotateX(0deg) rotateY(540deg) scale(1.08)"
            }
        ],
        {
            duration: 1200,
            easing: "cubic-bezier(.12,.85,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    5. COMPLETADO — LAS CARAS SE ILUMINAN
    ============================================================
    */

    await Promise.all(
        caras.map((cara, indice) =>
            cara.animate(
                [
                    {
                        filter: "brightness(.75)"
                    },
                    {
                        filter: "brightness(1.15)"
                    },
                    {
                        filter: "brightness(1)"
                    }
                ],
                {
                    duration: 550,
                    delay: indice * 100,
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    6. EL CUBO SE ABRE Y REVELA LA JORNADA
    ============================================================
    */

    await cubo.animate(
        [
            {
                transform:
                    "rotateX(0deg) rotateY(540deg) scale(1.08)"
            },
            {
                transform:
                    "rotateX(-4deg) rotateY(555deg) scale(1.28)"
            },
            {
                transform:
                    "rotateX(-4deg) rotateY(570deg) scale(1.55)"
            }
        ],
        {
            duration: 850,
            easing: "cubic-bezier(.1,.9,.15,1)",
            fill: "forwards"
        }
    ).finished;

    await flash.animate(
        [
            { opacity: 0 },
            { opacity: .28 },
            { opacity: 0 }
        ],
        {
            duration: 380,
            fill: "forwards"
        }
    ).finished;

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
            duration: 1150,
            easing: "cubic-bezier(.12,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    await new Promise(resolve =>
        setTimeout(resolve, 1150)
    );

    /*
    ============================================================
    7. DESARME FINAL
    ============================================================
    */

    await cubo.animate(
        [
            {
                opacity: 1,
                transform:
                    "rotateX(-4deg) rotateY(570deg) scale(1.55)"
            },
            {
                opacity: 0,
                transform:
                    "rotateX(15deg) rotateY(700deg) scale(2.2)"
            }
        ],
        {
            duration: 750,
            easing: "ease-in",
            fill: "forwards"
        }
    ).finished;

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
            duration: 700,
            easing: "ease-in",
            fill: "forwards"
        }
    ).finished;

    await new Promise(resolve =>
        setTimeout(resolve, 450)
    );
}
