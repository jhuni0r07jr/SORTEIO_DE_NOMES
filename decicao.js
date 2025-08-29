let NOME = JSON.parse(localStorage.getItem("NOME")) || [];

window.onload = function(){
    MostrarNomes();
}

function Enviar(){
    let NomesSorteio = document.getElementById("NomesSorteio");
    let INPUT = NomesSorteio.value.trim();

    if(INPUT !== ""){
        NOME.push(INPUT);
        localStorage.setItem("NOME", JSON.stringify(NOME));
        NomesSorteio.value = "";
        MostrarNomes();
        MostrarBotaoExcluirNome()
        alert("O nome " + NOME + " foi enviado.");
    }else{
        alert("ERRO, o campo de digitar o nome está fazio.");
    }
    Sorteio() 
}

function MostrarNomes(){
    let ListaNomes = document.getElementById("ListaNomes");
    ListaNomes.innerHTML = "";
    

    for(let x = 0; x < NOME.length; x++){
        const li = document.createElement("li");
        li.textContent = NOME[x];
        ListaNomes.appendChild(li);
    }
}

function Sorteio() {
    let ResultadosSorteio = document.getElementById("ResultadosSorteio");
    ResultadosSorteio.innerHTML = "";

    if (NOME.length === 0) {
        ResultadosSorteio.innerHTML = "Nenhum nome cadastrado para sortear.";
        return;
    }

    let sorteado = NOME[Math.floor(Math.random() * NOME.length)];
    ResultadosSorteio.innerHTML = `<strong>Nome sorteado:</strong> ${sorteado}`;
}