import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentPageContact } from './component-page-contact';

describe('ComponentPageContact', () => {
  let component: ComponentPageContact;
  let fixture: ComponentFixture<ComponentPageContact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentPageContact]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponentPageContact);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
