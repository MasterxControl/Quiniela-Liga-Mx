export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A045 — GASPARÍN 👻
    Un fantasma simpático aparece entre niebla, cruza la escena,
    hace una pequeña travesura y se transforma en humo luminoso
    que termina formando el número de la jornada.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a045-contenedor">
            <div class="a045-luna"></div>
            <div class="a045-niebla a045-n1"></div>
            <div class="a045-niebla a045-n2"></div>
            <div class="a045-fantasma">
                <div class="a045-cabeza">
                    <div class="a045-ojo a045-ojo1"></div>
                    <div class="a045-ojo a045-ojo2"></div>
                    <div class="a045-boca"></div>
                </div>
                <div class="a045-cuerpo"></div>
                <div class="a045-cola">
                    <i></i><i></i><i></i>
                </div>
            </div>
            <div class="a045-humo"></div>

            <div class="a045-presentacion">
                <div class="a045-titulo">JORNADA</div>
                <div class="a045-numero">${numeroJornada}</div>
                <div class="a045-subtitulo">Liga MX</div>
            </div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a045-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background:
                radial-gradient(circle at 50% 35%,
                    #253147 0%,
                    #0b101b 48%,
                    #020308 100%);
            font-family: Arial, sans-serif;
            pointer-events: none;
        }

        .a045-luna {
            position: absolute;
            left: 50%;
            top: 35%;
            width: 280px;
            height: 280px;
            margin: -140px;
            border-radius: 50%;
            background:
                radial-gradient(circle at 35% 32%,
                    #ffffff,
                    #d9e5ef 42%,
                    #9eafbf 72%,
                    #65778b 100%);
            box-shadow:
                0 0 45px rgba(220,235,255,.35),
                0 0 130px rgba(130,170,220,.16);
            opacity: 0;
            transform: scale(.65);
        }

        .a045-niebla {
            position: absolute;
            width: 850px;
            height: 190px;
            left: -150px;
            border-radius: 50%;
            background:
                radial-gradient(ellipse,
                    rgba(190,215,235,.18) 0%,
                    rgba(160,190,215,.08) 45%,
                    transparent 72%);
            filter: blur(10px);
            opacity: 0;
        }

        .a045-n1 { top: 63%; }
        .a045-n2 { top: 76%; left: 35%; }

        .a045-fantasma {
            position: absolute;
            left: 50%;
            top: 52%;
            width: 230px;
            height: 280px;
            margin-left: -115px;
            margin-top: -140px;
            opacity: 0;
            transform:
                translateX(-560px)
                translateY(90px)
                rotate(-12deg)
                scale(.55);
            filter:
                drop-shadow(0 0 18px rgba(225,245,255,.6))
                drop-shadow(0 15px 20px rgba(0,0,0,.55));
            z-index: 30;
        }

        .a045-cabeza {
            position: absolute;
            left: 30px;
            top: 10px;
            width: 170px;
            height: 145px;
            border-radius: 50% 50% 44% 44%;
            background:
                radial-gradient(circle at 38% 25%,
                    #ffffff 0%,
                    #e8f3f8 48%,
                    #b9cbd5 100%);
            box-shadow:
                inset -18px -10px 25px rgba(100,120,135,.22);
        }

        .a045-ojo {
            position: absolute;
            top: 54px;
            width: 25px;
            height: 34px;
            border-radius: 50%;
            background: #101820;
            box-shadow: 0 0 7px rgba(20,30,40,.6);
        }

        .a045-ojo1 { left: 48px; }
        .a045-ojo2 { right: 48px; }

        .a045-boca {
            position: absolute;
            left: 70px;
            top: 91px;
            width: 30px;
            height: 18px;
            border-radius: 0 0 50% 50%;
            background: #18212b;
        }

        .a045-cuerpo {
            position: absolute;
            left: 18px;
            top: 110px;
            width: 195px;
            height: 130px;
            border-radius: 48% 48% 28% 28%;
            background:
                linear-gradient(90deg,
                    #b9cbd5 0%,
                    #f8fcff 25%,
                    #dceaf0 58%,
                    #aebfc9 100%);
            box-shadow:
                inset -20px -10px 25px rgba(90,110,125,.22);
        }

        .a045-cola {
            position: absolute;
            left: 15px;
            top: 218px;
            width: 205px;
            height: 62px;
        }

        .a045-cola i {
            position: absolute;
            top: 0;
            width: 72px;
            height: 60px;
            background:
                linear-gradient(145deg,
                    #e9f5f9,
                    #b9cbd5);
            clip-path: polygon(0 0,100% 0,70% 100%,35% 65%);
        }

        .a045-cola i:nth-child(1) { left: 0; }
        .a045-cola i:nth-child(2) { left: 67px; top: 7px; }
        .a045-cola i:nth-child(3) { left: 134px; }

        .a045-humo {
            position: absolute;
            left: 50%;
            top: 52%;
            width: 440px;
            height: 440px;
            margin: -220px;
            border-radius: 50%;
            opacity: 0;
            background:
                radial-gradient(circle,
                    rgba(225,245,255,.3) 0%,
                    rgba(150,210,240,.14) 28%,
                    transparent 68%);
            filter: blur(4px);
            z-index: 35;
        }

        .a045-humo::before,
        .a045-humo::after {
            content: "";
            position: absolute;
            border-radius: 50%;
            border: 2px solid rgba(205,240,255,.35);
        }

        .a045-humo::before {
            inset: 55px;
            transform: rotate(25deg) scaleX(.7);
        }

        .a045-humo::after {
            inset: 95px 30px;
            transform: rotate(-20deg) scaleY(.7);
        }

        .a045-presentacion {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 100%;
            text-align: center;
            transform:
                translate(-50%,-50%)
                scale(.04);
            opacity: 0;
            z-index: 80;
            color: #fff;
            text-shadow:
                0 6px 18px rgba(0,0,0,.95),
                0 0 28px rgba(190,235,255,.7);
        }

        .a045-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a045-numero {
            margin-top: 8px;
            font-size: 300px;
            font-weight: 900;
            line-height: .82;
            color: #dff5ff;
            text-shadow:
                0 6px 0 #6c8999,
                0 12px 25px rgba(0,0,0,.95),
                0 0 22px rgba(210,245,255,.9),
                0 0 55px rgba(120,205,255,.6);
        }

        .a045-subtitulo {
            margin-top: 24px;
            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;
            color: #d8f3ff;
            text-shadow: 0 0 12px rgba(180,230,255,.8);
        }
    `;

    contenedor.appendChild(estilo);

    const luna = contenedor.querySelector(".a045-luna");
    const nieblas = contenedor.querySelectorAll(".a045-niebla");
    const fantasma = contenedor.querySelector(".a045-fantasma");
    const humo = contenedor.querySelector(".a045-humo");
    const presentacion = contenedor.querySelector(".a045-presentacion");

    /*
    ============================================================
    1. NOCHE + LUNA + NIEBLA
    ============================================================
    */

    await luna.animate(
        [
            { opacity: 0, transform: "scale(.65)" },
            { opacity: .85, transform: "scale(1)" }
        ],
        {
            duration: 900,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    await Promise.all(
        [...nieblas].map((niebla, i) =>
            niebla.animate(
                [
                    {
                        opacity: 0,
                        transform: "translateX(-100px)"
                    },
                    {
                        opacity: .65,
                        transform: "translateX(70px)"
                    }
                ],
                {
                    duration: 1500,
                    delay: i * 250,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    2. GASPARÍN ENTRA VOLANDO
    ============================================================
    */

    await fantasma.animate(
        [
            {
                opacity: 0,
                transform:
                    "translateX(-560px) translateY(90px) rotate(-14deg) scale(.55)"
            },
            {
                opacity: 1,
                transform:
                    "translateX(-160px) translateY(-35px) rotate(8deg) scale(.82)"
            },
            {
                opacity: 1,
                transform:
                    "translateX(0) translateY(0) rotate(-4deg) scale(1)"
            }
        ],
        {
            duration: 1900,
            easing: "cubic-bezier(.12,.8,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    3. FLOTA Y HACE UNA TRAVESURA
    ============================================================
    */

    await fantasma.animate(
        [
            {
                transform:
                    "translateX(0) translateY(0) rotate(-4deg) scale(1)"
            },
            {
                transform:
                    "translateX(65px) translateY(-35px) rotate(8deg) scale(1.04)"
            },
            {
                transform:
                    "translateX(-20px) translateY(12px) rotate(-7deg) scale(1)"
            },
            {
                transform:
                    "translateX(0) translateY(0) rotate(-4deg) scale(1)"
            }
        ],
        {
            duration: 1450,
            easing: "ease-in-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    4. SE CONVIERTE EN HUMO
    ============================================================
    */

    await humo.animate(
        [
            {
                opacity: 0,
                transform: "scale(.2) rotate(0deg)"
            },
            {
                opacity: .9,
                transform: "scale(1) rotate(120deg)"
            },
            {
                opacity: .55,
                transform: "scale(1.35) rotate(230deg)"
            }
        ],
        {
            duration: 1000,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    await fantasma.animate(
        [
            {
                opacity: 1,
                transform:
                    "translateX(0) translateY(0) rotate(-4deg) scale(1)"
            },
            {
                opacity: .7,
                transform:
                    "translateX(0) translateY(-15px) rotate(10deg) scale(1.08)"
            },
            {
                opacity: 0,
                transform:
                    "translateX(0) translateY(-35px) rotate(22deg) scale(.2)"
            }
        ],
        {
            duration: 850,
            easing: "ease-in",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    5. EL HUMO SE COMPACTA
    ============================================================
    */

    await humo.animate(
        [
            {
                opacity: .55,
                transform: "scale(1.35) rotate(230deg)"
            },
            {
                opacity: .85,
                transform: "scale(.75) rotate(360deg)"
            },
            {
                opacity: .95,
                transform: "scale(.38) rotate(480deg)"
            }
        ],
        {
            duration: 1050,
            easing: "cubic-bezier(.15,.8,.2,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    6. APARECE JORNADA
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.04)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1.12)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 1100,
            easing: "cubic-bezier(.1,.9,.15,1)",
            fill: "forwards"
        }
    ).finished;

    await humo.animate(
        [
            {
                opacity: .95,
                transform: "scale(.38) rotate(480deg)"
            },
            {
                opacity: .45,
                transform: "scale(1.1) rotate(600deg)"
            },
            {
                opacity: 0,
                transform: "scale(1.8) rotate(720deg)"
            }
        ],
        {
            duration: 1000,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    await new Promise(resolve =>
        setTimeout(resolve, 1100)
    );

    /*
    ============================================================
    7. DESVANECIMIENTO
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
                    "translate(-50%,-50%) scale(1.08)"
            }
        ],
        {
            duration: 700,
            easing: "ease-in",
            fill: "forwards"
        }
    ).finished;

    await Promise.all(
        [...nieblas, luna].map(elemento =>
            elemento.animate(
                [{ opacity: parseFloat(getComputedStyle(elemento).opacity) || .5 }, { opacity: 0 }],
                {
                    duration: 650,
                    fill: "forwards"
                }
            ).finished
        )
    );

    await new Promise(resolve =>
        setTimeout(resolve, 350)
    );
}
