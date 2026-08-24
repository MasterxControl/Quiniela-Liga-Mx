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
    
    J05 → A010
    J06 → A011
    J07 → A012
    J08 → A013
    J09 → A014
    J10 → A015
    J11 → A016
    J12 → A017
    J13 → A018
    J14 → A019
    J15 → A020
    J16 → A021
    J17 → A022

    IMPORTANTE:
    Se conserva "db" en la firma de la función para que
    iniciarSistema() no tenga que cambiar.
    En este motor estático NO se consulta Supabase.
    */

    const animaciones = {

        "4":  "A001",
        "5":  "B011",
        "6":  "B012",
        "7":  "B013",
        "8":  "B014",
        "9":  "B015",
        "10": "B016",
        "11": "B017",
        "12": "B018",
        "13": "B019",
        "14": "B020",
        "15": "B021",
        "16": "B022",
        "17": "B023"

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
