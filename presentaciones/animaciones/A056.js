export async function ejecutar(contenedor, numeroJornada) {
    /*
    ============================================================
    A056 — TROFEO QUE REVELA EL NÚMERO 🏆
    Un trofeo aparece lentamente y un gran destello detrás de él
    revela el número de la jornada.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a056-contenedor">
            <div class="a056-fondo"></div>
            <div class="a056-halo"></div>
            <div class="a056-rayos"></div>

            <div class="a056-trofeo">
                <div class="a056-asa izquierda"></div>
                <div class="a056-asa derecha"></div>
                <div class="a056-copa">
                    <div class="a056-brillo-copa"></div>
                </div>
                <div class="a056-cuello"></div>
                <div class="a056-base"></div>
            </div>

            <div class="a056-presentacion">
                <div class="a056-titulo">JORNADA</div>
                <div class="a056-numero">${numeroJornada}</div>
                <div class="a056-subtitulo">Liga MX</div>
            </div>

            <div class="a056-destello"></div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a056-contenedor {
            position:relative;
            width:100%;
            height:100%;
            overflow:hidden;
            background:#070503;
            font-family:Arial,sans-serif;
            pointer-events:none;
        }

        .a056-fondo {
            position:absolute;
            inset:0;
            background:
                radial-gradient(circle at 50% 45%,
                    rgba(255,205,80,.14),
                    transparent 28%),
                radial-gradient(circle at 50% 90%,
                    rgba(190,120,25,.12),
                    transparent 45%),
                linear-gradient(to bottom,#030201,#130d03 55%,#040301);
        }

        .a056-halo {
            position:absolute;
            left:50%;
            top:45%;
            width:520px;
            height:520px;
            margin:-260px;
            border-radius:50%;
            z-index:8;
            opacity:0;
            transform:scale(.25);
            background:
                radial-gradient(circle,
                    rgba(255,244,185,.8) 0,
                    rgba(255,210,80,.25) 25%,
                    rgba(255,170,30,.08) 48%,
                    transparent 70%);
            filter:blur(8px);
        }

        .a056-rayos {
            position:absolute;
            inset:0;
            z-index:12;
            opacity:0;
        }

        .a056-rayo {
            position:absolute;
            left:50%;
            top:45%;
            width:3px;
            height:360px;
            transform-origin:top center;
            background:linear-gradient(
                to bottom,
                rgba(255,250,210,.95),
                rgba(255,205,65,.5),
                transparent
            );
            box-shadow:0 0 10px rgba(255,215,80,.8);
        }

        .a056-trofeo {
            position:absolute;
            left:50%;
            top:50%;
            width:300px;
            height:430px;
            margin:-170px 0 0 -150px;
            z-index:15;
            filter:
                drop-shadow(0 12px 20px rgba(0,0,0,.85))
                drop-shadow(0 0 20px rgba(255,205,60,.25));
            transform:translateY(260px) scale(.65);
            opacity:0;
        }

        .a056-copa {
            position:absolute;
            left:50%;
            top:15px;
            width:190px;
            height:245px;
            margin-left:-95px;
            border-radius:25px 25px 65px 65px;
            background:
                linear-gradient(90deg,
                    #754900 0,
                    #d69a22 13%,
                    #fff0a2 31%,
                    #d99c27 52%,
                    #8d5905 76%,
                    #f1c451 100%);
            clip-path:polygon(
                8% 0,
                92% 0,
                86% 34%,
                76% 61%,
                63% 78%,
                57% 85%,
                57% 100%,
                43% 100%,
                43% 85%,
                37% 78%,
                24% 61%,
                14% 34%
            );
            box-shadow:
                inset 12px 0 18px rgba(255,255,255,.25),
                inset -16px 0 25px rgba(50,25,0,.4),
                0 0 18px rgba(255,210,80,.25);
        }

        .a056-brillo-copa {
            position:absolute;
            left:35px;
            top:20px;
            width:22px;
            height:165px;
            border-radius:50%;
            background:rgba(255,255,255,.55);
            filter:blur(7px);
            transform:rotate(8deg);
        }

        .a056-asa {
            position:absolute;
            top:48px;
            width:92px;
            height:130px;
            border:20px solid #c88919;
            border-radius:50%;
            z-index:-1;
            box-shadow:
                inset 0 0 12px rgba(255,240,150,.45),
                0 0 12px rgba(255,205,60,.2);
        }

        .a056-asa.izquierda {
            left:4px;
            transform:rotate(-13deg);
        }

        .a056-asa.derecha {
            right:4px;
            transform:rotate(13deg);
        }

        .a056-cuello {
            position:absolute;
            left:50%;
            top:240px;
            width:58px;
            height:72px;
            margin-left:-29px;
            background:
                linear-gradient(90deg,
                    #795006,
                    #f1c64c 35%,
                    #fff0a0 52%,
                    #bd7e0d 75%,
                    #694200);
            box-shadow:inset 5px 0 8px rgba(255,255,255,.2);
        }

        .a056-base {
            position:absolute;
            left:50%;
            top:302px;
            width:185px;
            height:92px;
            margin-left:-92px;
            border-radius:18px 18px 28px 28px;
            background:
                linear-gradient(90deg,
                    #684000,
                    #c78b1b 18%,
                    #ffe276 42%,
                    #bc7d0c 67%,
                    #714600);
            box-shadow:
                inset 0 10px 12px rgba(255,240,150,.2),
                0 10px 20px rgba(0,0,0,.55);
        }

        .a056-base::after {
            content:"";
            position:absolute;
            left:18px;
            right:18px;
            bottom:12px;
            height:10px;
            border-radius:10px;
            background:rgba(255,235,130,.45);
        }

        .a056-presentacion {
            position:absolute;
            left:50%;
            top:50%;
            width:100%;
            text-align:center;
            z-index:50;
            opacity:0;
            transform:translate(-50%,-50%) scale(.08);
            color:#fff8dd;
            text-shadow:
                0 7px 18px #000,
                0 0 20px rgba(255,235,145,.95),
                0 0 55px rgba(255,185,35,.75);
        }

        .a056-titulo {
            font-size:42px;
            font-weight:900;
            letter-spacing:10px;
        }

        .a056-numero {
            margin-top:8px;
            font-size:300px;
            line-height:.82;
            font-weight:900;
            color:#fff6c9;
            text-shadow:
                0 7px 0 #8a5c0b,
                0 14px 28px rgba(0,0,0,.95),
                0 0 20px #fff2a8,
                0 0 55px #ffc83d,
                0 0 105px rgba(255,165,25,.55);
        }

        .a056-subtitulo {
            margin-top:24px;
            font-size:29px;
            font-weight:900;
            letter-spacing:4px;
            color:#ffe9a0;
        }

        .a056-destello {
            position:absolute;
            inset:0;
            z-index:80;
            background:#fff9dc;
            opacity:0;
        }
    `;

    contenedor.appendChild(estilo);

    const halo = contenedor.querySelector(".a056-halo");
    const rayos = contenedor.querySelector(".a056-rayos");
    const trofeo = contenedor.querySelector(".a056-trofeo");
    const presentacion = contenedor.querySelector(".a056-presentacion");
    const destello = contenedor.querySelector(".a056-destello");

    /*
    ============================================================
    1. EL RESPLANDOR APARECE DETRÁS
    ============================================================
    */

    await Promise.all([
        halo.animate(
            [
                { opacity:0, transform:"scale(.2)" },
                { opacity:.7, transform:"scale(.75)" },
                { opacity:1, transform:"scale(1)" }
            ],
            {
                duration:1100,
                easing:"cubic-bezier(.08,.9,.15,1)",
                fill:"forwards"
            }
        ).finished,

        trofeo.animate(
            [
                {
                    opacity:0,
                    transform:"translateY(260px) scale(.65)"
                },
                {
                    opacity:.65,
                    transform:"translateY(40px) scale(.82)"
                },
                {
                    opacity:1,
                    transform:"translateY(0) scale(1)"
                }
            ],
            {
                duration:1400,
                easing:"cubic-bezier(.12,.9,.14,1)",
                fill:"forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    2. RAYOS DE LUZ DETRÁS DEL TROFEO
    ============================================================
    */

    for (let i = 0; i < 18; i++) {
        const rayo = document.createElement("div");
        rayo.className = "a056-rayo";
        rayo.style.transform = `rotate(${i * 20 + Math.random()*8}deg)`;
        rayo.style.height = `${260 + Math.random()*180}px`;
        rayos.appendChild(rayo);
    }

    await rayos.animate(
        [
            { opacity:0, transform:"scale(.6)" },
            { opacity:1, transform:"scale(1)" },
            { opacity:.55, transform:"scale(1.08)" }
        ],
        {
            duration:900,
            easing:"ease-out",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    3. EL TROFEO BRILLA
    ============================================================
    */

    await trofeo.animate(
        [
            {
                transform:"translateY(0) scale(1)"
            },
            {
                transform:"translateY(-5px) scale(1.025)"
            },
            {
                transform:"translateY(0) scale(1)"
            }
        ],
        {
            duration:750,
            easing:"ease-in-out",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    4. GRAN DESTELLO DETRÁS DEL TROFEO
    ============================================================
    */

    await destello.animate(
        [
            { opacity:0 },
            { opacity:.95 },
            { opacity:0 }
        ],
        {
            duration:430,
            easing:"ease-out",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    5. EL NÚMERO SE REVELA
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity:0,
                transform:"translate(-50%,-50%) scale(.08)"
            },
            {
                opacity:1,
                transform:"translate(-50%,-50%) scale(.58)"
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
    6. PULSO DE CAMPEÓN
    ============================================================
    */

    await Promise.all([
        presentacion.animate(
            [
                { transform:"translate(-50%,-50%) scale(1)" },
                { transform:"translate(-50%,-50%) scale(1.1)" },
                { transform:"translate(-50%,-50%) scale(1.04)" }
            ],
            {
                duration:900,
                easing:"ease-in-out",
                fill:"forwards"
            }
        ).finished,

        halo.animate(
            [
                { opacity:1, transform:"scale(1)" },
                { opacity:.65, transform:"scale(1.3)" },
                { opacity:.2, transform:"scale(1.6)" }
            ],
            {
                duration:900,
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
                transform:"translate(-50%,-50%) scale(1.04)"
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
