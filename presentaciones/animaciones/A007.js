export function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A007
    TORNADO
    Remolino central + partículas + presentación
    ============================================================
    */

    contenedor.innerHTML = `

        <div class="a007-contenedor">

            <div class="a007-tornado">

                <div class="a007-anillo a007-anillo-1"></div>
                <div class="a007-anillo a007-anillo-2"></div>
                <div class="a007-anillo a007-anillo-3"></div>

                <div class="a007-nucleo"></div>

            </div>


            <div class="a007-particulas">

                <span>•</span>
                <span>•</span>
                <span>•</span>
                <span>•</span>
                <span>•</span>
                <span>•</span>
                <span>•</span>
                <span>•</span>
                <span>•</span>
                <span>•</span>

            </div>


            <div class="a007-contenido">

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

            display: flex;

            justify-content: center;
            align-items: center;

            font-family: Arial, sans-serif;

            color: #ffffff;

            pointer-events: none;

            box-sizing: border-box;

        }


        /* =====================================================
           TORNADO
        ===================================================== */

        .a007-tornado {

            position: absolute;

            left: 50%;
            top: 50%;

            width: 520px;
            height: 520px;

            transform:
                translate(-50%, -50%)
                scale(.15);

            opacity: 0;

            z-index: 3;

        }


        .a007-anillo {

            position: absolute;

            left: 50%;
            top: 50%;

            border-radius: 50%;

            transform:
                translate(-50%, -50%);

            border-style: solid;

            border-color:
                rgba(210,225,255,.55)
                transparent
                rgba(120,150,210,.25)
                transparent;

            filter:
                blur(2px);

        }


        .a007-anillo-1 {

            width: 180px;
            height: 420px;

            border-width: 18px;

        }


        .a007-anillo-2 {

            width: 300px;
            height: 340px;

            border-width: 14px;

            opacity: .75;

        }


        .a007-anillo-3 {

            width: 430px;
            height: 250px;

            border-width: 10px;

            opacity: .45;

        }


        .a007-nucleo {

            position: absolute;

            left: 50%;
            top: 50%;

            width: 70px;
            height: 70px;

            margin-left: -35px;
            margin-top: -35px;

            border-radius: 50%;

            background:

                radial-gradient(
                    circle,
                    #ffffff 0%,
                    rgba(180,210,255,.8) 25%,
                    rgba(70,100,160,.35) 55%,
                    transparent 75%
                );

            box-shadow:

                0 0 20px #ffffff,

                0 0 50px
                rgba(140,190,255,.8),

                0 0 100px
                rgba(70,120,220,.6);

        }


        /* =====================================================
           PARTÍCULAS
        ===================================================== */

        .a007-particulas {

            position: absolute;

            left: 50%;
            top: 50%;

            width: 520px;
            height: 520px;

            transform:
                translate(-50%, -50%)
                scale(.2);

            opacity: 0;

            z-index: 4;

        }


        .a007-particulas span {

            position: absolute;

            left: 50%;
            top: 50%;

            color: #ffffff;

            font-size: 24px;

            text-shadow:

                0 0 8px #ffffff,

                0 0 18px
                rgba(130,180,255,.9);

        }


        .a007-particulas span:nth-child(1) {
            transform:
                translate(-220px,-30px);
        }

        .a007-particulas span:nth-child(2) {
            transform:
                translate(190px,-80px);
        }

        .a007-particulas span:nth-child(3) {
            transform:
                translate(-150px,120px);
        }

        .a007-particulas span:nth-child(4) {
            transform:
                translate(150px,140px);
        }

        .a007-particulas span:nth-child(5) {
            transform:
                translate(-70px,-210px);
        }

        .a007-particulas span:nth-child(6) {
            transform:
                translate(80px,210px);
        }

        .a007-particulas span:nth-child(7) {
            transform:
                translate(-230px,70px);
        }

        .a007-particulas span:nth-child(8) {
            transform:
                translate(230px,20px);
        }

        .a007-particulas span:nth-child(9) {
            transform:
                translate(-30px,230px);
        }

        .a007-particulas span:nth-child(10) {
            transform:
                translate(30px,-230px);
        }


        /* =====================================================
           PRESENTACIÓN
        ===================================================== */

        .a007-contenido {

            position: absolute;

            left: 50%;
            top: 50%;

            width: 100%;

            display: flex;

            flex-direction: column;

            justify-content: center;
            align-items: center;

            text-align: center;

            opacity: 0;

            transform:
                translate(-50%, -50%)
                scale(.25);

            z-index: 10;

        }


        .a007-titulo {

            font-size: 40px;

            font-weight: bold;

            letter-spacing: 9px;

            margin-bottom: 20px;

            text-shadow:

                0 0 8px
                rgba(255,255,255,.8),

                0 0 20px
                rgba(180,210,255,.7),

                0 0 40px
                rgba(100,150,255,.45);

        }


        .a007-numero {

            font-size: 300px;

            font-weight: 900;

            line-height: 1;

            color: #ffffff;

            text-shadow:

                0 0 12px #ffffff,

                0 0 30px
                rgba(200,225,255,.9),

                0 0 60px
                rgba(100,160,255,.7),

                0 0 100px
                rgba(70,120,220,.5);

        }


        .a007-subtitulo {

            margin-top: 20px;

            font-size: 28px;

            color: #ffd54f;

            text-shadow:

                0 0 8px
                rgba(255,213,79,.8);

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


    const anillo1 =
        contenedor.querySelector(
            ".a007-anillo-1"
        );


    const anillo2 =
        contenedor.querySelector(
            ".a007-anillo-2"
        );


    const anillo3 =
        contenedor.querySelector(
            ".a007-anillo-3"
        );


    const particulas =
        contenedor.querySelector(
            ".a007-particulas"
        );


    const contenido =
        contenedor.querySelector(
            ".a007-contenido"
        );


    // ----------------------------------------------------------
    // 1. EL TORNADO APARECE
    // ----------------------------------------------------------

    const entrada =
        tornado.animate(

            [

                {
                    opacity: 0,

                    transform:
                        "translate(-50%, -50%) scale(.15)"
                },

                {
                    opacity: .7,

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

                duration: 1500,

                easing:
                    "cubic-bezier(.2,.8,.2,1)",

                fill: "forwards"

            }

        );


    // ----------------------------------------------------------
    // 2. GIRO DEL TORNADO
    // ----------------------------------------------------------

    const giro1 =
        anillo1.animate(

            [

                {
                    transform:
                        "translate(-50%, -50%) rotate(0deg)"
                },

                {
                    transform:
                        "translate(-50%, -50%) rotate(360deg)"
                },

                {
                    transform:
                        "translate(-50%, -50%) rotate(720deg)"
                }

            ],

            {

                duration: 2600,

                easing: "linear",

                fill: "forwards"

            }

        );


    const giro2 =
        anillo2.animate(

            [

                {
                    transform:
                        "translate(-50%, -50%) rotate(360deg)"
                },

                {
                    transform:
                        "translate(-50%, -50%) rotate(0deg)"
                },

                {
                    transform:
                        "translate(-50%, -50%) rotate(-360deg)"
                }

            ],

            {

                duration: 2200,

                easing: "linear",

                fill: "forwards"

            }

        );


    const giro3 =
        anillo3.animate(

            [

                {
                    transform:
                        "translate(-50%, -50%) rotate(0deg)"
                },

                {
                    transform:
                        "translate(-50%, -50%) rotate(-360deg)"
                },

                {
                    transform:
                        "translate(-50%, -50%) rotate(-720deg)"
                }

            ],

            {

                duration: 3000,

                easing: "linear",

                fill: "forwards"

            }

        );


    return entrada.finished.then(() => {


        // ------------------------------------------------------
        // 3. PARTICULAS ENTRAN AL REMOLINO
        // ------------------------------------------------------

        const entradaParticulas =
            particulas.animate(

                [

                    {
                        opacity: 0,

                        transform:
                            "translate(-50%, -50%) scale(.2)"
                    },

                    {
                        opacity: 1,

                        transform:
                            "translate(-50%, -50%) scale(1)"
                    }

                ],

                {

                    duration: 1000,

                    easing:
                        "ease-out",

                    fill: "forwards"

                }

            );


        const giroParticulas =
            particulas.animate(

                [

                    {
                        transform:
                            "translate(-50%, -50%) rotate(0deg) scale(1)"
                    },

                    {
                        transform:
                            "translate(-50%, -50%) rotate(360deg) scale(1.08)"
                    },

                    {
                        transform:
                            "translate(-50%, -50%) rotate(720deg) scale(1)"
                    }

                ],

                {

                    duration: 3000,

                    easing: "linear",

                    fill: "forwards"

                }

            );


        return Promise.all([

            entradaParticulas.finished,

            giroParticulas.finished,

            giro1.finished,
            giro2.finished,
            giro3.finished

        ]);

    }).then(() => {


        // ------------------------------------------------------
        // 4. JORNADA APARECE EN EL CENTRO
        // ------------------------------------------------------

        return contenido.animate(

            [

                {
                    opacity: 0,

                    transform:
                        "translate(-50%, -50%) scale(.2)"
                },

                {
                    opacity: 1,

                    transform:
                        "translate(-50%, -50%) scale(1.12)"
                },

                {
                    opacity: 1,

                    transform:
                        "translate(-50%, -50%) scale(1)"
                }

            ],

            {

                duration: 1000,

                easing:
                    "cubic-bezier(.2,.9,.2,1)",

                fill: "forwards"

            }

        ).finished;

    }).then(() => {


        // ------------------------------------------------------
        // 5. EL TORNADO SE INTENSIFICA
        // ------------------------------------------------------

        return tornado.animate(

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

                duration: 1000,

                easing:
                    "ease-in-out",

                fill: "forwards"

            }

        ).finished;

    }).then(() => {


        // ------------------------------------------------------
        // 6. DESAPARECE TODO HACIA EL CENTRO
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
                        opacity: .7,

                        transform:
                            "translate(-50%, -50%) scale(.65)"
                    },

                    {
                        opacity: 0,

                        transform:
                            "translate(-50%, -50%) scale(.05)"
                    }

                ],

                {

                    duration: 1000,

                    easing:
                        "ease-in",

                    fill: "forwards"

                }

            );


        const salidaParticulas =
            particulas.animate(

                [

                    {
                        opacity: 1,

                        transform:
                            "translate(-50%, -50%) scale(1)"
                    },

                    {
                        opacity: 0,

                        transform:
                            "translate(-50%, -50%) scale(.1)"
                    }

                ],

                {

                    duration: 900,

                    easing:
                        "ease-in",

                    fill: "forwards"

                }

            );


        const salidaContenido =
            contenido.animate(

                [

                    {
                        opacity: 1,

                        transform:
                            "translate(-50%, -50%) scale(1)"
                    },

                    {
                        opacity: 0,

                        transform:
                            "translate(-50%, -50%) scale(.15)"
                    }

                ],

                {

                    duration: 800,

                    easing:
                        "ease-in",

                    fill: "forwards"

                }

            );


        return Promise.all([

            salidaTornado.finished,

            salidaParticulas.finished,

            salidaContenido.finished

        ]);

    }).then(() => {


        // ------------------------------------------------------
        // 7. ESPERA FINAL
        // ------------------------------------------------------

        return new Promise(resolve => {

            setTimeout(
                resolve,
                1000
            );

        });

    });

}