import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SimulacaoPage } from './simulacao.page';

describe('SimulacaoPage', () => {
  let component: SimulacaoPage;
  let fixture: ComponentFixture<SimulacaoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SimulacaoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
