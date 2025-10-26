import { TestBed } from '@angular/core/testing';

import { ServerProduct } from './server-product';

describe('ServerProduct', () => {
  let service: ServerProduct;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServerProduct);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
