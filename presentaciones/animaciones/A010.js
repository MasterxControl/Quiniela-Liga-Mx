export function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A010 — AGUA QUE LIMPIA LA PANTALLA

    Pantalla seca
    → aparece una película de agua
    → gotas recorren el cristal
    → una gran ola limpia la pantalla
    → el agua se escurre
    → aparece JORNADA
    → quedan gotas pequeñas
    → la pantalla termina limpia
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a010-contenedor">

            <!-- FONDO -->
            <div class="a010-fondo"></div>

            <!-- BRILLO ACUÁTICO -->
            <div class="a010-brillo"></div>

            <!-- GOTAS GRANDES SOBRE EL CRISTAL -->
            <div class="a010-gotas">
                ${Array.from({ length: 18 }, (_, i) =>
                    `<span class="gota g${i + 1}"></span>`
                ).join("")}
            </div>

            <!-- CAPA DE AGUA QUE LIMPIA -->
            <div class="a010-agua">
                <div class="a010-ola"></div>
                <div class="a010-espuma"></div>
            </div>

            <!-- CORRIENTES DE AGUA -->
            <div class="a010-corrientes">
                ${Array.from({ length: 12 }, () => `<span></span>`).join("")}
            </div>

            <!-- PRESENTACIÓN -->
            <div class="a010-presentacion">
                <div class="a010-titulo">JORNADA</div>
                <div class="a010-numero">${numeroJornada}</div>
                <div class="a010-subtitulo">Liga MX</div>
            </div>

            <!-- GOTAS FINALES -->
            <div class="a010-gotas-finales">
                ${Array.from({ length: 10 }, () => `<span></span>`).join("")}
            </div>

            <!-- DESTELLO FINAL -->
            <div class="a010-destello"></div>

        </div>
    `;

    // ==========================================================
    // CSS
    // ==========================================================

    const estilo = document.createElement("style");

    estilo.textContent = `

        .a010-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            box-sizing: border-box;
            font-family: Arial, sans-serif;
            pointer-events: none;
            background:
                linear-gradient(
                    180deg,
                    #081421 0%,
                    #0d2636 45%,
                    #12394b 100%
                );
        }

        .a010-fondo {
            position: absolute;
            inset: 0;
            background:
                radial-gradient(
                    ellipse at 50% 45%,
                    rgba(105, 196, 218, .24),
                    transparent 52%
                ),
                linear-gradient(
                    120deg,
                    transparent 35%,
                    rgba(255,255,255,.07) 50%,
                    transparent 65%
                );
            opacity: .9;
        }

        /* =====================================================
           BRILLO
        ===================================================== */

        .a010-brillo {
            position: absolute;
            inset: -20%;
            z-index: 2;
            opacity: .18;
            background:
                radial-gradient(
                    ellipse at 30% 30%,
                    rgba(255,255,255,.8),
                    transparent 25%
                ),
                radial-gradient(
                    ellipse at 75% 70%,
                    rgba(125,225,240,.7),
                    transparent 28%
                );
            filter: blur(28px);
        }

        /* =====================================================
           GOTAS SOBRE EL CRISTAL
        ===================================================== */

        .a010-gotas {
            position: absolute;
            inset: 0;
            z-index: 7;
            opacity: 0;
        }

        .a010-gotas .gota {
            position: absolute;
            display: block;
            width: 16px;
            height: 28px;
            border-radius: 65% 65% 55% 55%;
            background:
                linear-gradient(
                    145deg,
                    rgba(255,255,255,.72),
                    rgba(107,208,229,.28) 42%,
                    rgba(255,255,255,.08) 70%
                );
            border: 1px solid rgba(255,255,255,.34);
            box-shadow:
                inset -3px -4px 5px rgba(20,95,120,.2),
                0 0 8px rgba(174,240,255,.22);
            filter: blur(.2px);
        }

        .g1  { left: 8%;  top: 13%; transform: scale(1.2); }
        .g2  { left: 19%; top: 28%; transform: scale(.72); }
        .g3  { left: 31%; top: 10%; transform: scale(1.45); }
        .g4  { left: 44%; top: 24%; transform: scale(.85); }
        .g5  { left: 57%; top: 14%; transform: scale(1.1); }
        .g6  { left: 69%; top: 31%; transform: scale(.7); }
        .g7  { left: 83%; top: 12%; transform: scale(1.35); }
        .g8  { left: 91%; top: 38%; transform: scale(.62); }
        .g9  { left: 13%; top: 52%; transform: scale(.8); }
        .g10 { left: 27%; top: 67%; transform: scale(1.3); }
        .g11 { left: 40%; top: 55%; transform: scale(.62); }
        .g12 { left: 53%; top: 72%; transform: scale(.9); }
        .g13 { left: 64%; top: 57%; transform: scale(1.25); }
        .g14 { left: 78%; top: 70%; transform: scale(.72); }
        .g15 { left: 89%; top: 57%; transform: scale(1.05); }
        .g16 { left: 6%;  top: 81%; transform: scale(.65); }
        .g17 { left: 35%; top: 84%; transform: scale(.82); }
        .g18 { left: 73%; top: 86%; transform: scale(.6); }

        /* =====================================================
           AGUA
        ===================================================== */

        .a010-agua {
            position: absolute;
            left: -8%;
            top: -125%;
            width: 116%;
            height: 128%;
            z-index: 10;
            opacity: 0;
            background:
                linear-gradient(
                    180deg,
                    rgba(225,249,255,.68) 0%,
                    rgba(80,185,214,.34) 35%,
                    rgba(15,111,145,.23) 68%,
                    rgba(2,55,78,.34) 100%
                );
            box-shadow:
                inset 0 -30px 50px rgba(255,255,255,.22),
                inset 0 30px 55px rgba(0,70,100,.18);
            filter: blur(.2px);
        }

        .a010-ola {
            position: absolute;
            left: -4%;
            bottom: -18px;
            width: 108%;
            height: 130px;
            border-radius: 50%;
            background:
                radial-gradient(
                    ellipse at 50% 100%,
                    rgba(255,255,255,.86),
                    rgba(137,225,239,.58) 28%,
                    rgba(43,155,187,.2) 58%,
                    transparent 72%
                );
            filter: blur(2px);
        }

        .a010-espuma {
            position: absolute;
            left: -4%;
            bottom: 60px;
            width: 108%;
            height: 16px;
            border-radius: 50%;
            background:
                linear-gradient(
                    90deg,
                    transparent,
                    rgba(255,255,255,.75) 20%,
                    rgba(255,255,255,.95) 50%,
                    rgba(255,255,255,.68) 80%,
                    transparent
                );
            filter: blur(2px);
        }

        /* =====================================================
           CORRIENTES
        ===================================================== */

        .a010-corrientes {
            position: absolute;
            inset: 0;
            z-index: 13;
            opacity: 0;
        }

        .a010-corrientes span {
            position: absolute;
            top: -30%;
            width: 8px;
            height: 150px;
            border-radius: 50%;
            background:
                linear-gradient(
                    180deg,
                    transparent,
                    rgba(235,252,255,.8),
                    transparent
                );
            filter: blur(2px);
            transform: rotate(7deg);
        }

        .a010-corrientes span:nth-child(1)  { left: 5%;  }
        .a010-corrientes span:nth-child(2)  { left: 13%; }
        .a010-corrientes span:nth-child(3)  { left: 21%; }
        .a010-corrientes span:nth-child(4)  { left: 30%; }
        .a010-corrientes span:nth-child(5)  { left: 38%; }
        .a010-corrientes span:nth-child(6)  { left: 46%; }
        .a010-corrientes span:nth-child(7)  { left: 54%; }
        .a010-corrientes span:nth-child(8)  { left: 62%; }
        .a010-corrientes span:nth-child(9)  { left: 70%; }
        .a010-corrientes span:nth-child(10) { left: 78%; }
        .a010-corrientes span:nth-child(11) { left: 86%; }
        .a010-corrientes span:nth-child(12) { left: 94%; }

        /* =====================================================
           PRESENTACIÓN
        ===================================================== */

        .a010-presentacion {
            position: absolute;
            left: 50%;
            top: 49%;
            width: 100%;
            z-index: 18;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            opacity: 0;
            transform:
                translate(-50%, -50%)
                scale(.72);
            color: #ffffff;
            text-shadow:
                0 3px 10px rgba(0,0,0,.9),
                0 0 18px rgba(180,240,255,.7);
        }

        .a010-titulo {
            font-size: 40px;
            font-weight: 900;
            letter-spacing: 10px;
            margin-bottom: 14px;
        }

        .a010-numero {
            font-size: 300px;
            font-weight: 900;
            line-height: .82;
            color: #ffffff;
            text-shadow:
                0 5px 0 rgba(20,95,120,.8),
                0 10px 22px rgba(0,0,0,.8),
                0 0 30px rgba(190,245,255,.7);
        }

        .a010-subtitulo {
            margin-top: 24px;
            font-size: 28px;
            font-weight: 800;
            letter-spacing: 4px;
            color: #ffd54f;
            text-shadow:
                0 0 10px rgba(255,213,79,.55);
        }

        /* =====================================================
           GOTAS FINALES
        ===================================================== */

        .a010-gotas-finales {
            position: absolute;
            inset: 0;
            z-index: 25;
            opacity: 0;
        }

        .a010-gotas-finales span {
            position: absolute;
            top: -50px;
            width: 9px;
            height: 25px;
            border-radius: 50% 50% 60% 60%;
            background: linear-gradient(
                180deg,
                rgba(255,255,255,.9),
                rgba(86,193,220,.4)
            );
            box-shadow: 0 0 8px rgba(200,250,255,.35);
        }

        .a010-gotas-finales span:nth-child(1)  { left: 7%; }
        .a010-gotas-finales span:nth-child(2)  { left: 18%; }
        .a010-gotas-finales span:nth-child(3)  { left: 29%; }
        .a010-gotas-finales span:nth-child(4)  { left: 41%; }
        .a010-gotas-finales span:nth-child(5)  { left: 52%; }
        .a010-gotas-finales span:nth-child(6)  { left: 63%; }
        .a010-gotas-finales span:nth-child(7)  { left: 74%; }
        .a010-gotas-finales span:nth-child(8)  { left: 83%; }
        .a010-gotas-finales span:nth-child(9)  { left: 91%; }
        .a010-gotas-finales span:nth-child(10) { left: 35%; }

        /* =====================================================
           DESTELLO
        ===================================================== */

        .a010-destello {
            position: absolute;
            inset: 0;
            z-index: 30;
            opacity: 0;
            background:
                radial-gradient(
                    ellipse at 50% 50%,
                    rgba(255,255,255,.48),
                    transparent 58%
                );
        }

    `;

    contenedor.appendChild(estilo);

    // ==========================================================
    // ELEMENTOS
    // ==========================================================

    const gotas =
        contenedor.querySelector(".a010-gotas");

    const agua =
        contenedor.querySelector(".a010-agua");

    const corrientes =
        contenedor.querySelector(".a010-corrientes");

    const presentacion =
        contenedor.querySelector(".a010-presentacion");

    const gotasFinales =
        contenedor.querySelector(".a010-gotas-finales");

    const destello =
        contenedor.querySelector(".a010-destello");

    // ==========================================================
    // 1. APARECEN GOTAS SOBRE LA PANTALLA
    // ==========================================================

    return gotas.animate(
        [
            { opacity: 0 },
            { opacity: .75, offset: .7 },
            { opacity: .9 }
        ],
        {
            duration: 900,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished.then(() => {

    // ==========================================================
    // 2. GRAN CORTINA DE AGUA BAJA Y LIMPIA
    // ==========================================================

        const aguaAnimacion = agua.animate(
            [
                {
                    opacity: 0,
                    transform: "translateY(-15%)"
                },
                {
                    opacity: .96,
                    transform: "translateY(0%)"
                },
                {
                    opacity: .72,
                    transform: "translateY(82%)"
                },
                {
                    opacity: .18,
                    transform: "translateY(108%)"
                }
            ],
            {
                duration: 2500,
                easing: "cubic-bezier(.18,.78,.2,1)",
                fill: "forwards"
            }
        );

        const corrienteAnimacion = corrientes.animate(
            [
                { opacity: 0 },
                { opacity: .65, offset: .35 },
                { opacity: .18 }
            ],
            {
                duration: 2100,
                easing: "ease-out",
                fill: "forwards"
            }
        );

        return Promise.all([
            aguaAnimacion.finished,
            corrienteAnimacion.finished
        ]);
    })

    // ==========================================================
    // 3. LAS GOTAS SE DESLIZAN HACIA ABAJO
    // ==========================================================

    .then(() => {

        const animaciones =
            [...gotas.children].map((gota, indice) => {

                return gota.animate(
                    [
                        {
                            transform:
                                getComputedStyle(gota).transform
                        },
                        {
                            transform:
                                `${getComputedStyle(gota).transform} translateY(${260 + indice * 22}px)`
                        }
                    ],
                    {
                        duration: 1000 + (indice % 5) * 120,
                        delay: indice * 35,
                        easing: "cubic-bezier(.25,.8,.2,1)",
                        fill: "forwards"
                    }
                ).finished;
            });

        return Promise.all(animaciones);
    })

    // ==========================================================
    // 4. APARECE LA JORNADA A TRAVÉS DEL AGUA LIMPIA
    // ==========================================================

    .then(() => {

        return presentacion.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(.55)"
                },
                {
                    opacity: .35,
                    transform:
                        "translate(-50%,-50%) scale(.82)"
                },
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) scale(1.05)"
                },
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) scale(1)"
                }
            ],
            {
                duration: 1200,
                easing: "cubic-bezier(.2,.9,.2,1)",
                fill: "forwards"
            }
        ).finished;
    })

    // ==========================================================
    // 5. PEQUEÑAS GOTAS CAEN SOBRE LA PANTALLA LIMPIA
    // ==========================================================

    .then(() => {

        const animaciones =
            [...gotasFinales.children].map((gota, indice) => {

                return gota.animate(
                    [
                        {
                            opacity: 0,
                            transform: "translateY(-30px)"
                        },
                        {
                            opacity: .8,
                            transform: "translateY(330px)"
                        },
                        {
                            opacity: 0,
                            transform: "translateY(560px)"
                        }
                    ],
                    {
                        duration: 1200 + indice * 90,
                        delay: indice * 70,
                        easing: "ease-in",
                        fill: "forwards"
                    }
                ).finished;
            });

        return Promise.all(animaciones);
    })

    // ==========================================================
    // 6. DESTELLO DE PANTALLA LIMPIA
    // ==========================================================

    .then(() => {

        return destello.animate(
            [
                { opacity: 0 },
                { opacity: .55 },
                { opacity: 0 }
            ],
            {
                duration: 650,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished;
    })

    // ==========================================================
    // 7. PRESENTACIÓN SE ALEJA Y DESAPARECE
    // ==========================================================

    .then(() => {

        return presentacion.animate(
            [
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) scale(1)"
                },
                {
                    opacity: .82,
                    transform:
                        "translate(-50%,-50%) scale(1.04)"
                },
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(1.16)"
                }
            ],
            {
                duration: 900,
                easing: "ease-in",
                fill: "forwards"
            }
        ).finished;
    })

    // ==========================================================
    // 8. FINAL
    // ==========================================================

    .then(() => {

        return new Promise(resolve => {
            setTimeout(resolve, 650);
        });
    });
}
