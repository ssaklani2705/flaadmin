import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Loan3dFraudDashboardComponent } from './loan3d-fraud-dashboard.component';

describe('Loan3dFraudDashboardComponent', () => {
  let component: Loan3dFraudDashboardComponent;
  let fixture: ComponentFixture<Loan3dFraudDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Loan3dFraudDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Loan3dFraudDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
