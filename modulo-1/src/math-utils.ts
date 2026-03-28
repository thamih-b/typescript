/**
 * Implementa y tipa estrictamente una serie de funciones para análisis estadístico: calcularMedia(array), calcularMediana(array), filtrarAtipicos(array, limite).
Asegúrate de manejar casos límite (ej: ¿qué ocurre si el array está vacío? El tipo de retorno podría ser number | null).
 */
export function calcularMedia (dados: number[]): number | null {
    if (dados.length === 0) return null; // Proteção do if: Se a lista estiver vazia, ela para na hora e retorna null. Isso evita que o código tente dividir por zero.
    const soma = dados.reduce((acumulador, valor) => acumulador + valor, 0);
    return soma / dados.length; // soma tudo e divide por lenght, já que é uma MÉDIA
}


/**
 * Calcula a mediana (valor central após ordenação).
 * Em datasets com número par de elementos, retorna a média dos dois centrais.
 */
export function calcularMediana(dados: number[]): number | null {
  if (dados.length === 0) return null;

  const ordenado = [...dados].sort((a, b) => a - b); //[...dados] (O Clone): Isso cria uma cópia da sua lista original. É importante porque o comando .sort() do JavaScript altera a lista original ("mutação")
  // .sort((a, b) => a - b): Ordena os números do menor para o maior. Sem esse (a, b) => a - b, o JavaScript ordenaria números como se fossem texto (ex: "10" viria antes de "2").
  const meio = Math.floor(ordenado.length / 2); //Math.floor(...): Divide o tamanho da lista por 2 e arredonda para baixo para achar o índice do meio.

  if (ordenado.length % 2 !== 0) {
    return ordenado[meio];
  }
  return (ordenado[meio - 1] + ordenado[meio]) / 2;
} // O teste do resto (% 2 !== 0):

    // Se a lista for ímpar: Ela pega o número que está exatamente no meio.
    // Se a lista for par: Ela pega os dois números centrais, soma e divide por 2 (tira a média dos dois do meio).

/**
 * Filtra valores atípicos (outliers) que ultrapassam um limite máximo.
 * Ex: se limite = 100, remove qualquer peso acima de 100kg.
 * Retorna array vazio se todos forem atípicos — melhor do que explodir.
 */
export function filtrarAtipicos(dados: number[], limite: number): number[] {
  return dados.filter((valor) => valor <= limite);
}