import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentPageHome } from './component-page-home';

describe('ComponentPageHome', () => {
  let component: ComponentPageHome;
  let fixture: ComponentFixture<ComponentPageHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentPageHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponentPageHome);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
