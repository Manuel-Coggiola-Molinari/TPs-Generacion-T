function comparar(num1, num2, pal) {
    let primera = pal[0];
    let ultima = pal[pal.length - 1];

    if(num1 > num2) 
        console.log(num1);
    else if(num2 > num1)
        console.log(num2);
    else{
        console.log(primera + ultima);
    }

}

function enviar() {
    const num1 = parseInt(document.getElementById("num1").value);
    const num2 = parseInt(document.getElementById("num2").value);
    const pal = document.getElementById("pal").value;

    comparar(num1, num2, pal);
}



