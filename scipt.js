
function calcularRank(vitoria, derrota){
    let nomeDoHeroi = "Tito"
    let somaDoRank = vitoria - derrota;
    let totalDePartidas = vitoria + derrota;
    let rank = "";

    if(somaDoRank < 10){
        rank = "Ferro";
    }else if(somaDoRank >= 11 && somaDoRank <= 20 ){
        rank = "Bronze";
    }else if(somaDoRank >= 21 && somaDoRank <= 50 ){
        rank = "Prata";
    }else if(somaDoRank >= 51 && somaDoRank <= 80 ){
        rank = "Ouro";
    }else if(somaDoRank >= 81 && somaDoRank <= 90 ){
        rank = "Diamante";
    }else if(somaDoRank >= 91 && somaDoRank <= 100 ){
        rank = "Lendário";
    }else{
        rank = "Imortal";
    }

    return `O Herói ${nomeDoHeroi} tem um saldo de | ${vitoria} Vitórias | ${derrota} Derrota | Total de ${somaDoRank} | Total de partidas jogadas ${totalDePartidas} | o herói se encontra no nível ${rank}  `
}

console.log(calcularRank (88,10));