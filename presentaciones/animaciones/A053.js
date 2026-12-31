export async function ejecutar(contenedor, numeroJornada) {
    /*
    ============================================================
    A053 — CADENA DE RELÁMPAGOS ⚡
    Pequeños relámpagos recorren la pantalla, saltan entre
    distintos puntos y finalmente convergen para formar
    el número de la jornada.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a053-contenedor">
            <div class="a053-fondo"></div>
            <div class="a053-resplandor"></div>
            <div class="a053-rayos"></div>
            <div class="a053-chispas"></div>

            <div class="a053-presentacion">
                <div class="a053-titulo">JORNADA</div>
                <div class="a053-numero">${numeroJornada}</div>
                <div class="a053-subtitulo">Liga MX</div>
            </div>

            <div class="a053-destello"></div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a053-contenedor {
            position:relative;
            width:100%;
            height:100%;
            overflow:hidden;
            background:#01040a;
            font-family:Arial,sans-serif;
            pointer-events:none;
        }

        .a053-fondo {
            position:absolute;
            inset:0;
            background:
                radial-gradient(circle at 50% 50%,
                    rgba(120,180,255,.12),
                    transparent 30%),
                radial-gradient(circle at 20% 30%,
                    rgba(60,120,255,.08),
                    transparent 25%),
                radial-gradient(circle at 80% 70%,
                    rgba(80,160,255,.08),
                    transparent 25%),
                linear-gradient(to bottom,#01030a,#030914 55%,#01030a);
        }

        .a053-resplandor {
            position:absolute;
            left:50%;
            top:50%;
            width:500px;
            height:500px;
            margin:-250px;
            border-radius:50%;
            background:
                radial-gradient(circle,
                    rgba(220,245,255,.22),
                    rgba(80,150,255,.08) 35%,
                    transparent 70%);
            opacity:0;
            transform:scale(.3);
            filter:blur(8px);
        }

        .a053-rayos {
            position:absolute;
            inset:0;
            z-index:20;
        }

        .a053-rayo {
            position:absolute;
            left:50%;
            top:50%;
            width:4px;
            height:150px;
            transform-origin:top center;
            opacity:0;
            filter:drop-shadow(0 0 5px rgba(170,220,255,.95));
        }

        .a053-rayo svg {
            display:block;
            width:100%;
            height:100%;
            overflow:visible;
        }

        .a053-rayo polyline {
            fill:none;
            stroke:#eafaff;
            stroke-width:4;
            stroke-linecap:round;
            stroke-linejoin:round;
        }

        .a053-rayo polyline:nth-child(2) {
            stroke:#73c8ff;
            stroke-width:9;
            opacity:.45;
        }

        .a053-chispas {
            position:absolute;
            inset:0;
            z-index:30;
        }

        .a053-chispa {
            position:absolute;
            left:50%;
            top:50%;
            width:6px;
            height:6px;
            border-radius:50%;
            background:#effcff;
            box-shadow:
                0 0 8px #bde8ff,
                0 0 20px rgba(70,160,255,.95);
            opacity:0;
        }

        .a053-presentacion {
            position:absolute;
            left:50%;
            top:50%;
            width:100%;
            text-align:center;
            z-index:50;
            opacity:0;
            transform:translate(-50%,-50%) scale(.08);
            color:#effaff;
            text-shadow:
                0 7px 18px #000,
                0 0 20px rgba(180,230,255,.95),
                0 0 55px rgba(70,155,255,.8);
        }

        .a053-titulo {
            font-size:42px;
            font-weight:900;
            letter-spacing:10px;
        }

        .a053-numero {
            margin-top:8px;
            font-size:300px;
            line-height:.82;
            font-weight:900;
            color:#effcff;
            text-shadow:
                0 7px 0 #285c91,
                0 14px 28px rgba(0,5,15,.95),
                0 0 20px #dff8ff,
                0 0 50px #67bfff,
                0 0 100px rgba(50,130,255,.65);
        }

        .a053-subtitulo {
            margin-top:24px;
            font-size:29px;
            font-weight:900;
            letter-spacing:4px;
            color:#c9ecff;
        }

        .a053-destello {
            position:absolute;
            inset:0;
            z-index:70;
            background:#eafaff;
            opacity:0;
        }
    `;

    contenedor.appendChild(estilo);

    const rayos = contenedor.querySelector(".a053-rayos");
    const chispas = contenedor.querySelector(".a053-chispas");
    const resplandor = contenedor.querySelector(".a053-resplandor");
    const presentacion = contenedor.querySelector(".a053-presentacion");
    const destello = contenedor.querySelector(".a053-destello");

    /*
    ============================================================
    1. CREAR PEQUEÑOS RELÁMPAGOS
    ============================================================
    */

    const puntos = [
        [10,18], [25,12], [43,20], [62,14], [82,20],
        [91,38], [76,31], [58,34], [35,30], [14,39],
        [7,57], [23,52], [42,58], [63,53], [82,58],
        [94,72], [76,75], [57,70], [36,76], [17,72],
        [10,90], [29,87], [48,92], [68,86], [88,91]
    ];

    function crearRayo(x1, y1, x2, y2, duracion=500) {
        const rayo = document.createElement("div");
        rayo.className = "a053-rayo";

        const dx = x2 - x1;
        const dy = y2 - y1;
        const distancia = Math.sqrt(dx*dx + dy*dy);
        const angulo = Math.atan2(dy, dx) * 180 / Math.PI + 90;

        rayo.style.left = `${x1}%`;
        rayo.style.top = `${y1}%`;
        rayo.style.height = `${Math.max(55, distancia * 10)}px`;
        rayo.style.transform = `rotate(${angulo}deg)`;

        const svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
        svg.setAttribute("viewBox","0 0 100 150");
        svg.setAttribute("preserveAspectRatio","none");

        const puntosRayo = "50,0 38,24 58,22 32,58 51,55 24,96 45,91 15,150";

        const brillo = document.createElementNS("http://www.w3.org/2000/svg","polyline");
        brillo.setAttribute("points",puntosRayo);

        const centro = document.createElementNS("http://www.w3.org/2000/svg","polyline");
        centro.setAttribute("points",puntosRayo);

        svg.appendChild(brillo);
        svg.appendChild(centro);
        rayo.appendChild(svg);

        rayos.appendChild(rayo);

        return rayo;
    }

    /*
    ============================================================
    2. CADENA DE RELÁMPAGOS
    ============================================================
    */

    for (let i = 0; i < puntos.length - 1; i++) {
        const [x1,y1] = puntos[i];
        const [x2,y2] = puntos[i+1];

        const rayo = crearRayo(x1,y1,x2,y2);

        await rayo.animate(
            [
                { opacity:0, filter:"brightness(.8) drop-shadow(0 0 0 rgba(150,220,255,0))" },
                { opacity:1, filter:"brightness(2) drop-shadow(0 0 12px rgba(120,200,255,1))" },
                { opacity:.15, filter:"brightness(1) drop-shadow(0 0 4px rgba(120,200,255,.6))" }
            ],
            {
                duration:430,
                easing:"ease-out",
                fill:"forwards"
            }
        ).finished;

        await new Promise(resolve => setTimeout(resolve, 35));
    }

    /*
    ============================================================
    3. MÁS RAYOS SALTAN HACIA EL CENTRO
    ============================================================
    */

    const centros = [
        [50,50], [50,50], [50,50], [50,50],
        [50,50], [50,50], [50,50], [50,50]
    ];

    await Promise.all(
        centros.map((_,i) => {
            const p = puntos[(i*3 + 2) % puntos.length];
            const rayo = crearRayo(p[0],p[1],50,50);

            return rayo.animate(
                [
                    { opacity:0, filter:"brightness(1)" },
                    { opacity:1, filter:"brightness(2.5) drop-shadow(0 0 18px rgba(100,190,255,1))" },
                    { opacity:.85, filter:"brightness(1.5) drop-shadow(0 0 8px rgba(100,190,255,.9))" }
                ],
                {
                    duration:600 + i*45,
                    delay:i*65,
                    easing:"cubic-bezier(.12,.8,.18,1)",
                    fill:"forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    4. EL CENTRO SE CARGA DE ENERGÍA
    ============================================================
    */

    await resplandor.animate(
        [
            { opacity:0, transform:"scale(.25)" },
            { opacity:1, transform:"scale(.85)" },
            { opacity:1, transform:"scale(1.15)" },
            { opacity:.7, transform:"scale(1)" }
        ],
        {
            duration:850,
            easing:"cubic-bezier(.1,.85,.15,1)",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    5. CHISPAS CONVERGEN
    ============================================================
    */

    const totalChispas = 75;

    for (let i = 0; i < totalChispas; i++) {
        const chispa = document.createElement("div");
        chispa.className = "a053-chispa";

        chispas.appendChild(chispa);
    }

    await Promise.all(
        [...chispas.children].map((chispa,i) => {
            const angulo = Math.PI * 2 * i / totalChispas;
            const distancia = 260 + Math.random()*300;
            const sx = Math.cos(angulo) * distancia;
            const sy = Math.sin(angulo) * distancia;

            return chispa.animate(
                [
                    {
                        opacity:0,
                        transform:`translate(${sx}px,${sy}px) scale(.25)`
                    },
                    {
                        opacity:1,
                        transform:`translate(${sx*.45}px,${sy*.45}px) scale(1)`
                    },
                    {
                        opacity:.9,
                        transform:"translate(0,0) scale(.35)"
                    }
                ],
                {
                    duration:700 + Math.random()*450,
                    delay:i%10*15,
                    easing:"cubic-bezier(.08,.8,.16,1)",
                    fill:"forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    6. DESTELLO — LA JORNADA NACE DE LA ELECTRICIDAD
    ============================================================
    */

    await destello.animate(
        [
            { opacity:0 },
            { opacity:.9 },
            { opacity:0 }
        ],
        {
            duration:380,
            easing:"ease-out",
            fill:"forwards"
        }
    ).finished;

    await presentacion.animate(
        [
            {
                opacity:0,
                transform:"translate(-50%,-50%) scale(.08)"
            },
            {
                opacity:1,
                transform:"translate(-50%,-50%) scale(.55)"
            },
            {
                opacity:1,
                transform:"translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration:1050,
            easing:"cubic-bezier(.08,.9,.14,1)",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    7. PULSO ELÉCTRICO FINAL
    ============================================================
    */

    await Promise.all([
        presentacion.animate(
            [
                { transform:"translate(-50%,-50%) scale(1)" },
                { transform:"translate(-50%,-50%) scale(1.12)" },
                { transform:"translate(-50%,-50%) scale(1.03)" },
                { transform:"translate(-50%,-50%) scale(1.08)" }
            ],
            {
                duration:1050,
                easing:"ease-in-out",
                fill:"forwards"
            }
        ).finished,

        resplandor.animate(
            [
                { opacity:.7, transform:"scale(1)" },
                { opacity:1, transform:"scale(1.35)" },
                { opacity:.2, transform:"scale(1.8)" }
            ],
            {
                duration:1050,
                easing:"ease-out",
                fill:"forwards"
            }
        ).finished
    ]);

    await new Promise(resolve => setTimeout(resolve,1000));

    /*
    ============================================================
    8. CIERRE
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity:1,
                transform:"translate(-50%,-50%) scale(1.08)"
            },
            {
                opacity:0,
                transform:"translate(-50%,-50%) scale(1.22)"
            }
        ],
        {
            duration:750,
            easing:"ease-in",
            fill:"forwards"
        }
    ).finished;

    await new Promise(resolve => setTimeout(resolve,350));
}
