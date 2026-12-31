export async function ejecutar(contenedor, numeroJornada) {
    /*
    ============================================================
    A057 — TELARAÑA DIGITAL 🕸️
    Líneas y nodos aparecen progresivamente, conectándose entre
    sí hasta construir una red digital que termina formando
    la silueta del número de la jornada.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a057-contenedor">
            <div class="a057-fondo"></div>
            <div class="a057-red"></div>
            <div class="a057-nodos"></div>
            <div class="a057-particulas"></div>

            <div class="a057-presentacion">
                <div class="a057-titulo">JORNADA</div>
                <div class="a057-numero">${numeroJornada}</div>
                <div class="a057-subtitulo">Liga MX</div>
            </div>

            <div class="a057-destello"></div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a057-contenedor {
            position:relative;
            width:100%;
            height:100%;
            overflow:hidden;
            background:#020609;
            font-family:Arial,sans-serif;
            pointer-events:none;
        }

        .a057-fondo {
            position:absolute;
            inset:0;
            background:
                radial-gradient(circle at 50% 50%,
                    rgba(40,220,205,.11),
                    transparent 30%),
                radial-gradient(circle at 20% 30%,
                    rgba(0,150,180,.07),
                    transparent 25%),
                radial-gradient(circle at 80% 70%,
                    rgba(40,210,190,.07),
                    transparent 25%),
                linear-gradient(135deg,#010406,#031316 55%,#010506);
        }

        .a057-red {
            position:absolute;
            inset:0;
            z-index:15;
        }

        .a057-linea {
            position:absolute;
            height:2px;
            transform-origin:left center;
            background:linear-gradient(
                90deg,
                rgba(80,255,225,.08),
                rgba(100,255,235,.9),
                rgba(60,210,220,.15)
            );
            box-shadow:
                0 0 7px rgba(50,245,220,.65),
                0 0 18px rgba(40,190,210,.25);
            opacity:0;
        }

        .a057-nodos {
            position:absolute;
            inset:0;
            z-index:25;
        }

        .a057-nodo {
            position:absolute;
            width:8px;
            height:8px;
            margin:-4px;
            border-radius:50%;
            background:#dffffa;
            box-shadow:
                0 0 8px rgba(100,255,235,1),
                0 0 20px rgba(50,230,220,.75);
            opacity:0;
        }

        .a057-particulas {
            position:absolute;
            inset:0;
            z-index:30;
        }

        .a057-particula {
            position:absolute;
            width:4px;
            height:4px;
            border-radius:50%;
            background:#dffffb;
            box-shadow:0 0 10px rgba(80,255,225,.9);
            opacity:0;
        }

        .a057-presentacion {
            position:absolute;
            left:50%;
            top:50%;
            width:100%;
            text-align:center;
            z-index:50;
            opacity:0;
            transform:translate(-50%,-50%) scale(.08);
            color:#effffc;
            text-shadow:
                0 7px 18px #000,
                0 0 20px rgba(150,255,240,.95),
                0 0 55px rgba(40,220,205,.75);
        }

        .a057-titulo {
            font-size:42px;
            font-weight:900;
            letter-spacing:10px;
        }

        .a057-numero {
            margin-top:8px;
            font-size:300px;
            line-height:.82;
            font-weight:900;
            color:#effffc;
            text-shadow:
                0 7px 0 #146b68,
                0 14px 28px rgba(0,10,12,.95),
                0 0 20px #dffff9,
                0 0 55px #53e9d4,
                0 0 105px rgba(35,210,195,.55);
        }

        .a057-subtitulo {
            margin-top:24px;
            font-size:29px;
            font-weight:900;
            letter-spacing:4px;
            color:#c9fff4;
        }

        .a057-destello {
            position:absolute;
            inset:0;
            z-index:80;
            background:#edfffc;
            opacity:0;
        }
    `;

    contenedor.appendChild(estilo);

    const red = contenedor.querySelector(".a057-red");
    const nodos = contenedor.querySelector(".a057-nodos");
    const particulas = contenedor.querySelector(".a057-particulas");
    const presentacion = contenedor.querySelector(".a057-presentacion");
    const destello = contenedor.querySelector(".a057-destello");

    /*
    ============================================================
    1. PUNTOS DE LA RED
    ============================================================
    */

    const puntos = [
        [9,17],[22,10],[37,15],[52,9],[68,14],[84,10],
        [93,25],[78,28],[62,23],[45,28],[29,24],[13,30],
        [6,44],[19,39],[35,43],[50,38],[66,42],[82,39],
        [95,48],[79,51],[63,48],[48,53],[32,50],[17,54],
        [7,67],[21,62],[37,66],[52,61],[68,65],[84,61],
        [94,73],[79,76],[62,71],[46,77],[30,72],[14,77],
        [8,91],[23,86],[39,92],[55,86],[71,91],[87,85],
        [94,94]
    ];

    /*
    ============================================================
    2. NODOS
    ============================================================
    */

    puntos.forEach(([x,y]) => {
        const nodo = document.createElement("div");
        nodo.className = "a057-nodo";
        nodo.style.left = `${x}%`;
        nodo.style.top = `${y}%`;
        nodos.appendChild(nodo);
    });

    /*
    ============================================================
    3. CONEXIONES DE LA TELARAÑA
    ============================================================
    */

    const conexiones = [];

    for (let i = 0; i < puntos.length; i++) {
        const [x1,y1] = puntos[i];

        let cercanos = [];

        for (let j = 0; j < puntos.length; j++) {
            if (i === j) continue;

            const [x2,y2] = puntos[j];
            const dx = x2-x1;
            const dy = y2-y1;
            const distancia = Math.sqrt(dx*dx + dy*dy);

            if (distancia < 18) {
                cercanos.push({j,distancia});
            }
        }

        cercanos.sort((a,b) => a.distancia-b.distancia);

        cercanos.slice(0,2).forEach(({j}) => {
            const clave = i < j ? `${i}-${j}` : `${j}-${i}`;
            if (!conexiones.some(c => c.clave === clave)) {
                conexiones.push({i,j,clave});
            }
        });
    }

    function crearLinea(p1,p2) {
        const [x1,y1] = puntos[p1];
        const [x2,y2] = puntos[p2];

        const linea = document.createElement("div");
        linea.className = "a057-linea";

        const dx = x2-x1;
        const dy = y2-y1;
        const distancia = Math.sqrt(dx*dx + dy*dy);

        linea.style.left = `${x1}%`;
        linea.style.top = `${y1}%`;
        linea.style.width = `${distancia}vw`;
        linea.style.transform = `rotate(${Math.atan2(dy,dx)*180/Math.PI}deg)`;

        red.appendChild(linea);
        return linea;
    }

    /*
    ============================================================
    4. LA TELARAÑA SE CONSTRUYE PROGRESIVAMENTE
    ============================================================
    */

    for (let i = 0; i < conexiones.length; i++) {
        const conexion = conexiones[i];
        const linea = crearLinea(conexion.i,conexion.j);

        const nodoA = nodos.children[conexion.i];
        const nodoB = nodos.children[conexion.j];

        await Promise.all([
            linea.animate(
                [
                    { opacity:0, transform:`${linea.style.transform} scaleX(0)` },
                    { opacity:1, transform:`${linea.style.transform} scaleX(1)` }
                ],
                {
                    duration:190,
                    easing:"ease-out",
                    fill:"forwards"
                }
            ).finished,

            nodoA.animate(
                [
                    { opacity:.15, transform:"scale(.6)" },
                    { opacity:1, transform:"scale(1.4)" },
                    { opacity:.8, transform:"scale(1)" }
                ],
                {
                    duration:190,
                    easing:"ease-out",
                    fill:"forwards"
                }
            ).finished,

            nodoB.animate(
                [
                    { opacity:.15, transform:"scale(.6)" },
                    { opacity:1, transform:"scale(1.4)" },
                    { opacity:.8, transform:"scale(1)" }
                ],
                {
                    duration:190,
                    easing:"ease-out",
                    fill:"forwards"
                }
            ).finished
        ]);

        if (i % 5 === 0) {
            await new Promise(resolve => setTimeout(resolve,35));
        }
    }

    /*
    ============================================================
    5. LA RED SE ILUMINA Y GENERA PARTÍCULAS
    ============================================================
    */

    const totalParticulas = 100;

    for (let i = 0; i < totalParticulas; i++) {
        const p = document.createElement("div");
        p.className = "a057-particula";
        p.style.left = `${Math.random()*100}%`;
        p.style.top = `${Math.random()*100}%`;
        particulas.appendChild(p);
    }

    await Promise.all([
        ...[...particulas.children].map((p,i) =>
            p.animate(
                [
                    { opacity:0, transform:"scale(.2)" },
                    { opacity:.9, transform:"scale(1)" },
                    { opacity:.1, transform:"scale(.35)" }
                ],
                {
                    duration:550 + Math.random()*450,
                    delay:i%20*15,
                    easing:"ease-out",
                    fill:"forwards"
                }
            ).finished
        ),

        red.animate(
            [
                { filter:"brightness(1)" },
                { filter:"brightness(1.8)" },
                { filter:"brightness(1.2)" }
            ],
            {
                duration:850,
                easing:"ease-in-out",
                fill:"forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    6. LA RED DESAPARECE DEL CENTRO Y DEJA LA SILUETA
       DEL NÚMERO
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity:0,
                transform:"translate(-50%,-50%) scale(.08)"
            },
            {
                opacity:.35,
                transform:"translate(-50%,-50%) scale(.7)"
            },
            {
                opacity:1,
                transform:"translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration:1100,
            easing:"cubic-bezier(.08,.9,.14,1)",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    7. PULSO DE LA RED
    ============================================================
    */

    await presentacion.animate(
        [
            { transform:"translate(-50%,-50%) scale(1)" },
            { transform:"translate(-50%,-50%) scale(1.1)" },
            { transform:"translate(-50%,-50%) scale(1.03)" }
        ],
        {
            duration:850,
            easing:"ease-in-out",
            fill:"forwards"
        }
    ).finished;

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
                transform:"translate(-50%,-50%) scale(1.03)"
            },
            {
                opacity:0,
                transform:"translate(-50%,-50%) scale(1.2)"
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
