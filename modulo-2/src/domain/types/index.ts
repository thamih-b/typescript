// ~~*~~ Entidades base ~~*~~
export interface Estudante {
  readonly numeroMatricula: string;       // id, readonly = imutável após criação
  nomeCompleto: string;
  email: string;
  anoIngresso: number;
  mediaGeral?: number;       // calculada, pode não existir ainda
}

export interface Materia {
    readonly id: string;
    nomeClase: string;
    creditos: number;
    prof: string;
    obrigatoria: boolean;
}


// ~~*~~ União Discriminada: EstadoMatricula ~~*~~
// Cada interface representa um estado REAL e EXCLUSIVO.
// Não existe "matrícula ativa E suspensa ao mesmo tempo".

export interface MatriculaAtiva {
  tipo: "ACTIVA";
  materias: Materia[];     // só existe quando ativa
}

export interface MatriculaSuspensa {
    tipo: "SUSPENDIDA";
    motivoSuspensao: string; //obrigatório ao suspender
}

export interface MatriculaFinalizada {
    tipo: "FINALIZADA";
    notaMedia: number; //só existe ao finalizar
}

export type EstadoMatricula = MatriculaAtiva | MatriculaSuspensa | MatriculaFinalizada;

// ~~*~~ Função geradora de relatório ~~*~~

export function gerarRelatorio (estado: EstadoMatricula): string {
    switch (estado.tipo) {
        case "ACTIVA":
            return `Matrícula ativa com ${estado.materias.length} disciplinas: ` + estado.materias.map((a) => a.nomeClase). join(", ");

        case "SUSPENDIDA":
            return `Matrícula suspensa. Motivo: ${estado.motivoSuspensao}`;

        case "FINALIZADA":
            return `Matrícula finalizada. Nota média: ${estado.notaMedia.toFixed(2)}`
        //VERIFICAÇÃO EXAUSTIVA ADD A SEGUIR:
        default:
            //Se um dia surgir por exemplo estado de "TRANSFERIDA" e não for tratado (com case), o compilador vai gritar aqui. Parece que o _ vem antes da palavra referente a tratar isso.
            const _exaustivo: never = estado;
            throw new Error(`Estado não tratado: ${JSON.stringify(_exaustivo)}`);

    }
}