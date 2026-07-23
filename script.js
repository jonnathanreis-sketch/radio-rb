/*==========================================
RÁDIO RB
SCRIPT PRINCIPAL
==========================================*/

// Header muda ao rolar

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "#07152d";
        header.style.boxShadow = "0 10px 35px rgba(0,0,0,.35)";

    } else {

        header.style.background = "rgba(7,21,45,.70)";
        header.style.boxShadow = "none";

    }

});

// Rolagem suave dos links

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        const destino = document.querySelector(this.getAttribute("href"));

        if(destino){

            e.preventDefault();

            destino.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

// Programa em destaque

const programas = [

    {

        nome:"Momento da Culinária",

        apresentador:"Bianca",

        horario:"10:00 às 10:20"

    },

    {

        nome:"Day-to-Day News",

        apresentador:"Rafaella e Maria Heloísa",

        horario:"10:00 às 10:20"

    },

    {

        nome:"Music RB",

        apresentador:"Maria Eduarda e Driele",

        horario:"12:00 às 13:00"

    },

    {

        nome:"Túnel do Tempo",

        apresentador:"Adriana",

        horario:"12:00 às 13:00"

    },

    {

        nome:"Podcast Rádio RB",

        apresentador:"Felipe, Caio e Pietro",

        horario:"14:40 às 15:00"

    },

    {

        nome:"CopaCast",

        apresentador:"Jonnathan e Nilmar",

        horario:"14:40 às 15:00"

    }

];

let indice = 0;

const tituloAoVivo = document.querySelector(".on-air-text h2");
const descricaoAoVivo = document.querySelector(".on-air-text p");
const horarioAoVivo = document.querySelector(".on-air-info div");

function trocarPrograma(){

    if(!tituloAoVivo) return;

    tituloAoVivo.textContent = programas[indice].nome;

    descricaoAoVivo.innerHTML =
        "Apresentação de <strong>" +
        programas[indice].apresentador +
        "</strong>";

    horarioAoVivo.innerHTML =
        '<i class="fa-regular fa-clock"></i> ' +
        programas[indice].horario;

    indice++;

    if(indice >= programas.length){

        indice = 0;

    }

}

// troca automática a cada 8 segundos
setInterval(trocarPrograma,8000);

// inicia imediatamente
trocarPrograma();
/*==========================================
PLAYER
==========================================*/

const audio = document.getElementById("radioAudio");

const playButton = document.getElementById("playButton");

const volume = document.getElementById("volume");

if(audio && playButton){

    playButton.addEventListener("click",()=>{

        if(audio.paused){

            audio.play();

            playButton.innerHTML='<i class="fa-solid fa-pause"></i>';

        }else{

            audio.pause();

            playButton.innerHTML='<i class="fa-solid fa-play"></i>';

        }

    });

}

if(volume && audio){

    volume.addEventListener("input",()=>{

        audio.volume=volume.value/100;

    });

}
/*==========================================
MENU MOBILE
==========================================*/

const menu = document.querySelector(".menu");

const menuMobile = document.querySelector(".menu-mobile");

menuMobile.addEventListener("click",()=>{

    menu.classList.toggle("active");

});
function pesquisar(){

    const texto = document
        .getElementById("pesquisa")
        .value
        .toLowerCase();

    if(texto.includes("music")){

        window.location.href="pages/music-rb.html";

    }else if(texto.includes("culin")){

        window.location.href="pages/momento-da-culinaria.html";

    }else if(texto.includes("day")){

        window.location.href="pages/day-to-day.html";

    }else if(texto.includes("tunel")){

        window.location.href="pages/tunel-do-tempo.html";

    }else if(texto.includes("podcast")){

        window.location.href="pages/podcast.html";

    }else if(texto.includes("copa")){

        window.location.href="pages/copacast.html";

    }else{

        alert("Nenhum programa encontrado.");

    }

}
/*=========================================
PRELOADER
=========================================*/

window.addEventListener("load", function(){

    document.getElementById("preloader").classList.add("hide");

});