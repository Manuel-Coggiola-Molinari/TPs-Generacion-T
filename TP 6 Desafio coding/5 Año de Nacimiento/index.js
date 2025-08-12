let personas = [
  { nombre: "Juan", edad: 19 },
  { nombre: "Mario", edad: 22 }
];

function agregarAñoNacimiento(personas) {
  const añoActual = new Date().getFullYear();

  return personas.map(persona => {
    return {
      ...persona, 
      añoNacimiento: añoActual - persona.edad 
    };
  });
}

let personasConNacimiento = agregarAñoNacimiento(personas);

console.log(personasConNacimiento);
