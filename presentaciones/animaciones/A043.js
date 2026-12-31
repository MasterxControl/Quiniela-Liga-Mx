export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A043 — CIRCUITOS ELECTRÓNICOS ⚡
    Una placa electrónica despierta.
    Las pistas se iluminan y una corriente de energía viaja
    por los circuitos, activando componentes uno tras otro.
    Toda la red converge al procesador central y revela JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a043-contenedor">
            <div class="a043-placa"></div>
            <div class="a043-circuitos"></div>
            <div class="a043-componentes"></div>
            <div class="a043-nucleo"></div>

            <div class="a043-presentacion">
                <div class="a043-titulo">JORNADA</div>
                <div class="a043-numero">${numeroJornada}</div>
                <div class="a043-subtitulo">Liga MX</div>
            </div>

            <div class="a043-flash"></div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a043-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background:
                radial-gradient(
                    circle at 50% 50%,
                    #172a20 0%,
                    #07110c 48%,
                    #010302 100%
                );
            font-family: Arial, sans-serif;
            pointer-events: none;
        }

        .a043-placa {
            position: absolute;
            inset: 8%;
            border-radius: 24px;
            border: 2px solid rgba(69,151,88,.32);
            background:
                linear-gradient(
                    90deg,
                    rgba(255,255,255,.025) 1px,
                    transparent 1px
                ),
                linear-gradient(
                    rgba(255,255,255,.025) 1px,
                    transparent 1px
                ),
                radial-gradient(
                    circle at 50% 50%,
                    #163d25,
                    #092013 65%,
                    #041009
                );
            background-size: 38px 38px, 38px 38px, auto;
            box-shadow:
                inset 0 0 70px rgba(0,0,0,.8),
                0 0 45px rgba(32,178,75,.12);
            transform: scale(.9);
            opacity: 0;
        }

        .a043-circuito {
            position: absolute;
            height: 5px;
            border-radius: 5px;
            transform-origin: left center;
            background:
                linear-gradient(
                    90deg,
                    rgba(32,115,58,.25),
                    rgba(37,205,86,.9),
                    rgba(138,255,170,.95)
                );
            box-shadow:
                0 0 5px rgba(65,255,117,.8),
                0 0 15px rgba(65,255,117,.4);
            opacity: 0;
            z-index: 15;
        }

        .a043-nodo {
            position: absolute;
            width: 13px;
            height: 13px;
            margin: -6.5px;
            border-radius: 50%;
            background: #163f23;
            border: 2px solid #4cff7b;
            box-shadow:
                0 0 7px rgba(76,255,123,.7);
            opacity: 0;
            z-index: 20;
        }

        .a043-pulso {
            position: absolute;
            width: 15px;
            height: 15px;
            margin: -7.5px;
            border-radius: 50%;
            background: #eafff0;
            box-shadow:
                0 0 7px #fff,
                0 0 18px #4cff7b,
                0 0 30px rgba(76,255,123,.8);
            opacity: 0;
            z-index: 30;
        }

        .a043-componente {
            position: absolute;
            width: 72px;
            height: 42px;
            border: 2px solid rgba(105,221,132,.7);
            border-radius: 6px;
            background:
                linear-gradient(
                    145deg,
                    #17351f,
                    #07160b
                );
            box-shadow:
                inset 0 0 15px rgba(48,255,100,.12),
                0 0 12px rgba(48,255,100,.15);
            opacity: 0;
            z-index: 18;
        }

        .a043-componente::before,
        .a043-componente::after {
            content: "";
            position: absolute;
            top: 50%;
            width: 16px;
            height: 3px;
            margin-top: -1.5px;
            background: #48ff78;
            box-shadow: 0 0 8px #48ff78;
        }

        .a043-componente::before {
            left: -16px;
        }

        .a043-componente::after {
            right: -16px;
        }

        .a043-chip {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 190px;
            height: 150px;
            margin: -75px -95px;
            border: 3px solid #5cff88;
            border-radius: 12px;
            background:
                linear-gradient(
                    145deg,
                    #163b22,
                    #06140a
                );
            box-shadow:
                inset 0 0 30px rgba(64,255,105,.18),
                0 0 25px rgba(64,255,105,.35),
                0 0 70px rgba(64,255,105,.2);
            opacity: 0;
            transform: scale(.2);
            z-index: 25;
        }

        .a043-chip::before {
            content: "CPU";
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%,-50%);
            font-size: 25px;
            font-weight: 900;
            letter-spacing: 5px;
            color: #a9ffc0;
            text-shadow:
                0 0 10px #48ff78;
        }

        .a043-presentacion {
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
                0 0 22px rgba(76,255,123,.75);
        }

        .a043-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a043-numero {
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

        .a043-subtitulo {
            margin-top: 24px;
            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;
            color: #ffd54f;
            text-shadow:
                0 0 10px rgba(255,213,79,.8);
        }

        .a043-flash {
            position: absolute;
            inset: 0;
            background: #effff3;
            opacity: 0;
            z-index: 80;
        }
    `;

    contenedor.appendChild(estilo);

    const placa = contenedor.querySelector(".a043-placa");
    const circuitosContenedor = contenedor.querySelector(".a043-circuitos");
    const componentesContenedor = contenedor.querySelector(".a043-componentes");
    const nucleoContenedor = contenedor.querySelector(".a043-nucleo");
    const presentacion = contenedor.querySelector(".a043-presentacion");
    const flash = contenedor.querySelector(".a043-flash");

    await placa.animate(
        [
            { opacity: 0, transform: "scale(.9)" },
            { opacity: 1, transform: "scale(1)" }
        ],
        {
            duration: 900,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    1. RED DE CIRCUITOS
    ============================================================
    */

    const rutas = [
        [-390,-180, 250,0],
        [-390,80, 270,-110],
        [-300,210, 210,-95],
        [390,-170, -260,90],
        [400,80, -280,-30],
        [300,210, -210,-100],
        [-180,-250, 70,175],
        [170,-250, -70,175],
        [-170,250, 65,-170],
        [180,250, -65,-170],
        [-420,-20, 130,0],
        [420,25, -140,0]
    ];

    const circuitos = [];

    rutas.forEach((ruta, i) => {
        const [x,y,dx,dy] = ruta;
        const longitud = Math.sqrt(dx*dx + dy*dy);
        const angulo = Math.atan2(dy,dx) * 180 / Math.PI;

        const circuito = document.createElement("div");
        circuito.className = "a043-circuito";
        circuito.style.left = `calc(50% + ${x}px)`;
        circuito.style.top = `calc(50% + ${y}px)`;
        circuito.style.width = `${longitud}px`;
        circuito.style.transform = `rotate(${angulo}deg)`;

        circuitosContenedor.appendChild(circuito);
        circuitos.push(circuito);

        const nodo = document.createElement("div");
        nodo.className = "a043-nodo";
        nodo.style.left = `calc(50% + ${x}px)`;
        nodo.style.top = `calc(50% + ${y}px)`;
        circuitosContenedor.appendChild(nodo);
    });

    await Promise.all(
        circuitos.map((circuito, i) =>
            circuito.animate(
                [
                    { opacity: 0, transform: `${circuito.style.transform} scaleX(0)` },
                    { opacity: .9, transform: `${circuito.style.transform} scaleX(1)` }
                ],
                {
                    duration: 650,
                    delay: i * 80,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished
        )
    );

    await Promise.all(
        [...contenedor.querySelectorAll(".a043-nodo")].map((nodo, i) =>
            nodo.animate(
                [
                    { opacity: 0, transform: "scale(.1)" },
                    { opacity: 1, transform: "scale(1.2)" },
                    { opacity: .7, transform: "scale(1)" }
                ],
                {
                    duration: 420,
                    delay: i * 55,
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    2. COMPONENTES ELECTRÓNICOS
    ============================================================
    */

    const componentes = [];
    const posiciones = [
        [-300,-120], [300,-110],
        [-330,120], [325,125],
        [-170,-205], [170,-205],
        [-175,205], [175,205]
    ];

    posiciones.forEach(([x,y], i) => {
        const componente = document.createElement("div");
        componente.className = "a043-componente";
        componente.style.left = `calc(50% + ${x}px)`;
        componente.style.top = `calc(50% + ${y}px)`;
        componentesContenedor.appendChild(componente);
        componentes.push(componente);
    });

    await Promise.all(
        componentes.map((componente, i) =>
            componente.animate(
                [
                    { opacity: 0, transform: "scale(.1) rotate(-15deg)" },
                    { opacity: 1, transform: "scale(1.05) rotate(0deg)" },
                    { opacity: .85, transform: "scale(1) rotate(0deg)" }
                ],
                {
                    duration: 520,
                    delay: i * 80,
                    easing: "cubic-bezier(.12,.8,.2,1)",
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    3. CHIP CENTRAL
    ============================================================
    */

    const chip = document.createElement("div");
    chip.className = "a043-chip";
    nucleoContenedor.appendChild(chip);

    await chip.animate(
        [
            { opacity: 0, transform: "scale(.2) rotate(-20deg)" },
            { opacity: 1, transform: "scale(1.08) rotate(0deg)" },
            { opacity: 1, transform: "scale(1) rotate(0deg)" }
        ],
        {
            duration: 900,
            easing: "cubic-bezier(.1,.9,.15,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    4. CORRIENTE VIAJANDO POR LOS CIRCUITOS
    ============================================================
    */

    for (let ciclo = 0; ciclo < 2; ciclo++) {
        for (let i = 0; i < circuitos.length; i++) {
            const circuito = circuitos[i];

            const pulso = document.createElement("div");
            pulso.className = "a043-pulso";

            const x = rutas[i][0];
            const y = rutas[i][1];
            const dx = rutas[i][2];
            const dy = rutas[i][3];

            pulso.style.left = `calc(50% + ${x}px)`;
            pulso.style.top = `calc(50% + ${y}px)`;
            circuitosContenedor.appendChild(pulso);

            const longitud = Math.sqrt(dx*dx + dy*dy);
            const angulo = Math.atan2(dy,dx) * 180 / Math.PI;

            await pulso.animate(
                [
                    {
                        opacity: 0,
                        transform: `rotate(${angulo}deg) translateX(0) scale(.5)`
                    },
                    {
                        opacity: 1,
                        transform: `rotate(${angulo}deg) translateX(${longitud*.55}px) scale(1)`
                    },
                    {
                        opacity: 0,
                        transform: `rotate(${angulo}deg) translateX(${longitud}px) scale(.3)`
                    }
                ],
                {
                    duration: 430,
                    easing: "linear",
                    fill: "forwards"
                }
            ).finished;

            pulso.remove();
        }
    }

    /*
    ============================================================
    5. SOBRECARGA DEL CHIP
    ============================================================
    */

    await chip.animate(
        [
            {
                transform: "scale(1)",
                boxShadow:
                    "inset 0 0 30px rgba(64,255,105,.18), 0 0 25px rgba(64,255,105,.35)"
            },
            {
                transform: "scale(1.08)",
                boxShadow:
                    "inset 0 0 40px rgba(120,255,160,.4), 0 0 55px rgba(64,255,105,.8), 0 0 120px rgba(64,255,105,.35)"
            },
            {
                transform: "scale(1.45)",
                boxShadow:
                    "inset 0 0 60px rgba(170,255,190,.65), 0 0 90px rgba(64,255,105,.95), 0 0 180px rgba(64,255,105,.45)"
            }
        ],
        {
            duration: 700,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    await flash.animate(
        [
            { opacity: 0 },
            { opacity: .34 },
            { opacity: 0 }
        ],
        {
            duration: 420,
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    6. JORNADA
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity: 0,
                transform: "translate(-50%,-50%) scale(.05)"
            },
            {
                opacity: 1,
                transform: "translate(-50%,-50%) scale(1.1)"
            },
            {
                opacity: 1,
                transform: "translate(-50%,-50%) scale(1)"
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
