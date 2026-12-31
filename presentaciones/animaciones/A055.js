export async function ejecutar(contenedor, numeroJornada) {
    /*
    ============================================================
    A055 — PORTAL DE PARTÍCULAS ✨
    Un portal se abre en el centro y cientos de partículas
    salen disparadas de él hasta concentrarse y formar
    el número de la jornada.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a055-contenedor">
            <div class="a055-fondo"></div>
            <div class="a055-portal"></div>
            <div class="a055-anillo"></div>
            <div class="a055-particulas"></div>
            <div class="a055-destello"></div>

            <div class="a055-presentacion">
                <div class="a055-titulo">JORNADA</div>
                <div class="a055-numero">${numeroJornada}</div>
                <div class="a055-subtitulo">Liga MX</div>
            </div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a055-contenedor {
            position:relative;
            width:100%;
            height:100%;
            overflow:hidden;
            background:#02020a;
            font-family:Arial,sans-serif;
            pointer-events:none;
        }

        .a055-fondo {
            position:absolute;
            inset:0;
            background:
                radial-gradient(circle at 50% 50%,
                    rgba(130,80,255,.14),
                    transparent 28%),
                radial-gradient(circle at 25% 30%,
                    rgba(70,110,255,.08),
                    transparent 25%),
                radial-gradient(circle at 78% 72%,
                    rgba(190,60,255,.08),
                    transparent 25%),
                linear-gradient(135deg,#010108,#09051a 55%,#020108);
        }

        .a055-portal {
            position:absolute;
            left:50%;
            top:50%;
            width:170px;
            height:170px;
            margin:-85px;
            border-radius:50%;
            z-index:20;
            opacity:0;
            transform:scale(.05);
            background:
                radial-gradient(circle,
                    #05010e 0 42%,
                    rgba(100,50,255,.7) 44%,
                    rgba(220,100,255,.35) 52%,
                    transparent 70%);
            box-shadow:
                0 0 25px rgba(130,80,255,.9),
                0 0 65px rgba(120,60,255,.65),
                0 0 130px rgba(190,70,255,.35);
        }

        .a055-anillo {
            position:absolute;
            left:50%;
            top:50%;
            width:280px;
            height:280px;
            margin:-140px;
            border-radius:50%;
            z-index:18;
            opacity:0;
            transform:scale(.2) rotate(0deg);
            border:5px solid rgba(205,170,255,.75);
            border-left-color:#75c9ff;
            border-right-color:#f08aff;
            box-shadow:
                0 0 20px rgba(170,100,255,.9),
                0 0 55px rgba(90,150,255,.55);
            filter:blur(1px);
        }

        .a055-particulas {
            position:absolute;
            inset:0;
            z-index:35;
        }

        .a055-particula {
            position:absolute;
            left:50%;
            top:50%;
            width:5px;
            height:5px;
            border-radius:50%;
            background:#f5edff;
            box-shadow:
                0 0 7px #cdb4ff,
                0 0 18px rgba(120,100,255,.9);
            opacity:0;
        }

        .a055-destello {
            position:absolute;
            inset:0;
            z-index:70;
            background:#f7f0ff;
            opacity:0;
        }

        .a055-presentacion {
            position:absolute;
            left:50%;
            top:50%;
            width:100%;
            text-align:center;
            z-index:60;
            opacity:0;
            transform:translate(-50%,-50%) scale(.08);
            color:#f8f1ff;
            text-shadow:
                0 7px 18px #030008,
                0 0 20px rgba(220,190,255,.95),
                0 0 55px rgba(140,80,255,.85);
        }

        .a055-titulo {
            font-size:42px;
            font-weight:900;
            letter-spacing:10px;
        }

        .a055-numero {
            margin-top:8px;
            font-size:300px;
            line-height:.82;
            font-weight:900;
            color:#f7f0ff;
            text-shadow:
                0 7px 0 #5c3294,
                0 14px 28px rgba(0,0,15,.95),
                0 0 20px #eee1ff,
                0 0 55px #a66cff,
                0 0 105px rgba(100,70,255,.65);
        }

        .a055-subtitulo {
            margin-top:24px;
            font-size:29px;
            font-weight:900;
            letter-spacing:4px;
            color:#ddcaff;
        }
    `;

    contenedor.appendChild(estilo);

    const portal = contenedor.querySelector(".a055-portal");
    const anillo = contenedor.querySelector(".a055-anillo");
    const particulas = contenedor.querySelector(".a055-particulas");
    const destello = contenedor.querySelector(".a055-destello");
    const presentacion = contenedor.querySelector(".a055-presentacion");

    /*
    ============================================================
    1. EL PORTAL COMIENZA A ABRIRSE
    ============================================================
    */

    await Promise.all([
        portal.animate(
            [
                { opacity:0, transform:"scale(.05)" },
                { opacity:.7, transform:"scale(.55)" },
                { opacity:1, transform:"scale(1)" }
            ],
            {
                duration:1100,
                easing:"cubic-bezier(.08,.9,.15,1)",
                fill:"forwards"
            }
        ).finished,

        anillo.animate(
            [
                { opacity:0, transform:"scale(.2) rotate(0deg)" },
                { opacity:.8, transform:"scale(.8) rotate(100deg)" },
                { opacity:1, transform:"scale(1) rotate(220deg)" }
            ],
            {
                duration:1250,
                easing:"cubic-bezier(.1,.8,.15,1)",
                fill:"forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    2. CIENTOS DE PARTÍCULAS SALEN DEL PORTAL
    ============================================================
    */

    const totalParticulas = 180;

    for (let i = 0; i < totalParticulas; i++) {
        const p = document.createElement("div");
        p.className = "a055-particula";

        const angulo = Math.PI * 2 * Math.random();
        const distancia = 300 + Math.random() * 520;

        p.dataset.sx = Math.cos(angulo) * 40;
        p.dataset.sy = Math.sin(angulo) * 40;
        p.dataset.ex = Math.cos(angulo) * distancia;
        p.dataset.ey = Math.sin(angulo) * distancia;

        const tamano = 2 + Math.random() * 6;
        p.style.width = `${tamano}px`;
        p.style.height = `${tamano}px`;

        particulas.appendChild(p);
    }

    await Promise.all(
        [...particulas.children].map((p,i) => {
            const sx = Number(p.dataset.sx);
            const sy = Number(p.dataset.sy);
            const ex = Number(p.dataset.ex);
            const ey = Number(p.dataset.ey);

            return p.animate(
                [
                    {
                        opacity:0,
                        transform:`translate(${sx}px,${sy}px) scale(.15)`
                    },
                    {
                        opacity:.95,
                        transform:`translate(${ex*.55}px,${ey*.55}px) scale(1)`
                    },
                    {
                        opacity:.25,
                        transform:`translate(${ex}px,${ey}px) scale(.35)`
                    }
                ],
                {
                    duration:850 + Math.random()*700,
                    delay:i%25*12,
                    easing:"cubic-bezier(.08,.75,.18,1)",
                    fill:"forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    3. EL PORTAL CAMBIA DE DIRECCIÓN:
       LAS PARTÍCULAS REGRESAN PARA FORMAR EL NÚMERO
    ============================================================
    */

    const rect = presentacion.getBoundingClientRect();

    await Promise.all(
        [...particulas.children].map((p,i) => {
            const angulo = Math.PI * 2 * Math.random();
            const radio = 250 + Math.random()*400;

            const sx = Math.cos(angulo)*radio;
            const sy = Math.sin(angulo)*radio;

            const destinoX = (Math.random()-.5) * 420;
            const destinoY = (Math.random()-.5) * 300;

            return p.animate(
                [
                    {
                        opacity:.1,
                        transform:`translate(${sx}px,${sy}px) scale(.3)`
                    },
                    {
                        opacity:1,
                        transform:`translate(${destinoX*.45}px,${destinoY*.45}px) scale(1.15)`
                    },
                    {
                        opacity:.9,
                        transform:`translate(${destinoX}px,${destinoY}px) scale(.7)`
                    }
                ],
                {
                    duration:1000 + Math.random()*650,
                    delay:i%30*12,
                    easing:"cubic-bezier(.12,.8,.12,1)",
                    fill:"forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    4. LAS PARTÍCULAS SE CONCENTRAN
    ============================================================
    */

    await portal.animate(
        [
            { opacity:1, transform:"scale(1)" },
            { opacity:.55, transform:"scale(1.35)" },
            { opacity:.15, transform:"scale(1.8)" }
        ],
        {
            duration:900,
            easing:"ease-out",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    5. DESTELLO — APARECE LA JORNADA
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
    6. EL PORTAL QUEDA DETRÁS Y EL NÚMERO PULSA
    ============================================================
    */

    await Promise.all([
        presentacion.animate(
            [
                { transform:"translate(-50%,-50%) scale(1)" },
                { transform:"translate(-50%,-50%) scale(1.12)" },
                { transform:"translate(-50%,-50%) scale(1.04)" },
                { transform:"translate(-50%,-50%) scale(1.08)" }
            ],
            {
                duration:1100,
                easing:"ease-in-out",
                fill:"forwards"
            }
        ).finished,

        anillo.animate(
            [
                { opacity:1, transform:"scale(1) rotate(220deg)" },
                { opacity:.6, transform:"scale(1.5) rotate(320deg)" },
                { opacity:.08, transform:"scale(2) rotate(430deg)" }
            ],
            {
                duration:1100,
                easing:"ease-out",
                fill:"forwards"
            }
        ).finished
    ]);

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
                transform:"translate(-50%,-50%) scale(1.08)"
            },
            {
                opacity:0,
                transform:"translate(-50%,-50%) scale(1.23)"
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
