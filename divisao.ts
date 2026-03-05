import ICalculo from './icalculo';

export default class Divisao implements ICalculo {
  calcular(numero1: number, numero2: number): number {
    return numero1 / numero2;
  }
}