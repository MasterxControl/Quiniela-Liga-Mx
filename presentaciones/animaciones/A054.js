export async function ejecutar(contenedor, numeroJornada) {
    /*
    ============================================================
    A054 — BALÓN DE FÚTBOL PINTANDO EL NÚMERO ⚽
    Un balón atraviesa la pantalla dejando una estela de pintura
    que termina dibujando el número de la jornada.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a054-contenedor">
            <div class="a054-fondo"></div>
            <div class="a054-campo"></div>
            <div class="a054-estela"></div>
            <div class="a054-gotas"></div>

            <div class="a054-pelota">
                <div class="a054-pentagono"></div>
                <div class="a054-linea linea1"></div>
                <div class="a054-linea linea2"></div>
                <div class="a054-linea linea3"></div>
            </div>

            <div class="a054-pintura-numero">${numeroJornada}</div>

            <div class="a054-presentacion">
                <div class="a054-titulo">JORNADA</div>
                <div class="a054-numero">${numeroJornada}</div>
                <div class="a054-subtitulo">Liga MX</div>
            </div>

            <div class="a054-destello"></div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a054-contenedor {
            position:relative;
            width:100%;
            height:100%;
            overflow:hidden;
            background:#071008;
            font-family:Arial,sans-serif;
            pointer-events:none;
        }

        .a054-fondo {
            position:absolute;
            inset:0;
            background:
                radial-gradient(circle at 50% 48%,
                    rgba(90,170,75,.12),
                    transparent 32%),
                linear-gradient(to bottom,#030803,#0a160a 55%,#020602);
        }

        .a054-campo {
            position:absolute;
            left:-10%;
            right:-10%;
            top:50%;
            height:2px;
            background:rgba(180,230,170,.12);
            box-shadow:
                0 -100px 0 rgba(180,230,170,.025),
                0 100px 0 rgba(180,230,170,.025);
            transform:rotate(-7deg);
        }

        .a054-estela {
            position:absolute;
            left:-30%;
            top:50%;
            width:160%;
            height:130px;
            margin-top:-65px;
            z-index:15;
            opacity:0;
            filter:blur(4px);
            transform:rotate(-7deg) scaleX(.15);
            transform-origin:left center;
            background:
                linear-gradient(90deg,
                    transparent 0%,
                    rgba(70,220,120,.08) 12%,
                    rgba(40,210,110,.35) 40%,
                    rgba(80,255,150,.65) 65%,
                    rgba(220,255,225,.85) 82%,
                    transparent 100%);
            box-shadow:
                0 0 30px rgba(50,230,120,.45);
        }

        .a054-gotas {
            position:absolute;
            inset:0;
            z-index:25;
        }

        .a054-gota {
            position:absolute;
            width:10px;
            height:14px;
            border-radius:60% 40% 65% 35%;
            background:
                radial-gradient(circle at 35% 25%,
                    #eaffef,
                    #74f5a0 35%,
                    #19ad5b 75%);
            box-shadow:0 0 10px rgba(70,255,140,.7);
            opacity:0;
        }

        .a054-pelota {
            position:absolute;
            left:-130px;
            top:50%;
            width:125px;
            height:125px;
            margin:-62px 0 0;
            z-index:40;
            border-radius:50%;
            background:
                radial-gradient(circle at 32% 25%,
                    #ffffff 0 9%,
                    #dce4e5 22%,
                    #9ca7aa 62%,
                    #586164 100%);
            box-shadow:
                inset -12px -15px 22px rgba(0,0,0,.4),
                inset 8px 8px 14px rgba(255,255,255,.7),
                0 8px 22px rgba(0,0,0,.7),
                0 0 20px rgba(220,255,230,.22);
            opacity:0;
        }

        .a054-pentagono {
            position:absolute;
            left:50%;
            top:50%;
            width:35px;
            height:35px;
            margin:-18px;
            background:#15191a;
            clip-path:polygon(50% 0,100% 38%,81% 100%,19% 100%,0 38%);
            transform:rotate(12deg);
        }

        .a054-linea {
            position:absolute;
            width:43px;
            height:5px;
            background:#15191a;
            transform-origin:left center;
            border-radius:5px;
        }

        .linea1 {
            left:50%;
            top:48%;
            transform:rotate(-38deg);
        }

        .linea2 {
            left:28%;
            top:57%;
            transform:rotate(152deg);
        }

        .linea3 {
            left:62%;
            top:62%;
            transform:rotate(55deg);
        }

        .a054-pintura-numero {
            position:absolute;
            left:50%;
            top:50%;
            z-index:32;
            transform:translate(-50%,-50%) scale(.3);
            font-size:310px;
            line-height:.8;
            font-weight:900;
            color:rgba(95,255,145,.95);
            opacity:0;
            filter:
                blur(10px)
                drop-shadow(0 0 18px rgba(60,255,130,.8));
            text-shadow:
                0 0 8px #d8ffe5,
                0 0 25px #39e878,
                0 0 65px rgba(25,190,90,.8);
        }

        .a054-presentacion {
            position:absolute;
            left:50%;
            top:50%;
            width:100%;
            text-align:center;
            z-index:55;
            opacity:0;
            transform:translate(-50%,-50%) scale(.08);
            color:#effff4;
            text-shadow:
                0 7px 18px #001008,
                0 0 20px rgba(150,255,180,.9),
                0 0 50px rgba(50,220,110,.7);
        }

        .a054-titulo {
            font-size:42px;
            font-weight:900;
            letter-spacing:10px;
        }

        .a054-numero {
            margin-top:8px;
            font-size:300px;
            line-height:.82;
            font-weight:900;
            color:#effff4;
            text-shadow:
                0 7px 0 #23733e,
                0 14px 28px rgba(0,10,4,.95),
                0 0 20px #d9ffe5,
                0 0 50px #52ed8a,
                0 0 100px rgba(30,210,100,.55);
        }

        .a054-subtitulo {
            margin-top:24px;
            font-size:29px;
            font-weight:900;
            letter-spacing:4px;
            color:#c9ffdc;
        }

        .a054-destello {
            position:absolute;
            inset:0;
            z-index:70;
            background:#effff5;
            opacity:0;
        }
    `;

    contenedor.appendChild(estilo);

    const pelota = contenedor.querySelector(".a054-pelota");
    const estela = contenedor.querySelector(".a054-estela");
    const gotas = contenedor.querySelector(".a054-gotas");
    const pinturaNumero = contenedor.querySelector(".a054-pintura-numero");
    const presentacion = contenedor.querySelector(".a054-presentacion");
    const destello = contenedor.querySelector(".a054-destello");

    /*
    ============================================================
    1. CREAR GOTAS DE PINTURA
    ============================================================
    */

    const totalGotas = 70;

    for (let i = 0; i < totalGotas; i++) {
        const gota = document.createElement("div");
        gota.className = "a054-gota";

        gota.style.left = `${10 + Math.random()*80}%`;
        gota.style.top = `${38 + Math.random()*24}%`;

        gotas.appendChild(gota);
    }

    /*
    ============================================================
    2. LA PELOTA ENTRA A TODA VELOCIDAD
    ============================================================
    */

    await Promise.all([
        pelota.animate(
            [
                {
                    opacity:0,
                    transform:"translateX(0) rotate(0deg) scale(.75)"
                },
                {
                    opacity:1,
                    transform:"translateX(250px) rotate(240deg) scale(1)"
                },
                {
                    opacity:1,
                    transform:"translateX(650px) rotate(600deg) scale(1.04)"
                }
            ],
            {
                duration:1250,
                easing:"cubic-bezier(.12,.85,.12,1)",
                fill:"forwards"
            }
        ).finished,

        estela.animate(
            [
                {
                    opacity:0,
                    transform:"rotate(-7deg) scaleX(.05)"
                },
                {
                    opacity:.45,
                    transform:"rotate(-7deg) scaleX(.5)"
                },
                {
                    opacity:.9,
                    transform:"rotate(-7deg) scaleX(1)"
                }
            ],
            {
                duration:1050,
                easing:"ease-out",
                fill:"forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    3. LA PELOTA DEJA PINTURA POR TODA LA PANTALLA
    ============================================================
    */

    await Promise.all(
        [...gotas.children].map((gota,i) => {
            const dx = (Math.random()-.5)*220;
            const dy = (Math.random()-.5)*120;

            return gota.animate(
                [
                    {
                        opacity:0,
                        transform:"translate(0,0) scale(.2)"
                    },
                    {
                        opacity:.9,
                        transform:`translate(${dx}px,${dy}px) scale(1)`
                    },
                    {
                        opacity:.35,
                        transform:`translate(${dx*1.4}px,${dy*1.4}px) scale(.45)`
                    }
                ],
                {
                    duration:600 + Math.random()*500,
                    delay:i%15*18,
                    easing:"cubic-bezier(.1,.8,.18,1)",
                    fill:"forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    4. LA PELOTA HACE EL TRAZO FINAL
    ============================================================
    */

    await pelota.animate(
        [
            {
                transform:"translateX(650px) rotate(600deg) scale(1.04)"
            },
            {
                transform:"translateX(930px) rotate(850deg) scale(1.12)"
            },
            {
                transform:"translateX(1120px) rotate(1060deg) scale(.9)"
            }
        ],
        {
            duration:700,
            easing:"cubic-bezier(.18,.8,.12,1)",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    5. LA PINTURA CONCENTRA EL NÚMERO
    ============================================================
    */

    await pinturaNumero.animate(
        [
            {
                opacity:0,
                filter:"blur(14px) drop-shadow(0 0 0 rgba(50,255,130,0))",
                transform:"translate(-50%,-50%) scale(.25)"
            },
            {
                opacity:.65,
                filter:"blur(5px) drop-shadow(0 0 20px rgba(50,255,130,.8))",
                transform:"translate(-50%,-50%) scale(.75)"
            },
            {
                opacity:1,
                filter:"blur(0) drop-shadow(0 0 25px rgba(50,255,130,.9))",
                transform:"translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration:1000,
            easing:"cubic-bezier(.08,.9,.14,1)",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    6. DESTELLO Y REVELACIÓN LIMPIA
    ============================================================
    */

    await destello.animate(
        [
            { opacity:0 },
            { opacity:.65 },
            { opacity:0 }
        ],
        {
            duration:350,
            easing:"ease-out",
            fill:"forwards"
        }
    ).finished;

    await presentacion.animate(
        [
            {
                opacity:0,
                transform:"translate(-50%,-50%) scale(.35)"
            },
            {
                opacity:1,
                transform:"translate(-50%,-50%) scale(.75)"
            },
            {
                opacity:1,
                transform:"translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration:950,
            easing:"cubic-bezier(.08,.9,.14,1)",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    7. PULSO DE PINTURA
    ============================================================
    */

    await presentacion.animate(
        [
            {
                transform:"translate(-50%,-50%) scale(1)"
            },
            {
                transform:"translate(-50%,-50%) scale(1.1)"
            },
            {
                transform:"translate(-50%,-50%) scale(1.03)"
            }
        ],
        {
            duration:850,
            easing:"ease-in-out",
            fill:"forwards"
        }
    ).finished;

    await new Promise(resolve => setTimeout(resolve,1000));

    /*
    ============================================================
    8. CIERRE
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity:1,
                transform:"translate(-50%,-50%) scale(1.03)"
            },
            {
                opacity:0,
                transform:"translate(-50%,-50%) scale(1.18)"
            }
        ],
        {
            duration:750,
            easing:"ease-in",
            fill:"forwards"
        }
    ).finished;

    await new Promise(resolve => setTimeout(resolve,350));
}
