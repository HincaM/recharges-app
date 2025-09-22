import { inject, Injectable } from '@angular/core';
import { OperatorsHttpService } from '../../../core/application/services/operators-http.service';
import { Observable } from 'rxjs';
import { CreateOperator, Operator } from '../../../core/domain/models/operator.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class OperatorsHttpImplService implements OperatorsHttpService {
  private readonly http = inject(HttpClient);

  getOperators = (): Observable<Operator[]> => this.http.get<Operator[]>('operators/getOperators');
  createOperator = (operator: CreateOperator): Observable<number> => this.http.post<number>('operators/createOperator', operator);
}
