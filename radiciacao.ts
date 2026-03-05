import ICalculo from './icalculo';

export default class Radiciacao implements ICalculo {
  calcular(numero1: number, numero2: number): number {
    return Math.pow(numero1, 1 / numero2);
  }
}