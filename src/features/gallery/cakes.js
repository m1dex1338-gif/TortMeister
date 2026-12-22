import strawberry from './assets/strawberry.webp';
import chocolate from './assets/chocolate.webp';
import blueberry from './assets/blueberry.webp';
import caramel from './assets/caramel.webp';

export const cakes = [
  {
    bakerId: 'marzipan', name: 'Ванільний торт з ягодами', image: strawberry,
    description: 'Ванільний бісквіт, полунична начинка, свіжа малина й полуниця.',
  },
  {
    bakerId: 'solodka-olia', name: 'Шоколадний торт', image: chocolate,
    description: 'Шоколадний бісквіт, ганаш і завитки темного шоколаду.',
  },
  {
    bakerId: 'torty-vid-anny', name: 'Вершковий торт з лохиною', image: blueberry,
    description: 'Вершковий крем, свіжа лохина й декор із білих квітів.',
  },
  {
    bakerId: 'vanilne-nebo', name: 'Торт із солоною карамеллю', image: caramel,
    description: 'Ванільний бісквіт, вершковий крем і солона карамель.',
  },
];
