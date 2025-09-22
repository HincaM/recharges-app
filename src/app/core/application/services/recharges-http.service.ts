import { Observable } from 'rxjs';
import { AddRecharge } from '../../domain/models/recharge.model';
import { ResumeRecharge } from '../../domain/models/resume-recharge.model';

export abstract class RechargesHttpService {
  abstract getResumeRecharges(): Observable<ResumeRecharge[]>;
  abstract addRecharge(recharge: AddRecharge): Observable<boolean>;
}
