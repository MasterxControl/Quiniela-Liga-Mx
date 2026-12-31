export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A030 — LUCES DE ESTADIO 🏟️💡
    Un estadio aparece en completa oscuridad.
    Una torre de iluminación se enciende.
    Luego otra, otra y otra.
    Los reflectores barren el estadio y se cruzan en el centro.
    La luz termina iluminando el campo y revela JORNADA.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a030-contenedor">

            <div class="a030-cielo">
                <div class="a030-luna"></div>
                <div class="a030-estrellas"></div>
            </div>

            <div class="a030-estadio">

                <div class="a030-gradas gradas-izq"></div>
                <div class="a030-gradas gradas-der"></div>

                <div class="a030-torre torre-1">
                    <i></i><i></i><i></i><i></i>
                </div>

                <div class="a030-torre torre-2">
                    <i></i><i></i><i></i><i></i>
                </div>

                <div class="a030-torre torre-3">
                    <i></i><i></i><i></i><i></i>
                </div>

                <div class="a030-torre torre-4">
                    <i></i><i></i><i></i><i></i>
                </div>

                <div class="a030-campo">
                    <div class="a030-linea-central"></div>
                    <div class="a030-circulo"></div>
                    <div class="a030-area area-izq"></div>
                    <div class="a030-area area-der"></div>
                </div>

            </div>

            <div class="a030-haz haz-1"></div>
            <div class="a030-haz haz-2"></div>
            <div class="a030-haz haz-3"></div>
            <div class="a030-haz haz-4"></div>

            <div class="a030-brillo-campo"></div>

            <div class="a030-presentacion">
                <div class="a030-titulo">JORNADA</div>
                <div class="a030-numero">${numeroJornada}</div>
                <div class="a030-subtitulo">Liga MX</div>
            </div>

            <div class="a030-particulas"></div>
            <div class="a030-flash"></div>

        </div>
    `;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .a030-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            box-sizing: border-box;
            pointer-events: none;

            background:
                linear-gradient(
                    to bottom,
                    #02050b 0%,
                    #050b13 55%,
                    #020406 100%
                );

            font-family: Arial, sans-serif;
        }

        .a030-cielo {
            position: absolute;
            inset: 0;

            background:
                radial-gradient(
                    ellipse at 50% 55%,
                    rgba(72,104,133,.16),
                    transparent 52%
                );

            opacity: 0;
        }

        .a030-estrellas {
            position: absolute;
            inset: 0;

            background-image:
                radial-gradient(circle, rgba(255,255,255,.8) 0 1px, transparent 1.5px),
                radial-gradient(circle, rgba(190,220,255,.55) 0 1px, transparent 1.5px);

            background-size:
                89px 103px,
                151px 137px;

            background-position:
                13px 17px,
                61px 41px;

            opacity: .55;
        }

        .a030-luna {
            position: absolute;

            right: 12%;
            top: 11%;

            width: 62px;
            height: 62px;

            border-radius: 50%;

            background:
                radial-gradient(
                    circle at 35% 30%,
                    #fffef2,
                    #d5d8d1 62%,
                    #737a78 100%
                );

            box-shadow:
                0 0 20px rgba(224,238,232,.25);
        }

        .a030-estadio {
            position: absolute;

            left: 50%;
            bottom: -6%;

            width: 104%;
            height: 70%;

            transform:
                translateX(-50%)
                perspective(900px)
                rotateX(9deg);

            z-index: 10;

            opacity: 0;
        }

        .a030-gradas {
            position: absolute;

            bottom: 23%;

            width: 42%;
            height: 53%;

            background:
                repeating-linear-gradient(
                    to bottom,
                    #10171d 0 12px,
                    #171f25 13px 16px
                );

            border-radius:
                45% 45% 8% 8%;

            box-shadow:
                inset 0 -30px 35px rgba(0,0,0,.7),
                0 -5px 18px rgba(0,0,0,.8);
        }

        .a030-gradas::after {
            content: "";

            position: absolute;
            left: 8%;
            right: 8%;
            bottom: 12%;

            height: 3px;

            background:
                rgba(255,255,255,.12);

            box-shadow:
                0 -34px rgba(255,255,255,.08),
                0 -68px rgba(255,255,255,.06),
                0 -102px rgba(255,255,255,.045);
        }

        .a030-gradas.gradas-izq {
            left: -4%;
            transform:
                rotate(-7deg)
                skewX(-4deg);
        }

        .a030-gradas.gradas-der {
            right: -4%;
            transform:
                rotate(7deg)
                skewX(4deg);
        }

        .a030-campo {
            position: absolute;

            left: 50%;
            bottom: 7%;

            width: 64%;
            height: 48%;

            transform:
                translateX(-50%)
                perspective(700px)
                rotateX(56deg);

            background:
                repeating-linear-gradient(
                    90deg,
                    #0a321d 0 9%,
                    #0d3e22 9% 18%
                );

            border:
                3px solid rgba(205,255,214,.45);

            box-shadow:
                0 0 25px rgba(57,170,91,.12);

            overflow: hidden;
        }

        .a030-campo::before {
            content: "";

            position: absolute;
            inset: 5%;

            border:
                2px solid rgba(235,255,239,.55);
        }

        .a030-linea-central {
            position: absolute;

            left: 50%;
            top: 5%;
            bottom: 5%;

            width: 2px;

            transform:
                translateX(-50%);

            background:
                rgba(240,255,242,.6);
        }

        .a030-circulo {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 130px;
            height: 130px;

            transform:
                translate(-50%,-50%);

            border:
                2px solid rgba(240,255,242,.58);

            border-radius: 50%;
        }

        .a030-area {
            position: absolute;

            top: 27%;

            width: 18%;
            height: 46%;

            border:
                2px solid rgba(240,255,242,.48);
        }

        .a030-area.area-izq {
            left: 5%;
            border-left: 0;
        }

        .a030-area.area-der {
            right: 5%;
            border-right: 0;
        }

        .a030-torre {
            position: absolute;

            bottom: 45%;

            width: 58px;
            height: 270px;

            z-index: 25;

            opacity: 0;

            background:
                linear-gradient(
                    90deg,
                    transparent 35%,
                    #171d21 36% 43%,
                    transparent 44% 56%,
                    #171d21 57% 64%,
                    transparent 65%
                );

            transform-origin: bottom center;
        }

        .a030-torre::before {
            content: "";

            position: absolute;

            left: 50%;
            top: 0;

            width: 90px;
            height: 24px;

            transform:
                translateX(-50%)
                skewX(-10deg);

            border-radius: 4px;

            background: #171c20;

            box-shadow:
                0 3px 7px rgba(0,0,0,.8);
        }

        .a030-torre i {
            position: absolute;

            top: 4px;

            width: 9px;
            height: 9px;

            border-radius: 50%;

            background: #1a1e20;

            box-shadow:
                0 0 0 transparent;
        }

        .a030-torre i:nth-child(1) {
            left: 12px;
        }

        .a030-torre i:nth-child(2) {
            left: 31px;
        }

        .a030-torre i:nth-child(3) {
            left: 50px;
        }

        .a030-torre i:nth-child(4) {
            left: 69px;
        }

        .a030-torre.torre-1 {
            left: 8%;
            transform:
                scale(.82);
        }

        .a030-torre.torre-2 {
            left: 27%;
            transform:
                scale(.68);
        }

        .a030-torre.torre-3 {
            right: 27%;
            transform:
                scale(.68);
        }

        .a030-torre.torre-4 {
            right: 8%;
            transform:
                scale(.82);
        }

        .a030-haz {
            position: absolute;

            left: 50%;
            top: 19%;

            width: 34px;
            height: 70%;

            transform-origin:
                50% 0;

            clip-path:
                polygon(
                    35% 0,
                    65% 0,
                    100% 100%,
                    0 100%
                );

            opacity: 0;

            filter: blur(2px);

            z-index: 20;
        }

        .a030-haz::after {
            content: "";

            position: absolute;
            inset: 0;

            background:
                linear-gradient(
                    to bottom,
                    rgba(255,255,242,.92),
                    rgba(255,255,226,.36) 35%,
                    rgba(255,255,210,.09) 75%,
                    transparent
                );
        }

        .a030-haz.haz-1 {
            transform:
                translateX(-50%)
                rotate(-24deg)
                scale(.25);
        }

        .a030-haz.haz-2 {
            transform:
                translateX(-50%)
                rotate(-8deg)
                scale(.25);
        }

        .a030-haz.haz-3 {
            transform:
                translateX(-50%)
                rotate(8deg)
                scale(.25);
        }

        .a030-haz.haz-4 {
            transform:
                translateX(-50%)
                rotate(24deg)
                scale(.25);
        }

        .a030-brillo-campo {
            position: absolute;

            left: 50%;
            bottom: 21%;

            width: 700px;
            height: 360px;

            transform:
                translate(-50%,50%)
                scale(.35);

            border-radius: 50%;

            background:
                radial-gradient(
                    ellipse,
                    rgba(255,255,228,.2),
                    transparent 70%
                );

            filter: blur(25px);

            opacity: 0;

            z-index: 28;
        }

        .a030-presentacion {
            position: absolute;

            left: 50%;
            top: 49%;

            width: 100%;

            text-align: center;

            transform:
                translate(-50%,-50%)
                scale(.16);

            opacity: 0;

            z-index: 50;

            color: #fffef5;

            text-shadow:
                0 5px 12px rgba(0,0,0,.95),
                0 0 18px rgba(255,255,222,.8),
                0 0 40px rgba(255,245,184,.55);
        }

        .a030-titulo {
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 10px;
        }

        .a030-numero {
            margin-top: 8px;

            font-size: 300px;
            font-weight: 900;
            line-height: .82;

            color: #fffef2;

            text-shadow:
                0 6px 0 #77735c,
                0 10px 22px rgba(0,0,0,.95),
                0 0 16px #fffbd1,
                0 0 40px rgba(255,243,170,.75);
        }

        .a030-subtitulo {
            margin-top: 24px;

            font-size: 29px;
            font-weight: 900;
            letter-spacing: 4px;

            color: #ffd54f;

            text-shadow:
                0 0 9px rgba(255,213,79,.75);
        }

        .a030-particula {
            position: absolute;

            left: 50%;
            top: 49%;

            width: var(--tam);
            height: var(--tam);

            margin-left:
                calc(var(--tam) / -2);
            margin-top:
                calc(var(--tam) / -2);

            border-radius: 50%;

            background: #fffde4;

            box-shadow:
                0 0 6px #fff,
                0 0 17px #fff4a4;

            opacity: 0;

            z-index: 55;
        }

        .a030-flash {
            position: absolute;
            inset: 0;

            background: #fffef0;

            opacity: 0;
            z-index: 60;
        }
    `;

    contenedor.appendChild(estilo);

    const cielo =
        contenedor.querySelector(".a030-cielo");

    const estadio =
        contenedor.querySelector(".a030-estadio");

    const torres =
        [...contenedor.querySelectorAll(".a030-torre")];

    const haces =
        [...contenedor.querySelectorAll(".a030-haz")];

    const brilloCampo =
        contenedor.querySelector(".a030-brillo-campo");

    const presentacion =
        contenedor.querySelector(".a030-presentacion");

    const particulasContenedor =
        contenedor.querySelector(".a030-particulas");

    const flash =
        contenedor.querySelector(".a030-flash");

    /*
    ============================================================
    1. ESTADIO EN OSCURIDAD
    ============================================================
    */

    await cielo.animate(
        [
            { opacity: 0 },
            { opacity: .9 }
        ],
        {
            duration: 1000,
            fill: "forwards"
        }
    ).finished;

    await estadio.animate(
        [
            {
                opacity: 0,
                transform:
                    "translateX(-50%) perspective(900px) rotateX(9deg) scale(.94)"
            },
            {
                opacity: 1,
                transform:
                    "translateX(-50%) perspective(900px) rotateX(9deg) scale(1)"
            }
        ],
        {
            duration: 1000,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    2. SE ENCIENDE LA PRIMERA TORRE
    ============================================================
    */

    for (let i = 0; i < torres.length; i++) {

        const focos =
            [...torres[i].querySelectorAll("i")];

        await torres[i].animate(
            [
                { opacity: 0 },
                { opacity: 1 }
            ],
            {
                duration: 350,
                fill: "forwards"
            }
        ).finished;

        await Promise.all(
            focos.map((foco, j) =>
                foco.animate(
                    [
                        {
                            background: "#1a1e20",
                            boxShadow:
                                "0 0 0 transparent"
                        },
                        {
                            background: "#fffbd0",
                            boxShadow:
                                "0 0 8px #fffbd0, 0 0 18px rgba(255,244,160,.75)"
                        }
                    ],
                    {
                        duration: 260,
                        delay: j * 45,
                        fill: "forwards"
                    }
                ).finished
            )
        );
    }

    /*
    ============================================================
    3. LOS REFLECTORES SE ABREN
    ============================================================
    */

    await Promise.all(
        haces.map((haz, i) =>
            haz.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            `translateX(-50%)
                             rotate(${[-24,-8,8,24][i]}deg)
                             scale(.08)`
                    },
                    {
                        opacity: .55,
                        transform:
                            `translateX(-50%)
                             rotate(${[-24,-8,8,24][i]}deg)
                             scale(1)`
                    }
                ],
                {
                    duration:
                        750 + i * 100,
                    easing: "cubic-bezier(.15,.85,.2,1)",
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    4. LOS HACES BARREN EL ESTADIO
    ============================================================
    */

    await Promise.all(
        haces.map((haz, i) => {

            const base =
                [-24,-8,8,24][i];

            return haz.animate(
                [
                    {
                        opacity: .5,
                        transform:
                            `translateX(-50%)
                             rotate(${base}deg)
                             scale(1)`
                    },
                    {
                        opacity: .72,
                        transform:
                            `translateX(-50%)
                             rotate(${base + (i % 2 ? -18 : 18)}deg)
                             scale(1.08)`
                    },
                    {
                        opacity: .48,
                        transform:
                            `translateX(-50%)
                             rotate(${base}deg)
                             scale(1)`
                    }
                ],
                {
                    duration:
                        1250 + i * 80,
                    easing: "ease-in-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    5. TODOS LOS HACES CONVERGEN AL CENTRO
    ============================================================
    */

    await Promise.all(
        haces.map((haz, i) =>
            haz.animate(
                [
                    {
                        opacity: .5,
                        transform:
                            `translateX(-50%)
                             rotate(${[-24,-8,8,24][i]}deg)
                             scale(1)`
                    },
                    {
                        opacity: .85,
                        transform:
                            `translateX(-50%)
                             rotate(${[-7,-2,2,7][i]}deg)
                             scale(1.08)`
                    }
                ],
                {
                    duration: 900,
                    easing: "cubic-bezier(.2,.9,.15,1)",
                    fill: "forwards"
                }
            ).finished
        )
    );

    /*
    ============================================================
    6. EL CAMPO SE ILUMINA
    ============================================================
    */

    await brilloCampo.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,50%) scale(.35)"
            },
            {
                opacity: .95,
                transform:
                    "translate(-50%,50%) scale(1.15)"
            },
            {
                opacity: .55,
                transform:
                    "translate(-50%,50%) scale(1)"
            }
        ],
        {
            duration: 1000,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    7. APARECE JORNADA ENTRE LAS LUCES
    ============================================================
    */

    await presentacion.animate(
        [
            {
                opacity: 0,
                transform:
                    "translate(-50%,-50%) scale(.12)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1.08)"
            },
            {
                opacity: 1,
                transform:
                    "translate(-50%,-50%) scale(1)"
            }
        ],
        {
            duration: 1200,
            easing: "cubic-bezier(.14,.9,.18,1)",
            fill: "forwards"
        }
    ).finished;

    /*
    ============================================================
    8. POLVO DE LUZ
    ============================================================
    */

    const particulas = [];

    for (let i = 0; i < 24; i++) {

        const p =
            document.createElement("span");

        p.className =
            "a030-particula";

        const tam =
            3 + (i % 4);

        p.style.setProperty(
            "--tam",
            `${tam}px`
        );

        particulasContenedor.appendChild(p);
        particulas.push(p);
    }

    await Promise.all(
        particulas.map((p, i) => {

            const angulo =
                i * 15;

            const distancia =
                190 + (i % 5) * 58;

            const x =
                Math.cos(
                    angulo * Math.PI / 180
                ) * distancia;

            const y =
                Math.sin(
                    angulo * Math.PI / 180
                ) * distancia * .58;

            return p.animate(
                [
                    {
                        opacity: 0,
                        transform:
                            "translate(-50%,-50%) scale(.1)"
                    },
                    {
                        opacity: 1,
                        transform:
                            `translate(
                                calc(-50% + ${x * .35}px),
                                calc(-50% + ${y * .35}px)
                             )
                             scale(1.4)`
                    },
                    {
                        opacity: 0,
                        transform:
                            `translate(
                                calc(-50% + ${x}px),
                                calc(-50% + ${y}px)
                             )
                             scale(.1)`
                    }
                ],
                {
                    duration:
                        760 + (i % 4) * 65,
                    delay:
                        i * 18,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished;
        })
    );

    /*
    ============================================================
    9. GRAN ENCENDIDO FINAL
    ============================================================
    */

    await flash.animate(
        [
            { opacity: 0 },
            { opacity: .22 },
            { opacity: 0 }
        ],
        {
            duration: 450,
            fill: "forwards"
        }
    ).finished;

    await new Promise(
        resolve => setTimeout(resolve, 1100)
    );

    /*
    ============================================================
    10. SALIDA
    ============================================================
    */

    await Promise.all([
        presentacion.animate(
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
        ).finished,

        haces.map(haz =>
            haz.animate(
                [
                    { opacity: .5 },
                    { opacity: 0 }
                ],
                {
                    duration: 650,
                    fill: "forwards"
                }
            ).finished
        )[0]
    ]);

    await new Promise(
        resolve => setTimeout(resolve, 500)
    );
}
