/*==========================================================
    MOTOR DE PRESENTACIONES — MODO ESTÁTICO
==========================================================*/


/*
============================================================
CONFIGURACIÓN BASE
============================================================
*/

const PRESENTACION = {

    titulo: "JORNADA",

    contenido: "",

    subtitulo: "Liga MX"

};


/*
============================================================
ANIMACIÓN ACTUAL
============================================================
*/

let ANIMACION = null;


/*
============================================================
FONDO
============================================================
*/

let FONDO = "normal";


/*
============================================================
 SELECCIONAR PRESENTACIÓN
============================================================
*/

async function cargarPresentacion(
    configuracion,
    db
) {

    if (!configuracion) {

        console.error(
            "❌ El motor no recibió configuración"
        );

        return false;

    }


    const evento =
        configuracion.evento || "";


    const numero =
        evento.replace(/^J/i, "");


    PRESENTACION.contenido =
        numero;

PRESENTACION.jornada_id =
    configuracion.jornada_id;

    /*
    --------------------------------------------------------
    ASIGNACIÓN ESTÁTICA DE LA SAGA
    --------------------------------------------------------
    
    

    IMPORTANTE:
    Se conserva "db" en la firma de la función para que
    iniciarSistema() no tenga que cambiar.
    En este motor estático NO se consulta Supabase.
    */

    const animaciones = {

        "4":  "A009",
        "5":  "A002"

    };


    ANIMACION =
        animaciones[numero] || "A018";


    console.log(
        "🎬 Animación ESTÁTICA:",
        evento,
        "→",
        ANIMACION
    );

    /*
    --------------------------------------------------------
    FONDO
    --------------------------------------------------------
    */

    FONDO =
        configuracion.fondo ||
        "normal";


    console.log(
        "🎬 Motor:",
        evento,
        "→",
        ANIMACION
    );


    console.log(
        "🎨 Fondo:",
        FONDO
    );


    return true;

}


/*
============================================================
OBTENER PRESENTACIÓN
============================================================
*/

function obtenerPresentacion() {

    return PRESENTACION;

}


/*
============================================================
OBTENER ANIMACIÓN
============================================================
*/

function obtenerAnimacion() {

    return ANIMACION;

}


/*
============================================================
OBTENER FONDO
============================================================
*/

function obtenerFondo() {

    return FONDO;

}
