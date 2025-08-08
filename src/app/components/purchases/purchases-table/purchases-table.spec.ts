import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PurchasesTable } from './purchases-table';

describe('PurchasesTable', () => {
  let component: PurchasesTable;
  let fixture: ComponentFixture<PurchasesTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PurchasesTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PurchasesTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
