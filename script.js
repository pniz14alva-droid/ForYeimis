const hero = document.getElementById("hero");
const app = document.getElementById("app");
const enterButton = document.getElementById("enterButton");

const modal = document.getElementById("modal");

const photos = document.getElementById("photos");
const notes = document.getElementById("notes");
const music = document.getElementById("music");
const fun = document.getElementById("fun");

// Entrar a la página

enterButton.addEventListener("click", () => {

    hero.style.display = "none";
    app.classList.remove("hidden");

});

// Función del modal

function openModal(title, content){

    modal.classList.remove("hidden");

    modal.innerHTML = `
        <div class="modal-content">

            <span class="close">&times;</span>

            <h2>${title}</h2>

            ${content}

        </div>
    `;

    document.querySelector(".close").onclick = () =>{
        modal.classList.add("hidden");
    };

}

// Cerrar al hacer clic fuera

modal.addEventListener("click",(e)=>{

    if(e.target === modal){

        modal.classList.add("hidden");

    }

});

// Recuerdos

const fotos = [
    "assets/img/foto1.jpg",
    "assets/img/foto2.jpg",
    "assets/img/foto3.jpg",
    "assets/img/foto4.jpg",
    "assets/img/foto5.jpg",
    "assets/img/foto6.jpg",
    "assets/img/foto7.jpg",
    "assets/img/foto8.jpg",
    "assets/img/foto9.jpg",
    "assets/img/foto10.jpg",
    "assets/img/foto11.jpg",
    "assets/img/foto12.jpg",
    "assets/img/foto13.jpg",
    "assets/img/foto14.jpg",
    "assets/img/foto15.jpg",
    "assets/img/foto16.jpg"
];

let fotoActual = 0;

photos.addEventListener("click", () => {

    fotoActual = 0;

    openModal(
        "Nuestros recuerdos 📸",
        `
        <img id="galleryImage" class="gallery" src="${fotos[0]}">

        <div class="gallery-buttons">
            <button id="prevPhoto">❮</button>
            <button id="nextPhoto">❯</button>
        </div>
        `
    );

    const img = document.getElementById("galleryImage");

    document.getElementById("nextPhoto").onclick = () => {

        fotoActual++;

        if(fotoActual >= fotos.length){
            fotoActual = 0;
        }

        img.src = fotos[fotoActual];

    };

    document.getElementById("prevPhoto").onclick = () => {

        fotoActual--;

        if(fotoActual < 0){
            fotoActual = fotos.length - 1;
        }

        img.src = fotos[fotoActual];

    };

});

// Para ti

const cartas = [

`<p>
Desde que llegaste a mi vida, muchas cosas se sienten más bonitas. 🌻
</p>`,

`<p>
Gracias por hacerme reír incluso cuando no tengo ganas.
</p>`,

`<p>
Nunca cambies esa forma tan bonita de ser. Eres increíble tal como eres. 💛
</p>`,

`<p>
Hay personas que llegan y dejan una huella. Tú eres una de ellas.
</p>`,

`<p>
Me encanta cómo puedes hacer que un día normal se convierta en un buen recuerdo.
</p>`,

`<p>
Ojalá nunca olvides lo valiosa que eres, incluso cuando tú misma lo dudes.
</p>`,

`<p>
Tu sonrisa tiene una forma muy bonita de alegrar todo alrededor. 😊
</p>`,

`<p>
Gracias por cada conversación, cada risa y cada momento compartido.
</p>`,

`<p>
Espero que cuando leas esto recuerdes lo especial que eres para mí. ❤️
</p>`,

`<p>
No importa cuántos días pasen, siempre habrá algo de ti que me haga sonreír.
</p>`,

`<p>
Ojalá esta pequeña página te recuerde cuánto te aprecio y me importas.
</p>`,

`<p>
Si algún día las cosas se ponen difíciles, recuerda que eres mucho más fuerte de lo que crees. 🌻
</p>`,

`<p>
Eres una de esas personas que hacen del mundo un lugar un poquito más bonito.
</p>`,

`<p>
Gracias por existir. A veces una persona puede cambiar un montón sin siquiera darse cuenta.
</p>`,

`<p>
Espero que sigamos creando recuerdos que algún día podamos volver a mirar con una sonrisa. 📸
</p>`

];

let cartaActual = 0;

notes.addEventListener("click",()=>{

    cartaActual = 0;

    openModal(

        "Para ti 🌻",

        `
        <div id="letter">
            ${cartas[cartaActual]}
        </div>

        <div class="gallery-buttons">
           <button id="prevPhoto">❮</button>
           <button id="nextPhoto">❯</button>
        </div>
        `

    );

    const letter = document.getElementById("letter");

    document.getElementById("nextLetter").onclick=()=>{

        cartaActual++;

        if(cartaActual>=cartas.length){

            cartaActual=0;

        }

        letter.innerHTML=cartas[cartaActual];

    }

    document.getElementById("prevLetter").onclick=()=>{

        cartaActual--;

        if(cartaActual<0){

            cartaActual=cartas.length-1;

        }

        letter.innerHTML=cartas[cartaActual];

    }

});

// Música

music.addEventListener("click",()=>{

    openModal(

        "Sunsetz 🎵",

        `
        <iframe data-testid="embed-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/playlist/0GA081mJJTPXlTRouRdc1L?utm_source=generator&si=131504dce0a342c2" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
        <br><br>

        <p style="text-align:center;font-size:18px;line-height:30px;">

        Cada vez que escucho esta canción me acuerdo de ti porque se que es tu favorita. 🌻

        <br><br>

        Gracias por todos los momentos que hemos compartido, lo aprecio mucho.

        </p>

        `

    );

});

// Tonterías

const frases=[

"😂 Tu eres tan Graciosa las cosas que haces y dices me divierten como no tienes idea.",

"🌻 Tienes una sonrisa preciosa.",

"☕ tienes hambre uwu??.",

"😆 NACER VIVIR Y DARTE UN BESO UWU .",

"💛 Gracias por estar aquí En serio.",

"✨ Eres mi persona favorita.",

"😂 Loquitaa ",

"😂 no tomes mucho Cafe o te va a dar chorro ",

"😒 six seven ",

"tienes 5 minutos para decirme el abecedario completo o el mundo EXPLOT... AHHHH 💀💀💀",

"✨ Gracias por hacer mis días mejores.",

"☕ Si tomas mucho café te voy a morder una nalga .",

"🤬imbeicl ",

"😒 six seven ",

"🕳️🕳️ UN OVNI TE VA A RAPTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAR ",

"TU SABIAS QUE LA VACA HACE MUUUUU 🧑‍🦼‍➡️",
];

fun.addEventListener("click",()=>{

    const random=frases[Math.floor(Math.random()*frases.length)];

    openModal(

        "Tonterías",

        `<p>${random}</p>`

    );

});