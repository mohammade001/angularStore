import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentPageCollection } from './component-page-collection';

describe('ComponentPageCollection', () => {
  let component: ComponentPageCollection;
  let fixture: ComponentFixture<ComponentPageCollection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentPageCollection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponentPageCollection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
