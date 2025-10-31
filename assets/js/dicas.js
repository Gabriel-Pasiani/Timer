// Com a nova versão não é necessario armazenar as classes em variavias pois iremos fazer isso abaixo

// const relogio = document.querySelector(".relogio");
// const iniciar = document.querySelector(".iniciar");
// const parar = document.querySelector(".parar");
// const zerar = document.querySelector(".zerar");
// const alerta = document.querySelector(".alerta");

// // ------------------------------------------------- //
function getTimeInSeconds(seconds) {
  const hora = new Date(seconds * 1000);
  return hora.toLocaleTimeString("pt-BR", {
    hour12: false,
    timeZone: "GMT",
  });
}

let i = 0;
let timerId = null;
let rodando = false;
let msg = alerta.innerHTML;

function iniciaTimer() {
  rodando = true;
  timerId = setInterval(function () {
    i++;
    relogio.innerHTML = getTimeInSeconds(i);
  }, 1000);
}

document.addEventListener('click', function(e) {
  // Aqui estamos ouvindo todos os clicks do document
  // com target, estamos armazenando o evento capturado na variavel 'elemento'
  const elemento = e.target

  // se dentro do elemento tiver a class  
  if(elemento.classList.contains('iniciar')) {
    //acontece isso
      if (rodando === false) {
    relogio.classList.remove("pausado");
    iniciaTimer(i);
  } else {
    alerta.innerHTML = "O time já está rodando";
    setTimeout(() => {
      alerta.innerHTML = "";
    }, 3000);
  }
  }

  // se dentro do elemento tiver a class 
  if(elemento.classList.contains('parar')) {
    // acontece isso
  relogio.classList.add("pausado");
  rodando = false;
  clearInterval(timerId);
  }

// se dentro do elemento... etc
// Isso faz o codigo ficar mais limpo e mais leve
  if(elemento.classList.contains('zerar')) {
      clearInterval(timerId);
  i = 0;
  console.log(i, timerId);
  relogio.innerHTML = "00:00:00";
  rodando = false;
  }
})

// Ja que estavamos selecionando o mesmo evenetoListener para iniciar, parar e zerar
// é mais simples selecionar tudo ( Linha29 )

// iniciar.addEventListener("click", function (e) {
//   if (rodando === false) {
//     relogio.classList.remove("pausado");
//     iniciaTimer(i);
//   } else {
//     alerta.innerHTML = "O time já está rodando";
//     setTimeout(() => {
//       alerta.innerHTML = "";
//     }, 3000);
//   }
// });

// parar.addEventListener("click", function (e) {
//   relogio.classList.add("pausado");
//   rodando = false;
//   clearInterval(timerId);
// });

// zerar.addEventListener("click", function (e) {
//   clearInterval(timerId);
//   i = 0;
//   console.log(i, timerId);
//   relogio.innerHTML = "00:00:00";
//   rodando = false;
// });
