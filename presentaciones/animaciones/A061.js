export function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A008
    VIENTO QUE DESCUBRE EL NÚMERO
    Inspirada en Juárez:
    anuncio + desierto + rodadoras + viento
    ============================================================
    */

    contenedor.innerHTML = `

        <div class="a008-contenedor">

            <!-- CIELO -->

            <div class="a008-cielo"></div>


            <!-- LUNA / SOL -->

            <div class="a008-sol"></div>


            <!-- ANUNCIO JUÁREZ -->

            <div class="a008-anuncio">

                <div class="a008-anuncio-marco">

                    <div class="a008-anuncio-texto">
                        JUÁREZ
                    </div>

                    <div class="a008-anuncio-sub">
                        CHIHUAHUA
                    </div>

                </div>

            </div>


            <!-- SUELO -->

            <div class="a008-suelo"></div>


            <!-- CACTUS -->

            <div class="a008-cactus a008-cactus-1">
                🌵
            </div>

            <div class="a008-cactus a008-cactus-2">
                🌵
            </div>


            <!-- RODADORAS -->

            <div class="a008-rodadora a008-rodadora-1">
                🌾
            </div>

            <div class="a008-rodadora a008-rodadora-2">
                🌾
            </div>

            <div class="a008-rodadora a008-rodadora-3">
                🌾
            </div>


            <!-- POLVO -->

            <div class="a008-polvo">

                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>

            </div>


            <!-- VIENTO -->

            <div class="a008-viento">

                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>

            </div>


            <!-- PRESENTACIÓN OCULTA -->

            <div class="a008-presentacion">

                <div class="a008-titulo">
                    JORNADA
                </div>

                <div class="a008-numero">
                    ${numeroJornada}
                </div>

                <div class="a008-subtitulo">
                    Liga MX
                </div>

            </div>


            <!-- ÚLTIMA RODADORA -->

            <div class="a008-rodadora-final">
                🌾
            </div>


            <!-- CAPA DE VIENTO FINAL -->

            <div class="a008-golpe-viento"></div>

        </div>

    `;


    // ----------------------------------------------------------
    // CSS
    // ----------------------------------------------------------

    const estilo =
        document.createElement("style");


    estilo.textContent = `

        .a008-contenedor {

            position: relative;

            width: 100%;
            height: 100%;

            overflow: hidden;

            font-family: Arial, sans-serif;

            pointer-events: none;

            box-sizing: border-box;

            background:
                linear-gradient(
                    to bottom,
                    #111827 0%,
                    #27364a 48%,
                    #80654a 100%
                );

        }


        /* =====================================================
           CIELO
        ===================================================== */

        .a008-cielo {

            position: absolute;

            inset: 0;

            background:
                radial-gradient(
                    ellipse at 50% 70%,
                    rgba(220,180,100,.18),
                    transparent 60%
                );

            opacity: .7;

        }


        /* =====================================================
           SOL
        ===================================================== */

        .a008-sol {

            position: absolute;

            width: 130px;
            height: 130px;

            right: 14%;
            top: 13%;

            border-radius: 50%;

            background:
                radial-gradient(
                    circle,
                    #fff4c4 0%,
                    #e7c878 35%,
                    rgba(220,170,80,.25) 65%,
                    transparent 72%
                );

            filter:
                blur(1px);

            opacity: .75;

        }


        /* =====================================================
           ANUNCIO
        ===================================================== */

        .a008-anuncio {

            position: absolute;

            left: 50%;
            top: 44%;

            transform:
                translate(-50%, -50%)
                scale(.2);

            opacity: 0;

            z-index: 5;

        }


        .a008-anuncio-marco {

            min-width: 520px;

            padding: 28px 55px;

            border: 8px solid #222;

            background:
                linear-gradient(
                    to bottom,
                    #f2e2ae,
                    #c5a96b
                );

            box-shadow:

                0 12px 30px
                rgba(0,0,0,.65),

                inset 0 0 0 4px
                rgba(255,255,255,.25);

            text-align: center;

            transform:
                rotate(-1deg);

        }


        .a008-anuncio-texto {

            font-size: 76px;

            font-weight: 900;

            letter-spacing: 10px;

            color: #20242a;

            text-shadow:
                2px 3px 0 #b09254;

        }


        .a008-anuncio-sub {

            margin-top: 8px;

            font-size: 24px;

            font-weight: bold;

            letter-spacing: 8px;

            color: #3a3428;

        }


        /* =====================================================
           SUELO
        ===================================================== */

        .a008-suelo {

            position: absolute;

            left: 0;
            right: 0;
            bottom: 0;

            height: 28%;

            background:

                linear-gradient(
                    to bottom,
                    rgba(120,88,57,.4),
                    rgba(75,50,35,.9)
                );

            border-top:
                2px solid
                rgba(220,190,140,.2);

        }


        /* =====================================================
           CACTUS
        ===================================================== */

        .a008-cactus {

            position: absolute;

            bottom: 17%;

            font-size: 105px;

            opacity: .8;

            filter:
                drop-shadow(
                    0 8px 10px
                    rgba(0,0,0,.5)
                );

            z-index: 3;

        }


        .a008-cactus-1 {

            left: 7%;

            transform:
                scale(.9);

        }


        .a008-cactus-2 {

            right: 8%;

            transform:
                scale(1.15);

        }


        /* =====================================================
           RODADORAS
        ===================================================== */

        .a008-rodadora,
        .a008-rodadora-final {

            position: absolute;

            font-size: 55px;

            opacity: 0;

            z-index: 8;

            filter:
                drop-shadow(
                    0 5px 7px
                    rgba(0,0,0,.5)
                );

        }


        .a008-rodadora-1 {

            left: -100px;
            bottom: 23%;

        }


        .a008-rodadora-2 {

            left: -150px;
            bottom: 15%;

            font-size: 70px;

        }


        .a008-rodadora-3 {

            right: -120px;
            bottom: 27%;

            font-size: 45px;

        }


        /* =====================================================
           POLVO
        ===================================================== */

        .a008-polvo {

            position: absolute;

            left: 50%;
            bottom: 18%;

            width: 750px;
            height: 130px;

            transform:
                translateX(-50%);

            opacity: 0;

            z-index: 7;

        }


        .a008-polvo span {

            position: absolute;

            width: 18px;
            height: 18px;

            border-radius: 50%;

            background:
                rgba(220,200,165,.45);

            filter:
                blur(3px);

        }


        .a008-polvo span:nth-child(1) {
            left: 5%;
            top: 55%;
        }

        .a008-polvo span:nth-child(2) {
            left: 18%;
            top: 25%;
        }

        .a008-polvo span:nth-child(3) {
            left: 31%;
            top: 65%;
        }

        .a008-polvo span:nth-child(4) {
            left: 44%;
            top: 35%;
        }

        .a008-polvo span:nth-child(5) {
            left: 57%;
            top: 70%;
        }

        .a008-polvo span:nth-child(6) {
            left: 69%;
            top: 20%;
        }

        .a008-polvo span:nth-child(7) {
            left: 82%;
            top: 55%;
        }

        .a008-polvo span:nth-child(8) {
            left: 94%;
            top: 30%;
        }


        /* =====================================================
           VIENTO
        ===================================================== */

        .a008-viento {

            position: absolute;

            left: 0;
            right: 0;

            top: 58%;

            height: 150px;

            z-index: 9;

        }


        .a008-viento span {

            position: absolute;

            left: -400px;

            width: 330px;
            height: 4px;

            border-radius: 50%;

            background:
                rgba(235,225,205,.55);

            box-shadow:
                0 0 10px
                rgba(220,210,190,.25);

            opacity: 0;

        }


        .a008-viento span:nth-child(1) {
            top: 10px;
        }

        .a008-viento span:nth-child(2) {
            top: 42px;
        }

        .a008-viento span:nth-child(3) {
            top: 74px;
        }

        .a008-viento span:nth-child(4) {
            top: 106px;
        }

        .a008-viento span:nth-child(5) {
            top: 138px;
        }


        /* =====================================================
           PRESENTACIÓN
        ===================================================== */

        .a008-presentacion {

            position: absolute;

            left: 50%;
            top: 47%;

            width: 100%;

            display: flex;

            flex-direction: column;

            align-items: center;

            justify-content: center;

            text-align: center;

            opacity: 0;

            transform:
                translate(-50%, -50%)
                scale(.65);

            z-index: 6;

            color: #ffffff;

            text-shadow:

                0 0 10px
                rgba(255,255,255,.9),

                0 0 25px
                rgba(220,190,120,.7),

                0 0 50px
                rgba(170,120,60,.45);

        }


        .a008-titulo {

            font-size: 40px;

            font-weight: bold;

            letter-spacing: 9px;

            margin-bottom: 15px;

        }


        .a008-numero {

            font-size: 300px;

            font-weight: 900;

            line-height: .85;

        }


        .a008-subtitulo {

            margin-top: 20px;

            font-size: 28px;

            color: #ffd54f;

            text-shadow:
                0 0 8px
                rgba(255,213,79,.8);

        }


        /* =====================================================
           RODADORA FINAL
        ===================================================== */

        .a008-rodadora-final {

            left: -120px;

            bottom: 30%;

            font-size: 65px;

        }


        /* =====================================================
           GOLPE FINAL DE VIENTO
        ===================================================== */

        .a008-golpe-viento {

            position: absolute;

            inset: 0;

            background:
                rgba(235,225,205,.18);

            opacity: 0;

            z-index: 15;

        }

    `;


    contenedor.appendChild(estilo);


    // ----------------------------------------------------------
    // ELEMENTOS
    // ----------------------------------------------------------

    const anuncio =
        contenedor.querySelector(
            ".a008-anuncio"
        );


    const rodadora1 =
        contenedor.querySelector(
            ".a008-rodadora-1"
        );


    const rodadora2 =
        contenedor.querySelector(
            ".a008-rodadora-2"
        );


    const rodadora3 =
        contenedor.querySelector(
            ".a008-rodadora-3"
        );


    const polvo =
        contenedor.querySelector(
            ".a008-polvo"
        );


    const viento =
        contenedor.querySelector(
            ".a008-viento"
        );


    const presentacion =
        contenedor.querySelector(
            ".a008-presentacion"
        );


    const rodadoraFinal =
        contenedor.querySelector(
            ".a008-rodadora-final"
        );


    const golpeViento =
        contenedor.querySelector(
            ".a008-golpe-viento"
        );


    // ----------------------------------------------------------
    // 1. APARECE EL ANUNCIO
    // ----------------------------------------------------------

    return anuncio.animate(

        [

            {
                opacity: 0,

                transform:
                    "translate(-50%, -50%) scale(.2)"
            },

            {
                opacity: 1,

                transform:
                    "translate(-50%, -50%) scale(1.05)"
            },

            {
                opacity: 1,

                transform:
                    "translate(-50%, -50%) scale(1)"
            }

        ],

        {

            duration: 1200,

            easing:
                "cubic-bezier(.2,.9,.2,1)",

            fill: "forwards"

        }

    ).finished.then(() => {


        // ------------------------------------------------------
        // 2. PRIMERA RODADORA
        // ------------------------------------------------------

        return rodadora1.animate(

            [

                {
                    opacity: 0,

                    transform:
                        "translateX(0) rotate(0deg)"
                },

                {
                    opacity: 1,

                    transform:
                        "translateX(500px) rotate(360deg)"
                },

                {
                    opacity: .8,

                    transform:
                        "translateX(1100px) rotate(720deg)"
                }

            ],

            {

                duration: 2200,

                easing: "linear",

                fill: "forwards"

            }

        ).finished;

    }).then(() => {


        // ------------------------------------------------------
        // 3. COMIENZA EL VIENTO
        // ------------------------------------------------------

        const vientoAnimacion =
            viento.animate(

                [

                    {
                        transform:
                            "translateX(0)"
                    },

                    {
                        transform:
                            "translateX(500px)"
                    }

                ],

                {

                    duration: 1500,

                    easing:
                        "ease-in",

                    fill: "forwards"

                }

            );


        const entradaViento =
            [...viento.children].map(
                (linea, indice) => {

                    return linea.animate(

                        [

                            {
                                opacity: 0,
                                transform:
                                    "translateX(0)"
                            },

                            {
                                opacity: .8,
                                transform:
                                    "translateX(900px)"
                            }

                        ],

                        {

                            duration:
                                1000 + indice * 120,

                            easing:
                                "ease-out",

                            fill: "forwards"

                        }

                    ).finished;

                }
            );


        return Promise.all([

            vientoAnimacion.finished,

            ...entradaViento

        ]);

    }).then(() => {


        // ------------------------------------------------------
        // 4. SEGUNDA RODADORA
        // ------------------------------------------------------

        const rodadora =
            rodadora2.animate(

                [

                    {
                        opacity: 0,

                        transform:
                            "translateX(0) rotate(0deg)"
                    },

                    {
                        opacity: 1,

                        transform:
                            "translateX(650px) rotate(540deg)"
                    },

                    {
                        opacity: .8,

                        transform:
                            "translateX(1200px) rotate(1000deg)"
                    }

                ],

                {

                    duration: 2100,

                    easing:
                        "linear",

                    fill: "forwards"

                }

            );


        // ------------------------------------------------------
        // 5. POLVO
        // ------------------------------------------------------

        const polvoAnimacion =
            polvo.animate(

                [

                    {
                        opacity: 0,

                        transform:
                            "translateX(-50%) scale(.3)"
                    },

                    {
                        opacity: .8,

                        transform:
                            "translateX(-50%) scale(1)"
                    },

                    {
                        opacity: .45,

                        transform:
                            "translateX(-50%) scale(1.3)"
                    }

                ],

                {

                    duration: 1700,

                    easing:
                        "ease-out",

                    fill: "forwards"

                }

            );


        return Promise.all([

            rodadora.finished,

            polvoAnimacion.finished

        ]);

    }).then(() => {


        // ------------------------------------------------------
        // 6. EL VIENTO LEVANTA EL ANUNCIO
        // ------------------------------------------------------

        return anuncio.animate(

            [

                {
                    opacity: 1,

                    transform:
                        "translate(-50%, -50%) rotate(-1deg)"
                },

                {
                    opacity: 1,

                    transform:
                        "translate(-45%, -52%) rotate(3deg)"
                },

                {
                    opacity: .7,

                    transform:
                        "translate(20%, -80%) rotate(12deg)"
                },

                {
                    opacity: 0,

                    transform:
                        "translate(80%, -130%) rotate(22deg)"
                }

            ],

            {

                duration: 1500,

                easing:
                    "cubic-bezier(.2,.8,.2,1)",

                fill: "forwards"

            }

        ).finished;

    }).then(() => {


        // ------------------------------------------------------
        // 7. EL VIENTO DESCUBRE LA JORNADA
        // ------------------------------------------------------

        return presentacion.animate(

            [

                {
                    opacity: 0,

                    transform:
                        "translate(-50%, -50%) scale(.5)"
                },

                {
                    opacity: .25,

                    transform:
                        "translate(-50%, -50%) scale(.75)"
                },

                {
                    opacity: 1,

                    transform:
                        "translate(-50%, -50%) scale(1.08)"
                },

                {
                    opacity: 1,

                    transform:
                        "translate(-50%, -50%) scale(1)"
                }

            ],

            {

                duration: 1200,

                easing:
                    "cubic-bezier(.2,.9,.2,1)",

                fill: "forwards"

            }

        ).finished;

    }).then(() => {


        // ------------------------------------------------------
        // 8. TERCERA RODADORA
        // ------------------------------------------------------

        const rodadora =
            rodadora3.animate(

                [

                    {
                        opacity: 0,

                        transform:
                            "translateX(0) rotate(0deg)"
                    },

                    {
                        opacity: 1,

                        transform:
                            "translateX(-500px) rotate(-400deg)"
                    },

                    {
                        opacity: .8,

                        transform:
                            "translateX(-1200px) rotate(-900deg)"
                    }

                ],

                {

                    duration: 1900,

                    easing:
                        "linear",

                    fill: "forwards"

                }

            );


        // ------------------------------------------------------
        // 9. RODADORA PASA FRENTE A LA JORNADA
        // ------------------------------------------------------

        const final =
            rodadoraFinal.animate(

                [

                    {
                        opacity: 0,

                        transform:
                            "translateX(0) rotate(0deg)"
                    },

                    {
                        opacity: 1,

                        transform:
                            "translateX(480px) rotate(420deg)"
                    },

                    {
                        opacity: 1,

                        transform:
                            "translateX(850px) rotate(800deg)"
                    },

                    {
                        opacity: 0,

                        transform:
                            "translateX(1200px) rotate(1100deg)"
                    }

                ],

                {

                    duration: 1800,

                    easing:
                        "linear",

                    fill: "forwards"

                }

            );


        return Promise.all([

            rodadora.finished,

            final.finished

        ]);

    }).then(() => {


        // ------------------------------------------------------
        // 10. ÚLTIMA RÁFAGA
        // ------------------------------------------------------

        return golpeViento.animate(

            [

                {
                    opacity: 0
                },

                {
                    opacity: .45
                },

                {
                    opacity: 0
                }

            ],

            {

                duration: 650,

                easing:
                    "ease-out",

                fill: "forwards"

            }

        ).finished;

    }).then(() => {


        // ------------------------------------------------------
        // 11. DESAPARECE LA PRESENTACIÓN
        // ------------------------------------------------------

        return presentacion.animate(

            [

                {
                    opacity: 1,

                    transform:
                        "translate(-50%, -50%) scale(1)"
                },

                {
                    opacity: .7,

                    transform:
                        "translate(-50%, -50%) scale(1.05)"
                },

                {
                    opacity: 0,

                    transform:
                        "translate(-50%, -50%) scale(1.15)"
                }

            ],

            {

                duration: 900,

                easing:
                    "ease-in",

                fill: "forwards"

            }

        ).finished;

    }).then(() => {


        // ------------------------------------------------------
        // 12. ESPERA FINAL
        // ------------------------------------------------------

        return new Promise(resolve => {

            setTimeout(
                resolve,
                700
            );

        });

    });

}