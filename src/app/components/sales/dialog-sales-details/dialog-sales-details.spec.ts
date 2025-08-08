import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogSalesDetails } from './dialog-sales-details';

describe('DialogSalesDetails', () => {
  let component: DialogSalesDetails;
  let fixture: ComponentFixture<DialogSalesDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogSalesDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DialogSalesDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
