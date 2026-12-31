export function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A006
    TORMENTA ELÉCTRICA
    Nubes + ambiente + destellos + gran iluminación central
    ============================================================
    */


    // ----------------------------------------------------------
    // HTML
    // ----------------------------------------------------------

    contenedor.innerHTML = `

        <div class="a006-contenedor">

            <div class="a006-cielo">

                <div class="a006-nube a006-nube-1"></div>
                <div class="a006-nube a006-nube-2"></div>
                <div class="a006-nube a006-nube-3"></div>
                <div class="a006-nube a006-nube-4"></div>

            </div>


            <div class="a006-destello a006-destello-1"></div>

            <div class="a006-destello a006-destello-2"></div>

            <div class="a006-destello a006-destello-3"></div>


            <div class="a006-energia">

                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>

            </div>


            <div class="a006-contenido">

                <div class="a006-titulo">
                    JORNADA
                </div>

                <div class="a006-numero">
                    ${numeroJornada}
                </div>

                <div class="a006-subtitulo">
                    Liga MX
                </div>

            </div>


            <div class="a006-relampago-central">
                ⚡
            </div>

        </div>

    `;


    // ----------------------------------------------------------
    // CSS
    // ----------------------------------------------------------

    const estilo =
        document.createElement("style");


    estilo.textContent = `

        .a006-contenedor {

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

            background:
                radial-gradient(
                    circle at 50% 45%,
                    rgba(70,90,130,.18),
                    transparent 55%
                );

        }


        /* =====================================================
           CIELO
        ===================================================== */

        .a006-cielo {

            position: absolute;

            inset: 0;

            overflow: hidden;

            opacity: 0;

            z-index: 1;

        }


        /* =====================================================
           NUBES
        ===================================================== */

        .a006-nube {

            position: absolute;

            width: 420px;
            height: 150px;

            border-radius: 100px;

            background:
                radial-gradient(
                    ellipse at center,
                    rgba(45,55,75,.95) 0%,
                    rgba(20,25,40,.92) 55%,
                    rgba(5,8,15,.85) 100%
                );

            filter:
                blur(3px)
                drop-shadow(
                    0 0 25px rgba(0,0,0,.8)
                );

            opacity: .9;

        }


        .a006-nube::before {

            content: "";

            position: absolute;

            width: 180px;
            height: 180px;

            left: 55px;
            top: -70px;

            border-radius: 50%;

            background:
                radial-gradient(
                    circle,
                    rgba(55,65,85,.98),
                    rgba(15,20,32,.9)
                );

        }


        .a006-nube::after {

            content: "";

            position: absolute;

            width: 220px;
            height: 200px;

            right: 45px;
            top: -90px;

            border-radius: 50%;

            background:
                radial-gradient(
                    circle,
                    rgba(50,60,80,.98),
                    rgba(12,16,28,.9)
                );

        }


        .a006-nube-1 {

            left: -480px;
            top: 8%;

        }


        .a006-nube-2 {

            right: -500px;
            top: 18%;

            transform:
                scale(.9);

        }


        .a006-nube-3 {

            left: -500px;
            top: 38%;

            transform:
                scale(1.15);

        }


        .a006-nube-4 {

            right: -520px;
            top: 48%;

            transform:
                scale(.8);

        }


        /* =====================================================
           DESTELLOS
        ===================================================== */

        .a006-destello {

            position: absolute;

            inset: 0;

            background:
                rgba(255,255,255,.95);

            opacity: 0;

            z-index: 3;

            pointer-events: none;

        }


        /* =====================================================
           ENERGÍA CENTRAL
        ===================================================== */

        .a006-energia {

            position: absolute;

            left: 50%;
            top: 50%;

            width: 20px;
            height: 20px;

            transform:
                translate(-50%, -50%);

            z-index: 4;

            opacity: 0;

        }


        .a006-energia span {

            position: absolute;

            left: 50%;
            top: 50%;

            width: 12px;
            height: 12px;

            margin-left: -6px;
            margin-top: -6px;

            border-radius: 50%;

            background: #ffffff;

            box-shadow:
                0 0 10px #ffffff,
                0 0 25px rgba(180,210,255,.9),
                0 0 45px rgba(100,150,255,.7);

        }


        .a006-energia span:nth-child(1) {
            transform:
                translate(-90px,-50px);
        }

        .a006-energia span:nth-child(2) {
            transform:
                translate(80px,-60px);
        }

        .a006-energia span:nth-child(3) {
            transform:
                translate(-120px,20px);
        }

        .a006-energia span:nth-child(4) {
            transform:
                translate(110px,30px);
        }

        .a006-energia span:nth-child(5) {
            transform:
                translate(-45px,90px);
        }

        .a006-energia span:nth-child(6) {
            transform:
                translate(55px,85px);
        }


        /* =====================================================
           CONTENIDO
        ===================================================== */

        .a006-contenido {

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
                scale(.4);

            z-index: 6;

        }


        .a006-titulo {

            font-size: 40px;

            font-weight: bold;

            letter-spacing: 9px;

            margin-bottom: 20px;

            text-shadow:

                0 0 8px
                rgba(255,255,255,.8),

                0 0 20px
                rgba(200,220,255,.65),

                0 0 40px
                rgba(120,160,255,.4);

        }


        .a006-numero {

            font-size: 300px;

            font-weight: 900;

            line-height: 1;

            color: #ffffff;

            text-shadow:

                0 0 12px
                rgba(255,255,255,1),

                0 0 30px
                rgba(220,235,255,.9),

                0 0 60px
                rgba(100,150,255,.75),

                0 0 100px
                rgba(80,120,255,.45);

        }


        .a006-subtitulo {

            margin-top: 20px;

            font-size: 28px;

            color: #ffd54f;

            text-shadow:

                0 0 8px
                rgba(255,213,79,.8);

        }


        /* =====================================================
           RELÁMPAGO CENTRAL
        ===================================================== */

        .a006-relampago-central {

            position: absolute;

            left: 50%;
            top: 50%;

            transform:
                translate(-50%, -50%)
                scale(.1);

            font-size: 170px;

            opacity: 0;

            z-index: 7;

            filter:

                drop-shadow(
                    0 0 10px #ffffff
                )

                drop-shadow(
                    0 0 30px
                    rgba(160,200,255,.95)
                )

                drop-shadow(
                    0 0 70px
                    rgba(80,130,255,.8)
                );

        }

    `;


    contenedor.appendChild(estilo);


    // ----------------------------------------------------------
    // ELEMENTOS
    // ----------------------------------------------------------

    const cielo =
        contenedor.querySelector(
            ".a006-cielo"
        );


    const nube1 =
        contenedor.querySelector(
            ".a006-nube-1"
        );


    const nube2 =
        contenedor.querySelector(
            ".a006-nube-2"
        );


    const nube3 =
        contenedor.querySelector(
            ".a006-nube-3"
        );


    const nube4 =
        contenedor.querySelector(
            ".a006-nube-4"
        );


    const destello1 =
        contenedor.querySelector(
            ".a006-destello-1"
        );


    const destello2 =
        contenedor.querySelector(
            ".a006-destello-2"
        );


    const destello3 =
        contenedor.querySelector(
            ".a006-destello-3"
        );


    const energia =
        contenedor.querySelector(
            ".a006-energia"
        );


    const contenido =
        contenedor.querySelector(
            ".a006-contenido"
        );


    const relampago =
        contenedor.querySelector(
            ".a006-relampago-central"
        );


    // ----------------------------------------------------------
    // 1. APARECE EL CIELO
    // ----------------------------------------------------------

    const entradaCielo =
        cielo.animate(

            [

                {
                    opacity: 0
                },

                {
                    opacity: .75
                },

                {
                    opacity: 1
                }

            ],

            {

                duration: 1300,

                easing:
                    "ease-in-out",

                fill: "forwards"

            }

        );


    // ----------------------------------------------------------
    // 2. NUBES SE DESPLAZAN
    // ----------------------------------------------------------

    const movimientoNube1 =
        nube1.animate(

            [

                {
                    transform:
                        "translateX(0)"
                },

                {
                    transform:
                        "translateX(850px)"
                }

            ],

            {

                duration: 4200,

                easing: "linear",

                fill: "forwards"

            }

        );


    const movimientoNube2 =
        nube2.animate(

            [

                {
                    transform:
                        "translateX(0)"
                },

                {
                    transform:
                        "translateX(-900px)"
                }

            ],

            {

                duration: 4600,

                easing: "linear",

                fill: "forwards"

            }

        );


    const movimientoNube3 =
        nube3.animate(

            [

                {
                    transform:
                        "translateX(0) scale(1.15)"
                },

                {
                    transform:
                        "translateX(900px) scale(1.15)"
                }

            ],

            {

                duration: 5000,

                easing: "linear",

                fill: "forwards"

            }

        );


    const movimientoNube4 =
        nube4.animate(

            [

                {
                    transform:
                        "translateX(0) scale(.8)"
                },

                {
                    transform:
                        "translateX(-850px) scale(.8)"
                }

            ],

            {

                duration: 4800,

                easing: "linear",

                fill: "forwards"

            }

        );


    // ----------------------------------------------------------
    // 3. PRIMEROS DESTELLOS
    // ----------------------------------------------------------

    const primerDestello =
        destello1.animate(

            [

                {
                    opacity: 0
                },

                {
                    opacity: .75
                },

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

                duration: 1500,

                easing:
                    "ease-in-out",

                fill: "forwards"

            }

        );


    return Promise.all([

        entradaCielo.finished,

        movimientoNube1.finished,

        movimientoNube2.finished,

        movimientoNube3.finished,

        movimientoNube4.finished,

        primerDestello.finished

    ]).then(() => {


        // ------------------------------------------------------
        // 4. SEGUNDA FASE DE DESTELLOS
        // ------------------------------------------------------

        const segundoDestello =
            destello2.animate(

                [

                    {
                        opacity: 0
                    },

                    {
                        opacity: .85
                    },

                    {
                        opacity: 0
                    },

                    {
                        opacity: .65
                    },

                    {
                        opacity: 0
                    }

                ],

                {

                    duration: 1100,

                    easing:
                        "ease-in-out",

                    fill: "forwards"

                }

            );


        // ------------------------------------------------------
        // 5. LA ENERGÍA SE CONCENTRA
        // ------------------------------------------------------

        const energiaAnimacion =
            energia.animate(

                [

                    {
                        opacity: 0,

                        transform:
                            "translate(-50%,-50%) scale(.2)"
                    },

                    {
                        opacity: 1,

                        transform:
                            "translate(-50%,-50%) scale(1)"
                    },

                    {
                        opacity: 1,

                        transform:
                            "translate(-50%,-50%) scale(1.7)"
                    }

                ],

                {

                    duration: 1400,

                    easing:
                        "cubic-bezier(.2,.8,.2,1)",

                    fill: "forwards"

                }

            );


        return Promise.all([

            segundoDestello.finished,

            energiaAnimacion.finished

        ]);

    }).then(() => {


        // ------------------------------------------------------
        // 6. GRAN DESTELLO
        // ------------------------------------------------------

        const granDestello =
            destello3.animate(

                [

                    {
                        opacity: 0
                    },

                    {
                        opacity: 1
                    },

                    {
                        opacity: .85
                    },

                    {
                        opacity: 0
                    }

                ],

                {

                    duration: 700,

                    easing: "ease-out",

                    fill: "forwards"

                }

            );


        // ------------------------------------------------------
        // 7. RELÁMPAGO CENTRAL
        // ------------------------------------------------------

        const animacionRelampago =
            relampago.animate(

                [

                    {
                        opacity: 0,

                        transform:
                            "translate(-50%,-50%) scale(.1)"
                    },

                    {
                        opacity: 1,

                        transform:
                            "translate(-50%,-50%) scale(1.15)"
                    },

                    {
                        opacity: 1,

                        transform:
                            "translate(-50%,-50%) scale(1)"
                    },

                    {
                        opacity: 0,

                        transform:
                            "translate(-50%,-50%) scale(1.8)"
                    }

                ],

                {

                    duration: 850,

                    easing:
                        "cubic-bezier(.2,.9,.2,1)",

                    fill: "forwards"

                }

            );


        return Promise.all([

            granDestello.finished,

            animacionRelampago.finished

        ]);

    }).then(() => {


        // ------------------------------------------------------
        // 8. APARECE LA JORNADA
        // ------------------------------------------------------

        const animacionContenido =
            contenido.animate(

                [

                    {
                        opacity: 0,

                        transform:
                            "translate(-50%,-50%) scale(.25)"
                    },

                    {
                        opacity: 1,

                        transform:
                            "translate(-50%,-50%) scale(1.15)"
                    },

                    {
                        opacity: 1,

                        transform:
                            "translate(-50%,-50%) scale(1)"
                    }

                ],

                {

                    duration: 1000,

                    easing:
                        "cubic-bezier(.2,.9,.2,1)",

                    fill: "forwards"

                }

            );


        return animacionContenido.finished;

    }).then(() => {


        // ------------------------------------------------------
        // 9. PAUSA
        // ------------------------------------------------------

        return new Promise(resolve => {

            setTimeout(
                resolve,
                900
            );

        });


    }).then(() => {


        // ------------------------------------------------------
        // 10. LA TORMENTA SE RETIRA
        // ------------------------------------------------------

        const salidaContenido =
            contenido.animate(

                [

                    {
                        opacity: 1,

                        transform:
                            "translate(-50%,-50%) scale(1)"
                    },

                    {
                        opacity: .7,

                        transform:
                            "translate(-50%,-50%) scale(.9)"
                    },

                    {
                        opacity: 0,

                        transform:
                            "translate(-50%,-50%) scale(.55)"
                    }

                ],

                {

                    duration: 900,

                    easing:
                        "ease-in",

                    fill: "forwards"

                }

            );


        const salidaCielo =
            cielo.animate(

                [

                    {
                        opacity: 1
                    },

                    {
                        opacity: .6
                    },

                    {
                        opacity: 0
                    }

                ],

                {

                    duration: 1200,

                    easing:
                        "ease-in-out",

                    fill: "forwards"

                }

            );


        return Promise.all([

            salidaContenido.finished,

            salidaCielo.finished

        ]);

    }).then(() => {


        // ------------------------------------------------------
        // 11. ESPERA FINAL
        // ------------------------------------------------------

        return new Promise(resolve => {

            setTimeout(
                resolve,
                1000
            );

        });

    });

}