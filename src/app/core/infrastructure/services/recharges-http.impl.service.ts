import { inject, Injectable } from '@angular/core';
import { RechargesHttpService } from '../../../core/application/services/recharges-http.service';
import { Observable } from 'rxjs';
import { AddRecharge } from '../../../core/domain/models/recharge.model';
import { HttpClient } from '@angular/common/http';
import { ResumeRecharge } from '../../../core/domain/models/resume-recharge.model';

@Injectable({
  providedIn: 'root',
})
export class RechargesHttpImplService implements RechargesHttpService {
  private readonly http = inject(HttpClient);

  getResumeRecharges = (): Observable<ResumeRecharge[]> => this.http.get<ResumeRecharge[]>('recharges/getResumeRecharges');
  addRecharge = (recharge: AddRecharge): Observable<boolean> => this.http.post<boolean>('recharges/addRecharge', recharge);
}
