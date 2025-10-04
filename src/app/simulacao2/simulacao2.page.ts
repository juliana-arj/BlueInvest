import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-simulacao2',
  templateUrl: './simulacao2.page.html',
  styleUrls: ['./simulacao2.page.scss'],
    standalone: false,

})
export class Simulacao2Page implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  simulacoes = [
    { titulo: 'Simulação 1', data: ' Data-16/08/2005', lucro: '9000 Reais', aberto: false },
    { titulo: 'Simulação 2', data: ' Data-16/08/2005', lucro: '5000 Reais', aberto: false },
    { titulo: 'Simulação 3', data: ' Data-16/08/2005', lucro: '7500 Reais', aberto: false },
  ];

  toggleCard(index: number, abrir: boolean) {
    this.simulacoes[index].aberto = abrir;
  }
}




