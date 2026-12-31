export function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A007
    TORNADO
    Vista lateral + entrada + atrapada + expulsión
    ============================================================
    */

    contenedor.innerHTML = `

        <div class="a007-contenedor">

            <!-- TORNADO -->

            <div class="a007-tornado">

                <div class="a007-embudo"></div>

                <div class="a007-remolino a007-remolino-1"></div>
                <div class="a007-remolino a007-remolino-2"></div>
                <div class="a007-remolino a007-remolino-3"></div>

                <div class="a007-polvo">

                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>

                </div>

            </div>


            <!-- PRESENTACIÓN -->

            <div class="a007-presentacion">

                <div class="a007-titulo">
                    JORNADA
                </div>

                <div class="a007-numero">
                    ${numeroJornada}
                </div>

                <div class="a007-subtitulo">
                    Liga MX
                </div>

            </div>


            <!-- DESTELLO FINAL -->

            <div class="a007-destello"></div>

        </div>

    `;


    // ----------------------------------------------------------
    // CSS
    // ----------------------------------------------------------

    const estilo =
        document.createElement("style");


    estilo.textContent = `

        .a007-contenedor {

            position: relative;

            width: 100%;
            height: 100%;

            overflow: hidden;

            font-family: Arial, sans-serif;

            pointer-events: none;

            box-sizing: border-box;

        }


        /* =====================================================
           TORNADO
        ===================================================== */

        .a007-tornado {

            position: absolute;

            left: 48%;
            top: 50%;

            width: 560px;
            height: 600px;

            transform:
                translate(-50%, -50%)
                scale(.15);

            opacity: 0;

            z-index: 3;

        }


        /* =====================================================
           EMBUDO PRINCIPAL
        ===================================================== */

        .a007-embudo {

            position: absolute;

            left: 50%;
            top: 0;

            width: 500px;
            height: 580px;

            transform:
                translateX(-50%);

            clip-path:
                polygon(
                    20% 0%,
                    80% 0%,
                    63% 28%,
                    56% 52%,
                    50% 100%,
                    44% 52%,
                    37% 28%
                );

            background:

                radial-gradient(
                    ellipse at center,
                    rgba(210,225,245,.35) 0%,
                    rgba(110,135,165,.28) 28%,
                    rgba(50,65,85,.38) 55%,
                    rgba(15,20,30,.15) 75%,
                    transparent 100%
                );

            filter:
                blur(3px)
                drop-shadow(
                    0 0 25px
                    rgba(160,190,220,.3)
                );

        }


        /* =====================================================
           REMOLINOS
        ===================================================== */

        .a007-remolino {

            position: absolute;

            left: 50%;

            border-radius: 50%;

            border-style: solid;

            border-color:
                rgba(220,235,250,.65)
                transparent
                rgba(100,125,155,.45)
                transparent;

            filter:
                blur(2px);

        }


        .a007-remolino-1 {

            top: 90px;

            width: 440px;
            height: 110px;

            transform:
                translateX(-50%);

            border-width: 15px;

        }


        .a007-remolino-2 {

            top: 230px;

            width: 340px;
            height: 90px;

            transform:
                translateX(-50%);

            border-width: 12px;

            opacity: .8;

        }


        .a007-remolino-3 {

            top: 370px;

            width: 210px;
            height: 70px;

            transform:
                translateX(-50%);

            border-width: 9px;

            opacity: .65;

        }


        /* =====================================================
           POLVO
        ===================================================== */

        .a007-polvo {

            position: absolute;

            left: 50%;
            bottom: 15px;

            width: 500px;
            height: 120px;

            transform:
                translateX(-50%);

            z-index: 4;

        }


        .a007-polvo span {

            position: absolute;

            left: 50%;
            top: 50%;

            width: 14px;
            height: 14px;

            border-radius: 50%;

            background:
                rgba(210,215,220,.7);

            box-shadow:
                0 0 12px
                rgba(210,220,230,.45);

        }


        .a007-polvo span:nth-child(1) {
            transform:
                translate(-210px,20px);
        }


        .a007-polvo span:nth-child(2) {
            transform:
                translate(-120px,-10px);
        }


        .a007-polvo span:nth-child(3) {
            transform:
                translate(-40px,30px);
        }


        .a007-polvo span:nth-child(4) {
            transform:
                translate(60px,20px);
        }


        .a007-polvo span:nth-child(5) {
            transform:
                translate(140px,-5px);
        }


        .a007-polvo span:nth-child(6) {
            transform:
                translate(210px,25px);
        }


        /* =====================================================
           PRESENTACIÓN
        ===================================================== */

        .a007-presentacion {

            position: absolute;

            left: 12%;
            top: 48%;

            width: 360px;

            display: flex;

            flex-direction: column;

            align-items: center;

            justify-content: center;

            text-align: center;

            opacity: 0;

            transform:
                translate(-50%, -50%)
                scale(.55)
                rotate(-4deg);

            z-index: 10;

            color: #ffffff;

            text-shadow:

                0 0 10px
                rgba(255,255,255,.9),

                0 0 25px
                rgba(150,190,255,.75),

                0 0 50px
                rgba(80,130,220,.5);

        }


        .a007-titulo {

            font-size: 40px;

            font-weight: bold;

            letter-spacing: 9px;

            margin-bottom: 15px;

        }


        .a007-numero {

            font-size: 300px;

            font-weight: 900;

            line-height: .85;

        }


        .a007-subtitulo {

            margin-top: 20px;

            font-size: 28px;

            color: #ffd54f;

            text-shadow:

                0 0 8px
                rgba(255,213,79,.8);

        }


        /* =====================================================
           DESTELLO
        ===================================================== */

        .a007-destello {

            position: absolute;

            inset: 0;

            background:
                #ffffff;

            opacity: 0;

            z-index: 20;

        }

    `;


    contenedor.appendChild(estilo);


    // ----------------------------------------------------------
    // ELEMENTOS
    // ----------------------------------------------------------

    const tornado =
        contenedor.querySelector(
            ".a007-tornado"
        );


    const presentacion =
        contenedor.querySelector(
            ".a007-presentacion"
        );


    const remolino1 =
        contenedor.querySelector(
            ".a007-remolino-1"
        );


    const remolino2 =
        contenedor.querySelector(
            ".a007-remolino-2"
        );


    const remolino3 =
        contenedor.querySelector(
            ".a007-remolino-3"
        );


    const polvo =
        contenedor.querySelector(
            ".a007-polvo"
        );


    const destello =
        contenedor.querySelector(
            ".a007-destello"
        );


    // ----------------------------------------------------------
    // 1. TORNADO APARECE
    // ----------------------------------------------------------

    const entradaTornado =
        tornado.animate(

            [

                {
                    opacity: 0,

                    transform:
                        "translate(-50%, -50%) scale(.15)"
                },

                {
                    opacity: .65,

                    transform:
                        "translate(-50%, -50%) scale(.7)"
                },

                {
                    opacity: 1,

                    transform:
                        "translate(-50%, -50%) scale(1)"
                }

            ],

            {

                duration: 1400,

                easing:
                    "cubic-bezier(.2,.8,.2,1)",

                fill: "forwards"

            }

        );


    // ----------------------------------------------------------
    // 2. REMOLINOS GIRAN
    // ----------------------------------------------------------

    const giro1 =
        remolino1.animate(

            [

                {
                    transform:
                        "translateX(-50%) rotate(0deg)"
                },

                {
                    transform:
                        "translateX(-50%) rotate(180deg)"
                },

                {
                    transform:
                        "translateX(-50%) rotate(360deg)"
                }

            ],

            {

                duration: 1800,

                easing: "linear",

                fill: "forwards"

            }

        );


    const giro2 =
        remolino2.animate(

            [

                {
                    transform:
                        "translateX(-50%) rotate(360deg)"
                },

                {
                    transform:
                        "translateX(-50%) rotate(180deg)"
                },

                {
                    transform:
                        "translateX(-50%) rotate(0deg)"
                }

            ],

            {

                duration: 1500,

                easing: "linear",

                fill: "forwards"

            }

        );


    const giro3 =
        remolino3.animate(

            [

                {
                    transform:
                        "translateX(-50%) rotate(0deg)"
                },

                {
                    transform:
                        "translateX(-50%) rotate(-360deg)"
                }

            ],

            {

                duration: 1300,

                easing: "linear",

                fill: "forwards"

            }

        );


    return entradaTornado.finished.then(() => {


        // ------------------------------------------------------
        // 3. POLVO COMIENZA A GIRAR
        // ------------------------------------------------------

        const polvoAnimacion =
            polvo.animate(

                [

                    {
                        opacity: 0,

                        transform:
                            "translateX(-50%) scale(.4)"
                    },

                    {
                        opacity: 1,

                        transform:
                            "translateX(-50%) scale(1)"
                    },

                    {
                        opacity: .8,

                        transform:
                            "translateX(-50%) scale(1.1)"
                    }

                ],

                {

                    duration: 1000,

                    easing:
                        "ease-out",

                    fill: "forwards"

                }

            );


        return Promise.all([

            polvoAnimacion.finished,

            giro1.finished,

            giro2.finished,

            giro3.finished

        ]);

    }).then(() => {


        // ------------------------------------------------------
        // 4. JORNADA ENTRA DESDE LA IZQUIERDA
        // ------------------------------------------------------

        return presentacion.animate(

            [

                {

                    opacity: 0,

                    transform:
                        "translate(-420px, -50%) scale(.55) rotate(-10deg)"

                },

                {

                    opacity: 1,

                    transform:
                        "translate(-50%, -50%) scale(1.05) rotate(3deg)"

                },

                {

                    opacity: 1,

                    transform:
                        "translate(-50%, -50%) scale(1) rotate(-2deg)"

                }

            ],

            {

                duration: 1500,

                easing:
                    "cubic-bezier(.2,.9,.2,1)",

                fill: "forwards"

            }

        ).finished;

    }).then(() => {


        // ------------------------------------------------------
        // 5. JORNADA QUEDA ATRAPADA
        // ------------------------------------------------------

        const atrapada =
            presentacion.animate(

                [

                    {

                        transform:
                            "translate(-50%, -50%) scale(1) rotate(-2deg)"

                    },

                    {

                        transform:
                            "translate(-50%, -50%) scale(.92) rotate(5deg)"

                    },

                    {

                        transform:
                            "translate(-50%, -50%) scale(1.05) rotate(-6deg)"

                    },

                    {

                        transform:
                            "translate(-50%, -50%) scale(.96) rotate(5deg)"

                    },

                    {

                        transform:
                            "translate(-50%, -50%) scale(1) rotate(-2deg)"

                    }

                ],

                {

                    duration: 1800,

                    easing:
                        "ease-in-out",

                    fill: "forwards"

                }

            );


        const intensificar =
            tornado.animate(

                [

                    {

                        transform:
                            "translate(-50%, -50%) scale(1)"

                    },

                    {

                        transform:
                            "translate(-50%, -50%) scale(1.12)"

                    },

                    {

                        transform:
                            "translate(-50%, -50%) scale(1)"

                    }

                ],

                {

                    duration: 1800,

                    easing:
                        "ease-in-out",

                    fill: "forwards"

                }

            );


        return Promise.all([

            atrapada.finished,

            intensificar.finished

        ]);

    }).then(() => {


        // ------------------------------------------------------
        // 6. EXPULSIÓN HACIA ARRIBA-DERECHA
        // ------------------------------------------------------

        return presentacion.animate(

            [

                {

                    opacity: 1,

                    transform:
                        "translate(-50%, -50%) scale(1) rotate(-2deg)"

                },

                {

                    opacity: 1,

                    transform:
                        "translate(120px, -180px) scale(.85) rotate(15deg)"

                },

                {

                    opacity: 1,

                    transform:
                        "translate(420px, -420px) scale(.65) rotate(35deg)"

                },

                {

                    opacity: .7,

                    transform:
                        "translate(700px, -650px) scale(.4) rotate(55deg)"

                },

                {

                    opacity: 0,

                    transform:
                        "translate(1000px, -850px) scale(.15) rotate(75deg)"

                }

            ],

            {

                duration: 1500,

                easing:
                    "cubic-bezier(.15,.8,.25,1)",

                fill: "forwards"

            }

        ).finished;

    }).then(() => {


        // ------------------------------------------------------
        // 7. TORNADO SE DESARMA
        // ------------------------------------------------------

        const salidaTornado =
            tornado.animate(

                [

                    {

                        opacity: 1,

                        transform:
                            "translate(-50%, -50%) scale(1)"

                    },

                    {

                        opacity: .65,

                        transform:
                            "translate(-50%, -50%) scale(.8)"

                    },

                    {

                        opacity: 0,

                        transform:
                            "translate(-50%, -50%) scale(.35)"

                    }

                ],

                {

                    duration: 1200,

                    easing:
                        "ease-in",

                    fill: "forwards"

                }

            );


        const salidaPolvo =
            polvo.animate(

                [

                    {
                        opacity: .8,

                        transform:
                            "translateX(-50%) scale(1)"
                    },

                    {
                        opacity: 0,

                        transform:
                            "translateX(-50%) scale(1.5)"
                    }

                ],

                {

                    duration: 1000,

                    easing:
                        "ease-out",

                    fill: "forwards"

                }

            );


        return Promise.all([

            salidaTornado.finished,

            salidaPolvo.finished

        ]);

    }).then(() => {


        // ------------------------------------------------------
        // 8. DESTELLO FINAL
        // ------------------------------------------------------

        return destello.animate(

            [

                {
                    opacity: 0
                },

                {
                    opacity: .5
                },

                {
                    opacity: 0
                }

            ],

            {

                duration: 450,

                easing:
                    "ease-out",

                fill: "forwards"

            }

        ).finished;

    }).then(() => {


        // ------------------------------------------------------
        // 9. ESPERA FINAL
        // ------------------------------------------------------

        return new Promise(resolve => {

            setTimeout(
                resolve,
                700
            );

        });

    });

}