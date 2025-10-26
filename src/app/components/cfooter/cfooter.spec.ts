import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cfooter } from './cfooter';

describe('Cfooter', () => {
  let component: Cfooter;
  let fixture: ComponentFixture<Cfooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cfooter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cfooter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
