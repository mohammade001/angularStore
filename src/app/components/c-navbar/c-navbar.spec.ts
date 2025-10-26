import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CNavbar } from './c-navbar';

describe('CNavbar', () => {
  let component: CNavbar;
  let fixture: ComponentFixture<CNavbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CNavbar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CNavbar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
