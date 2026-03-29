import type { EstadoMatricula, Estudante, Materia } from "../domain/types/index.js";

// Interface genérica 
interface RespostaAPI<T> {
    codigoStatus: number;
    sucesso: boolean;
    dados:T;
    erros?:string[];
}
 
//Banco de dados simulado 
const bancoDados = {
    estudantes: [
        { numeroMatricula: "EST-001", nomeCompleto: "Lila Brown", email: "lilabrown@estudantehogwarts.uk", anoIngresso: 1991},
        { numeroMatricula: "EST-002", nomeCompleto: "Neville Longbottom", email: "nevillelongbottom", anoIngresso: 1991}
    ] as Estudante[],

    materias: [
        {id: "MAT-001", nome: "Defesa contra as Artes das Trevas", creditos: 6, professorResponsavel: "Prof. Snape", obrigatoria: true},
        {id: "MAT-002", nome: "Adivinhação", creditos: 4, professorResponsavel: "Profª Trelawney", obrigatoria: false}
    ]
};

/**
 * Método genérico que simula uma chamada à base de dados.
 * O <T> garante que quem chamar recebe um tipo específico, não um 'any'.
 * setTimeout simula a latência de rede (300ms).
 */
export async function obterRecurso<T>(endpoint: string): Promise<RespostaAPI<T>> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
        
      if (endpoint === "/estudantes") {
        resolve({
          codigoStatus: 200,
          sucesso: true,
          dados: bancoDados.estudantes as T
        });
      } else if (endpoint === "/materias") {
        resolve({
          codigoStatus: 200,
          sucesso: true,
          dados: bancoDados.materias as T
        });
      } else {
        // Simula erro 404
        resolve({
          codigoStatus: 404,
          sucesso: false,
          dados: [] as T,
          erros: [`Endpoint '${endpoint}' não encontrado`]
        });
      }

    }, 300);
  });
}

// ── Teste no próprio arquivo ────────────────────────────────────
async function main() {
  const resposta = await obterRecurso<Estudante[]>("/estudantes");

  if (resposta.sucesso) {
    // TypeScript sabe que resposta.dados é Estudante[] aqui
    resposta.dados.forEach((e) => console.log(`${e.numeroMatricula} — ${e.nomeCompleto}`));
  } else {
    console.error(resposta.erros);
  }
}

main();
