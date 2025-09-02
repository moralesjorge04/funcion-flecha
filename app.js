


     // Función flecha
 const cuadrado = (n) => n * n;

function mostrarCuadrado(){

      let num = parseInt(document.getElementById("numero").value);
      let resultado= cuadrado(num);
      document.getElementById("resultado").innerHTML = "Resultado: " + resultado;
}