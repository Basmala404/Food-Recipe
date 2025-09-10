import { TestBed } from '@angular/core/testing';

import { meal } from './meal';

describe('Meal', () => {
  let service: meal;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(meal);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
