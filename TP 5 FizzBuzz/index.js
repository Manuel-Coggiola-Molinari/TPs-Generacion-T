document.getElementById('enviado').addEventListener('click', function(){
    const n = Number(document.getElementById('cant').value);
    const multiplo1 = Number(document.getElementById('mult1').value);
    const multiplo2 = Number(document.getElementById('mult2').value);

    let arr = new Array(n);

    for(let i = 1; i <= n; i++){
        if(i % multiplo1 === 0 && i % multiplo2 === 0)
            arr[i] = 'BestiaPop,';
        else if(i % multiplo1 === 0)
            arr[i] = 'Bestia,';
        else if(i % multiplo2 === 0)
            arr[i] = 'Pop,';
        else
            arr[i] = i + ',';
    }

    document.getElementById('salida').innerHTML = arr.join(' ');
});