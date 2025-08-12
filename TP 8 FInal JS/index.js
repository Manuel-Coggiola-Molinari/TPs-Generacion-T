const words = [
 'californication',
 'plataforma5',
 'black',
 'summer',
 'flea',
 'aeroplane',
 'peppers',
 'unlimited',
 'arcadium',
 'love',
 'getaway',
 'stadium',
 'quixoticelixer',
 'quarter',
 'snow',
 'dylan',
 'zephyr',
 'funky',
 'chili'
];

let palabraAleatoria = '', time = 10, score = 0, timerInterval = setInterval(actualizarTiempo, 1000);;

function randmomWords() {
    return words[Math.floor(Math.random() * words.length)];
}

function addToDOM(){
    palabraAleatoria = randmomWords();
    document.getElementById('randomWord').innerHTML = palabraAleatoria;
}

addToDOM();

document.getElementById('text').addEventListener('keydown', (e) => {
    if(e.key === 'Enter'){
        let palabraIngresada = document.getElementById('text').value.toLowerCase();
        if(palabraIngresada === palabraAleatoria){
            time += 3;
            document.getElementById('text').value = '';
            addToDOM();
            updateScore();
        }
    }
});

function actualizarTiempo(){
    time--;
    document.getElementById('timeSpan').innerText = time;
    if(time === 0)
    {
        clearInterval(timerInterval);
        gameOver();
    }
}

function updateScore() {
    score++;
    document.getElementById('score').innerHTML = score;
}

function gameOver(){
    const perdio = document.getElementById('end-game-container');
    perdio.innerHTML = `
        <h1>Se acabo el tiempo</h1>
        <p>Tu puntuación final es: ${score}</p>
        <button onclick="location.reload()">Volvé a empezar</button>
    `;
}