import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogPurchaseDetails } from './dialog-purchase-details';

describe('DialogPurchaseDetails', () => {
  let component: DialogPurchaseDetails;
  let fixture: ComponentFixture<DialogPurchaseDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogPurchaseDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DialogPurchaseDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
