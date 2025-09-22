import { inject, Injectable } from '@angular/core';
import { OperatorsHttpService } from '../../../application/services/operators-http.service';
import { Observable } from 'rxjs';
import { CreateOperator, Operator } from '../../models/operator.model';

@Injectable()
export class CreateOperatorUseCase {
  private readonly operatorsHttpSvc: OperatorsHttpService = inject(OperatorsHttpService);

  execute = (operator: CreateOperator): Observable<number> => this.operatorsHttpSvc.createOperator(operator);
}
