import { inject, Injectable } from '@angular/core';
import { OperatorsHttpService } from '../../../application/services/operators-http.service';
import { Observable } from 'rxjs';
import { Operator } from '../../models/operator.model';

@Injectable()
export class GetOperatorsUseCase {
  private readonly operatorsHttpSvc: OperatorsHttpService = inject(OperatorsHttpService);

  execute = (): Observable<Operator[]> => this.operatorsHttpSvc.getOperators();
}
