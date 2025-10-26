import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CSearchBar } from './c-search-bar';

describe('CSearchBar', () => {
  let component: CSearchBar;
  let fixture: ComponentFixture<CSearchBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CSearchBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CSearchBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
