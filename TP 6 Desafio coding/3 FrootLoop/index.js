let frutasYVerduras =
[{fruta:"banana"},{verdura:"apio"},{fruta:"manzana"},{fruta:"frutilla"},{verdura:"zanahoria"},{fruta:"kiwi"},{fruta:"sandia"},{fruta:"melon"},{verdura:"repollo"},{fruta:"mango"}];

function filtrarFrutas() {
    let frutas = frutasYVerduras.filter(item => item.fruta !== undefined).map(item => item.fruta);
    console.log('frutas: [' + frutas + ']');
}

filtrarFrutas();