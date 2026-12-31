export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A038 — DADOS RODANDO 🎲
    Tres dados entran rodando desde diferentes direcciones.
    Rebotan sobre una superficie, se cruzan y finalmente
    se agrupan. El dado central hace un último giro y,
    al detenerse, revela JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a038-contenedor">
            <div class="a038-superficie"></div>
            <div class="a038-brillo"></div>

            <div class="a038-dado dado-1">
                <div class="cara frente"><span>1</span></div>
                <div class="cara atras"><span>6</span></div>
                <div class="cara derecha"><span>3</span></div>
                <div class="cara izquierda"><span>4</span></div>
                <div class="cara arriba"><span>2</span></div>
                <div class="cara abajo"><span>5</span></div>
            </div>

            <div class="a038-dado dado-2">
                <div class="cara frente"><span>2</span></div>
                <div class="cara atras"><span>5</span></div>
                <div class="cara derecha"><span>4</span></div>
                <div class="cara izquierda"><span>3</span></div>
                <div class="cara arriba"><span>6</span></div>
                <div class="cara abajo"><span>1</span></div>
            </div>

            <div class="a038-dado dado-3">
                <div class="cara frente"><span>3</span></div>
                <div class="cara atras"><span>4</span></div>
                <div class="cara derecha"><span>2</span></div>
                <div class="cara izquierda"><span>5</span></div>
                <div class="cara arriba"><span>1</span></div>
                <div class="cara abajo"><span>6</span></div>
            </div>

            <div class="a038-presentacion">
                <div class="a038-titulo">JORNADA</div>
                <div class="a038-numero">${numeroJornada}</div>
                <div class="a038-subtitulo">Liga MX</div>
            </div>

            <div class="a038-destellos"></div>
            <div class="a038-flash"></div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a038-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background:
                radial-gradient(
                    ellipse at 50% 45%,
                    #343434 0%,
                    #111 58%,
                    #020202 100%
                );
            font-family: Arial, sans-serif;
            perspective: 1100px;
            pointer-events: none;
        }

        .a038-superficie {
            position: absolute;
            left: 50%;
            top: 63%;
            width: 950px;
            height: 430px;
            transform:
                translate(-50%,-50%)
                rotateX(63deg);
            border-radius: 50%;
            background:
                radial-gradient(
                    ellipse,
                    #282828 0%,
                    #111 62%,
                    #050505 100%
                );
            box-shadow:
                0 35px 70px rgba(0,0,0,.85),
                inset 0 0 60px rgba(0,0,0,.8);
            opacity: 0;
        }

        .a038-brillo {
            position: absolute;
            left: 50%;
            top: 55%;
            width: 600px;
            height: 280px;
            transform: translate(-50%,-50%);
            border-radius: 50%;
            background:
                radial-gradient(
                    ellipse,
                    rgba(255,213,79,.14),
                    transparent 70%
                );
            filter: blur(18px);
            opacity: 0;
        }

        .a038-dado {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 130px;
            height: 130px;
            margin-left: -65px;
            margin-top: -65px;
            transform-style: preserve-3d;
            opacity: 0;
            z-index: 20;
        }

        .dado-1 {
            transform: translate3d(-360px,-160px,-200px);
        }

        .dado-2 {
            transform: translate3d(360px,-120px,-120px);
        }

        .dado-3 {
            transform: translate3d(-20px,300px,-80px);
        }

        .a038-dado .cara {
            position: absolute;
            width: 130px;
            height: 130px;
            box-sizing: border-box;
            border-radius: 10px;
            border: 5px solid #c69528;
            background:
                linear-gradient(
                    145deg,
                    #fffdf3 0%,
                    #e9e4d6 52%,
                    #c5bead 100%
                );
            box-shadow:
                inset 0 0 0 2px rgba(255,255,255,.8),
                inset 0 0 20px rgba(0,0,0,.12);
            backface-visibility: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .a038-dado .cara span {
            font-size: 38px;
            font-weight: 900;
            color: #b12a20;
            text-shadow:
                1px 1px 0 #fff;
        }

        .a038-dado .frente  { transform: translateZ(65px); }
        .a038-dado .atras   { transform: rotateY(180deg) translateZ(65px); }
        .a038-dado .derecha { transform: rotateY(90deg) translateZ(65px); }
        .a038-dado .izquierda { transform: rotateY(-90deg) translateZ(65px); }
        .a038-dado .arriba  { transform: rotateX(90deg) translateZ(65px); }
        .a038-dado .abajo   { transform: rotateX(-90deg) translateZ(65px); }

        .a038-dado .cara::before {
            content: "";
            position: absolute;
            inset: 12px;
            border: 1px solid rgba(150,110,25,.22);
            border-radius: 6px;
        }

        .a038-presentacion {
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

        .a038-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a038-numero {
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

        .a038-subtitulo {
            margin-top: 24px;
            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;
            color: #ffd54f;
            text-shadow:
                0 0 10px rgba(255,213,79,.8);
        }

        .a038-destello {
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

        .a038-flash {
            position: absolute;
            inset: 0;
            background: #fff7dc;
            opacity: 0;
            z-index: 70;
        }
    `;

    contenedor.appendChild(estilo);

    const superficie = contenedor.querySelector(".a038-superficie");
    const brillo = contenedor.querySelector(".a038-brillo");
    const dados = [...contenedor.querySelectorAll(".a038-dado")];
    const presentacion = contenedor.querySelector(".a038-presentacion");
    const destellosContenedor = contenedor.querySelector(".a038-destellos");
    const flash = contenedor.querySelector(".a038-flash");

    await Promise.all([
        superficie.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) rotateX(63deg) scale(.72)"
                },
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) rotateX(63deg) scale(1)"
                }
            ],
            {
                duration: 850,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished,

        brillo.animate(
            [{ opacity: 0 }, { opacity: 1 }],
            {
                duration: 1000,
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    1. LOS DADOS ENTRAN RODANDO
    ============================================================
    */

    const entradas = [
        {
            x: -470,
            y: -230,
            z: -450,
            finalX: -170,
            finalY: 35,
            rx: 720,
            ry: 540,
            rz: 180
        },
        {
            x: 480,
            y: -180,
            z: -350,
            finalX: 170,
            finalY: 10,
            rx: -630,
            ry: 810,
            rz: -220
        },
        {
            x: -100,
            y: 370,
            z: -300,
            finalX: 0,
            finalY: 125,
            rx: 840,
            ry: -720,
            rz: 260
        }
    ];

    await Promise.all(
        dados.map((dado, i) => {
            const e = entradas[i];

            return dado.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            `translate3d(${e.x}px,${e.y}px,${e.z}px)
                             rotateX(0deg) rotateY(0deg) rotateZ(0deg)
                             scale(.55)`
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate3d(${e.x*.42}px,${e.y*.42}px,40px)
                             rotateX(${e.rx*.55}deg)
                             rotateY(${e.ry*.55}deg)
                             rotateZ(${e.rz*.55}deg)
                             scale(1.08)`
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate3d(${e.finalX}px,${e.finalY}px,60px)
                             rotateX(${e.rx}deg)
                             rotateY(${e.ry}deg)
                             rotateZ(${e.rz}deg)
                             scale(1)`
                    }
                ],
                {
                    duration: 1500 + i * 130,
                    delay: i * 140,
                    easing: "cubic-bezier(.12,.82,.18,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    2. REBOTE Y SEGUNDO GIRO
    ============================================================
    */

    await Promise.all(
        dados.map((dado, i) => {
            const e = entradas[i];

            return dado.animate(
                [
                    {
                        transform:
                            `translate3d(${e.finalX}px,${e.finalY}px,60px)
                             rotateX(${e.rx}deg)
                             rotateY(${e.ry}deg)
                             rotateZ(${e.rz}deg)
                             scale(1)`
                    },
                    {
                        transform:
                            `translate3d(${e.finalX + (i-1)*18}px,
                                         ${e.finalY-70}px,
                                         110px)
                             rotateX(${e.rx+150}deg)
                             rotateY(${e.ry+210}deg)
                             rotateZ(${e.rz+35}deg)
                             scale(1.06)`
                    },
                    {
                        transform:
                            `translate3d(${e.finalX}px,${e.finalY}px,60px)
                             rotateX(${e.rx+360}deg)
                             rotateY(${e.ry+360}deg)
                             rotateZ(${e.rz}deg)
                             scale(1)`
                    }
                ],
                {
                    duration: 850,
                    delay: i * 80,
                    easing: "cubic-bezier(.2,.9,.18,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    3. LOS DADOS SE ACERCAN AL CENTRO
    ============================================================
    */

    await Promise.all(
        dados.map((dado, i) => {
            const x = (i - 1) * 105;
            const y = i === 1 ? -5 : 35;

            return dado.animate(
                [
                    {
                        transform:
                            `translate3d(${(i-1)*170}px,
                                         ${i===1?10:45}px,
                                         60px)
                             rotateX(${i*240}deg)
                             rotateY(${i*310}deg)
                             rotateZ(${i*25}deg)`
                    },
                    {
                        transform:
                            `translate3d(${x}px,${y}px,150px)
                             rotateX(${i*240+360}deg)
                             rotateY(${i*310+360}deg)
                             rotateZ(${i*25+20}deg)`
                    }
                ],
                {
                    duration: 900,
                    easing: "cubic-bezier(.2,.85,.15,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    4. EL DADO CENTRAL TOMA PROTAGONISMO
    ============================================================
    */

    await Promise.all(
        [
            dados[0].animate(
                [
                    { opacity: 1, transform: "translate3d(-105px,35px,150px) rotateX(720deg) rotateY(670deg) rotateZ(25deg) scale(1)" },
                    { opacity: .35, transform: "translate3d(-175px,45px,70px) rotateX(1080deg) rotateY(1030deg) rotateZ(40deg) scale(.7)" }
                ],
                { duration: 700, easing: "ease-in", fill: "forwards" }
            ).finished,

            dados[2].animate(
                [
                    { opacity: 1, transform: "translate3d(105px,35px,150px) rotateX(1080deg) rotateY(980deg) rotateZ(45deg) scale(1)" },
                    { opacity: .35, transform: "translate3d(175px,45px,70px) rotateX(1440deg) rotateY(1340deg) rotateZ(55deg) scale(.7)" }
                ],
                { duration: 700, easing: "ease-in", fill: "forwards" }
            ).finished
        ]
    );

    await dados[1].animate(
        [
            {
                opacity: 1,
                transform:
                    "translate3d(0,-5px,170px) rotateX(600deg) rotateY(720deg) rotateZ(0deg) scale(1)"
            },
            {
                opacity: 1,
                transform:
                    "translate3d(0,-15px,250px) rotateX(900deg) rotateY(1080deg) rotateZ(0deg) scale(1.2)"
            },
            {
                opacity: 1,
                transform:
                    "translate3d(0,45px,80px) rotateX(1080deg) rotateY(1440deg) rotateZ(0deg) scale(1)"
            }
        ],
        {
            duration: 1200,
            easing: "cubic-bezier(.15,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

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
    6. CHISPAS FINALES
    ============================================================
    */

    const destellos = [];

    for (let i = 0; i < 24; i++) {
        const d = document.createElement("span");
        d.className = "a038-destello";

        const tam = 2 + (i % 4);
        d.style.setProperty("--tam", `${tam}px`);
        destellosContenedor.appendChild(d);
        destellos.push(d);
    }

    await Promise.all(
        destellos.map((d, i) => {
            const angulo = i * 15;
            const distancia = 175 + (i % 6) * 48;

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
