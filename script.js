const vermelho = document.getElementById('vermelho');
const amarelo = document.getElementById('amarelo');
const verde = document.getElementById('verde');

let estado = 0;

function mudarCor() {
    vermelho.classList.remove('aceso');
    amarelo.classList.remove('aceso');
    verde.classList.remove('aceso');

    if (estado === 0) {
        vermelho.classList.add('aceso');
        estado = 1;
        setTimeout(mudarCor, 6000); // 6 segundos vermelho
    } else if (estado === 1) {
        verde.classList.add('aceso');
        estado = 2;
        setTimeout(mudarCor, 6000); // 6 segundos verde
    } else if (estado === 2) {
        amarelo.classList.add('aceso');
        estado = 0;
        setTimeout(mudarCor, 3000); // 3 segundos amarelo
    }
}

mudarCor();
