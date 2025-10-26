import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CProductItem } from './c-product-item';

describe('CProductItem', () => {
  let component: CProductItem;
  let fixture: ComponentFixture<CProductItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CProductItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CProductItem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
