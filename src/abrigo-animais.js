class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex: { especie: "cão", brinquedos: ["RATO", "BOLA"] },
      Mimi: { especie: "gato", brinquedos: ["BOLA", "LASER"] },
      Fofo: { especie: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
      Zero: { especie: "gato", brinquedos: ["RATO", "BOLA"] },
      Bola: { especie: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      Bebe: { especie: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      Loco: { especie: "jabuti", brinquedos: ["SKATE", "RATO"] },
    };

  // pega todos os brinquedos válidos, tira repetidos e coloca
  // em um Set para validação depois
    this.brinquedosValidos = new Set(
      Object.values(this.animais).flatMap(a => a.brinquedos)
    );
  }

  // metodo pra transformar string em um array de strings maiusculas
  _parseList(str) {
    return str.split(",").map(s => s.trim().toUpperCase());
  }

  // Verifica se a lista de brinquedos da pessoa contém todos os brinquedos favoritos do
  //  animal na ordem correta (mesmo que intercalando outros).
  contemNaOrdem(favoritos, brinquedosPessoa) {
    let pos = 0;
    for (let b of brinquedosPessoa) {
      if (b === favoritos[pos]) pos++;
      if (pos === favoritos.length) return true;
    }
    return pos === favoritos.length;
  }

   // metodo principal, retorna um objeto com erro ou lista
   encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
   
    // transforma as strings de brinquedos em arrays
    const p1 = this._parseList(brinquedosPessoa1);
    const p2 = this._parseList(brinquedosPessoa2);
    
    // transforma a string de ordem dos animais em array e tira espaços em branco
    const ordemOriginal = ordemAnimais.split(",").map(s => s.trim());

    // valida animais da ordem original e detecta se tem repetidos ou inválidos
    const listaAnimaisSet = new Set();
    for (const a of ordemOriginal) {
      if (!this.animais[a]) return { erro: "Animal inválido", lista: false };
      if (listaAnimaisSet.has(a)) return { erro: "Animal inválido", lista: false };
      listaAnimaisSet.add(a);
    }

   // valida brinquedos da pessoa 1
  const set1 = new Set();
  for (const b of p1) {
   if (!this.brinquedosValidos.has(b)) 
     return { erro: "Brinquedo inválido", lista: false };
   if (set1.has(b)) 
    return { erro: "Brinquedo inválido", lista: false };
   set1.add(b); 
  }

// valida brinquedos da pessoa 2
  const set2 = new Set();
  for (const b of p2) {
   if (!this.brinquedosValidos.has(b)) 
    return { erro: "Brinquedo inválido", lista: false };
   if (set2.has(b))
   return { erro: "Brinquedo inválido", lista: false };
   set2.add(b);
}

    // variáveis para controle  (máximo 3 adoções e 1 gato por pessoa)
    let gatosP1 = 0, gatosP2 = 0, adocoesP1 = 0, adocoesP2 = 0;
    // objeto para armazenar os resultados das adoções e depois jogar la no final
    const resultados = {};

    // checa se a pessoa 1 e a pessoa 2 podem adotar (se tem todos os brinquedos na ordem correta)
    for (const nome of ordemOriginal) {
      const animal = this.animais[nome];
      let pode1 = this.contemNaOrdem(animal.brinquedos, p1);
      let pode2 = this.contemNaOrdem(animal.brinquedos, p2);


      // Regras de limite de adoções e de gatos
       if (adocoesP1 >= 3) pode1 = false;
       if (adocoesP2 >= 3) pode2 = false;
       if (animal.especie === "gato") {
       if (gatosP1 >= 1) pode1 = false;
       if (gatosP2 >= 1) pode2 = false;
       }

      // caso especial do Loco
       if (nome === "Loco") {
       if (adocoesP1 + adocoesP2 > 0) {
         pode1 = adocoesP1 < 3;
         pode2 = adocoesP2 < 3;
      if (pode1 && pode2) pode2 = false; // prioriza pessoa 1 se os dois podem
  }
}

// Agora decidir quem adota
  if (pode1 && !pode2) {
    resultados[nome] = "pessoa 1";
    adocoesP1++;
    if (animal.especie === "gato") gatosP1++;
  } else if (!pode1 && pode2) {
    resultados[nome] = "pessoa 2";
    adocoesP2++;
  if (animal.especie === "gato") gatosP2++;
  } else if (pode1 && pode2) {
    resultados[nome] = "abrigo"; // se ambos podem adotar fica no abrigo
  } else {
    resultados[nome] = "abrigo"; // qualquer outro caos fica no abrigo
}
}
   
const lista = Object.keys(resultados) // pega os nomes dos animais
.sort().map(n => `${n} - ${resultados[n]}`); // mapeia cada animal para pessoa/abrigo em ordem alfabetica para não dar erro com os testes
return { erro: false, lista };
  }
}
export { AbrigoAnimais as AbrigoAnimais };