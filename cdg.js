const pagina = document.querySelector('.pagina');
const pagina2 = document.querySelector('.pagina2');
const pagina3 = document.querySelector('.pagina3');
const pagina4 = document.querySelector('.pagina4');
const pagina5 = document.querySelector('.pagina5');

document.getElementById('botao').onclick = function () {
  pagina.style.display = 'none';
  pagina2.style.display = 'inline-block';
  pagina3.style.display = 'none';
  pagina4.style.display = 'none';
  pagina5.style.display = 'none';
   
};
document.getElementById('botao2').onclick = function () {
  pagina.style.display = 'none';
 pagina2.style.display = 'none';
pagina3.style.display = 'inline-block';
pagina4.style.display = 'none';
pagina5.style.display = 'none';
 
};
document.getElementById('botao3').onclick = function () {
  pagina.style.display = 'none';
  pagina2.style.display = 'none';
 pagina3.style.display = 'none';
 pagina4.style.display = 'inline-block';
 pagina5.style.display = 'none';
   
};
document.getElementById('botao4').onclick = function () {
  pagina.style.display = 'none';
  pagina2.style.display = 'none';
  pagina3.style.display = 'none';
  pagina4.style.display = 'none';
  pagina5.style.display = 'inline-block';
    
};
document.getElementById('botao5').onclick = function () {
  pagina.style.display = 'inline-block';
 pagina2.style.display = 'none';
 pagina3.style.display = 'none';
 pagina4.style.display = 'none';
 pagina5.style.display = 'none';
  
};
/*
document.getElementById('botao6').onclick = function () {
  pagina.style.display = 'none';
 pagina2.style.display = 'none';
 pagina3.style.display = 'none';
 pagina4.style.display = 'none';
 pagina5.style.display = 'none';

};*/

