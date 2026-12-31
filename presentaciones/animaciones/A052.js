export async function ejecutar(contenedor, numeroJornada) {
    /*
    ============================================================
    A052 — HIELO QUE CONGELA EL NÚMERO 🧊
    Se forma una capa de hielo, la jornada aparece congelada
    dentro y finalmente el hielo se rompe en pedazos.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a052-contenedor">
            <div class="a052-fondo"></div>
            <div class="a052-niebla"></div>
            <div class="a052-escarcha"></div>
            <div class="a052-cristales"></div>
            <div class="a052-hielo"></div>
            <div class="a052-brillo"></div>

            <div class="a052-presentacion">
                <div class="a052-titulo">JORNADA</div>
                <div class="a052-numero">${numeroJornada}</div>
                <div class="a052-subtitulo">Liga MX</div>
            </div>

            <div class="a052-fracturas"></div>
            <div class="a052-fragmentos"></div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a052-contenedor {
            position:relative;
            width:100%;
            height:100%;
            overflow:hidden;
            background:#020910;
            font-family:Arial,sans-serif;
            pointer-events:none;
        }

        .a052-fondo {
            position:absolute;
            inset:0;
            background:
                radial-gradient(circle at 50% 48%,
                    rgba(110,220,255,.18),
                    transparent 30%),
                radial-gradient(circle at 50% 100%,
                    rgba(20,110,180,.22),
                    transparent 58%),
                linear-gradient(to bottom,#01070c,#031725 55%,#01070d);
        }

        .a052-niebla {
            position:absolute;
            left:50%;
            bottom:-180px;
            width:1000px;
            height:600px;
            margin-left:-500px;
            border-radius:50%;
            background:
                radial-gradient(ellipse,rgba(190,245,255,.18),transparent 65%);
            filter:blur(35px);
            opacity:0;
        }

        .a052-escarcha {
            position:absolute;
            inset:0;
            opacity:0;
            background:
                linear-gradient(120deg,transparent 44%,rgba(210,250,255,.18) 45%,transparent 47%),
                linear-gradient(65deg,transparent 48%,rgba(190,245,255,.15) 49%,transparent 51%);
            background-size:180px 220px,230px 190px;
            mix-blend-mode:screen;
        }

        .a052-cristales {
            position:absolute;
            inset:0;
            z-index:12;
        }

        .a052-cristal {
            position:absolute;
            width:110px;
            height:110px;
            border-radius:50%;
            background:
                radial-gradient(circle at 35% 30%,
                    rgba(255,255,255,.95),
                    rgba(170,235,255,.45) 22%,
                    rgba(65,170,220,.18) 48%,
                    transparent 70%);
            filter:blur(1px);
            opacity:0;
        }

        .a052-hielo {
            position:absolute;
            left:50%;
            top:50%;
            width:620px;
            height:620px;
            margin:-310px;
            border-radius:50%;
            z-index:25;
            opacity:0;
            transform:scale(.2);
            background:
                radial-gradient(circle at 35% 25%,
                    rgba(255,255,255,.72),
                    rgba(180,240,255,.28) 22%,
                    rgba(55,160,210,.18) 48%,
                    rgba(10,70,110,.28) 72%,
                    rgba(0,30,55,.42));
            border:4px solid rgba(205,249,255,.65);
            box-shadow:
                inset 0 0 35px rgba(255,255,255,.38),
                inset 0 0 100px rgba(45,175,230,.28),
                0 0 35px rgba(120,225,255,.65),
                0 0 100px rgba(30,150,220,.35);
            backdrop-filter:blur(3px);
        }

        .a052-hielo::before,
        .a052-hielo::after {
            content:"";
            position:absolute;
            inset:8%;
            border-radius:48% 52% 55% 45%;
            border:2px solid rgba(230,252,255,.32);
            transform:rotate(17deg);
        }

        .a052-hielo::after {
            inset:17%;
            border-color:rgba(160,230,255,.25);
            transform:rotate(-25deg);
        }

        .a052-brillo {
            position:absolute;
            left:50%;
            top:50%;
            width:160px;
            height:160px;
            margin:-80px;
            border-radius:50%;
            z-index:35;
            background:#eaffff;
            box-shadow:
                0 0 30px 12px rgba(220,255,255,.9),
                0 0 75px 35px rgba(100,215,255,.55);
            opacity:0;
            transform:scale(.1);
        }

        .a052-presentacion {
            position:absolute;
            left:50%;
            top:50%;
            width:100%;
            text-align:center;
            z-index:40;
            opacity:0;
            transform:translate(-50%,-50%) scale(.08);
            color:#effcff;
            text-shadow:
                0 7px 18px #00131f,
                0 0 20px rgba(190,245,255,.95),
                0 0 50px rgba(60,190,255,.75);
        }

        .a052-titulo {
            font-size:42px;
            font-weight:900;
            letter-spacing:10px;
        }

        .a052-numero {
            margin-top:8px;
            font-size:300px;
            line-height:.82;
            font-weight:900;
            color:#e9fbff;
            text-shadow:
                0 7px 0 #397e9a,
                0 14px 28px rgba(0,15,25,.95),
                0 0 20px #d8faff,
                0 0 55px #68d8ff,
                0 0 100px rgba(45,160,230,.6);
        }

        .a052-subtitulo {
            margin-top:24px;
            font-size:29px;
            font-weight:900;
            letter-spacing:4px;
            color:#c8f4ff;
        }

        .a052-fracturas {
            position:absolute;
            inset:0;
            z-index:55;
            opacity:0;
        }

        .a052-fractura {
            position:absolute;
            left:50%;
            top:50%;
            width:3px;
            height:340px;
            background:linear-gradient(to bottom,
                transparent,
                rgba(240,255,255,.95) 25%,
                rgba(120,220,255,.8) 60%,
                transparent);
            transform-origin:top center;
            box-shadow:0 0 10px rgba(180,245,255,.8);
        }

        .a052-fragmentos {
            position:absolute;
            inset:0;
            z-index:70;
        }

        .a052-fragmento {
            position:absolute;
            left:50%;
            top:50%;
            width:28px;
            height:42px;
            opacity:0;
            background:
                linear-gradient(135deg,
                    rgba(255,255,255,.9),
                    rgba(120,215,255,.4));
            border:1px solid rgba(235,255,255,.8);
            box-shadow:0 0 12px rgba(120,225,255,.7);
            clip-path:polygon(50% 0,100% 35%,78% 100%,18% 82%,0 35%);
        }
    `;

    contenedor.appendChild(estilo);

    const niebla = contenedor.querySelector(".a052-niebla");
    const escarcha = contenedor.querySelector(".a052-escarcha");
    const cristales = contenedor.querySelector(".a052-cristales");
    const hielo = contenedor.querySelector(".a052-hielo");
    const brillo = contenedor.querySelector(".a052-brillo");
    const presentacion = contenedor.querySelector(".a052-presentacion");
    const fracturas = contenedor.querySelector(".a052-fracturas");
    const fragmentos = contenedor.querySelector(".a052-fragmentos");

    /*
    ============================================================
    1. EL FRÍO LLEGA
    ============================================================
    */

    await Promise.all([
        niebla.animate(
            [
                { opacity:0, transform:"translateY(80px) scale(.65)" },
                { opacity:.8, transform:"translateY(0) scale(1)" }
            ],
            {
                duration:1100,
                easing:"ease-out",
                fill:"forwards"
            }
        ).finished,

        escarcha.animate(
            [
                { opacity:0, transform:"scale(1.2)" },
                { opacity:.75, transform:"scale(1)" }
            ],
            {
                duration:1000,
                easing:"ease-out",
                fill:"forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    2. CRISTALES DE HIELO APARECEN
    ============================================================
    */

    const totalCristales = 18;

    for (let i = 0; i < totalCristales; i++) {
        const cristal = document.createElement("div");
        cristal.className = "a052-cristal";

        cristal.style.left = `${5 + Math.random()*90}%`;
        cristal.style.top = `${5 + Math.random()*90}%`;

        cristales.appendChild(cristal);
    }

    await Promise.all(
        [...cristales.children].map((cristal, i) =>
            cristal.animate(
                [
                    { opacity:0, transform:"scale(.15) rotate(-25deg)" },
                    { opacity:.8, transform:"scale(1) rotate(0deg)" },
                    { opacity:.25, transform:"scale(1.25) rotate(18deg)" }
                ],
                {
                    duration:700 + Math.random()*500,
                    delay:i*45,
                    easing:"cubic-bezier(.12,.8,.2,1)",
                    fill:"forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    3. LA GRAN CAPA DE HIELO SE FORMA
    ============================================================
    */

    await hielo.animate(
        [
            {
                opacity:0,
                transform:"scale(.2) rotate(-18deg)"
            },
            {
                opacity:.75,
                transform:"scale(.72) rotate(8deg)"
            },
            {
                opacity:1,
                transform:"scale(1) rotate(0deg)"
            }
        ],
        {
            duration:1500,
            easing:"cubic-bezier(.08,.85,.16,1)",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    4. EL NÚMERO APARECE CONGELADO DENTRO
    ============================================================
    */

    await brillo.animate(
        [
            { opacity:0, transform:"scale(.1)" },
            { opacity:1, transform:"scale(1.5)" },
            { opacity:.15, transform:"scale(3)" }
        ],
        {
            duration:650,
            easing:"ease-out",
            fill:"forwards"
        }
    ).finished;

    await presentacion.animate(
        [
            {
                opacity:0,
                transform:"translate(-50%,-50%) scale(.08)"
            },
            {
                opacity:1,
                transform:"translate(-50%,-50%) scale(.55)"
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
    5. EL HIELO TIEMBLA Y EMPIEZAN LAS FRACTURAS
    ============================================================
    */

    for (let i = 0; i < 12; i++) {
        const fractura = document.createElement("div");
        fractura.className = "a052-fractura";
        fractura.style.transform = `rotate(${i*30 + Math.random()*14}deg) scaleY(${.65 + Math.random()*.65})`;
        fracturas.appendChild(fractura);
    }

    await Promise.all([
        hielo.animate(
            [
                { transform:"scale(1) rotate(0deg)" },
                { transform:"scale(1.025) rotate(-1deg)" },
                { transform:"scale(1.015) rotate(1deg)" },
                { transform:"scale(1) rotate(0deg)" }
            ],
            {
                duration:650,
                easing:"ease-in-out",
                fill:"forwards"
            }
        ).finished,

        fracturas.animate(
            [
                { opacity:0, transform:"scale(.6)" },
                { opacity:.9, transform:"scale(1)" }
            ],
            {
                duration:500,
                easing:"ease-out",
                fill:"forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    6. EL HIELO SE ROMPE
    ============================================================
    */

    const totalFragmentos = 34;

    for (let i = 0; i < totalFragmentos; i++) {
        const fragmento = document.createElement("div");
        fragmento.className = "a052-fragmento";
        fragmentos.appendChild(fragmento);
    }

    await Promise.all([
        hielo.animate(
            [
                {
                    opacity:1,
                    transform:"scale(1)"
                },
                {
                    opacity:1,
                    transform:"scale(1.06)"
                },
                {
                    opacity:0,
                    transform:"scale(1.25)"
                }
            ],
            {
                duration:800,
                easing:"cubic-bezier(.2,.75,.1,1)",
                fill:"forwards"
            }
        ).finished,

        [...fracturas.children].map((f, i) =>
            f.animate(
                [
                    { opacity:.9, transform:f.style.transform },
                    { opacity:1, transform:`${f.style.transform} scale(1.25)` },
                    { opacity:0, transform:`${f.style.transform} scale(1.6)` }
                ],
                {
                    duration:650,
                    delay:i*12,
                    easing:"ease-out",
                    fill:"forwards"
                }
            ).finished
        ),

        ...[...fragmentos.children].map((fragmento, i) => {
            const angle = Math.PI*2*i/totalFragmentos;
            const distance = 180 + Math.random()*300;
            const dx = Math.cos(angle)*distance;
            const dy = Math.sin(angle)*distance;

            fragmento.style.transform = `rotate(${Math.random()*80-40}deg)`;

            return fragmento.animate(
                [
                    {
                        opacity:0,
                        transform:"translate(0,0) rotate(0deg) scale(.4)"
                    },
                    {
                        opacity:1,
                        transform:`translate(${dx*.25}px,${dy*.25}px) rotate(${angle*80}deg) scale(1)`
                    },
                    {
                        opacity:.65,
                        transform:`translate(${dx}px,${dy}px) rotate(${angle*180}deg) scale(.55)`
                    },
                    {
                        opacity:0,
                        transform:`translate(${dx*1.2}px,${dy*1.2}px) rotate(${angle*260}deg) scale(.15)`
                    }
                ],
                {
                    duration:850 + Math.random()*500,
                    delay:i%8*15,
                    easing:"cubic-bezier(.1,.72,.18,1)",
                    fill:"forwards"
                }
            ).finished;
        })
    ]);

    /*
    ============================================================
    7. LA JORNADA QUEDA LIBRE ENTRE EL HIELO ROTO
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity:1,
                transform:"translate(-50%,-50%) scale(1)"
            },
            {
                opacity:1,
                transform:"translate(-50%,-50%) scale(1.12)"
            }
        ],
        {
            duration:650,
            easing:"cubic-bezier(.15,.8,.15,1)",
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
                transform:"translate(-50%,-50%) scale(1.12)"
            },
            {
                opacity:0,
                transform:"translate(-50%,-50%) scale(1.3)"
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
