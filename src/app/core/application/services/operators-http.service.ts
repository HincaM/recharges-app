import { Observable } from 'rxjs';
import { CreateOperator, Operator } from '../../domain/models/operator.model';

export abstract class OperatorsHttpService {
  abstract getOperators(): Observable<Operator[]>;
  abstract createOperator(operator: CreateOperator): Observable<number>;
}
