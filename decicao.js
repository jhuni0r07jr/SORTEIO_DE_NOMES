let NOME = JSON.parse(localStorage.getItem("NOME")) || [];

window.onload = function(){
    MostrarNomes();
    Sorteio();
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

function MostrarNomes() {
    let ListaNomes = document.getElementById("ListaNomes");
    ListaNomes.innerHTML = "";

    for (let x = 0; x < NOME.length; x++) {
        const li = document.createElement("li");
        li.textContent = NOME[x];

        const BotaoExcluir = document.createElement("div");
        BotaoExcluir.innerHTML = '<img class="Lixeira" src="./ICONE/Lixeira.png">';
        BotaoExcluir.style.width = "20px";
        BotaoExcluir.style.height = "20px";
        BotaoExcluir.style.display = "inline-block";
        BotaoExcluir.style.marginLeft = "10px";
        BotaoExcluir.style.cursor = "pointer";

        // Passa o índice corretamente
        BotaoExcluir.onclick = function () {
            ExcluirNomes(x);
        };

        li.appendChild(BotaoExcluir);
        ListaNomes.appendChild(li);
    }
}

function ExcluirNomes(index){
    if(index >= 0 && index < NOME.length){
        const NomeRemovido = NOME.splice(index, 1);
        localStorage.setItem("NOME", JSON.stringify(NOME));
        MostrarNomes();
        Sorteio();
        alert("Nome removido com sucesso.");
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
    ResultadosSorteio.innerHTML = `<strong>Nome sorteado:<br><br></strong> ${sorteado}`;
}