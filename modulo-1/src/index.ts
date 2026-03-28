import { calcularMedia, calcularMediana, filtrarAtipicos } from "./math-utils.js";

const pesosPacientes: number [] = [3.2, 4.5, 6.1, 3.8, 150.0, 4.2, 5.0, 3.9, 200.0, 4.7];

console.log ("=== Relatório Estastístico da Clínica ===");

const media = calcularMedia(pesosPacientes);
console.log (`Mediana (com atípicos): ${media?.toFixed(2) ?? "Sem dados"} kg`);
// ${media?.toFixed(2)...}: O ?. (Optional Chaining) é uma segurança. Ele diz: "Se a média existir, arredonde para 2 casas decimais. Se for null, não quebre o código".
// ?? "Sem dados": Esse é o operador de coalescência nula. Se o resultado da esquerda for null ou undefined, ele exibe o texto "Sem dados".

const mediana = calcularMediana(pesosPacientes);
console.log (`Média (com atípicos): ${mediana?.toFixed(2) ?? "Sem dados"} kg`);

// Filtramos os High Faes disfarçados de animais (>= 100kg)
const pesosFiltrados = filtrarAtipicos(pesosPacientes, 99);
console.log (`Pacientes após filtro: ${pesosFiltrados}`);

const mediaFiltrada = calcularMedia(pesosFiltrados);
console.log (`Média (sem atípicos): ${mediaFiltrada?.toFixed(2) ?? "Sem dados"} kg`);
// O ?. é optional chaining — acessa .toFixed() apenas se media não for null. O ?? é nullish coalescing — retorna o valor da direita se o da esquerda for null ou undefined.

// Teste do caso limite: array vazio
const resultadoVazio = calcularMedia([]);
console.log (`Médio do array vazio: ${resultadoVazio ?? "null - tratado com segurança"}`);