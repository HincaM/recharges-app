import { TestBed } from '@angular/core/testing';

import { RechargesHttpImplService } from './recharges-http.impl.service';

describe('RechargesHttpImplService', () => {
  let service: RechargesHttpImplService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RechargesHttpImplService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
