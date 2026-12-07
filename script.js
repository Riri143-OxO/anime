
function verificarRespuesta() {

  let respuesta1 = document.getElementById("respuesta").value;

 
  if (respuesta1.toLowerCase().trim() === "tanjiro") {
    alert("¡Correcto :) ! La respuesta es tanjiro");
    
    document.body.style.background = "green";

    document.getElementById("resultado").textContent = "¡Correcto! + 10 puntos";
  } else {
   
    document.body.style.background = "red";

    document.getElementById("resultado").textContent = "Incorrecto. La respuesta correcta es tanjiro";
  }
}
