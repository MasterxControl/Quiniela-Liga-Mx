export async function ejecutar(contenedor, numeroJornada) {
    /*
    ============================================================
    A051 — FUEGO QUE ENCIENDE EL NÚMERO 🔥
    Llamas recorren la pantalla y al apagarse revelan
    el número de la jornada.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a051-contenedor">
            <div class="a051-fondo"></div>
            <div class="a051-brillo"></div>
            <div class="a051-humo"></div>
            <div class="a051-fuego"></div>
            <div class="a051-chispas"></div>

            <div class="a051-presentacion">
                <div class="a051-titulo">JORNADA</div>
                <div class="a051-numero">${numeroJornada}</div>
                <div class="a051-subtitulo">Liga MX</div>
            </div>

            <div class="a051-flash"></div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a051-contenedor {
            position:relative;
            width:100%;
            height:100%;
            overflow:hidden;
            background:#050100;
            font-family:Arial,sans-serif;
            pointer-events:none;
        }

        .a051-fondo {
            position:absolute;
            inset:0;
            background:
                radial-gradient(circle at 50% 65%,
                    rgba(255,90,0,.18),
                    transparent 32%),
                radial-gradient(circle at 50% 100%,
                    rgba(255,35,0,.18),
                    transparent 55%),
                linear-gradient(to bottom,#020100,#090200 65%,#020100);
        }

        .a051-brillo {
            position:absolute;
            left:50%;
            top:62%;
            width:700px;
            height:700px;
            margin:-350px;
            border-radius:50%;
            background:radial-gradient(circle,
                rgba(255,190,50,.18),
                rgba(255,55,0,.08) 35%,
                transparent 70%);
            opacity:0;
            transform:scale(.35);
            filter:blur(8px);
        }

        .a051-humo {
            position:absolute;
            left:50%;
            bottom:-100px;
            width:900px;
            height:500px;
            margin-left:-450px;
            border-radius:50%;
            background:
                radial-gradient(ellipse at 30% 60%,rgba(90,55,35,.22),transparent 45%),
                radial-gradient(ellipse at 70% 55%,rgba(70,45,30,.18),transparent 48%);
            filter:blur(30px);
            opacity:0;
        }

        .a051-fuego {
            position:absolute;
            inset:0;
            z-index:20;
        }

        .a051-llama {
            position:absolute;
            bottom:-170px;
            width:105px;
            height:230px;
            border-radius:55% 45% 48% 48%;
            background:
                radial-gradient(ellipse at 50% 72%,
                    #fff8b0 0 12%,
                    #ffd42e 13% 30%,
                    #ff7a00 31% 62%,
                    #ff2100 63% 82%,
                    transparent 83%);
            filter:blur(1px);
            opacity:0;
            transform-origin:center bottom;
            transform:rotate(var(--rot)) scale(var(--scale));
            box-shadow:
                0 0 18px rgba(255,110,0,.9),
                0 0 45px rgba(255,45,0,.55);
        }

        .a051-llama::before {
            content:"";
            position:absolute;
            left:27%;
            bottom:10%;
            width:46%;
            height:58%;
            border-radius:50% 50% 45% 45%;
            background:
                radial-gradient(ellipse at 50% 70%,
                    #fffbd0 0 15%,
                    #ffe65a 16% 38%,
                    #ff8b00 39% 68%,
                    transparent 69%);
            transform:rotate(-8deg);
        }

        .a051-llama::after {
            content:"";
            position:absolute;
            left:48%;
            top:-25%;
            width:35%;
            height:58%;
            border-radius:50% 50% 30% 60%;
            background:#ff4200;
            transform:rotate(18deg);
            filter:blur(2px);
        }

        .a051-chispas {
            position:absolute;
            inset:0;
            z-index:35;
        }

        .a051-chispa {
            position:absolute;
            left:50%;
            bottom:25%;
            width:5px;
            height:12px;
            border-radius:50%;
            background:#ffd96a;
            box-shadow:
                0 0 8px #ffb300,
                0 0 20px rgba(255,70,0,.9);
            opacity:0;
        }

        .a051-presentacion {
            position:absolute;
            left:50%;
            top:50%;
            width:100%;
            text-align:center;
            z-index:50;
            opacity:0;
            transform:translate(-50%,-50%) scale(.7);
            color:#fff4d0;
            text-shadow:
                0 6px 15px #000,
                0 0 18px #ff7a00,
                0 0 45px rgba(255,55,0,.75);
        }

        .a051-titulo {
            font-size:42px;
            font-weight:900;
            letter-spacing:10px;
        }

        .a051-numero {
            margin-top:8px;
            font-size:300px;
            line-height:.82;
            font-weight:900;
            color:#fff2b0;
            text-shadow:
                0 7px 0 #a63b00,
                0 14px 28px rgba(0,0,0,.95),
                0 0 18px #ffd34d,
                0 0 45px #ff6a00,
                0 0 90px rgba(255,35,0,.65);
        }

        .a051-subtitulo {
            margin-top:24px;
            font-size:29px;
            font-weight:900;
            letter-spacing:4px;
            color:#ffd98a;
        }

        .a051-flash {
            position:absolute;
            inset:0;
            z-index:70;
            background:#fff6d0;
            opacity:0;
            pointer-events:none;
        }
    `;

    contenedor.appendChild(estilo);

    const fuego = contenedor.querySelector(".a051-fuego");
    const chispas = contenedor.querySelector(".a051-chispas");
    const brillo = contenedor.querySelector(".a051-brillo");
    const humo = contenedor.querySelector(".a051-humo");
    const presentacion = contenedor.querySelector(".a051-presentacion");
    const flash = contenedor.querySelector(".a051-flash");

    /*
    ============================================================
    1. CONSTRUIR EL FUEGO
    ============================================================
    */

    const totalLlamas = 26;

    for (let i = 0; i < totalLlamas; i++) {
        const llama = document.createElement("div");
        llama.className = "a051-llama";

        const x = -5 + (i / (totalLlamas - 1)) * 110;
        const rot = -18 + Math.random() * 36;
        const scale = .65 + Math.random() * .85;

        llama.style.left = `${x}%`;
        llama.style.setProperty("--rot", `${rot}deg`);
        llama.style.setProperty("--scale", scale);

        fuego.appendChild(llama);
    }

    /*
    ============================================================
    2. CHISPAS
    ============================================================
    */

    const totalChispas = 65;

    for (let i = 0; i < totalChispas; i++) {
        const chispa = document.createElement("div");
        chispa.className = "a051-chispa";

        chispa.style.left = `${5 + Math.random() * 90}%`;
        chispa.style.bottom = `${8 + Math.random() * 35}%`;

        chispas.appendChild(chispa);
    }

    /*
    ============================================================
    3. EL FUEGO DESPIERTA
    ============================================================
    */

    await Promise.all([
        brillo.animate(
            [
                { opacity:0, transform:"scale(.35)" },
                { opacity:.75, transform:"scale(1)" },
                { opacity:1, transform:"scale(1.15)" }
            ],
            {
                duration:900,
                easing:"ease-out",
                fill:"forwards"
            }
        ).finished,

        humo.animate(
            [
                { opacity:0, transform:"translateY(80px) scale(.7)" },
                { opacity:.65, transform:"translateY(0) scale(1)" }
            ],
            {
                duration:1100,
                easing:"ease-out",
                fill:"forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    4. LAS LLAMAS RECORREN LA PANTALLA
    ============================================================
    */

    await Promise.all(
        [...fuego.children].map((llama, i) => {
            const delay = i * 35;

            return llama.animate(
                [
                    {
                        opacity:0,
                        transform:`translateY(80px) rotate(${llama.style.getPropertyValue("--rot")}) scale(.45)`
                    },
                    {
                        opacity:1,
                        transform:`translateY(-40px) rotate(${llama.style.getPropertyValue("--rot")}) scale(1)`
                    },
                    {
                        opacity:.95,
                        transform:`translateY(-105px) rotate(${llama.style.getPropertyValue("--rot")}) scale(.88)`
                    },
                    {
                        opacity:.75,
                        transform:`translateY(-170px) rotate(${llama.style.getPropertyValue("--rot")}) scale(.65)`
                    }
                ],
                {
                    duration:1350,
                    delay,
                    easing:"cubic-bezier(.15,.8,.2,1)",
                    fill:"forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    5. OLA FINAL DE FUEGO
    ============================================================
    */

    await Promise.all(
        [...fuego.children].map((llama, i) => {
            return llama.animate(
                [
                    { opacity:.75, filter:"blur(1px) brightness(1)" },
                    { opacity:1, filter:"blur(0) brightness(1.45)" },
                    { opacity:.25, filter:"blur(4px) brightness(1.1)" }
                ],
                {
                    duration:500,
                    delay:(totalLlamas - i) * 18,
                    easing:"ease-in-out",
                    fill:"forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    6. EL FUEGO SE APAGA Y DEJA LAS BRASAS
    ============================================================
    */

    await Promise.all([
        ...[...fuego.children].map((llama, i) =>
            llama.animate(
                [
                    { opacity:.25, transform:`translateY(-170px) scale(.65)` },
                    { opacity:.5, transform:`translateY(-210px) scale(.5)` },
                    { opacity:0, transform:`translateY(-245px) scale(.25)` }
                ],
                {
                    duration:700,
                    delay:i * 15,
                    easing:"ease-in",
                    fill:"forwards"
                }
            ).finished
        ),

        ...[...chispas.children].map((chispa, i) => {
            const dx = (Math.random() - .5) * 500;
            const dy = -(120 + Math.random() * 280);

            return chispa.animate(
                [
                    { opacity:0, transform:"translate(0,0) scale(.4)" },
                    { opacity:1, transform:`translate(${dx*.35}px,${dy*.35}px) scale(1)` },
                    { opacity:.75, transform:`translate(${dx}px,${dy}px) scale(.35)` },
                    { opacity:0, transform:`translate(${dx*1.15}px,${dy*1.15}px) scale(0)` }
                ],
                {
                    duration:900 + Math.random()*500,
                    delay:i%12*18,
                    easing:"cubic-bezier(.1,.7,.2,1)",
                    fill:"forwards"
                }
            ).finished;
        })
    ]);

    /*
    ============================================================
    7. DESTELLO — EL NÚMERO QUEDA REVELADO
    ============================================================
    */

    await flash.animate(
        [
            { opacity:0 },
            { opacity:.9 },
            { opacity:0 }
        ],
        {
            duration:380,
            easing:"ease-out",
            fill:"forwards"
        }
    ).finished;

    await presentacion.animate(
        [
            {
                opacity:0,
                transform:"translate(-50%,-50%) scale(.12)"
            },
            {
                opacity:1,
                transform:"translate(-50%,-50%) scale(.7)"
            },
            {
                opacity:1,
                transform:"translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration:1050,
            easing:"cubic-bezier(.08,.9,.14,1)",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    8. EL NÚMERO QUEDA ENCENDIDO
    ============================================================
    */

    await Promise.all([
        presentacion.animate(
            [
                {
                    transform:"translate(-50%,-50%) scale(1)"
                },
                {
                    transform:"translate(-50%,-50%) scale(1.12)"
                },
                {
                    transform:"translate(-50%,-50%) scale(1.04)"
                },
                {
                    transform:"translate(-50%,-50%) scale(1.08)"
                }
            ],
            {
                duration:1100,
                easing:"ease-in-out",
                fill:"forwards"
            }
        ).finished,

        brillo.animate(
            [
                { opacity:1, transform:"scale(1.15)" },
                { opacity:.55, transform:"scale(1.45)" },
                { opacity:.15, transform:"scale(1.8)" }
            ],
            {
                duration:1100,
                easing:"ease-out",
                fill:"forwards"
            }
        ).finished
    ]);

    await new Promise(resolve => setTimeout(resolve, 1000));

    /*
    ============================================================
    9. CIERRE
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity:1,
                transform:"translate(-50%,-50%) scale(1.08)"
            },
            {
                opacity:0,
                transform:"translate(-50%,-50%) scale(1.2)"
            }
        ],
        {
            duration:750,
            easing:"ease-in",
            fill:"forwards"
        }
    ).finished;

    await new Promise(resolve => setTimeout(resolve, 350));
}
