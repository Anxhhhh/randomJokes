let joke = document.querySelector(".joke")
let setup = document.querySelector(".setup")
let delivery = document.querySelector(".dilevery")
let btn = document.querySelector("button");



  function getJoke(){
    fetch('https://v2.jokeapi.dev/joke/Any')
    .then(res => res.json())
    .then(data =>{
        if(data.type === "single"){
            joke.textContent = data.joke;
            console.log(data.type);
        }else{
            // setup.textContent = data.setup;
            // delivery.textContent = data.delivery;
            console.log(data.type); 
            joke.textContent = `${data.setup} — ${data.delivery}`;

        }
    })
  }  

btn.addEventListener("click", getJoke);

// fetch('https://v2.jokeapi.dev/joke/Any')
//   .then(res => res.json())
//   .then(data => {
//     if(data.type === "single") {
//       console.log(data.joke);
//     } else {
//       console.log(data.setup);
//       console.log(data.delivery);
//     }
//   }) 


