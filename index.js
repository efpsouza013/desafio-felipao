let nome = "Homem - Aranha"
let xp = 25000
let nivel = "Nenhum"

if (xp >= 10001){
    nivel = "Radiante"
}else if (xp >= 9001){
    nivel = "Imortal"
}else if (xp >= 8001){
    nivel = "Ascendente"
}else if (xp >= 7001){
    nivel = "Platina"
}else if (xp >= 5001){
    nivel = "Ouro"
}else if (xp >= 2001){
    nivel = "Prata"
}else if (xp >= 1000){
    nivel = "Bronze"
}else {
    nivel = "Ferro"
}
console.log('O Herói de nome ' + nome + ' está no nível ' + nivel)