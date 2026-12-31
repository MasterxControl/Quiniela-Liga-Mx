export async function ejecutar(contenedor, numeroJornada) {
    /*
    ============================================================
    A060 — PORTAL DE ESTADIO 🏟️
    Un estadio nocturno se ilumina. Sus reflectores convergen
    hacia el centro y toda la energía reunida revela el número.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a060-contenedor">
            <div class="a060-fondo"></div>
            <div class="a060-gradas"></div>
            <div class="a060-cancha"></div>
            <div class="a060-arco arco-izq"></div>
            <div class="a060-arco arco-der"></div>
            <div class="a060-luces"></div>
            <div class="a060-particulas"></div>

            <div class="a060-presentacion">
                <div class="a060-titulo">JORNADA</div>
                <div class="a060-numero">${numeroJornada}</div>
                <div class="a060-subtitulo">Liga MX</div>
            </div>

            <div class="a060-destello"></div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a060-contenedor {
            position:relative;
            width:100%;
            height:100%;
            overflow:hidden;
            background:#010407;
            font-family:Arial,sans-serif;
            pointer-events:none;
        }

        .a060-fondo {
            position:absolute;
            inset:0;
            background:
                radial-gradient(ellipse at 50% 68%,
                    rgba(35,120,105,.18),
                    transparent 35%),
                radial-gradient(circle at 50% 38%,
                    rgba(255,245,190,.08),
                    transparent 25%),
                linear-gradient(to bottom,#010307 0%,#061119 54%,#020706 100%);
        }

        .a060-gradas {
            position:absolute;
            left:50%;
            top:53%;
            width:115%;
            height:58%;
            margin-left:-57.5%;
            z-index:5;
            border-radius:50% 50% 0 0;
            background:
                repeating-linear-gradient(
                    to bottom,
                    rgba(125,145,150,.18) 0 2px,
                    rgba(10,22,27,.9) 2px 12px
                );
            clip-path:polygon(
                0 35%, 8% 23%, 19% 14%, 31% 7%,
                50% 2%, 69% 7%, 81% 14%, 92% 23%,
                100% 35%, 100% 100%, 0 100%
            );
            opacity:.75;
            filter:brightness(.55);
        }

        .a060-cancha {
            position:absolute;
            left:50%;
            bottom:-8%;
            width:92%;
            height:38%;
            margin-left:-46%;
            z-index:10;
            border-radius:50% 50% 0 0;
            background:
                repeating-linear-gradient(
                    90deg,
                    rgba(45,125,80,.35) 0 8%,
                    rgba(30,95,62,.25) 8% 16%
                ),
                radial-gradient(ellipse at 50% 0%,
                    rgba(130,220,155,.3),
                    rgba(20,75,48,.45) 55%,
                    #06130d 100%);
            box-shadow:0 -20px 50px rgba(45,170,100,.12);
        }

        .a060-cancha::before {
            content:"";
            position:absolute;
            left:50%;
            top:5%;
            width:45%;
            height:65%;
            margin-left:-22.5%;
            border:2px solid rgba(190,245,210,.2);
            border-radius:50%;
        }

        .a060-cancha::after {
            content:"";
            position:absolute;
            left:50%;
            top:0;
            width:2px;
            height:100%;
            background:rgba(190,245,210,.13);
        }

        .a060-arco {
            position:absolute;
            top:62%;
            width:110px;
            height:70px;
            z-index:16;
            border:3px solid rgba(210,240,230,.35);
            border-bottom:0;
            opacity:.35;
        }

        .a060-arco::after {
            content:"";
            position:absolute;
            inset:0;
            border:1px dashed rgba(210,240,230,.12);
        }

        .a060-arco-izq,
        .a060-arco.arco-izq {
            left:13%;
        }

        .a060-arco.arco-der {
            right:13%;
        }

        .a060-luces {
            position:absolute;
            inset:0;
            z-index:25;
        }

        .a060-luz {
            position:absolute;
            width:7px;
            height:7px;
            border-radius:50%;
            background:#fff;
            box-shadow:
                0 0 8px #fff,
                0 0 22px rgba(210,235,255,.95),
                0 0 55px rgba(130,190,255,.55);
            opacity:0;
        }

        .a060-haz {
            position:absolute;
            left:50%;
            top:0;
            width:8px;
            height:80%;
            transform-origin:50% 0;
            background:
                linear-gradient(
                    to bottom,
                    rgba(240,250,255,.38),
                    rgba(170,215,255,.12),
                    transparent
                );
            filter:blur(4px);
            opacity:0;
            z-index:20;
            clip-path:polygon(0 0,100% 0,72% 100%,28% 100%);
        }

        .a060-particulas {
            position:absolute;
            inset:0;
            z-index:35;
        }

        .a060-particula {
            position:absolute;
            width:4px;
            height:4px;
            border-radius:50%;
            background:#e9f8ff;
            box-shadow:
                0 0 8px rgba(190,235,255,1),
                0 0 18px rgba(90,175,255,.65);
            opacity:0;
        }

        .a060-presentacion {
            position:absolute;
            left:50%;
            top:50%;
            width:100%;
            text-align:center;
            z-index:55;
            opacity:0;
            transform:translate(-50%,-50%) scale(.08);
            color:#f2fbff;
            text-shadow:
                0 7px 18px #000,
                0 0 20px rgba(230,248,255,.95),
                0 0 55px rgba(100,185,255,.8);
        }

        .a060-titulo {
            font-size:42px;
            font-weight:900;
            letter-spacing:10px;
        }

        .a060-numero {
            margin-top:8px;
            font-size:300px;
            line-height:.82;
            font-weight:900;
            color:#effaff;
            text-shadow:
                0 7px 0 #235a78,
                0 14px 28px rgba(0,0,0,.95),
                0 0 20px #e9f8ff,
                0 0 55px #69c7ff,
                0 0 110px rgba(60,150,255,.58);
        }

        .a060-subtitulo {
            margin-top:24px;
            font-size:29px;
            font-weight:900;
            letter-spacing:4px;
            color:#d1efff;
        }

        .a060-destello {
            position:absolute;
            inset:0;
            z-index:80;
            background:#f4fbff;
            opacity:0;
        }
    `;

    contenedor.appendChild(estilo);

    const luces = contenedor.querySelector(".a060-luces");
    const particulas = contenedor.querySelector(".a060-particulas");
    const presentacion = contenedor.querySelector(".a060-presentacion");
    const destello = contenedor.querySelector(".a060-destello");

    /*
    ============================================================
    1. ENCENDER EL ESTADIO
    ============================================================
    */

    const posiciones = [
        [7,31],[14,25],[22,19],[31,14],[40,10],
        [50,8],[60,10],[69,14],[78,19],[86,25],[93,31],
        [4,42],[18,35],[32,29],[68,29],[82,35],[96,42]
    ];

    posiciones.forEach(([x,y]) => {
        const luz = document.createElement("div");
        luz.className = "a060-luz";
        luz.style.left = `${x}%`;
        luz.style.top = `${y}%`;
        luces.appendChild(luz);
    });

    await Promise.all(
        [...luces.children].map((luz,i) =>
            luz.animate(
                [
                    { opacity:0, transform:"scale(.2)" },
                    { opacity:1, transform:"scale(1.5)" },
                    { opacity:.85, transform:"scale(1)" }
                ],
                {
                    duration:360,
                    delay:i*65,
                    easing:"ease-out",
                    fill:"forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    2. LOS REFLECTORES SE ENCIENDEN
    ============================================================
    */

    const haces = [];

    for (let i = 0; i < 9; i++) {
        const haz = document.createElement("div");
        haz.className = "a060-haz";
        haz.style.transform = `rotate(${(-42 + i*10)}deg)`;
        luces.appendChild(haz);
        haces.push(haz);
    }

    await Promise.all(
        haces.map((haz,i) =>
            haz.animate(
                [
                    { opacity:0, transform:haz.style.transform+" scale(.6)" },
                    { opacity:.55, transform:haz.style.transform+" scale(1)" }
                ],
                {
                    duration:600,
                    delay:i*80,
                    easing:"ease-out",
                    fill:"forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    3. TODAS LAS LUCES CONVERGEN AL CENTRO
    ============================================================
    */

    await Promise.all(
        [...luces.children]
            .filter(el => el.classList.contains("a060-luz"))
            .map((luz,i) => {
                const rect = luz.getBoundingClientRect();
                const parentRect = contenedor.getBoundingClientRect();

                const x = rect.left + rect.width/2 - (parentRect.left + parentRect.width/2);
                const y = rect.top + rect.height/2 - (parentRect.top + parentRect.height/2);

                return luz.animate(
                    [
                        {
                            opacity:.9,
                            transform:"translate(0,0) scale(1)"
                        },
                        {
                            opacity:1,
                            transform:`translate(${-x*.55}px,${-y*.55}px) scale(1.25)`
                        },
                        {
                            opacity:1,
                            transform:`translate(${-x}px,${-y}px) scale(1.8)`
                        }
                    ],
                    {
                        duration:1000,
                        delay:i*25,
                        easing:"cubic-bezier(.1,.85,.12,1)",
                        fill:"forwards"
                    }
                ).finished;
            })
    );

    /*
    ============================================================
    4. PARTÍCULAS EN EL CENTRO
    ============================================================
    */

    for (let i = 0; i < 100; i++) {
        const p = document.createElement("div");
        p.className = "a060-particula";

        const angulo = Math.random()*Math.PI*2;
        const distancia = 60 + Math.random()*300;

        p.style.left = "50%";
        p.style.top = "50%";
        p.dataset.x = Math.cos(angulo)*distancia;
        p.dataset.y = Math.sin(angulo)*distancia;

        particulas.appendChild(p);
    }

    await Promise.all(
        [...particulas.children].map((p,i) =>
            p.animate(
                [
                    {
                        opacity:0,
                        transform:"translate(0,0) scale(.2)"
                    },
                    {
                        opacity:.95,
                        transform:`translate(${p.dataset.x}px,${p.dataset.y}px) scale(1)`
                    },
                    {
                        opacity:.25,
                        transform:`translate(${Number(p.dataset.x)*.5}px,${Number(p.dataset.y)*.5}px) scale(.35)`
                    }
                ],
                {
                    duration:700 + Math.random()*500,
                    delay:i%20*15,
                    easing:"cubic-bezier(.08,.8,.15,1)",
                    fill:"forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    5. GRAN DESTELLO — EL ESTADIO REVELA LA JORNADA
    ============================================================
    */

    await destello.animate(
        [
            { opacity:0 },
            { opacity:.9 },
            { opacity:0 }
        ],
        {
            duration:420,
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
                transform:"translate(-50%,-50%) scale(.65)"
            },
            {
                opacity:1,
                transform:"translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration:1000,
            easing:"cubic-bezier(.08,.9,.14,1)",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    6. PULSO DEL ESTADIO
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
    7. CIERRE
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
