import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentlatestCollection } from './componentlatest-collection';

describe('ComponentlatestCollection', () => {
  let component: ComponentlatestCollection;
  let fixture: ComponentFixture<ComponentlatestCollection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentlatestCollection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponentlatestCollection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
