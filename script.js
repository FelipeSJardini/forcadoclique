var pontuacao = 0;
var forcaClique = 1;
var upgradeCusto = 50

const pontuacaoEl = document.getElementById("pontuacao");
const botaoCliqueEl = document.getElementById("botaoClique");
const upgradeCustoEl = document.getElementById("upgradeCusto");
const forcaCliqueEl = document.getElementById("forcaClique")

botaoCliqueEl.addEventListener("click", ()=>{
    pontuacao = pontuacao+forcaClique
    atualizarTela()
})

upgradeCustoEl.addEventListener("click", ()=>{
    if(pontuacao>= upgradeCusto){
        forcaClique = forcaClique + 1;
        pontuacao = pontuacao - upgradeCusto;
        upgradeCusto = Math.floor(upgradeCusto * 1.1)
        atualizarTela()
    }else{
        alert("Precisa de mais pontos!")
    }
})

function atualizarTela(){
    pontuacaoEl.textContent = pontuacao;
    forcaCliqueEl.textContent = forcaClique
    upgradeCustoEl.textContent = `Upgrade (+1 por clique) - Custa ${upgradeCusto} pontos`
}