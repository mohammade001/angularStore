import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentPageAbout } from './component-page-about';

describe('ComponentPageAbout', () => {
  let component: ComponentPageAbout;
  let fixture: ComponentFixture<ComponentPageAbout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentPageAbout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponentPageAbout);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
