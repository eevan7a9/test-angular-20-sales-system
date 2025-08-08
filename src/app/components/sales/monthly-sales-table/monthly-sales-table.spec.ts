import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlySalesTable } from './monthly-sales-table';

describe('MonthlySalesTable', () => {
  let component: MonthlySalesTable;
  let fixture: ComponentFixture<MonthlySalesTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonthlySalesTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MonthlySalesTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
