/*==========================================================
    MOTOR DE PRESENTACIONES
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
    OBTENER ANIMACIÓN ASIGNADA
    --------------------------------------------------------
    */

    if (!configuracion.jornada_id) {

        console.error(
            "❌ La presentación no tiene jornada_id"
        );

        return false;

    }


    const {
        data: asignacion,
        error
    } = await db

        .from("animaciones_asignadas")

        .select(
            "id, jornada_id, codigo_animacion, ciclo, torneo, estado, codigo_respaldo"
        )

        .eq(
            "jornada_id",
            configuracion.jornada_id
        )

        .order(
            "id",
            {
                ascending: false
            }
        )

        .limit(1)

        .maybeSingle();


    if (error) {

        console.error(
            "❌ Error obteniendo animación asignada:",
            error
        );

        return false;

    }


    if (!asignacion) {

        console.warn(
            "⚠️ Esta jornada todavía no tiene animación asignada:",
            configuracion.jornada_id
        );

        return false;

    }


    ANIMACION =
        asignacion.codigo_animacion;


    console.log(
        "🎬 Animación asignada:",
        ANIMACION
    );


    console.log(
        "🆔 Jornada:",
        asignacion.jornada_id
    );


    console.log(
        "🔄 Ciclo:",
        asignacion.ciclo,
        "Torneo:",
        asignacion.torneo
    );




    /*
    --------------------------------------------------------
    MAPA DE ANIMACIONES
    --------------------------------------------------------
    */

    

// ANIMACION = "A009;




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
