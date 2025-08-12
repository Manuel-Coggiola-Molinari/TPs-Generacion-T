const body = document.body;
const img = document.querySelector('.img');
let estaClickeando = false;

body.addEventListener('mousedown', function (e){
estaClickeando = true;
});

body.addEventListener('mouseup', function (e){
estaClickeando = false;
});

body.addEventListener('mousemove', function (e) {
  if(estaClickeando) {
      img.style.top = e.clientY + 'px';
      img.style.left = e.clientX + 'px';
    } 
});

