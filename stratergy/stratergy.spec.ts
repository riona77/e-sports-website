import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Stratergy } from './stratergy';

describe('Stratergy', () => {
  let component: Stratergy;
  let fixture: ComponentFixture<Stratergy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Stratergy]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Stratergy);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
