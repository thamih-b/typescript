# Arquitetura do Módulo 2

## Decisões de Modelagem

### Por que `interface` para Estudante e Matéria?
Representam entidades do domínio real com estrutura hierárquica.
Interfaces permitem extensão futura sem quebrar contratos existentes.

### Por que `type` para EstadoMatricula?
É uma união de tipos — construção que `interface` não suporta nativamente.
Uniões discriminadas exigem `type` para combinar os três estados.

### Por que genéricos em `obterRecurso<T>`?
Sem genéricos, o retorno seria `any` ou precisaríamos de uma função
por tipo de dado. Com `<T>`, uma única função serve para Estudante[],
Asignatura[], ou qualquer entidade futura, sem perder segurança de tipos.

### Por que `RespostaAPI<T>` e não retorno direto?
Padroniza TODAS as respostas da aplicação. Facilita tratamento de
erros centralizado. É o padrão da indústria para camadas de serviço.