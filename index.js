import { AbrigoAnimais } from "./src/abrigo-animais.js";

// Pega os argumentos da linha de comando
const [brinquedosPessoa1, brinquedosPessoa2, ordemAnimais] = process.argv.slice(2); // usar slice pra tirar o indicie do node e do arquivo

// Instancia a classe
const abrigo = new AbrigoAnimais();

// Executa o método passando os 3 parâmetros que botar no node 
const resultado = abrigo.encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais);

console.log("Resultado:");
console.log(resultado.lista);
console.log("Erro:", resultado.erro);

// Exemplo de execução: node index.js "RATO,BOLA" "RATO,NOVELO" "Rex,Fofo,Luna,Max" = vai dar erro pois não tem luna nen max no abrigo