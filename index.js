// Date Object:-

// callBack function:-

// setTimeOut():-

function Watch() {
  let container = document.getElementById("container");

  console.log("I am watch function");

  let date = new Date();

  let hour = date.getHours();

  let minutes = date.getMinutes();

  let seconds = date.getSeconds();

  let Time = `The Time is ${hour} : ${minutes} :${seconds}`;

  container.innerHTML = Time;

  console.log(Time);
}

// setTimeout(() => {
//   Watch();
// }, 5000);

setInterval(() => {
  Watch();
}, 1000);
