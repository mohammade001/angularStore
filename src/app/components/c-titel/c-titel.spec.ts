import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CTitel } from './c-titel';

describe('CTitel', () => {
  let component: CTitel;
  let fixture: ComponentFixture<CTitel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CTitel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CTitel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
