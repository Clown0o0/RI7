# RI7 - Treinando a aplicação de interfaces

Atividade focada em **polimorfismo com Interface** (ICalculo).

## Arquivos do projeto
- `icalculo.ts` (interface)
- `soma.ts`, `subtracao.ts`, `multiplicacao.ts`, `divisao.ts`, `potencia.ts`, `radiciacao.ts`
- `bhaskara.ts`
- `mensagens.ts`
- `index.ts`
- `tsconfig.json`

## Como rodar

1. Coloque todos os arquivos na mesma pasta.
2. Abra o terminal **dentro dessa pasta**.
3. Execute (uma única vez):

```bash
npm init -y
npm install typescript @types/node ts-node --save-dev

Para iniciar a calculadora digite o comando: npx ts-node index.ts

## Como usar
10 5 Somar
20 4 Dividir
2 3 Potenciar
16 4 Radiciar
2 3 4 Bhaskara
Sair
digite: "Sair" para poder sair.
