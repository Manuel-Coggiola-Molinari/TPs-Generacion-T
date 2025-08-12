document.getElementById('btnVerificar').addEventListener('click', function() {
const notaInput = document.getElementById('nota').value;
const resultado = document.getElementById('resultado');
if (!notaInput || isNaN(notaInput) || notaInput < 0 || notaInput > 10) {
    resultado.textContent = 'La calificacion debe ser entre 0 y 10';
    resultado.style.color = 'red';
    return;
  }
  const nota = Number(notaInput);
  if(nota>=8){
    resultado.textContent = 'Aprobaste con una nota excelente, felicidades!!';
        resultado.style.color = 'green'; 
  }
  else if(nota>=6){
        resultado.textContent = 'Aprobaste, felicidades';
        resultado.style.color = 'green'; 
  }
  else if(nota==5){
        resultado.textContent = 'Casi apruebas, debes esforzarte un poco mas';
        resultado.style.color = 'orange'; 
  }
  else if(nota>=3){
        resultado.textContent = 'Tu nota es baja, debes esforzarte mas';
        resultado.style.color = 'red'; 
  }
  else{
        resultado.textContent = 'Tu nota es muy baja, debes esforzarte mucho mas';
        resultado.style.color = 'red';  
  }
});