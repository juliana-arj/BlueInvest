import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Simulacao2Page } from './simulacao2.page';

describe('Simulacao2Page', () => {
  let component: Simulacao2Page;
  let fixture: ComponentFixture<Simulacao2Page>;

  beforeEach(() => {
    fixture = TestBed.createComponent(Simulacao2Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
