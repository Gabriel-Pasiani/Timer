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
const alerta = document.querySelector(".alerta");
const relogio = document.querySelector(".relogio");

let msg = alerta.innerHTML;

function iniciaTimer() {
  rodando = true;
  timerId = setInterval(function () {
    i++;
    relogio.innerHTML = getTimeInSeconds(i);
  }, 1000);
}

document.addEventListener("click", function (e) {
  const elemento = e.target;

  if (elemento.classList.contains("iniciar")) {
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

  if (elemento.classList.contains("parar")) {
    relogio.classList.add("pausado");
    rodando = false;
    clearInterval(timerId);
  }

  if (elemento.classList.contains("zerar")) {
    relogio.classList.remove("pausado");
    clearInterval(timerId);
    i = 0;
    console.log(i, timerId);
    relogio.innerHTML = "00:00:00";
    rodando = false;
  }
});
