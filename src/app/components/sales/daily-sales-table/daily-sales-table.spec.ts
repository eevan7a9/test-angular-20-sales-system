import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DailySalesTable } from './daily-sales-table';

describe('DailySalesTable', () => {
  let component: DailySalesTable;
  let fixture: ComponentFixture<DailySalesTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DailySalesTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DailySalesTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
