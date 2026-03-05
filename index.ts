import * as readline from 'readline';
import Mensagens from './mensagens';
import Soma from './soma';
import Subtracao from './subtracao';
import Multiplicacao from './multiplicacao';
import Divisao from './divisao';
import Potencia from './potencia';
import Radiciacao from './radiciacao';
import Bhaskara from './bhaskara';
import ICalculo from './icalculo';

const mensagens = new Mensagens();
mensagens.mostrarIntroducao();

const leitor = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const perguntar = () => {
  leitor.question('Quais são seus números e a operação desejada?\n', (valor: string) => {
    const instrucoes = valor.trim().split(/\s+/);

    if (instrucoes.length === 1 && instrucoes[0].toUpperCase() === 'SAIR') {
      console.log('Até logo!');
      leitor.close();
      return;
    }

    const operacao = instrucoes[instrucoes.length - 1];

    if (operacao.toUpperCase() === 'BHASKARA' && instrucoes.length === 4) {
      const a = Number(instrucoes[0]);
      const b = Number(instrucoes[1]);
      const c = Number(instrucoes[2]);
      const bhaskara = new Bhaskara();
      console.log(`O resultado da operação é:\n${bhaskara.calcular(a, b, c)}\n`);
    } 
    else if (instrucoes.length === 3) {
      const numero1 = Number(instrucoes[0]);
      const numero2 = Number(instrucoes[1]);
      let resultado: number | string = 0;
      let calculo: ICalculo;

      switch (operacao) {
        case 'Somar':
          calculo = new Soma();
          resultado = calculo.calcular(numero1, numero2);
          break;
        case 'Subtrair':
          calculo = new Subtracao();
          resultado = calculo.calcular(numero1, numero2);
          break;
        case 'Multiplicar':
          calculo = new Multiplicacao();
          resultado = calculo.calcular(numero1, numero2);
          break;
        case 'Dividir':
          calculo = new Divisao();
          resultado = calculo.calcular(numero1, numero2);
          break;
        case 'Potenciar':
          calculo = new Potencia();
          resultado = calculo.calcular(numero1, numero2);
          break;
        case 'Radiciar':
          calculo = new Radiciacao();
          resultado = calculo.calcular(numero1, numero2);
          break;
        default:
          console.log('Operação inválida!\n');
          perguntar();
          return;
      }
      console.log(`O resultado da operação é: ${resultado}\n`);
    } 
    else {
      console.log('Formato inválido! Use: num1 num2 operacao\n');
    }

    perguntar();
  });
};

perguntar();