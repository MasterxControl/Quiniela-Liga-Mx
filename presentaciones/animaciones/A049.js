export async function ejecutar(contenedor, numeroJornada) {
    /*
    ============================================================
    A049 — FUEGOS ARTIFICIALES 🎆
    Cohetes suben, explotan en el cielo y sus partículas terminan
    formando la Jornada.
    ============================================================
    */

    contenedor.innerHTML = `
        <div class="a049-contenedor">
            <div class="a049-cielo"></div>
            <div class="a049-estrellas"></div>
            <div class="a049-cohetes"></div>
            <div class="a049-explosiones"></div>
            <div class="a049-particulas-finales"></div>
            <div class="a049-flash"></div>

            <div class="a049-presentacion">
                <div class="a049-titulo">JORNADA</div>
                <div class="a049-numero">${numeroJornada}</div>
                <div class="a049-subtitulo">Liga MX</div>
            </div>
        </div>
    `;

    const estilo = document.createElement("style");
    estilo.textContent = `
        .a049-contenedor {
            position:relative;
            width:100%;
            height:100%;
            overflow:hidden;
            background:#02040b;
            font-family:Arial,sans-serif;
            pointer-events:none;
        }

        .a049-cielo {
            position:absolute;
            inset:0;
            background:
                radial-gradient(circle at 50% 65%, rgba(35,50,90,.35), transparent 48%),
                linear-gradient(to bottom,#01030a,#050816 65%,#02030a);
        }

        .a049-estrellas {
            position:absolute;
            inset:0;
            opacity:.7;
            background-image:
                radial-gradient(circle,rgba(255,255,255,.8) 0 1px,transparent 2px);
            background-size:83px 71px;
        }

        .a049-cohetes,
        .a049-explosiones,
        .a049-particulas-finales {
            position:absolute;
            inset:0;
            z-index:20;
        }

        .a049-rastro {
            position:absolute;
            width:4px;
            height:90px;
            border-radius:50%;
            background:linear-gradient(to top,transparent,#fff);
            box-shadow:0 0 10px rgba(180,220,255,.9);
            transform-origin:center bottom;
        }

        .a049-explosion {
            position:absolute;
            width:18px;
            height:18px;
            border-radius:50%;
            transform:translate(-50%,-50%) scale(.1);
            opacity:0;
            background:radial-gradient(circle,#fff 0 8%,#ffe16a 18%,#ff7a28 45%,transparent 70%);
            box-shadow:0 0 35px 15px rgba(255,170,60,.25);
        }

        .a049-particula {
            position:absolute;
            left:50%;
            top:45%;
            width:6px;
            height:6px;
            border-radius:50%;
            background:#fff;
            box-shadow:0 0 8px currentColor,0 0 18px currentColor;
            opacity:0;
        }

        .a049-flash {
            position:absolute;
            inset:0;
            z-index:70;
            background:#fff;
            opacity:0;
        }

        .a049-presentacion {
            position:absolute;
            left:50%;
            top:48%;
            width:100%;
            text-align:center;
            z-index:80;
            opacity:0;
            transform:translate(-50%,-50%) scale(.08);
            color:#fff;
            text-shadow:
                0 7px 20px #000,
                0 0 25px rgba(255,220,120,.9);
        }

        .a049-titulo {
            font-size:42px;
            font-weight:900;
            letter-spacing:10px;
        }

        .a049-numero {
            margin-top:8px;
            font-size:300px;
            line-height:.82;
            font-weight:900;
            color:#fff8d7;
            text-shadow:
                0 6px 0 #8b6416,
                0 12px 28px #000,
                0 0 25px #ffe38a,
                0 0 65px rgba(255,160,35,.7);
        }

        .a049-subtitulo {
            margin-top:24px;
            font-size:29px;
            font-weight:900;
            letter-spacing:4px;
            color:#ffe8a8;
        }
    `;

    contenedor.appendChild(estilo);

    const cohetes = contenedor.querySelector(".a049-cohetes");
    const explosiones = contenedor.querySelector(".a049-explosiones");
    const finales = contenedor.querySelector(".a049-particulas-finales");
    const flash = contenedor.querySelector(".a049-flash");
    const presentacion = contenedor.querySelector(".a049-presentacion");

    const puntos = [
        {x:28,y:35},
        {x:70,y:30},
        {x:50,y:24},
        {x:39,y:44},
        {x:63,y:43}
    ];

    function crearExplosion(x,y,indice) {
        const e = document.createElement("div");
        e.className = "a049-explosion";
        e.style.left = `${x}%`;
        e.style.top = `${y}%`;
        explosiones.appendChild(e);

        const colores = ["#ffd84d","#68d8ff","#ff6f9f","#b99cff","#fff"];
        const cantidad = 34 + indice * 4;
        const particulas = [];

        for (let i=0;i<cantidad;i++) {
            const p = document.createElement("div");
            p.className = "a049-particula";
            p.style.left = `${x}%`;
            p.style.top = `${y}%`;
            p.style.color = colores[(i+indice)%colores.length];
            p.style.background = colores[(i+indice)%colores.length];
            explosiones.appendChild(p);
            particulas.push(p);
        }

        return {e,particulas};
    }

    async function lanzar(punto, indice) {
        const r = document.createElement("div");
        r.className = "a049-rastro";
        r.style.left = `${punto.x}%`;
        r.style.top = `96%`;
        cohetes.appendChild(r);

        await r.animate(
            [
                {transform:"translateY(0) scaleY(.25)",opacity:0},
                {transform:`translateY(${-(96-punto.y)*7}px) scaleY(1)`,opacity:1},
                {transform:`translateY(${-(96-punto.y)*7}px) scaleY(.2)`,opacity:0}
            ],
            {duration:850,easing:"cubic-bezier(.2,.85,.2,1)",fill:"forwards"}
        ).finished;

        r.remove();

        const exp = crearExplosion(punto.x,punto.y,indice);

        await exp.e.animate(
            [
                {opacity:0,transform:"translate(-50%,-50%) scale(.1)"},
                {opacity:1,transform:"translate(-50%,-50%) scale(4)"},
                {opacity:0,transform:"translate(-50%,-50%) scale(8)"}
            ],
            {duration:650,easing:"ease-out",fill:"forwards"}
        ).finished;

        await Promise.all(exp.particulas.map((p,i) => {
            const a = Math.PI*2*i/exp.particulas.length;
            const d = 100 + Math.random()*180;
            const dx = Math.cos(a)*d;
            const dy = Math.sin(a)*d;

            return p.animate(
                [
                    {opacity:0,transform:"translate(0,0) scale(.2)"},
                    {opacity:1,transform:`translate(${dx*.45}px,${dy*.45}px) scale(1)`},
                    {opacity:.9,transform:`translate(${dx}px,${dy}px) scale(.7)`},
                    {opacity:0,transform:`translate(${dx*1.18}px,${dy*1.18+55}px) scale(.2)`}
                ],
                {
                    duration:900+Math.random()*500,
                    delay:i%5*18,
                    easing:"cubic-bezier(.12,.72,.2,1)",
                    fill:"forwards"
                }
            ).finished;
        }));
    }

    await new Promise(r=>setTimeout(r,500));

    // Tres primeras explosiones.
    await Promise.all([
        lanzar(puntos[0],0),
        lanzar(puntos[1],1),
        lanzar(puntos[2],2)
    ]);

    // Dos explosiones más, culminando con una central.
    await Promise.all([
        lanzar(puntos[3],3),
        lanzar(puntos[4],4)
    ]);

    // Gran explosión central.
    const gran = crearExplosion(50,36,8);
    await gran.e.animate(
        [
            {opacity:0,transform:"translate(-50%,-50%) scale(.1)"},
            {opacity:1,transform:"translate(-50%,-50%) scale(7)"},
            {opacity:0,transform:"translate(-50%,-50%) scale(13)"}
        ],
        {duration:900,easing:"ease-out",fill:"forwards"}
    ).finished;

    // Las nuevas partículas forman la Jornada visualmente.
    const texto = String(numeroJornada);
    const off = document.createElement("canvas");
    off.width = 500;
    off.height = 300;
    const ctx = off.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.font = "900 260px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(texto,250,150);

    const data = ctx.getImageData(0,0,500,300).data;
    const puntosTexto = [];

    for (let y=10;y<290;y+=12) {
        for (let x=10;x<490;x+=12) {
            const a = data[(y*500+x)*4+3];
            if (a > 100) puntosTexto.push({x,y});
        }
    }

    const seleccion = puntosTexto.filter((_,i)=>i%2===0).slice(0,260);

    await Promise.all(seleccion.map((pos,i)=>{
        const p = document.createElement("div");
        p.className = "a049-particula";
        p.style.left = "50%";
        p.style.top = "48%";
        p.style.color = "#ffe16a";
        p.style.background = "#ffe16a";
        finales.appendChild(p);

        const startX = (Math.random()-.5)*900;
        const startY = (Math.random()-.5)*500;
        const targetX = (pos.x-250)*1.05;
        const targetY = (pos.y-150)*1.05;

        return p.animate(
            [
                {
                    opacity:0,
                    transform:`translate(${startX}px,${startY}px) scale(.2)`
                },
                {
                    opacity:1,
                    transform:`translate(${startX*.35}px,${startY*.35}px) scale(1)`
                },
                {
                    opacity:1,
                    transform:`translate(${targetX}px,${targetY}px) scale(.8)`
                }
            ],
            {
                duration:1000+(i%8)*15,
                delay:i%7*8,
                easing:"cubic-bezier(.12,.85,.16,1)",
                fill:"forwards"
            }
        ).finished;
    }));

    await new Promise(r=>setTimeout(r,300));

    await presentacion.animate(
        [
            {opacity:0,transform:"translate(-50%,-50%) scale(.06)"},
            {opacity:1,transform:"translate(-50%,-50%) scale(1.1)"},
            {opacity:1,transform:"translate(-50%,-50%) scale(1)"}
        ],
        {duration:1050,easing:"cubic-bezier(.1,.9,.16,1)",fill:"forwards"}
    ).finished;

    await new Promise(r=>setTimeout(r,1100));

    await flash.animate(
        [{opacity:0},{opacity:.65},{opacity:0}],
        {duration:350,easing:"ease-out",fill:"forwards"}
    ).finished;

    await new Promise(r=>setTimeout(r,800));

    await presentacion.animate(
        [
            {opacity:1,transform:"translate(-50%,-50%) scale(1)"},
            {opacity:0,transform:"translate(-50%,-50%) scale(1.08)"}
        ],
        {duration:700,easing:"ease-in",fill:"forwards"}
    ).finished;

    await new Promise(r=>setTimeout(r,350));
}
