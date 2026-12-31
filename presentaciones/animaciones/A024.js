export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A024 — CHISPAS DE FOGATA 🔥✨
    Un bosque nocturno aparece.
    Una pequeña fogata cobra vida.
    Las llamas crecen y comienzan a lanzar chispas.
    Las chispas suben, se reúnen en el aire y forman JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a024-contenedor">

            <div class="a024-cielo"></div>

            <div class="a024-luna"></div>

            <div class="a024-bosque">
                <i class="a024-arbol a1"></i>
                <i class="a024-arbol a2"></i>
                <i class="a024-arbol a3"></i>
                <i class="a024-arbol a4"></i>
                <i class="a024-arbol a5"></i>
                <i class="a024-arbol a6"></i>
            </div>

            <div class="a024-suelo"></div>

            <div class="a024-fogata">

                <div class="a024-leña l1"></div>
                <div class="a024-leña l2"></div>

                <div class="a024-llama llama-1"></div>
                <div class="a024-llama llama-2"></div>
                <div class="a024-llama llama-3"></div>

                <div class="a024-resplandor"></div>

            </div>

            <div class="a024-chispas"></div>

            <div class="a024-formacion">

                <div class="a024-trazo t1"></div>
                <div class="a024-trazo t2"></div>
                <div class="a024-trazo t3"></div>
                <div class="a024-trazo t4"></div>
                <div class="a024-trazo t5"></div>

            </div>

            <div class="a024-presentacion">
                <div class="a024-titulo">JORNADA</div>
                <div class="a024-numero">${numeroJornada}</div>
                <div class="a024-subtitulo">Liga MX</div>
            </div>

            <div class="a024-destellos"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a024-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            box-sizing: border-box;
            pointer-events: none;

            background:
                linear-gradient(
                    to bottom,
                    #02050a 0%,
                    #07111a 46%,
                    #0c0906 72%,
                    #020201 100%
                );

            font-family: Arial, sans-serif;
        }

        .a024-cielo {
            position: absolute;
            inset: 0;

            background:
                radial-gradient(
                    ellipse at 50% 58%,
                    rgba(255,127,36,.12),
                    transparent 30%
                ),
                radial-gradient(
                    ellipse at 50% 40%,
                    rgba(72,104,135,.15),
                    transparent 55%
                );

            opacity: 0;
        }

        .a024-luna {
            position: absolute;

            width: 82px;
            height: 82px;

            right: 13%;
            top: 13%;

            border-radius: 50%;

            background:
                radial-gradient(
                    circle at 35% 30%,
                    #fffbe8,
                    #d8d6c8 60%,
                    #898a84 100%
                );

            box-shadow:
                0 0 22px rgba(231,232,210,.25);

            opacity: 0;
        }

        .a024-bosque {
            position: absolute;
            inset: 0;

            z-index: 8;

            opacity: 0;
        }

        .a024-arbol {
            position: absolute;
            bottom: 24%;

            width: 0;
            height: 0;

            border-left: 85px solid transparent;
            border-right: 85px solid transparent;
            border-bottom: 250px solid #06100c;

            filter:
                drop-shadow(0 10px 8px rgba(0,0,0,.7));
        }

        .a024-arbol::after {
            content: "";

            position: absolute;

            left: -12px;
            top: 170px;

            width: 24px;
            height: 90px;

            background: #090a08;
        }

        .a024-arbol.a1 {
            left: 1%;
            transform: scale(1.05);
        }

        .a024-arbol.a2 {
            left: 15%;
            transform: scale(.72);
        }

        .a024-arbol.a3 {
            left: 28%;
            transform: scale(1.15);
        }

        .a024-arbol.a4 {
            right: 25%;
            transform: scale(.8);
        }

        .a024-arbol.a5 {
            right: 11%;
            transform: scale(1.08);
        }

        .a024-arbol.a6 {
            right: -1%;
            transform: scale(.85);
        }

        .a024-suelo {
            position: absolute;

            left: 50%;
            bottom: -8%;

            width: 125%;
            height: 42%;

            transform:
                translateX(-50%);

            border-radius: 50% 50% 0 0;

            background:
                radial-gradient(
                    ellipse at 50% 10%,
                    #152315 0%,
                    #0a1209 55%,
                    #020302 100%
                );

            z-index: 12;
        }

        .a024-fogata {
            position: absolute;

            left: 50%;
            bottom: 18%;

            width: 230px;
            height: 230px;

            transform:
                translateX(-50%)
                scale(.65);

            z-index: 25;
        }

        .a024-resplandor {
            position: absolute;

            left: 50%;
            bottom: 0;

            width: 300px;
            height: 240px;

            transform:
                translate(-50%, 30%)
                scale(.6);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(255,153,46,.38),
                    rgba(218,92,20,.12) 42%,
                    transparent 72%
                );

            filter: blur(18px);

            opacity: 0;
        }

        .a024-leña {
            position: absolute;

            left: 50%;
            bottom: 16%;

            width: 150px;
            height: 28px;

            transform-origin: 50% 50%;

            border-radius: 18px;

            background:
                linear-gradient(
                    to bottom,
                    #8a4c28,
                    #4b2617 55%,
                    #24130d
                );

            box-shadow:
                0 5px 10px rgba(0,0,0,.8);
        }

        .a024-leña.l1 {
            transform:
                translateX(-50%)
                rotate(18deg);
        }

        .a024-leña.l2 {
            transform:
                translateX(-50%)
                rotate(-18deg);
        }

        .a024-llama {
            position: absolute;

            left: 50%;
            bottom: 22%;

            border-radius:
                50% 50% 45% 45%;

            transform-origin: 50% 100%;

            filter:
                drop-shadow(
                    0 0 10px rgba(255,117,25,.65)
                );
        }

        .a024-llama::after {
            content: "";

            position: absolute;

            left: 50%;
            bottom: 7%;

            width: 48%;
            height: 62%;

            transform:
                translateX(-50%);

            border-radius:
                50% 50% 45% 45%;

            background:
                linear-gradient(
                    to top,
                    #fff2a0,
                    #ffcf4f 55%,
                    #ff8b1c
                );
        }

        .a024-llama.llama-1 {
            width: 95px;
            height: 155px;

            margin-left: -72px;

            background:
                linear-gradient(
                    to top,
                    #c83e16,
                    #ff7620 55%,
                    #ffb52d
                );
        }

        .a024-llama.llama-2 {
            width: 115px;
            height: 180px;

            margin-left: -35px;

            transform:
                scale(.9)
                rotate(5deg);

            background:
                linear-gradient(
                    to top,
                    #d94614,
                    #ff8a1e 58%,
                    #ffd34e
                );
        }

        .a024-llama.llama-3 {
            width: 78px;
            height: 140px;

            margin-left: 25px;

            transform:
                scale(.8)
                rotate(-7deg);

            background:
                linear-gradient(
                    to top,
                    #bf3914,
                    #ff6d19 58%,
                    #ffb52f
                );
        }

        .a024-chispas {
            position: absolute;
            inset: 0;

            z-index: 35;
        }

        .a024-chispa {
            position: absolute;

            left: 50%;
            bottom: 25%;

            width: var(--tam);
            height: var(--tam);

            margin-left:
                calc(var(--tam) / -2);

            border-radius: 50%;

            background: #fff2ad;

            box-shadow:
                0 0 5px #fff1a2,
                0 0 12px #ff9d28,
                0 0 22px rgba(255,92,18,.6);

            opacity: 0;
        }

        .a024-chispa::before {
            content: "";

            position: absolute;

            left: 50%;
            top: 50%;

            width: 300%;
            height: 22%;

            transform:
                translate(-50%,-50%);

            background: #fff0a2;

            border-radius: 5px;
        }

        .a024-formacion {
            position: absolute;

            left: 50%;
            top: 41%;

            width: 560px;
            height: 250px;

            transform:
                translate(-50%,-50%)
                scale(.65);

            z-index: 38;

            opacity: 0;
        }

        .a024-trazo {
            position: absolute;

            height: 3px;

            border-radius: 4px;

            background:
                linear-gradient(
                    to right,
                    transparent,
                    rgba(255,190,73,.9),
                    #fff1ae,
                    rgba(255,190,73,.9),
                    transparent
                );

            box-shadow:
                0 0 8px #ff9d2d,
                0 0 18px rgba(255,113,23,.55);

            transform-origin: left center;
        }

        .a024-trazo.t1 {
            width: 150px;
            left: 70px;
            top: 80px;
            transform: rotate(12deg);
        }

        .a024-trazo.t2 {
            width: 190px;
            left: 190px;
            top: 100px;
            transform: rotate(-20deg);
        }

        .a024-trazo.t3 {
            width: 155px;
            left: 330px;
            top: 72px;
            transform: rotate(48deg);
        }

        .a024-trazo.t4 {
            width: 170px;
            left: 295px;
            top: 160px;
            transform: rotate(160deg);
        }

        .a024-trazo.t5 {
            width: 140px;
            left: 145px;
            top: 165px;
            transform: rotate(-145deg);
        }

        .a024-presentacion {
            position: absolute;

            left: 50%;
            top: 46%;

            width: 100%;

            text-align: center;

            transform:
                translate(-50%,-50%)
                scale(.32);

            opacity: 0;

            z-index: 45;

            color: #fff7e6;

            text-shadow:
                0 4px 10px rgba(0,0,0,.95),
                0 0 24px rgba(255,134,34,.65);
        }

        .a024-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a024-numero {
            margin-top: 8px;

            font-size: 300px;
            font-weight: 900;
            line-height: .82;

            color: #fff4d8;

            text-shadow:
                0 6px 0 #704323,
                0 10px 22px rgba(0,0,0,.9),
                0 0 35px rgba(255,139,39,.62);
        }

        .a024-subtitulo {
            margin-top: 24px;

            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;

            color: #ffd54f;

            text-shadow:
                0 0 9px rgba(255,213,79,.7);
        }

        .a024-destello {
            position: absolute;

            left: 50%;
            top: 43%;

            width: 7px;
            height: 7px;

            border-radius: 50%;

            background: #fff4c4;

            box-shadow:
                0 0 8px #fff4c4,
                0 0 20px #ff9829;

            opacity: 0;

            z-index: 50;
        }
    `;

    contenedor.appendChild(estilo);

    const cielo =
        contenedor.querySelector(".a024-cielo");

    const luna =
        contenedor.querySelector(".a024-luna");

    const bosque =
        contenedor.querySelector(".a024-bosque");

    const resplandor =
        contenedor.querySelector(".a024-resplandor");

    const fogata =
        contenedor.querySelector(".a024-fogata");

    const chispasContenedor =
        contenedor.querySelector(".a024-chispas");

    const formacion =
        contenedor.querySelector(".a024-formacion");

    const presentacion =
        contenedor.querySelector(".a024-presentacion");

    const llamas =
        [...contenedor.querySelectorAll(".a024-llama")];

    /*
    ============================================================
    1. BOSQUE NOCTURNO
    ============================================================
    */

    await Promise.all([
        cielo.animate(
            [
                { opacity: 0 },
                { opacity: .9 }
            ],
            {
                duration: 1100,
                fill: "forwards"
            }
        ).finished,

        luna.animate(
            [
                {
                    opacity: 0,
                    transform: "scale(.6)"
                },
                {
                    opacity: .75,
                    transform: "scale(1)"
                }
            ],
            {
                duration: 900,
                fill: "forwards"
            }
        ).finished,

        bosque.animate(
            [
                { opacity: 0 },
                { opacity: 1 }
            ],
            {
                duration: 1200,
                fill: "forwards"
            }
        ).finished
    ]);

    /*
    ============================================================
    2. FOGATA COBRA VIDA
    ============================================================
    */

    await fogata.animate(
        [
            {
                opacity: 0,
                transform:
                    "translateX(-50%) scale(.55)"
            },
            {
                opacity: 1,
                transform:
                    "translateX(-50%) scale(1.08)"
            },
            {
                opacity: 1,
                transform:
                    "translateX(-50%) scale(.65)"
            }
        ],
        {
            duration: 1100,
            easing: "cubic-bezier(.18,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    await resplandor.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,30%) scale(.4)"
            },
            {
                opacity: .95,
                transform:
                    "translate(-50%,30%) scale(1.1)"
            },
            {
                opacity: .62,
                transform:
                    "translate(-50%,30%) scale(1)"
            }
        ],
        {
            duration: 900,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    3. LLAMAS VIVAS
    ============================================================
    */

    await Promise.all(
        llamas.map((llama, i) =>
            llama.animate(
                [
                    {
                        transform:
                            "scale(.45) translateY(35px)"
                    },
                    {
                        transform:
                            `scale(${1 + i * .08})
                             translateY(-8px)
                             rotate(${i % 2 ? 5 : -5}deg)`
                    },
                    {
                        transform:
                            `scale(${.88 + i * .05})
                             translateY(0)
                             rotate(${i % 2 ? -3 : 3}deg)`
                    }
                ],
                {
                    duration:
                        900 + i * 100,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    4. PRIMERAS CHISPAS
    ============================================================
    */

    const chispas = [];

    for (let i = 0; i < 34; i++) {

        const chispa =
            document.createElement("span");

        chispa.className =
            "a024-chispa";

        const tam =
            3 + (i % 4);

        chispa.style.setProperty(
            "--tam",
            `${tam}px`
        );

        chispasContenedor.appendChild(chispa);

        chispas.push(chispa);

        const x =
            -100 +
            ((i * 47) % 200);

        const altura =
            130 +
            ((i * 83) % 280);

        const deriva =
            ((i % 5) - 2) * 38;

        chispa.animate(
            [
                {
                    opacity: 0,
                    transform:
                        "translate(0,0) scale(.3)"
                },
                {
                    opacity: .95,
                    transform:
                        `translate(
                            ${x * .35}px,
                            -${altura * .45}px
                         )
                         scale(1.2)`
                },
                {
                    opacity: .8,
                    transform:
                        `translate(
                            ${x + deriva}px,
                            -${altura}px
                         )
                         scale(.7)`
                },
                {
                    opacity: 0,
                    transform:
                        `translate(
                            ${x + deriva * 1.5}px,
                            -${altura - 30}px
                         )
                         scale(.15)`
                }
            ],
            {
                duration:
                    1100 + (i % 7) * 120,
                delay:
                    i * 45,
                easing:
                    "cubic-bezier(.2,.75,.25,1)",
                fill: "forwards"
            }
        );
    }

    await new Promise(
        resolve => setTimeout(resolve, 2600)
    );

    /*
    ============================================================
    5. LAS CHISPAS EMPIEZAN A CONVERGER
    ============================================================
    */

    await Promise.all(
        chispas.map((chispa, i) => {

            const angulo =
                i * 137.5;

            const radio =
                250 + (i % 5) * 32;

            const x =
                Math.cos(
                    angulo * Math.PI / 180
                ) * radio;

            const y =
                Math.sin(
                    angulo * Math.PI / 180
                ) * radio * .55;

            return chispa.animate(
                [
                    {
                        opacity: .05,
                        transform:
                            `translate(${x}px,${y}px) scale(.2)`
                    },
                    {
                        opacity: .95,
                        transform:
                            `translate(${x * .35}px,${y * .35}px) scale(1.25)`
                    },
                    {
                        opacity: .9,
                        transform:
                            `translate(${x * .18}px,${y * .18}px) scale(.8)`
                    }
                ],
                {
                    duration:
                        1050 + (i % 5) * 70,
                    delay:
                        i * 20,
                    easing:
                        "cubic-bezier(.15,.85,.18,1)",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    6. APARECEN TRAZOS DE FUEGO
    ============================================================
    */

    await formacion.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.45)"
            },
            {
                opacity: .8,
                transform:
                    "translate(-50%,-50%) scale(1.05)"
            },
            {
                opacity: .6,
                transform:
                    "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 900,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    7. LAS CHISPAS FORMAN JORNADA
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.16)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1.1)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 1250,
            easing: "cubic-bezier(.14,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    8. GRAN DESTELLO
    ============================================================
    */

    await Promise.all(
        [formacion, resplandor].map(el =>
            el.animate(
                [
                    { opacity: parseFloat(getComputedStyle(el).opacity) },
                    { opacity: .95 },
                    { opacity: 0 }
                ],
                {
                    duration: 850,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished
        )
    );

    const destellosContenedor =
        contenedor.querySelector(".a024-destellos");

    const destellos = [];

    for (let i = 0; i < 22; i++) {

        const d =
            document.createElement("span");

        d.className =
            "a024-destello";

        destellosContenedor.appendChild(d);

        destellos.push(d);
    }

    await Promise.all(
        destellos.map((d, i) => {

            const angulo =
                i * 16.36;

            const distancia =
                210 + (i % 5) * 55;

            const x =
                Math.cos(
                    angulo * Math.PI / 180
                ) * distancia;

            const y =
                Math.sin(
                    angulo * Math.PI / 180
                ) * distancia * .58;

            return d.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            "translate(-50%,-50%) scale(.2)"
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(
                                calc(-50% + ${x * .4}px),
                                calc(-50% + ${y * .4}px)
                             )
                             scale(1.3)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(
                                calc(-50% + ${x}px),
                                calc(-50% + ${y}px)
                             )
                             scale(.2)`
                    }
                ],
                {
                    duration:
                        800 + (i % 4) * 70,
                    delay:
                        i * 20,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    await new Promise(
        resolve => setTimeout(resolve, 1050)
    );

    /*
    ============================================================
    9. SALIDA
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1)"
            },
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(1.12)"
            }
        ],
        {
            duration: 850,
            easing: "ease-in",
            fill: "forwards"
        }
    ).finished;

    await new Promise(
        resolve => setTimeout(resolve, 500)
    );
}
