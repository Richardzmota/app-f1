import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PistasPage } from './pistas.page';

describe('PistasPage', () => {
  let component: PistasPage;
  let fixture: ComponentFixture<PistasPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PistasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
