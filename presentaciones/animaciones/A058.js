export async function ejecutar(contenedor, numeroJornada) {
    /*
    ============================================================
    A058 — GOLPE DE ENERGÍA 💥
    Una onda de choque atraviesa la pantalla y deja el número
    completamente formado.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a058-contenedor">
            <div class="a058-fondo"></div>
            <div class="a058-onda"></div>
            <div class="a058-fragmentos"></div>
            <div class="a058-chispa"></div>

            <div class="a058-presentacion">
                <div class="a058-titulo">JORNADA</div>
                <div class="a058-numero">${numeroJornada}</div>
                <div class="a058-subtitulo">Liga MX</div>
            </div>

            <div class="a058-impacto"></div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a058-contenedor {
            position:relative;
            width:100%;
            height:100%;
            overflow:hidden;
            background:#050202;
            font-family:Arial,sans-serif;
            pointer-events:none;
        }

        .a058-fondo {
            position:absolute;
            inset:0;
            background:
                radial-gradient(circle at 50% 50%,
                    rgba(255,105,35,.14),
                    transparent 25%),
                radial-gradient(circle at 50% 50%,
                    rgba(255,210,90,.07),
                    transparent 48%),
                linear-gradient(135deg,#020101,#180805 52%,#030101);
        }

        .a058-onda {
            position:absolute;
            left:50%;
            top:50%;
            width:80px;
            height:80px;
            margin:-40px;
            border-radius:50%;
            z-index:25;
            opacity:0;
            transform:scale(.05);
            border:7px solid rgba(255,225,150,.95);
            box-shadow:
                0 0 15px rgba(255,210,100,1),
                0 0 40px rgba(255,100,30,.85),
                0 0 90px rgba(255,70,20,.45);
        }

        .a058-fragmentos {
            position:absolute;
            inset:0;
            z-index:35;
        }

        .a058-fragmento {
            position:absolute;
            left:50%;
            top:50%;
            width:7px;
            height:7px;
            border-radius:50%;
            background:#fff1d0;
            box-shadow:
                0 0 8px rgba(255,220,130,1),
                0 0 20px rgba(255,90,25,.8);
            opacity:0;
        }

        .a058-chispa {
            position:absolute;
            left:50%;
            top:50%;
            width:16px;
            height:16px;
            margin:-8px;
            border-radius:50%;
            z-index:45;
            opacity:0;
            background:#fff;
            box-shadow:
                0 0 15px #fff,
                0 0 45px #ffb52f,
                0 0 90px #ff4b1c;
        }

        .a058-presentacion {
            position:absolute;
            left:50%;
            top:50%;
            width:100%;
            text-align:center;
            z-index:50;
            opacity:0;
            transform:translate(-50%,-50%) scale(.08);
            color:#fff6e5;
            text-shadow:
                0 7px 18px #000,
                0 0 20px rgba(255,235,180,.95),
                0 0 55px rgba(255,95,30,.85);
        }

        .a058-titulo {
            font-size:42px;
            font-weight:900;
            letter-spacing:10px;
        }

        .a058-numero {
            margin-top:8px;
            font-size:300px;
            line-height:.82;
            font-weight:900;
            color:#fff1d2;
            text-shadow:
                0 7px 0 #8b3e14,
                0 14px 28px rgba(0,0,0,.95),
                0 0 18px #fff0c0,
                0 0 55px #ff8c32,
                0 0 110px rgba(255,70,20,.65);
        }

        .a058-subtitulo {
            margin-top:24px;
            font-size:29px;
            font-weight:900;
            letter-spacing:4px;
            color:#ffd8ae;
        }

        .a058-impacto {
            position:absolute;
            inset:0;
            z-index:80;
            background:#fff7e4;
            opacity:0;
        }
    `;

    contenedor.appendChild(estilo);

    const onda = contenedor.querySelector(".a058-onda");
    const fragmentos = contenedor.querySelector(".a058-fragmentos");
    const chispa = contenedor.querySelector(".a058-chispa");
    const presentacion = contenedor.querySelector(".a058-presentacion");
    const impacto = contenedor.querySelector(".a058-impacto");

    /*
    ============================================================
    1. CARGA DE ENERGÍA EN EL CENTRO
    ============================================================
    */

    await chispa.animate(
        [
            { opacity:0, transform:"scale(.1)" },
            { opacity:1, transform:"scale(1.8)" },
            { opacity:1, transform:"scale(1)" }
        ],
        {
            duration:700,
            easing:"cubic-bezier(.1,.9,.15,1)",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    2. CREAR FRAGMENTOS
    ============================================================
    */

    const totalFragmentos = 130;

    for (let i = 0; i < totalFragmentos; i++) {
        const f = document.createElement("div");
        f.className = "a058-fragmento";

        const angulo = Math.random() * Math.PI * 2;
        const distancia = 250 + Math.random() * 650;

        f.dataset.ex = Math.cos(angulo) * distancia;
        f.dataset.ey = Math.sin(angulo) * distancia;

        const tamano = 3 + Math.random() * 7;
        f.style.width = `${tamano}px`;
        f.style.height = `${tamano}px`;

        fragmentos.appendChild(f);
    }

    /*
    ============================================================
    3. ONDA DE CHOQUE ATRAVIESA LA PANTALLA
    ============================================================
    */

    await Promise.all([
        onda.animate(
            [
                {
                    opacity:0,
                    transform:"scale(.05)"
                },
                {
                    opacity:1,
                    transform:"scale(4)"
                },
                {
                    opacity:.8,
                    transform:"scale(9)"
                },
                {
                    opacity:0,
                    transform:"scale(20)"
                }
            ],
            {
                duration:1300,
                easing:"cubic-bezier(.05,.75,.15,1)",
                fill:"forwards"
            }
        ).finished,

        chispa.animate(
            [
                {
                    opacity:1,
                    transform:"scale(1)"
                },
                {
                    opacity:.8,
                    transform:"scale(3)"
                },
                {
                    opacity:0,
                    transform:"scale(7)"
                }
            ],
            {
                duration:650,
                easing:"ease-out",
                fill:"forwards"
            }
        ).finished,

        ...[...fragmentos.children].map((f,i) => {
            const ex = Number(f.dataset.ex);
            const ey = Number(f.dataset.ey);

            return f.animate(
                [
                    {
                        opacity:0,
                        transform:"translate(0,0) scale(.15)"
                    },
                    {
                        opacity:1,
                        transform:`translate(${ex*.45}px,${ey*.45}px) scale(1)`
                    },
                    {
                        opacity:.15,
                        transform:`translate(${ex}px,${ey}px) scale(.25)`
                    }
                ],
                {
                    duration:850 + Math.random()*650,
                    delay:i%30*10,
                    easing:"cubic-bezier(.08,.8,.15,1)",
                    fill:"forwards"
                }
            ).finished;
        })
    ]);

    /*
    ============================================================
    4. LA ONDA DEJA EL NÚMERO COMPLETAMENTE FORMADO
    ============================================================
    */

    await impacto.animate(
        [
            { opacity:0 },
            { opacity:.95 },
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
                transform:"translate(-50%,-50%) scale(.05)"
            },
            {
                opacity:1,
                transform:"translate(-50%,-50%) scale(.72)"
            },
            {
                opacity:1,
                transform:"translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration:850,
            easing:"cubic-bezier(.06,.92,.12,1)",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    5. PULSO DE IMPACTO
    ============================================================
    */

    await presentacion.animate(
        [
            {
                transform:"translate(-50%,-50%) scale(1)"
            },
            {
                transform:"translate(-50%,-50%) scale(1.13)"
            },
            {
                transform:"translate(-50%,-50%) scale(1.03)"
            }
        ],
        {
            duration:800,
            easing:"ease-in-out",
            fill:"forwards"
        }
    ).finished;

    await new Promise(resolve => setTimeout(resolve,1000));

    /*
    ============================================================
    6. CIERRE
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
            duration:700,
            easing:"ease-in",
            fill:"forwards"
        }
    ).finished;

    await new Promise(resolve => setTimeout(resolve,350));
}
