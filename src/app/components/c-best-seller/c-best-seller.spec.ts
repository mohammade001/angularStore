import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CBestSeller } from './c-best-seller';

describe('CBestSeller', () => {
  let component: CBestSeller;
  let fixture: ComponentFixture<CBestSeller>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CBestSeller]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CBestSeller);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
