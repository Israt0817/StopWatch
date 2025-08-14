let sec = "00";
let min = "00";
let hour = "00";
let inter = null;
let mydiv = document.querySelector(".display");
let start = document.querySelector(".B1");
let pause = document.querySelector(".B2");
let reset = document.querySelector(".B3");

start.addEventListener("click", () => {
  
  start.style.display = 'none'
  pause.style.display = 'block'
  reset.style.display = 'none';
  start.classList.remove('B1' , 't1');
  

  if (inter === null) {
    inter = setInterval(() => {
      sec = parseInt(sec) + 1;
      if (sec == "60") {
        min = parseInt(min) + 1;
        sec = "00";
        if (min == "60") {
          hour = parseInt(hour) + 1;
          min = "00";
        }
      }
      if (sec >= 1 && sec <= 9) {
        mydiv.innerHTML = `${hour} : ${min} : 0${sec} `;
        if (sec >= 1 && sec <= 9 && min >= 1 && min <= 9) {
          mydiv.innerHTML = `${hour} : 0${min} : 0${sec} `;
        }
      } else if (min >= 1 && min <= 9) {
        mydiv.innerHTML = `${hour} : 0${min} : ${sec} `;
        if (min >= 1 && min <= 9 && hour >= 1 && hour <= 9) {
          mydiv.innerHTML = `0${hour} : 0${min} : ${sec} `;
        }
      } else if (hour >= 1 && hour <= 9) {
        mydiv.innerHTML = `0${hour} : ${min} : ${sec} `;
      } else {
        mydiv.innerHTML = `${hour} : ${min} : ${sec} `;
      }
    }, 1000);
  }
});

pause.addEventListener("click", () => {
  
  start.classList.add('t1');
  start.style.display = 'block';
  reset.style.display = 'block';
  pause.style.display = 'none';
  clearInterval(inter);
  inter = null;
});

reset.addEventListener("click", () => {
  start.classList.remove('t1'); 
  start.classList.add('B1');
  pause.style.display = 'none';
  reset.style.display = 'none';
  
  clearInterval(inter);

  inter = null;
  sec = "00";

  min = "00";

  hour = "00";

  mydiv.innerHTML = `${hour} : ${min} : ${sec} `;
});
