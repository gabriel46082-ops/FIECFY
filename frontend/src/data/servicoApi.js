async function buscarMusicas() {
 
const resposta = await fetch('https://api.spotify')

const dados = await resposta.json();

console.log(dados);

return dados;
    
}