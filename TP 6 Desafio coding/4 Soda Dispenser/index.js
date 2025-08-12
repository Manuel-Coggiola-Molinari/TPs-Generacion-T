let gaseosas = ["cocacola", "sprite", "fanta", "seven up"];
let unidades = [10, 5, 0, 12];

function verificarStock(gaseosas, unidades, solicitada){
    if(solicitada === "cocacola"){
        if(unidades[0] != 0)
            console.log("Hay stock de cocacola");     
        else
            console.log("No hay stock de cocacola");
    }else if(solicitada === "sprite"){
        if(unidades[1] != 0)
            console.log("Hay stock de sprite");
        else
            console.log("No hay stock de sprite");
    }else if(solicitada === "fanta"){
        if(unidades[2] != 0)
            console.log("Hay stock de fanta");
        else
            console.log("No hay stock de fanta");
    }else
        if(unidades[3] != 0)
            console.log("Hay stock de seven up");
        else
            console.log("No hay stock de seven up");
}


document.getElementById('verificarStock').addEventListener('click', function(){
const solicitada = document.getElementById('gaseosa').value;

verificarStock(gaseosas, unidades, solicitada);

});