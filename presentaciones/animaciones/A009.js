export function ejecutar(contenedor, numeroJornada, estilos) {

    /*
    ============================================================
    A009
    ARENA DE SAMALAYUCA
    La arena escribe la jornada
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a009-contenedor">

            <!-- CIELO -->
            <div class="a009-cielo"></div>

            <!-- SOL -->
            <div class="a009-sol"></div>

            <!-- NUBES -->
            <div class="a009-nubes">
                <span></span>
                <span></span>
                <span></span>
            </div>

            <!-- DUNAS -->
            <div class="a009-dunas a009-duna-lejana"></div>
            <div class="a009-dunas a009-duna-media"></div>
            <div class="a009-dunas a009-duna-frontal"></div>

            <!-- VEGETACIÓN -->
            <div class="a009-matorral a009-matorral-1">🌾</div>
            <div class="a009-matorral a009-matorral-2">🌾</div>
            <div class="a009-matorral a009-matorral-3">🌾</div>

            <!-- CACTUS -->
            <div class="a009-cactus a009-cactus-1">🌵</div>
            <div class="a009-cactus a009-cactus-2">🌵</div>

            <!-- LETRERO -->
            <div class="a009-letrero">
                <div class="a009-letrero-marco">
                    <div class="a009-letrero-titulo">
                        DUNAS DE
                    </div>
                    <div class="a009-letrero-nombre">
                        SAMALAYUCA
                    </div>
                    <div class="a009-letrero-linea">
                        <span>JUÁREZ, CHIHUAHUA</span>
                    </div>
                    <div class="a009-letrero-pais">
                        MÉXICO
                    </div>
                </div>
            </div>

            <!-- POLVO DE ARENA -->
            <div class="a009-polvo">
                ${Array.from({ length: 22 }, () => `<span></span>`).join("")}
            </div>

            <!-- CORRIENTES DE ARENA -->
            <div class="a009-corrientes">
                ${Array.from({ length: 9 }, () => `<span></span>`).join("")}
            </div>

            <!-- REMOLINO CENTRAL -->
            <div class="a009-remolino">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
            </div>

            <!-- ARENA QUE CONSTRUYE EL NÚMERO -->
            <div class="a009-construccion">
                ${Array.from({ length: 28 }, (_, i) =>
                    `<span style="--i:${i}"></span>`
                ).join("")}
            </div>

            <!-- PRESENTACIÓN -->
            <div class="a009-presentacion">
                <div class="a009-titulo">
                    JORNADA
                </div>

                <div class="a009-numero">
                    ${numeroJornada}
                </div>

                <div class="a009-subtitulo">
                    Liga MX
                </div>
            </div>

            <!-- ARENA EN PRIMER PLANO -->
            <div class="a009-primer-plano">
                ${Array.from({ length: 16 }, () => `<span></span>`).join("")}
            </div>

            <!-- RÁFAGA FINAL -->
            <div class="a009-rafaga-final"></div>

        </div>
    `;

    // ----------------------------------------------------------
    // CSS
    // ----------------------------------------------------------

    const estilo = document.createElement("style");

    estilo.textContent = `

        .a009-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            pointer-events: none;
            box-sizing: border-box;
            font-family: Arial, sans-serif;

            background:
                linear-gradient(
                    to bottom,
                    #152b43 0%,
                    #4f6270 32%,
                    #b99668 68%,
                    #8b5f39 100%
                );
        }

        /* =====================================================
           CIELO
        ===================================================== */

        .a009-cielo {
            position: absolute;
            inset: 0;
            background:
                radial-gradient(
                    ellipse at 72% 48%,
                    rgba(255,226,158,.35),
                    transparent 42%
                ),
                linear-gradient(
                    to bottom,
                    rgba(255,255,255,.08),
                    transparent 50%
                );
            opacity: .9;
        }

        /* =====================================================
           SOL
        ===================================================== */

        .a009-sol {
            position: absolute;
            width: 125px;
            height: 125px;
            right: 12%;
            top: 12%;
            border-radius: 50%;

            background:
                radial-gradient(
                    circle,
                    #fff9d8 0%,
                    #f5d786 35%,
                    rgba(240,191,95,.35) 65%,
                    transparent 74%
                );

            filter: blur(1px);
            opacity: .82;
        }

        /* =====================================================
           NUBES
        ===================================================== */

        .a009-nubes {
            position: absolute;
            inset: 0;
            opacity: .32;
        }

        .a009-nubes span {
            position: absolute;
            width: 260px;
            height: 35px;
            border-radius: 50%;
            background: rgba(255,255,255,.28);
            filter: blur(13px);
        }

        .a009-nubes span:nth-child(1) {
            left: 7%;
            top: 18%;
            transform: scale(1.1);
        }

        .a009-nubes span:nth-child(2) {
            left: 35%;
            top: 10%;
            transform: scale(.8);
        }

        .a009-nubes span:nth-child(3) {
            right: 8%;
            top: 25%;
            transform: scale(.7);
        }

        /* =====================================================
           DUNAS
        ===================================================== */

        .a009-dunas {
            position: absolute;
            left: -8%;
            width: 116%;
            border-radius: 50% 50% 0 0;
        }

        .a009-duna-lejana {
            bottom: 39%;
            height: 29%;
            background:
                linear-gradient(
                    to bottom,
                    #b78d5c,
                    #987044
                );
            transform: rotate(-2deg);
            opacity: .72;
        }

        .a009-duna-media {
            bottom: 22%;
            height: 31%;
            background:
                linear-gradient(
                    165deg,
                    #c9a06a 0%,
                    #a8794a 58%,
                    #8b5b38 100%
                );
            transform: rotate(2deg);
            box-shadow:
                0 -20px 40px rgba(255,218,156,.14);
        }

        .a009-duna-frontal {
            bottom: -10%;
            height: 37%;
            background:
                radial-gradient(
                    ellipse at 55% 20%,
                    #d5aa70 0%,
                    #a97243 55%,
                    #70462f 100%
                );
            transform: rotate(-1deg);
            z-index: 4;
        }

        /* =====================================================
           VEGETACIÓN
        ===================================================== */

        .a009-matorral {
            position: absolute;
            bottom: 24%;
            font-size: 48px;
            opacity: .65;
            z-index: 5;
            filter: drop-shadow(0 6px 5px rgba(0,0,0,.35));
        }

        .a009-matorral-1 { left: 5%; }
        .a009-matorral-2 { left: 22%; font-size: 38px; bottom: 18%; }
        .a009-matorral-3 { right: 7%; font-size: 54px; bottom: 23%; }

        /* =====================================================
           CACTUS
        ===================================================== */

        .a009-cactus {
            position: absolute;
            bottom: 21%;
            font-size: 92px;
            opacity: .76;
            z-index: 6;
            filter: drop-shadow(0 8px 8px rgba(0,0,0,.45));
        }

        .a009-cactus-1 {
            left: 5%;
            transform: scale(.9);
        }

        .a009-cactus-2 {
            right: 4%;
            transform: scale(1.05);
        }

        /* =====================================================
           LETRERO
        ===================================================== */

        .a009-letrero {
            position: absolute;
            left: 9%;
            bottom: 27%;
            z-index: 12;

            opacity: 0;
            transform:
                translateY(60px)
                rotate(-3deg)
                scale(.8);
        }

        .a009-letrero-marco {
            min-width: 400px;
            padding: 24px 38px 22px;

            border: 8px solid #3a2416;
            border-radius: 4px;

            background:
                linear-gradient(
                    to bottom,
                    #d2b078,
                    #9c7145
                );

            box-shadow:
                0 18px 28px rgba(0,0,0,.52),
                inset 0 0 0 3px rgba(255,235,180,.22);

            text-align: center;

            transform:
                perspective(600px)
                rotateY(4deg);
        }

        .a009-letrero-titulo {
            font-size: 32px;
            font-weight: 900;
            letter-spacing: 7px;
            color: #19351f;
            text-shadow: 1px 2px 0 rgba(255,225,166,.35);
        }

        .a009-letrero-nombre {
            margin-top: 2px;
            font-size: 54px;
            line-height: .95;
            font-weight: 900;
            letter-spacing: 4px;
            color: #17361e;
            text-shadow: 2px 3px 0 rgba(55,37,20,.25);
        }

        .a009-letrero-linea {
            margin: 16px auto 8px;
            padding: 7px 12px;

            background: #274f2d;
            color: #f0d79b;

            font-size: 19px;
            font-weight: 900;
            letter-spacing: 2px;
        }

        .a009-letrero-pais {
            font-size: 24px;
            font-weight: 900;
            letter-spacing: 8px;
            color: #2b2117;
        }

        /* =====================================================
           POLVO
        ===================================================== */

        .a009-polvo {
            position: absolute;
            inset: 0;
            z-index: 10;
            opacity: 0;
        }

        .a009-polvo span {
            position: absolute;
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: rgba(235,205,158,.75);
            filter: blur(1px);
        }

        .a009-polvo span:nth-child(1) { left: 4%; top: 72%; }
        .a009-polvo span:nth-child(2) { left: 9%; top: 61%; }
        .a009-polvo span:nth-child(3) { left: 14%; top: 78%; }
        .a009-polvo span:nth-child(4) { left: 20%; top: 66%; }
        .a009-polvo span:nth-child(5) { left: 26%; top: 73%; }
        .a009-polvo span:nth-child(6) { left: 32%; top: 62%; }
        .a009-polvo span:nth-child(7) { left: 38%; top: 79%; }
        .a009-polvo span:nth-child(8) { left: 44%; top: 69%; }
        .a009-polvo span:nth-child(9) { left: 50%; top: 76%; }
        .a009-polvo span:nth-child(10) { left: 56%; top: 64%; }
        .a009-polvo span:nth-child(11) { left: 62%; top: 72%; }
        .a009-polvo span:nth-child(12) { left: 68%; top: 60%; }
        .a009-polvo span:nth-child(13) { left: 74%; top: 77%; }
        .a009-polvo span:nth-child(14) { left: 80%; top: 67%; }
        .a009-polvo span:nth-child(15) { left: 86%; top: 74%; }
        .a009-polvo span:nth-child(16) { left: 92%; top: 62%; }
        .a009-polvo span:nth-child(17) { left: 12%; top: 52%; }
        .a009-polvo span:nth-child(18) { left: 36%; top: 53%; }
        .a009-polvo span:nth-child(19) { left: 65%; top: 51%; }
        .a009-polvo span:nth-child(20) { left: 83%; top: 55%; }
        .a009-polvo span:nth-child(21) { left: 47%; top: 47%; }
        .a009-polvo span:nth-child(22) { left: 57%; top: 56%; }

        /* =====================================================
           CORRIENTES DE ARENA
        ===================================================== */

        .a009-corrientes {
            position: absolute;
            left: -10%;
            right: -10%;
            top: 57%;
            height: 170px;
            z-index: 14;
        }

        .a009-corrientes span {
            position: absolute;
            left: -35%;
            width: 420px;
            height: 7px;

            border-radius: 50%;
            background:
                linear-gradient(
                    to right,
                    transparent,
                    rgba(245,220,174,.8),
                    transparent
                );

            filter: blur(2px);
            opacity: 0;
        }

        .a009-corrientes span:nth-child(1) { top: 0; }
        .a009-corrientes span:nth-child(2) { top: 22px; }
        .a009-corrientes span:nth-child(3) { top: 45px; }
        .a009-corrientes span:nth-child(4) { top: 68px; }
        .a009-corrientes span:nth-child(5) { top: 91px; }
        .a009-corrientes span:nth-child(6) { top: 114px; }
        .a009-corrientes span:nth-child(7) { top: 137px; }
        .a009-corrientes span:nth-child(8) { top: 158px; }
        .a009-corrientes span:nth-child(9) { top: 78px; }

        /* =====================================================
           REMOLINO
        ===================================================== */

        .a009-remolino {
            position: absolute;
            left: 50%;
            top: 52%;
            width: 440px;
            height: 240px;

            transform:
                translate(-50%, -50%)
                rotate(-8deg)
                scale(.2);

            opacity: 0;
            z-index: 16;
        }

        .a009-remolino span {
            position: absolute;
            left: 50%;
            top: 50%;

            width: 100%;
            height: 55px;

            border: 5px solid rgba(225,190,132,.55);
            border-left-color: transparent;
            border-right-color: transparent;
            border-radius: 50%;

            transform:
                translate(-50%, -50%)
                rotate(calc(var(--r, 0deg)));

            filter: blur(2px);
        }

        .a009-remolino span:nth-child(1) { --r: 0deg; }
        .a009-remolino span:nth-child(2) { --r: 12deg; }
        .a009-remolino span:nth-child(3) { --r: -12deg; }
        .a009-remolino span:nth-child(4) { --r: 24deg; }

        /* =====================================================
           CONSTRUCCIÓN DEL NÚMERO
        ===================================================== */

        .a009-construccion {
            position: absolute;
            left: 50%;
            top: 48%;

            width: 500px;
            height: 360px;

            transform:
                translate(-50%, -50%);

            z-index: 18;
            opacity: 0;
        }

        .a009-construccion span {
            position: absolute;

            width: 25px;
            height: 25px;
            border-radius: 50%;

            background:
                radial-gradient(
                    circle at 35% 30%,
                    #efd19a,
                    #b77d43 55%,
                    #714328 100%
                );

            box-shadow:
                0 3px 8px rgba(45,25,12,.45);

            opacity: 0;
        }

        .a009-construccion span:nth-child(1)  { left: 31%; top: 4%; }
        .a009-construccion span:nth-child(2)  { left: 40%; top: 1%; }
        .a009-construccion span:nth-child(3)  { left: 50%; top: 4%; }
        .a009-construccion span:nth-child(4)  { left: 59%; top: 10%; }
        .a009-construccion span:nth-child(5)  { left: 66%; top: 18%; }
        .a009-construccion span:nth-child(6)  { left: 69%; top: 29%; }
        .a009-construccion span:nth-child(7)  { left: 67%; top: 40%; }
        .a009-construccion span:nth-child(8)  { left: 61%; top: 49%; }
        .a009-construccion span:nth-child(9)  { left: 52%; top: 54%; }
        .a009-construccion span:nth-child(10) { left: 43%; top: 59%; }
        .a009-construccion span:nth-child(11) { left: 34%; top: 66%; }
        .a009-construccion span:nth-child(12) { left: 27%; top: 75%; }
        .a009-construccion span:nth-child(13) { left: 24%; top: 87%; }
        .a009-construccion span:nth-child(14) { left: 35%; top: 92%; }
        .a009-construccion span:nth-child(15) { left: 46%; top: 92%; }
        .a009-construccion span:nth-child(16) { left: 57%; top: 90%; }
        .a009-construccion span:nth-child(17) { left: 67%; top: 84%; }
        .a009-construccion span:nth-child(18) { left: 70%; top: 72%; }
        .a009-construccion span:nth-child(19) { left: 68%; top: 61%; }
        .a009-construccion span:nth-child(20) { left: 57%; top: 51%; }
        .a009-construccion span:nth-child(21) { left: 47%; top: 46%; }
        .a009-construccion span:nth-child(22) { left: 38%; top: 38%; }
        .a009-construccion span:nth-child(23) { left: 30%; top: 29%; }
        .a009-construccion span:nth-child(24) { left: 25%; top: 20%; }
        .a009-construccion span:nth-child(25) { left: 23%; top: 10%; }
        .a009-construccion span:nth-child(26) { left: 33%; top: 13%; }
        .a009-construccion span:nth-child(27) { left: 44%; top: 17%; }
        .a009-construccion span:nth-child(28) { left: 55%; top: 22%; }

        /* =====================================================
           PRESENTACIÓN
        ===================================================== */

        .a009-presentacion {
            position: absolute;
            left: 50%;
            top: 48%;

            width: 100%;

            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;

            text-align: center;

            opacity: 0;

            transform:
                translate(-50%, -50%)
                scale(.72);

            z-index: 22;
            color: #fff4d3;

            text-shadow:
                0 3px 8px rgba(35,18,8,.95),
                0 0 20px rgba(255,214,130,.75),
                0 0 45px rgba(210,145,55,.45);
        }

        .a009-titulo {
            font-size: 40px;
            font-weight: bold;
            letter-spacing: 10px;
            margin-bottom: 12px;
        }

        .a009-numero {
            font-size: 300px;
            font-weight: 900;
            line-height: .82;

            color: #e7b76d;

            text-shadow:
                0 7px 0 #80502c,
                0 12px 20px rgba(35,17,7,.8),
                0 0 30px rgba(255,210,130,.5);
        }

        .a009-subtitulo {
            margin-top: 24px;
            font-size: 28px;
            font-weight: bold;
            letter-spacing: 4px;
            color: #fff0bd;
        }

        /* =====================================================
           PRIMER PLANO
        ===================================================== */

        .a009-primer-plano {
            position: absolute;
            inset: 0;
            z-index: 30;
            pointer-events: none;
        }

        .a009-primer-plano span {
            position: absolute;
            bottom: -30px;
            width: 90px;
            height: 18px;

            border-radius: 50%;

            background:
                linear-gradient(
                    to right,
                    transparent,
                    rgba(207,150,86,.75),
                    transparent
                );

            filter: blur(3px);
            opacity: 0;
        }

        .a009-primer-plano span:nth-child(1) { left: 2%; }
        .a009-primer-plano span:nth-child(2) { left: 9%; }
        .a009-primer-plano span:nth-child(3) { left: 16%; }
        .a009-primer-plano span:nth-child(4) { left: 24%; }
        .a009-primer-plano span:nth-child(5) { left: 32%; }
        .a009-primer-plano span:nth-child(6) { left: 40%; }
        .a009-primer-plano span:nth-child(7) { left: 48%; }
        .a009-primer-plano span:nth-child(8) { left: 56%; }
        .a009-primer-plano span:nth-child(9) { left: 64%; }
        .a009-primer-plano span:nth-child(10) { left: 72%; }
        .a009-primer-plano span:nth-child(11) { left: 80%; }
        .a009-primer-plano span:nth-child(12) { left: 88%; }
        .a009-primer-plano span:nth-child(13) { left: 14%; bottom: 12%; }
        .a009-primer-plano span:nth-child(14) { left: 38%; bottom: 9%; }
        .a009-primer-plano span:nth-child(15) { left: 63%; bottom: 14%; }
        .a009-primer-plano span:nth-child(16) { left: 84%; bottom: 10%; }

        /* =====================================================
           RÁFAGA FINAL
        ===================================================== */

        .a009-rafaga-final {
            position: absolute;
            inset: 0;

            background:
                radial-gradient(
                    ellipse at 50% 50%,
                    rgba(255,226,167,.42),
                    transparent 58%
                );

            opacity: 0;
            z-index: 40;
        }

    `;

    contenedor.appendChild(estilo);

    // ----------------------------------------------------------
    // ELEMENTOS
    // ----------------------------------------------------------

    const letrero =
        contenedor.querySelector(".a009-letrero");

    const corrientes =
        contenedor.querySelector(".a009-corrientes");

    const polvo =
        contenedor.querySelector(".a009-polvo");

    const remolino =
        contenedor.querySelector(".a009-remolino");

    const construccion =
        contenedor.querySelector(".a009-construccion");

    const particulasConstruccion =
        [...construccion.children];

    const presentacion =
        contenedor.querySelector(".a009-presentacion");

    const primerPlano =
        contenedor.querySelector(".a009-primer-plano");

    const rafagaFinal =
        contenedor.querySelector(".a009-rafaga-final");

    // ----------------------------------------------------------
    // 1. ENTRA EL LETRERO
    // ----------------------------------------------------------

    return letrero.animate(
        [
            {
                opacity: 0,
                transform:
                    "translateY(60px) rotate(-3deg) scale(.8)"
            },
            {
                opacity: 1,
                transform:
                    "translateY(-8px) rotate(1deg) scale(1.04)"
            },
            {
                opacity: 1,
                transform:
                    "translateY(0) rotate(-1deg) scale(1)"
            }
        ],
        {
            duration: 1300,
            easing: "cubic-bezier(.2,.9,.2,1)",
            fill: "forwards"
        }
    ).finished.then(() => {

    // ----------------------------------------------------------
    // 2. COMIENZA EL VIENTO DE ARENA
    // ----------------------------------------------------------

        const animaciones =
            [...corrientes.children].map(
                (linea, indice) => {

                    return linea.animate(
                        [
                            {
                                opacity: 0,
                                transform:
                                    "translateX(0) scaleX(.5)"
                            },
                            {
                                opacity: .8,
                                transform:
                                    "translateX(650px) scaleX(1)"
                            },
                            {
                                opacity: 0,
                                transform:
                                    "translateX(1450px) scaleX(.7)"
                            }
                        ],
                        {
                            duration:
                                1100 + indice * 100,
                            delay:
                                indice * 90,
                            easing: "ease-out",
                            fill: "forwards"
                        }
                    ).finished;
                }
            );

        const polvoAnimacion =
            polvo.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            "translateX(-80px)"
                    },
                    {
                        opacity: .85,
                        transform:
                            "translateX(0)"
                    },
                    {
                        opacity: .3,
                        transform:
                            "translateX(160px)"
                    }
                ],
                {
                    duration: 2100,
                    easing: "ease-out",
                    fill: "forwards"
                }
            );

        return Promise.all([
            ...animaciones,
            polvoAnimacion.finished
        ]);
    })

    // ----------------------------------------------------------
    // 3. EL LETRERO SE MUEVE CON EL VIENTO
    // ----------------------------------------------------------

    .then(() => {

        return letrero.animate(
            [
                {
                    transform:
                        "translateY(0) rotate(-1deg)"
                },
                {
                    transform:
                        "translateY(-5px) rotate(2deg)"
                },
                {
                    transform:
                        "translateY(0) rotate(-2deg)"
                },
                {
                    transform:
                        "translateY(3px) rotate(1deg)"
                }
            ],
            {
                duration: 1300,
                easing: "ease-in-out",
                fill: "forwards"
            }
        ).finished;
    })

    // ----------------------------------------------------------
    // 4. SE LEVANTA EL GRAN REMOLINO
    // ----------------------------------------------------------

    .then(() => {

        return remolino.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translate(-50%, -50%) scale(.2) rotate(-20deg)"
                },
                {
                    opacity: .45,
                    transform:
                        "translate(-50%, -50%) scale(.75) rotate(20deg)"
                },
                {
                    opacity: .9,
                    transform:
                        "translate(-50%, -50%) scale(1.15) rotate(60deg)"
                },
                {
                    opacity: .65,
                    transform:
                        "translate(-50%, -50%) scale(1.35) rotate(100deg)"
                }
            ],
            {
                duration: 1800,
                easing: "cubic-bezier(.2,.8,.2,1)",
                fill: "forwards"
            }
        ).finished;
    })

    // ----------------------------------------------------------
    // 5. LA ARENA SE CONCENTRA EN EL CENTRO
    // ----------------------------------------------------------

    .then(() => {

        const animaciones =
            particulasConstruccion.map(
                (particula, indice) => {

                    const angulo =
                        indice * 37;

                    const distancia =
                        420 + (indice % 5) * 90;

                    const x =
                        Math.cos(angulo * Math.PI / 180)
                        * distancia;

                    const y =
                        Math.sin(angulo * Math.PI / 180)
                        * distancia * .55;

                    return particula.animate(
                        [
                            {
                                opacity: 0,
                                transform:
                                    `translate(${x}px, ${y}px) scale(.2)`
                            },
                            {
                                opacity: .9,
                                transform:
                                    `translate(${x * .45}px, ${y * .45}px) scale(.75)`
                            },
                            {
                                opacity: 1,
                                transform:
                                    "translate(0,0) scale(1)"
                            }
                        ],
                        {
                            duration:
                                1500 + (indice % 6) * 110,
                            delay:
                                indice * 55,
                            easing:
                                "cubic-bezier(.2,.8,.2,1)",
                            fill: "forwards"
                        }
                    ).finished;
                }
            );

        construccion.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(.8)"
                },
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) scale(1)"
                }
            ],
            {
                duration: 900,
                easing: "ease-out",
                fill: "forwards"
            }
        );

        return Promise.all(animaciones);
    })

    // ----------------------------------------------------------
    // 6. LA ARENA TERMINA DE DIBUJAR EL NÚMERO
    // ----------------------------------------------------------

    .then(() => {

        return new Promise(resolve => {

            setTimeout(() => {

                construccion.animate(
                    [
                        {
                            opacity: 1,
                            transform:
                                "translate(-50%,-50%) scale(1)"
                        },
                        {
                            opacity: .8,
                            transform:
                                "translate(-50%,-50%) scale(1.08)"
                        },
                        {
                            opacity: 0,
                            transform:
                                "translate(-50%,-50%) scale(1.18)"
                        }
                    ],
                    {
                        duration: 850,
                        easing: "ease-in",
                        fill: "forwards"
                    }
                );

                resolve();

            }, 500);
        });
    })

    // ----------------------------------------------------------
    // 7. APARECE LA JORNADA
    // ----------------------------------------------------------

    .then(() => {

        return presentacion.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(.55)"
                },
                {
                    opacity: .3,
                    transform:
                        "translate(-50%,-50%) scale(.78)"
                },
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) scale(1.08)"
                },
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) scale(1)"
                }
            ],
            {
                duration: 1250,
                easing: "cubic-bezier(.2,.9,.2,1)",
                fill: "forwards"
            }
        ).finished;
    })

    // ----------------------------------------------------------
    // 8. RÁFAGA FRENTE A LA JORNADA
    // ----------------------------------------------------------

    .then(() => {

        const arenaFrontal =
            [...primerPlano.children].map(
                (particula, indice) => {

                    return particula.animate(
                        [
                            {
                                opacity: 0,
                                transform:
                                    "translateX(-180px) rotate(0deg)"
                            },
                            {
                                opacity: .8,
                                transform:
                                    `translateX(${520 + indice * 28}px)
                                     rotate(${180 + indice * 12}deg)`
                            },
                            {
                                opacity: 0,
                                transform:
                                    `translateX(${1150 + indice * 25}px)
                                     rotate(${360 + indice * 18}deg)`
                            }
                        ],
                        {
                            duration:
                                1200 + indice * 45,
                            delay:
                                indice * 30,
                            easing: "ease-out",
                            fill: "forwards"
                        }
                    ).finished;
                }
            );

        return Promise.all(arenaFrontal);
    })

    // ----------------------------------------------------------
    // 9. GOLPE DE ARENA
    // ----------------------------------------------------------

    .then(() => {

        return rafagaFinal.animate(
            [
                { opacity: 0 },
                { opacity: .55 },
                { opacity: 0 }
            ],
            {
                duration: 700,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished;
    })

    // ----------------------------------------------------------
    // 10. DESAPARECE LA PRESENTACIÓN
    // ----------------------------------------------------------

    .then(() => {

        return presentacion.animate(
            [
                {
                    opacity: 1,
                    transform:
                        "translate(-50%,-50%) scale(1)"
                },
                {
                    opacity: .85,
                    transform:
                        "translate(-50%,-50%) scale(1.04)"
                },
                {
                    opacity: 0,
                    transform:
                        "translate(-50%,-50%) scale(1.14)"
                }
            ],
            {
                duration: 900,
                easing: "ease-in",
                fill: "forwards"
            }
        ).finished;
    })

    // ----------------------------------------------------------
    // 11. ESPERA FINAL
    // ----------------------------------------------------------

    .then(() => {

        return new Promise(resolve => {
            setTimeout(resolve, 700);
        });
    });
}
