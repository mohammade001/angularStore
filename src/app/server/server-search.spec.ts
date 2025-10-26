import { TestBed } from '@angular/core/testing';

import { ServerSearch } from './server-search';

describe('ServerSearch', () => {
  let service: ServerSearch;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServerSearch);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
