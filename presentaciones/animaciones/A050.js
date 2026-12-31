export async function ejecutar(contenedor, numeroJornada) {
    /*
    ============================================================
    A050 — ECLIPSE ☀️🌑
    La Luna avanza sobre el Sol, forma un eclipse total y el
    anillo de luz se concentra para revelar JORNADA 50, que
    crece hasta dominar la pantalla.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a050-contenedor">
            <div class="a050-cielo"></div>
            <div class="a050-estrellas"></div>
            <div class="a050-sol"></div>
            <div class="a050-corona"></div>
            <div class="a050-luna"></div>
            <div class="a050-destello"></div>
            <div class="a050-energia"></div>
            <div class="a050-particulas"></div>

            <div class="a050-presentacion">
                <div class="a050-titulo">JORNADA</div>
                <div class="a050-numero">${numeroJornada}</div>
                <div class="a050-subtitulo">Liga MX</div>
            </div>
        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a050-contenedor {
            position:relative;
            width:100%;
            height:100%;
            overflow:hidden;
            background:#010207;
            font-family:Arial,sans-serif;
            pointer-events:none;
        }

        .a050-cielo {
            position:absolute;
            inset:0;
            background:
                radial-gradient(circle at 50% 42%,
                    rgba(95,67,25,.16),
                    transparent 34%),
                radial-gradient(circle at 50% 65%,
                    rgba(30,37,65,.25),
                    transparent 55%),
                linear-gradient(to bottom,#010207,#050711 70%,#010207);
        }

        .a050-estrellas {
            position:absolute;
            inset:0;
            opacity:.65;
            background-image:
                radial-gradient(circle,rgba(255,255,255,.85) 0 1px,transparent 2px);
            background-size:71px 63px;
        }

        .a050-sol {
            position:absolute;
            left:50%;
            top:43%;
            width:270px;
            height:270px;
            margin:-135px;
            border-radius:50%;
            background:
                radial-gradient(circle at 38% 35%,
                    #fffbd0 0%,
                    #fff08a 10%,
                    #ffbf36 35%,
                    #ff7b0b 72%,
                    #d93d00 100%);
            box-shadow:
                0 0 35px #ffbd36,
                0 0 90px rgba(255,150,25,.75),
                0 0 180px rgba(255,100,0,.32);
            opacity:0;
            transform:scale(.25);
            z-index:10;
        }

        .a050-corona {
            position:absolute;
            left:50%;
            top:43%;
            width:360px;
            height:360px;
            margin:-180px;
            border-radius:50%;
            background:
                radial-gradient(circle,
                    transparent 0 40%,
                    rgba(255,209,74,.95) 41% 42%,
                    rgba(255,151,25,.75) 43% 45%,
                    transparent 54%);
            filter:blur(2px);
            opacity:0;
            transform:scale(.5);
            z-index:14;
        }

        .a050-luna {
            position:absolute;
            left:50%;
            top:43%;
            width:278px;
            height:278px;
            margin:-139px;
            border-radius:50%;
            background:
                radial-gradient(circle at 35% 30%,
                    #4b4b4b,
                    #17191d 50%,
                    #050608 100%);
            box-shadow:
                inset -18px -15px 35px rgba(0,0,0,.8),
                0 0 25px rgba(0,0,0,.8);
            opacity:0;
            transform:translateX(390px) scale(.95);
            z-index:20;
        }

        .a050-luna::before,
        .a050-luna::after {
            content:"";
            position:absolute;
            border-radius:50%;
            background:rgba(0,0,0,.32);
        }

        .a050-luna::before {
            width:38px;
            height:38px;
            left:62px;
            top:78px;
            box-shadow:
                75px 30px 0 9px rgba(0,0,0,.25),
                35px 90px 0 4px rgba(0,0,0,.28),
                100px 130px 0 7px rgba(0,0,0,.3);
        }

        .a050-luna::after {
            width:20px;
            height:20px;
            left:145px;
            top:65px;
            box-shadow:
                -70px 110px 0 3px rgba(0,0,0,.24),
                45px 65px 0 5px rgba(0,0,0,.2);
        }

        .a050-destello {
            position:absolute;
            left:50%;
            top:43%;
            width:30px;
            height:30px;
            margin:-15px;
            border-radius:50%;
            background:#fff;
            box-shadow:
                0 0 25px 12px #fff,
                0 0 65px 28px #ffd35b;
            opacity:0;
            transform:scale(.1);
            z-index:30;
        }

        .a050-energia {
            position:absolute;
            left:50%;
            top:43%;
            width:100px;
            height:430px;
            margin-left:-50px;
            margin-top:-20px;
            background:
                linear-gradient(to top,
                    rgba(255,207,75,.95),
                    rgba(255,167,25,.65) 42%,
                    transparent 85%);
            filter:blur(12px);
            opacity:0;
            transform:scaleY(.1);
            transform-origin:center bottom;
            z-index:25;
        }

        .a050-particulas {
            position:absolute;
            inset:0;
            z-index:35;
        }

        .a050-particula {
            position:absolute;
            left:50%;
            top:43%;
            width:6px;
            height:6px;
            border-radius:50%;
            background:#ffd96a;
            box-shadow:0 0 10px #ffbb32,0 0 22px rgba(255,170,30,.8);
            opacity:0;
        }

        .a050-presentacion {
            position:absolute;
            left:50%;
            top:50%;
            width:100%;
            text-align:center;
            z-index:60;
            opacity:0;
            transform:translate(-50%,-50%) scale(.08);
            color:#fff7d7;
            text-shadow:
                0 7px 20px #000,
                0 0 25px rgba(255,213,90,.85);
        }

        .a050-titulo {
            font-size:42px;
            font-weight:900;
            letter-spacing:10px;
        }

        .a050-numero {
            margin-top:8px;
            font-size:300px;
            line-height:.82;
            font-weight:900;
            color:#fff1ad;
            text-shadow:
                0 7px 0 #8a5d12,
                0 14px 28px rgba(0,0,0,.95),
                0 0 25px #ffe48a,
                0 0 65px rgba(255,155,20,.65);
        }

        .a050-subtitulo {
            margin-top:24px;
            font-size:29px;
            font-weight:900;
            letter-spacing:4px;
            color:#ffe8a2;
        }
    `;

    contenedor.appendChild(estilo);

    const sol = contenedor.querySelector(".a050-sol");
    const corona = contenedor.querySelector(".a050-corona");
    const luna = contenedor.querySelector(".a050-luna");
    const destello = contenedor.querySelector(".a050-destello");
    const energia = contenedor.querySelector(".a050-energia");
    const particulas = contenedor.querySelector(".a050-particulas");
    const presentacion = contenedor.querySelector(".a050-presentacion");

    /*
    ============================================================
    1. SOL APARECE
    ============================================================
    */

    await Promise.all([
        sol.animate(
            [
                {opacity:0,transform:"scale(.25)"},
                {opacity:1,transform:"scale(1.08)"},
                {opacity:1,transform:"scale(1)"}
            ],
            {
                duration:1100,
                easing:"cubic-bezier(.12,.9,.18,1)",
                fill:"forwards"
            }
        ).finished,
        corona.animate(
            [
                {opacity:0,transform:"scale(.4)"},
                {opacity:.25,transform:"scale(1)"}
            ],
            {duration:900,easing:"ease-out",fill:"forwards"}
        ).finished
    ]);

    /*
    ============================================================
    2. LUNA ENTRA Y AVANZA SOBRE EL SOL
    ============================================================
    */

    await luna.animate(
        [
            {
                opacity:0,
                transform:"translateX(390px) scale(.95)"
            },
            {
                opacity:1,
                transform:"translateX(300px) scale(.95)"
            },
            {
                opacity:1,
                transform:"translateX(120px) scale(.98)"
            },
            {
                opacity:1,
                transform:"translateX(0) scale(1)"
            },
            {
                opacity:1,
                transform:"translateX(-8px) scale(1)"
            }
        ],
        {
            duration:2600,
            easing:"cubic-bezier(.18,.78,.16,1)",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    3. ECLIPSE TOTAL — EL ANILLO NACE
    ============================================================
    */

    await Promise.all([
        sol.animate(
            [
                {opacity:1,transform:"scale(1)"},
                {opacity:.35,transform:"scale(.9)"},
                {opacity:0,transform:"scale(.78)"}
            ],
            {duration:800,easing:"ease-in",fill:"forwards"}
        ).finished,

        corona.animate(
            [
                {opacity:.25,transform:"scale(1)"},
                {opacity:1,transform:"scale(1.08)"},
                {opacity:1,transform:"scale(1.2)"}
            ],
            {duration:900,easing:"ease-out",fill:"forwards"}
        ).finished
    ]);

    /*
    ============================================================
    4. ANILLO SE INTENSIFICA
    ============================================================
    */

    await corona.animate(
        [
            {opacity:1,transform:"scale(1.2)"},
            {opacity:1,transform:"scale(1.38)"},
            {opacity:1,transform:"scale(1.18)"},
            {opacity:1,transform:"scale(1.42)"}
        ],
        {
            duration:1300,
            easing:"ease-in-out",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    5. EL ANILLO LIBERA ENERGÍA
    ============================================================
    */

    const totalParticulas = 75;

    for (let i=0;i<totalParticulas;i++) {
        const p = document.createElement("div");
        p.className = "a050-particula";
        particulas.appendChild(p);
    }

    await Promise.all([
        energia.animate(
            [
                {opacity:0,transform:"scaleY(.08)"},
                {opacity:1,transform:"scaleY(1)"},
                {opacity:.55,transform:"scaleY(.72)"}
            ],
            {
                duration:900,
                easing:"cubic-bezier(.15,.85,.15,1)",
                fill:"forwards"
            }
        ).finished,

        ...[...particulas.children].map((p,i)=>{
            const a = Math.PI*2*i/totalParticulas;
            const d = 180 + Math.random()*230;
            const dx = Math.cos(a)*d;
            const dy = Math.sin(a)*d;

            return p.animate(
                [
                    {opacity:0,transform:"translate(0,0) scale(.2)"},
                    {opacity:1,transform:`translate(${dx*.55}px,${dy*.55}px) scale(1)`},
                    {opacity:.65,transform:`translate(${dx}px,${dy}px) scale(.2)`}
                ],
                {
                    duration:850+Math.random()*500,
                    delay:i%9*12,
                    easing:"cubic-bezier(.1,.78,.2,1)",
                    fill:"forwards"
                }
            ).finished;
        })
    ]);

    /*
    ============================================================
    6. JORNADA SALE DIRECTAMENTE DEL ANILLO
    ============================================================
    */

    await destello.animate(
        [
            {opacity:0,transform:"scale(.1)"},
            {opacity:1,transform:"scale(2.5)"},
            {opacity:0,transform:"scale(6)"}
        ],
        {
            duration:600,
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
            duration:1100,
            easing:"cubic-bezier(.08,.9,.14,1)",
            fill:"forwards"
        }
    ).finished;

    /*
    ============================================================
    7. EL 50 CRECE Y EL ANILLO QUEDA DETRÁS
    ============================================================
    */

    await Promise.all([
        presentacion.animate(
            [
                {
                    transform:"translate(-50%,-50%) scale(1)"
                },
                {
                    transform:"translate(-50%,-50%) scale(1.22)"
                },
                {
                    transform:"translate(-50%,-50%) scale(1.55)"
                }
            ],
            {
                duration:1150,
                easing:"cubic-bezier(.15,.8,.12,1)",
                fill:"forwards"
            }
        ).finished,

        corona.animate(
            [
                {opacity:1,transform:"scale(1.42)"},
                {opacity:.7,transform:"scale(1.8)"},
                {opacity:.15,transform:"scale(2.35)"}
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
    8. BRILLO FINAL
    ============================================================
    */

    await energia.animate(
        [
            {opacity:.55,transform:"scaleY(.72)"},
            {opacity:.8,transform:"scaleY(1.1)"},
            {opacity:0,transform:"scaleY(1.8)"}
        ],
        {
            duration:850,
            easing:"ease-out",
            fill:"forwards"
        }
    ).finished;

    await new Promise(resolve=>setTimeout(resolve,1200));

    /*
    ============================================================
    9. CIERRE
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity:1,
                transform:"translate(-50%,-50%) scale(1.55)"
            },
            {
                opacity:0,
                transform:"translate(-50%,-50%) scale(1.68)"
            }
        ],
        {
            duration:750,
            easing:"ease-in",
            fill:"forwards"
        }
    ).finished;

    await new Promise(resolve=>setTimeout(resolve,350));
}
