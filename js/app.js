const gerarBtn = document.getElementById('gerar');
const numeroInput = document.getElementById('numero');
const tabuadaList = document.getElementById('tabuada');

gerarBtn.addEventListener('click', () => {
  const numero = parseInt(numeroInput.value);
  tabuadaList.innerHTML = '';
  
  if (isNaN(numero)) {
    alert('Digite um número válido!');
    return;
  }

  for (let i = 1; i <= 12; i++) {
    const li = document.createElement('li');
    li.textContent = `${numero} × ${i} = ${numero * i}`;
    tabuadaList.appendChild(li);
  }
});
