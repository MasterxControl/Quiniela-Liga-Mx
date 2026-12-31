export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A037 — MONEDAS GIRANDO 🪙
    Varias monedas doradas entran girando en profundidad.
    Cruzan la pantalla, rebotan y se concentran al centro.
    Una última moneda gira de frente y, al caer, se convierte
    en la presentación de JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a037-contenedor">

            <div class="a037-fondo"></div>
            <div class="a037-brillo"></div>

            <div class="a037-monedas">
                <div class="a037-moneda m1"><span>★</span></div>
                <div class="a037-moneda m2"><span>◆</span></div>
                <div class="a037-moneda m3"><span>✦</span></div>
                <div class="a037-moneda m4"><span>★</span></div>
                <div class="a037-moneda m5"><span>◆</span></div>
                <div class="a037-moneda m6"><span>✦</span></div>
            </div>

            <div class="a037-moneda-final">
                <div class="a037-cara">
                    <span>★</span>
                </div>
                <div class="a037-borde"></div>
            </div>

            <div class="a037-presentacion">
                <div class="a037-titulo">JORNADA</div>
                <div class="a037-numero">${numeroJornada}</div>
                <div class="a037-subtitulo">Liga MX</div>
            </div>

            <div class="a037-destellos"></div>
            <div class="a037-flash"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a037-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background:
                radial-gradient(
                    ellipse at 50% 48%,
                    #252017 0%,
                    #0e0d0a 55%,
                    #020202 100%
                );
            font-family: Arial, sans-serif;
            perspective: 1200px;
            pointer-events: none;
        }

        .a037-fondo {
            position: absolute;
            inset: 0;
            background:
                radial-gradient(
                    circle at 50% 50%,
                    rgba(238,187,55,.12),
                    transparent 34%
                );
        }

        .a037-brillo {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 620px;
            height: 360px;
            transform: translate(-50%,-50%);
            border-radius: 50%;
            background:
                radial-gradient(
                    ellipse,
                    rgba(255,214,78,.22),
                    transparent 68%
                );
            filter: blur(20px);
            opacity: 0;
        }

        .a037-monedas {
            position: absolute;
            inset: 0;
            transform-style: preserve-3d;
            z-index: 15;
        }

        .a037-moneda {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 90px;
            height: 90px;
            margin-left: -45px;
            margin-top: -45px;
            border-radius: 50%;
            border: 7px solid #b47b16;
            background:
                radial-gradient(
                    circle at 35% 28%,
                    #fff0a1 0%,
                    #e0af39 25%,
                    #a66f12 67%,
                    #674307 100%
                );
            box-shadow:
                inset 0 0 0 3px #f4d76b,
                inset 0 0 16px rgba(89,54,4,.8),
                0 10px 25px rgba(0,0,0,.65),
                0 0 15px rgba(255,211,67,.25);
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transform-style: preserve-3d;
            backface-visibility: visible;
        }

        .a037-moneda::before {
            content: "";
            position: absolute;
            inset: 11px;
            border: 2px solid rgba(255,239,157,.7);
            border-radius: 50%;
        }

        .a037-moneda span {
            color: #7b5008;
            font-size: 32px;
            font-weight: 900;
            text-shadow:
                1px 1px 0 #f5d76b;
        }

        .m1 { margin-left: -330px; margin-top: -170px; }
        .m2 { margin-left: 250px; margin-top: -150px; }
        .m3 { margin-left: -250px; margin-top: 130px; }
        .m4 { margin-left: 230px; margin-top: 115px; }
        .m5 { margin-left: -95px; margin-top: -230px; }
        .m6 { margin-left: 80px; margin-top: 190px; }

        .a037-moneda-final {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 180px;
            height: 180px;
            margin-left: -90px;
            margin-top: -90px;
            border-radius: 50%;
            transform:
                translateZ(180px)
                rotateY(90deg)
                scale(.15);
            opacity: 0;
            transform-style: preserve-3d;
            z-index: 30;
        }

        .a037-cara {
            position: absolute;
            inset: 0;
            border-radius: 50%;
            border: 10px solid #a76e0d;
            background:
                radial-gradient(
                    circle at 35% 25%,
                    #fff1a2 0%,
                    #e1b03a 23%,
                    #b97e18 57%,
                    #704707 100%
                );
            box-shadow:
                inset 0 0 0 5px #f8d96c,
                inset 0 0 30px rgba(88,53,3,.7),
                0 18px 45px rgba(0,0,0,.75),
                0 0 30px rgba(255,212,74,.55);
            display: flex;
            align-items: center;
            justify-content: center;
            backface-visibility: hidden;
        }

        .a037-cara::before {
            content: "";
            position: absolute;
            inset: 18px;
            border: 3px solid rgba(255,241,164,.75);
            border-radius: 50%;
        }

        .a037-cara span {
            color: #82540b;
            font-size: 66px;
            font-weight: 900;
            text-shadow:
                2px 2px 0 #f4d56a;
        }

        .a037-borde {
            position: absolute;
            inset: 0;
            border-radius: 50%;
            background:
                linear-gradient(
                    90deg,
                    #76500c,
                    #d5a32e,
                    #80530b
                );
            transform: rotateY(90deg);
            transform-origin: center;
        }

        .a037-presentacion {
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
            color: #fff7d9;
            text-shadow:
                0 5px 13px rgba(0,0,0,.95),
                0 0 22px rgba(255,214,79,.8);
        }

        .a037-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a037-numero {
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

        .a037-subtitulo {
            margin-top: 24px;
            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;
            color: #ffd54f;
            text-shadow:
                0 0 10px rgba(255,213,79,.8);
        }

        .a037-destello {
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

        .a037-flash {
            position: absolute;
            inset: 0;
            background: #fff7d5;
            opacity: 0;
            z-index: 70;
        }
    `;

    contenedor.appendChild(estilo);

    const brillo = contenedor.querySelector(".a037-brillo");
    const monedas = [...contenedor.querySelectorAll(".a037-moneda")];
    const monedaFinal = contenedor.querySelector(".a037-moneda-final");
    const presentacion = contenedor.querySelector(".a037-presentacion");
    const destellosContenedor = contenedor.querySelector(".a037-destellos");
    const flash = contenedor.querySelector(".a037-flash");

    /*
    ============================================================
    1. BRILLO CENTRAL
    ============================================================
    */

    await brillo.animate(
        [
            { opacity: 0 },
            { opacity: 1 }
        ],
        {
            duration: 900,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    2. MONEDAS ENTRAN GIRANDO
    ============================================================
    */

    const entradas = [
        [-500, -250, -20, 720],
        [500, -220, 35, -820],
        [-430, 260, 50, 920],
        [420, 250, -40, -780],
        [-130, -360, -30, 850],
        [160, 350, 25, -900]
    ];

    await Promise.all(
        monedas.map((moneda, i) => {
            const [x, y, rot, vueltas] = entradas[i];

            return moneda.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            `translate3d(${x}px,${y}px,-350px)
                             rotateX(${rot}deg)
                             rotateY(0deg)
                             scale(.35)`
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate3d(${x*.35}px,${y*.35}px,60px)
                             rotateX(${rot+25}deg)
                             rotateY(${vueltas*.5}deg)
                             scale(1.15)`
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate3d(0,0,0)
                             rotateX(${rot}deg)
                             rotateY(${vueltas}deg)
                             scale(1)`
                    }
                ],
                {
                    duration: 1450 + i * 90,
                    delay: i * 100,
                    easing: "cubic-bezier(.12,.82,.18,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    3. LAS MONEDAS GIRAN ALREDEDOR DEL CENTRO
    ============================================================
    */

    await Promise.all(
        monedas.map((moneda, i) => {
            const angulo = i * 60;
            const radio = 155;

            const x1 =
                Math.cos(angulo * Math.PI / 180) * radio;

            const y1 =
                Math.sin(angulo * Math.PI / 180) * radio * .58;

            const x2 =
                Math.cos((angulo + 45) * Math.PI / 180) * radio;

            const y2 =
                Math.sin((angulo + 45) * Math.PI / 180) * radio * .58;

            return moneda.animate(
                [
                    {
                        transform:
                            `translate3d(${x1}px,${y1}px,40px)
                             rotateY(${i*90}deg)
                             rotateZ(${i*8}deg)`
                    },
                    {
                        transform:
                            `translate3d(${x2}px,${y2}px,100px)
                             rotateY(${i*90+360}deg)
                             rotateZ(${i*8+8}deg)`
                    },
                    {
                        transform:
                            `translate3d(${x1}px,${y1}px,40px)
                             rotateY(${i*90+720}deg)
                             rotateZ(${i*8}deg)`
                    }
                ],
                {
                    duration: 1100,
                    delay: i * 50,
                    easing: "ease-in-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    4. LAS MONEDAS DESAPARECEN HACIA EL CENTRO
    ============================================================
    */

    await Promise.all(
        monedas.map((moneda, i) =>
            moneda.animate(
                [
                    {
                        opacity: 1,
                        transform:
                            `translate3d(${(i-2.5)*120}px,
                                         ${(i%2?1:-1)*60}px,
                                         70px)
                             rotateY(${i*180}deg)
                             scale(1)`
                    },
                    {
                        opacity: 0,
                        transform:
                            "translate3d(0,0,300px) rotateY(1080deg) scale(.08)"
                    }
                ],
                {
                    duration: 800,
                    delay: i * 70,
                    easing: "cubic-bezier(.2,.9,.15,1)",
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    5. MONEDA FINAL
    ============================================================
    */

    await monedaFinal.animate(
        [
            {
                opacity: 0,
                transform:
                    "translateZ(180px) rotateY(90deg) scale(.15)"
            },
            {
                opacity: 1,
                transform:
                    "translateZ(180px) rotateY(0deg) scale(1.05)"
            },
            {
                opacity: 1,
                transform:
                    "translateZ(180px) rotateY(360deg) scale(1)"
            }
        ],
        {
            duration: 1300,
            easing: "cubic-bezier(.12,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    6. LA MONEDA CAE Y REVELA LA JORNADA
    ============================================================
    */

    await monedaFinal.animate(
        [
            {
                transform:
                    "translateZ(180px) rotateY(360deg) scale(1)"
            },
            {
                transform:
                    "translateY(75px) translateZ(40px) rotateY(540deg) scale(.9)"
            },
            {
                transform:
                    "translateY(0) translateZ(0) rotateY(720deg) scale(1.02)"
            }
        ],
        {
            duration: 900,
            easing: "cubic-bezier(.2,.9,.18,1)",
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
            duration: 1150,
            easing: "cubic-bezier(.12,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    7. DESTELLOS FINALES
    ============================================================
    */

    const destellos = [];

    for (let i = 0; i < 24; i++) {
        const d = document.createElement("span");
        d.className = "a037-destello";

        const tam = 2 + (i % 4);
        d.style.setProperty("--tam", `${tam}px`);

        destellosContenedor.appendChild(d);
        destellos.push(d);
    }

    await Promise.all(
        destellos.map((d, i) => {
            const angulo = i * 15;
            const distancia = 180 + (i % 6) * 48;

            const x =
                Math.cos(angulo * Math.PI / 180) * distancia;

            const y =
                Math.sin(angulo * Math.PI / 180) * distancia * .58;

            return d.animate(
                [
                    {
                        opacity: 0,
                        transform: "translate(0,0) scale(.1)"
                    },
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

    /*
    ============================================================
    8. SALIDA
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
