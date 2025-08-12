document.getElementById('btnVerificar').addEventListener('click', function() {
  const edadInput = document.getElementById('edad').value;
  const genero = document.getElementById('genero').value.toLowerCase();
  const resultado = document.getElementById('resultado');

  if (!edadInput || isNaN(edadInput) || edadInput < 0 || edadInput > 120) {
    resultado.textContent = 'Por favor, ingresa una edad  entre 0 y 120 años.';
    resultado.style.color = 'red';
    return;
  }



  const edad = Number(edadInput);

  if (genero === 'mujer') {
    if (edad >= 60) {
      resultado.textContent = 'Felicidades, podés jubilarte porque tenés 60 años o más.';
      resultado.style.color = 'green';
    } else {
      resultado.textContent = `No podés jubilarte todavía. Te faltan ${60 - edad} años para alcanzar la edad mínima.`;
      resultado.style.color = 'orange';
    }
  } else if (genero === 'hombre') {
    if (edad >= 65) {
      resultado.textContent = 'Felicidades, podés jubilarte porque tenés 65 años o más.';
      resultado.style.color = 'green';
    } else {
      resultado.textContent = `No podés jubilarte todavía. Te faltan ${65 - edad} años para alcanzar la edad mínima.`;
      resultado.style.color = 'orange';
    }
  }
});