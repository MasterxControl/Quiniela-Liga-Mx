export async function ejecutar(contenedor, numeroJornada) {

    /*
    ============================================================
    A011 — HUMO

    El humo asciende desde la parte inferior.
    Se acumula, gira y cubre la pantalla.
    Al disiparse lentamente descubre JORNADA, número y Liga MX.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a011-contenedor">
            <div class="a011-fondo"></div>
            <div class="a011-bruma"></div>

            <div class="a011-humo">
                ${Array.from({ length: 34 }, (_, i) => `<span style="--i:${i}"></span>`).join("")}
            </div>

            <div class="a011-remolino">
                <span></span><span></span><span></span><span></span>
            </div>

            <div class="a011-presentacion">
                <div class="a011-titulo">JORNADA</div>
                <div class="a011-numero">${numeroJornada}</div>
                <div class="a011-subtitulo">Liga MX</div>
            </div>

            <div class="a011-humo-frontal">
                ${Array.from({ length: 12 }, () => `<span></span>`).join("")}
            </div>
        </div>
    `;

    const estilo = document.createElement("style");
    estilo.textContent = `
        .a011-contenedor {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            pointer-events: none;
            box-sizing: border-box;
            font-family: Arial, sans-serif;
            background: #08090c;
        }

        .a011-fondo {
            position: absolute;
            inset: 0;
            background:
                radial-gradient(circle at 50% 72%, rgba(115,118,120,.28), transparent 36%),
                linear-gradient(to bottom, #15171b 0%, #090a0d 65%, #030405 100%);
        }

        .a011-bruma {
            position: absolute;
            inset: -15%;
            background:
                radial-gradient(ellipse at 50% 70%, rgba(185,185,185,.16), transparent 32%),
                radial-gradient(ellipse at 30% 55%, rgba(145,145,145,.10), transparent 25%),
                radial-gradient(ellipse at 72% 48%, rgba(160,160,160,.09), transparent 24%);
            filter: blur(24px);
            opacity: 0;
        }

        .a011-humo {
            position: absolute;
            left: 50%;
            bottom: -8%;
            width: 520px;
            height: 105%;
            transform: translateX(-50%);
            z-index: 8;
            opacity: 0;
        }

        .a011-humo span {
            position: absolute;
            left: calc(8% + (var(--i) * 2.5%));
            bottom: calc((var(--i) % 9) * 5% - 4%);
            width: calc(90px + (var(--i) % 6) * 22px);
            height: calc(90px + (var(--i) % 5) * 28px);
            border-radius: 50%;
            background:
                radial-gradient(circle at 40% 40%, rgba(225,225,225,.24), rgba(105,108,112,.16) 48%, rgba(30,31,34,0) 72%);
            filter: blur(15px);
            transform: translate(-50%, 0) scale(.45);
            opacity: .05;
        }

        .a011-remolino {
            position: absolute;
            left: 50%;
            top: 48%;
            width: 480px;
            height: 330px;
            transform: translate(-50%, -50%) scale(.25);
            opacity: 0;
            z-index: 12;
        }

        .a011-remolino span {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 100%;
            height: 100px;
            border: 18px solid rgba(170,172,175,.16);
            border-left-color: transparent;
            border-right-color: transparent;
            border-radius: 50%;
            filter: blur(12px);
            transform: translate(-50%, -50%) rotate(var(--r, 0deg));
        }

        .a011-remolino span:nth-child(1) { --r: 0deg; }
        .a011-remolino span:nth-child(2) { --r: 16deg; }
        .a011-remolino span:nth-child(3) { --r: -16deg; }
        .a011-remolino span:nth-child(4) { --r: 32deg; }

        .a011-presentacion {
            position: absolute;
            left: 50%;
            top: 50%;
            width: 100%;
            text-align: center;
            transform: translate(-50%, -50%) scale(.7);
            opacity: 0;
            z-index: 18;
            color: #f4f4f4;
            text-shadow:
                0 2px 8px rgba(0,0,0,.95),
                0 0 22px rgba(255,255,255,.25);
        }

        .a011-titulo {
            font-size: 40px;
            font-weight: 900;
            letter-spacing: 10px;
            margin-bottom: 12px;
        }

        .a011-numero {
            font-size: 300px;
            font-weight: 900;
            line-height: .82;
            color: #d8d9da;
            text-shadow:
                0 5px 0 #6c6d6e,
                0 10px 22px rgba(0,0,0,.9),
                0 0 35px rgba(255,255,255,.25);
        }

        .a011-subtitulo {
            margin-top: 24px;
            font-size: 28px;
            font-weight: 900;
            letter-spacing: 4px;
            color: #ffd54f;
            text-shadow: 0 0 10px rgba(255,213,79,.35);
        }

        .a011-humo-frontal {
            position: absolute;
            inset: 0;
            z-index: 25;
            overflow: hidden;
        }

        .a011-humo-frontal span {
            position: absolute;
            left: calc(var(--x, 0) * 1%);
            bottom: -80px;
            width: 170px;
            height: 170px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(150,152,154,.28), rgba(70,72,75,.12) 55%, transparent 74%);
            filter: blur(16px);
            opacity: 0;
        }

        .a011-humo-frontal span:nth-child(1) { --x: 4; }
        .a011-humo-frontal span:nth-child(2) { --x: 13; }
        .a011-humo-frontal span:nth-child(3) { --x: 23; }
        .a011-humo-frontal span:nth-child(4) { --x: 32; }
        .a011-humo-frontal span:nth-child(5) { --x: 41; }
        .a011-humo-frontal span:nth-child(6) { --x: 50; }
        .a011-humo-frontal span:nth-child(7) { --x: 59; }
        .a011-humo-frontal span:nth-child(8) { --x: 68; }
        .a011-humo-frontal span:nth-child(9) { --x: 77; }
        .a011-humo-frontal span:nth-child(10) { --x: 86; }
        .a011-humo-frontal span:nth-child(11) { --x: 18; }
        .a011-humo-frontal span:nth-child(12) { --x: 72; }
    `;
    contenedor.appendChild(estilo);

    const humo = [...contenedor.querySelectorAll(".a011-humo span")];
    const bruma = contenedor.querySelector(".a011-bruma");
    const remolino = contenedor.querySelector(".a011-remolino");
    const presentacion = contenedor.querySelector(".a011-presentacion");
    const frontal = [...contenedor.querySelectorAll(".a011-humo-frontal span")];

    // 1. El humo comienza a salir desde abajo.
    await Promise.all(
        humo.map((particula, i) =>
            particula.animate(
                [
                    {
                        opacity: 0,
                        transform: `translate(${(i % 7 - 3) * 18}px, 80px) scale(.35)`
                    },
                    {
                        opacity: .28,
                        transform: `translate(${(i % 5 - 2) * 34}px, -160px) scale(.9)`
                    },
                    {
                        opacity: .18,
                        transform: `translate(${(i % 9 - 4) * 48}px, -620px) scale(1.35)`
                    }
                ],
                {
                    duration: 2400 + (i % 8) * 130,
                    delay: (i % 10) * 90,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished
        )
    );

    // 2. La pantalla comienza a llenarse de humo.
    await bruma.animate(
        [
            { opacity: 0 },
            { opacity: .8 },
            { opacity: .92 }
        ],
        {
            duration: 1200,
            easing: "ease-in-out",
            fill: "forwards"
        }
    ).finished;

    // 3. El humo gira y asciende.
    await remolino.animate(
        [
            {
                opacity: 0,
                transform: "translate(-50%, -50%) scale(.25) rotate(-20deg)"
            },
            {
                opacity: .75,
                transform: "translate(-50%, -50%) scale(1) rotate(35deg)"
            },
            {
                opacity: .55,
                transform: "translate(-50%, -56%) scale(1.18) rotate(85deg)"
            }
        ],
        {
            duration: 1700,
            easing: "cubic-bezier(.2,.8,.2,1)",
            fill: "forwards"
        }
    ).finished;

    // 4. El humo se abre lentamente en el centro.
    await Promise.all([
        bruma.animate(
            [
                { opacity: .92 },
                { opacity: .62 },
                { opacity: .34 }
            ],
            {
                duration: 1300,
                easing: "ease-out",
                fill: "forwards"
            }
        ).finished,

        remolino.animate(
            [
                { opacity: .55, transform: "translate(-50%, -56%) scale(1.18) rotate(85deg)" },
                { opacity: .3, transform: "translate(-50%, -68%) scale(1.5) rotate(130deg)" },
                { opacity: 0, transform: "translate(-50%, -82%) scale(1.8) rotate(170deg)" }
            ],
            {
                duration: 1500,
                easing: "ease-in",
                fill: "forwards"
            }
        ).finished,

        presentacion.animate(
            [
                { opacity: 0, transform: "translate(-50%, -44%) scale(.65)" },
                { opacity: .5, transform: "translate(-50%, -50%) scale(.9)" },
                { opacity: 1, transform: "translate(-50%, -50%) scale(1)" }
            ],
            {
                duration: 1300,
                easing: "cubic-bezier(.2,.9,.2,1)",
                fill: "forwards"
            }
        ).finished
    ]);

    // 5. Unas últimas columnas de humo pasan por delante.
    await Promise.all(
        frontal.map((particula, i) =>
            particula.animate(
                [
                    {
                        opacity: 0,
                        transform: "translateY(80px) scale(.55)"
                    },
                    {
                        opacity: .32,
                        transform: `translate(${(i % 3 - 1) * 35}px, -220px) scale(1)`
                    },
                    {
                        opacity: 0,
                        transform: `translate(${(i % 5 - 2) * 55}px, -520px) scale(1.45)`
                    }
                ],
                {
                    duration: 1400 + i * 70,
                    delay: i * 45,
                    easing: "ease-out",
                    fill: "forwards"
                }
            ).finished
        )
    );

    // 6. La presentación se desvanece hacia arriba, como humo.
    await presentacion.animate(
        [
            {
                opacity: 1,
                transform: "translate(-50%, -50%) scale(1)"
            },
            {
                opacity: .8,
                transform: "translate(-50%, -58%) scale(1.03)"
            },
            {
                opacity: 0,
                transform: "translate(-50%, -76%) scale(1.12)"
            }
        ],
        {
            duration: 1100,
            easing: "ease-in",
            fill: "forwards"
        }
    ).finished;

    // 7. Último hilo de humo antes de terminar.
    await bruma.animate(
        [
            { opacity: .34 },
            { opacity: .12 },
            { opacity: 0 }
        ],
        {
            duration: 850,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    await new Promise(resolve => setTimeout(resolve, 500));
}
