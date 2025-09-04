import { mostrarCantidad, obtenerNeto } from "./totalizador";

const first = document.querySelector("#cantidad");

const second = document.querySelector("#precio");
const form = document.querySelector("#totalizador-form");
const estado = document.querySelector("#estado");  
const div = document.querySelector("#resultado-div");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const firstNumber = Number.parseInt(first.value);
  const secondNumber = Number.parseFloat(second.value);

  div.innerHTML = "<p>Cantidad de Items: " + mostrarCantidad(firstNumber) + "</p> <p>Precio por Item: "+mostrarCantidad(secondNumber)
    +"<p>Precio Neto: "+ obtenerNeto(firstNumber,secondNumber) +"<p>Estado: "+ estado.value;
});
