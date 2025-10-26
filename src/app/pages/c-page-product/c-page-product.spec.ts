import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CPageProduct } from './c-page-product';

describe('CPageProduct', () => {
  let component: CPageProduct;
  let fixture: ComponentFixture<CPageProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CPageProduct]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CPageProduct);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
