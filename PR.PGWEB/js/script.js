// MENU
function toggleMenu(){
  const menu = document.getElementById("menu");
  menu.classList.toggle("activo");
}

/* BIMESTRE 1 */
function sumar(){
let a = parseFloat(document.getElementById("a").value);
let b = parseFloat(document.getElementById("b").value);
document.getElementById("res1").innerText = a + b;
}

function restar(){
let a = parseFloat(document.getElementById("a").value);
let b = parseFloat(document.getElementById("b").value);
document.getElementById("res1").innerText = a - b;
}

function multiplicar(){
let a = parseFloat(document.getElementById("a").value);
let b = parseFloat(document.getElementById("b").value);
document.getElementById("res1").innerText = a * b;
}

function dividir(){
let a = parseFloat(document.getElementById("a").value);
let b = parseFloat(document.getElementById("b").value);
document.getElementById("res1").innerText = a / b;
}

/* BIMESTRE 2 */
let contador = 0;

function colorFondo(){
document.body.style.background = "#1e3c72";
}

function mostrarTexto(){
document.getElementById("texto").style.display = "block";
}

function contarClicks(){
contador++;
document.getElementById("contador").innerText = contador;
}

function cambiarImagen(){
document.getElementById("imagen").src = "img/logo.png";
}

/* BIMESTRE 3 */
function validarNombre(){
let nombre = document.getElementById("nombre").value;
alert("Nombre ingresado: " + nombre);
}

function validarCorreo(){
let correo = document.getElementById("correo").value;
alert("Correo ingresado: " + correo);
}

function calcularPromedio(){
let n1 = parseFloat(document.getElementById("n1").value);
let n2 = parseFloat(document.getElementById("n2").value);
let n3 = parseFloat(document.getElementById("n3").value);
let prom = (n1+n2+n3)/3;
document.getElementById("prom").innerText = prom;
}

function parImpar(){
let num = parseInt(document.getElementById("numero").value);
document.getElementById("par").innerText = (num % 2 === 0) ? "Es Par" : "Es Impar";
}

/* BIMESTRE 4 */
let numeroSecreto = Math.floor(Math.random()*10)+1;

function numeroAleatorio(){
document.getElementById("random").innerText = Math.floor(Math.random()*100);
}

function adivinarNumero(){
let intento = parseInt(document.getElementById("intento").value);
if(intento === numeroSecreto){
document.getElementById("mensaje").innerText = "Correcto!";
}else{
document.getElementById("mensaje").innerText = "Intenta otra vez";
}
}

function iniciarTimer(){
let tiempo = 0;
setInterval(()=>{
tiempo++;
document.getElementById("timer").innerText = tiempo;
},1000);
}

function agregarLista(){
let item = document.getElementById("item").value;
let li = document.createElement("li");
li.textContent = item;
document.getElementById("lista").appendChild(li);
}