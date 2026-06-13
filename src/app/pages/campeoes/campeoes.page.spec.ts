import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CampeoesPage } from './campeoes.page';

describe('CampeoesPage', () => {
  let component: CampeoesPage;
  let fixture: ComponentFixture<CampeoesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CampeoesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
