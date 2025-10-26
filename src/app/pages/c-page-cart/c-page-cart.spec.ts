import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CPageCart } from './c-page-cart';

describe('CPageCart', () => {
  let component: CPageCart;
  let fixture: ComponentFixture<CPageCart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CPageCart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CPageCart);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
