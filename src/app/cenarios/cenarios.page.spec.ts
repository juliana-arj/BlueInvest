import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CenariosPage } from './cenarios.page';

describe('CenariosPage', () => {
  let component: CenariosPage;
  let fixture: ComponentFixture<CenariosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CenariosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
