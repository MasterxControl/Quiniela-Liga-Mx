export async function ejecutar(contenedor, numeroJornada) {
    /*
    ============================================================
    A059 — SOMBRA QUE SE CONVIERTE EN NÚMERO 🌑
    Una sombra oscura atraviesa la pantalla y, al pasar por
    el centro, se transforma en el número de la jornada.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a059-contenedor">
            <div class="a059-fondo"></div>
            <div class="a059-luna"></div>
            <div class="a059-sombra"></div>
            <div class="a059-polvo"></div>

            <div class="a059-numero-sombra">${numeroJornada}</div>

            <div class="a059-presentacion">
                <div class="a059-titulo">JORNADA</div>
                <div class="a059-numero">${numeroJornada}</div>
                <div class="a059-subtitulo">Liga MX</div>
            </div>

            <div class="a059-destello"></div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a059-contenedor {
            position:relative;
            width:100%;
            height:100%;
            overflow:hidden;
            background:#010208;
            font-family:Arial,sans-serif;
            pointer-events:none;
        }

        .a059-fondo {
            position:absolute;
            inset:0;
            background:
                radial-gradient(circle at 50% 50%,
                    rgba(90,100,150,.12),
                    transparent 28%),
                radial-gradient(circle at 20% 25%,
                    rgba(100,110,160,.06),
                    transparent 22%),
                linear-gradient(120deg,#010207,#090b15 52%,#020307);
        }

        .a059-fondo::before,
        .a059-fondo::after {
            content:"";
            position:absolute;
            border-radius:50%;
            background:rgba(220,225,245,.45);
            box-shadow:
                0 0 5px rgba(220,225,245,.45),
                0 0 12px rgba(140,150,190,.18);
        }

        .a059-fondo::before {
            width:2px;
            height:2px;
            left:18%;
            top:22%;
            box-shadow:
                0 0 4px #fff,
                110px 45px 0 rgba(220,225,245,.35),
                280px -30px 0 rgba(220,225,245,.3),
                520px 80px 0 rgba(220,225,245,.4),
                760px 10px 0 rgba(220,225,245,.25),
                920px 160px 0 rgba(220,225,245,.35);
        }

        .a059-fondo::after {
            width:3px;
            height:3px;
            left:72%;
            top:70%;
            box-shadow:
                0 0 5px #fff,
                -300px -80px 0 rgba(220,225,245,.3),
                -520px 30px 0 rgba(220,225,245,.35),
                150px -170px 0 rgba(220,225,245,.25);
        }

        .a059-luna {
            position:absolute;
            left:50%;
            top:50%;
            width:420px;
            height:420px;
            margin:-210px;
            border-radius:50%;
            z-index:5;
            opacity:0;
            background:
                radial-gradient(circle at 35% 30%,
                    #e9ecf5,
                    #8f95a7 46%,
                    #353a4a 76%,
                    #111522 100%);
            box-shadow:
                0 0 30px rgba(180,190,220,.22),
                0 0 90px rgba(90,100,150,.14);
        }

        .a059-sombra {
            position:absolute;
            left:-45%;
            top:50%;
            width:70%;
            height:125%;
            margin-top:-31%;
            z-index:25;
            opacity:0;
            border-radius:50%;
            background:
                radial-gradient(ellipse at 48% 50%,
                    #000 0 47%,
                    rgba(0,0,0,.98) 61%,
                    rgba(0,0,0,.6) 75%,
                    transparent 100%);
            filter:blur(8px);
            box-shadow:
                0 0 80px rgba(0,0,0,.95);
        }

        .a059-polvo {
            position:absolute;
            inset:0;
            z-index:30;
        }

        .a059-particula {
            position:absolute;
            width:4px;
            height:4px;
            border-radius:50%;
            background:#dfe5f5;
            box-shadow:0 0 9px rgba(180,195,235,.8);
            opacity:0;
        }

        .a059-numero-sombra {
            position:absolute;
            left:50%;
            top:50%;
            z-index:40;
            transform:translate(-50%,-50%) scale(.7);
            font-size:310px;
            line-height:.8;
            font-weight:900;
            color:#090b12;
            opacity:0;
            filter:blur(10px);
            text-shadow:
                0 0 18px rgba(0,0,0,.9),
                0 0 45px rgba(0,0,0,.75);
        }

        .a059-presentacion {
            position:absolute;
            left:50%;
            top:50%;
            width:100%;
            text-align:center;
            z-index:55;
            opacity:0;
            transform:translate(-50%,-50%) scale(.08);
            color:#eef1fb;
            text-shadow:
                0 7px 18px #000,
                0 0 20px rgba(220,225,245,.9),
                0 0 55px rgba(120,135,180,.65);
        }

        .a059-titulo {
            font-size:42px;
            font-weight:900;
            letter-spacing:10px;
        }

        .a059-numero {
            margin-top:8px;
            font-size:300px;
            line-height:.82;
            font-weight:900;
            color:#f2f4fb;
            text-shadow:
                0 7px 0 #353b4d,
                0 14px 28px rgba(0,0,0,.95),
                0 0 20px #e5e9f5,
                0 0 55px #9da8c4,
                0 0 105px rgba(100,115,155,.5);
        }

        .a059-subtitulo {
            margin-top:24px;
            font-size:29px;
            font-weight:900;
            letter-spacing:4px;
            color:#d7dced;
        }

        .a059-destello {
            position:absolute;
            inset:0;
            z-index:80;
            background:#f2f4fb;
            opacity:0;
        }
    `;

    contenedor.appendChild(estilo);

    const luna = contenedor.querySelector(".a059-luna");
    const sombra = contenedor.querySelector(".a059-sombra");
    const polvo = contenedor.querySelector(".a059-polvo");
    const numeroSombra = contenedor.querySelector(".a059-numero-sombra");
    const presentacion = contenedor.querySelector(".a059-presentacion");
    const destello = contenedor.querySelector(".a059-destello");

    /*
    ============================================================
    1. AMBIENTE NOCTURNO
    ============================================================
    */

    await luna.animate(
        [
            { opacity:0, transform:"scale(.7)" },
            { opacity:.35, transform:"scale(1)" }
        ],
        {
            duration:1000,
            easing:"ease-out",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    2. APARECE LA GRAN SOMBRA
    ============================================================
    */

    await sombra.animate(
        [
            {
                opacity:0,
                transform:"translateX(-10%) scale(.7)"
            },
            {
                opacity:1,
                transform:"translateX(20%) scale(1)"
            }
        ],
        {
            duration:900,
            easing:"ease-out",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    3. LA SOMBRA CRUZA LA PANTALLA
    ============================================================
    */

    await sombra.animate(
        [
            {
                opacity:1,
                transform:"translateX(20%) scale(1)"
            },
            {
                opacity:1,
                transform:"translateX(145%) scale(1.08)"
            },
            {
                opacity:.35,
                transform:"translateX(175%) scale(1.15)"
            }
        ],
        {
            duration:1700,
            easing:"cubic-bezier(.18,.72,.12,1)",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    4. POLVO / PARTÍCULAS DE SOMBRA
    ============================================================
    */

    for (let i = 0; i < 75; i++) {
        const p = document.createElement("div");
        p.className = "a059-particula";
        p.style.left = `${35 + Math.random()*35}%`;
        p.style.top = `${35 + Math.random()*30}%`;
        polvo.appendChild(p);
    }

    await Promise.all(
        [...polvo.children].map((p,i) =>
            p.animate(
                [
                    {
                        opacity:0,
                        transform:"translate(0,0) scale(.2)"
                    },
                    {
                        opacity:.8,
                        transform:`translate(${(Math.random()-.5)*180}px,${(Math.random()-.5)*140}px) scale(1)`
                    },
                    {
                        opacity:0,
                        transform:`translate(${(Math.random()-.5)*300}px,${(Math.random()-.5)*220}px) scale(.2)`
                    }
                ],
                {
                    duration:700 + Math.random()*600,
                    delay:i%20*14,
                    easing:"ease-out",
                    fill:"forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    5. LA SOMBRA SE CONCENTRA EN EL NÚMERO
    ============================================================
    */

    await numeroSombra.animate(
        [
            {
                opacity:0,
                filter:"blur(16px)",
                transform:"translate(-50%,-50%) scale(.5)"
            },
            {
                opacity:.85,
                filter:"blur(4px)",
                transform:"translate(-50%,-50%) scale(.92)"
            },
            {
                opacity:1,
                filter:"blur(0)",
                transform:"translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration:800,
            easing:"cubic-bezier(.08,.9,.14,1)",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    6. DESTELLO Y TRANSFORMACIÓN
    ============================================================
    */

    await destello.animate(
        [
            { opacity:0 },
            { opacity:.65 },
            { opacity:0 }
        ],
        {
            duration:350,
            easing:"ease-out",
            fill:"forwards"
        }
    ).finished;

    await presentacion.animate(
        [
            {
                opacity:0,
                transform:"translate(-50%,-50%) scale(.4)"
            },
            {
                opacity:1,
                transform:"translate(-50%,-50%) scale(.8)"
            },
            {
                opacity:1,
                transform:"translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration:900,
            easing:"cubic-bezier(.08,.9,.14,1)",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    7. PULSO FINAL
    ============================================================
    */

    await presentacion.animate(
        [
            { transform:"translate(-50%,-50%) scale(1)" },
            { transform:"translate(-50%,-50%) scale(1.09)" },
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
            duration:700,
            easing:"ease-in",
            fill:"forwards"
        }
    ).finished;

    await new Promise(resolve => setTimeout(resolve,350));
}
