import { inject, Injectable } from '@angular/core';
import { RechargesHttpService } from '../../../application/services/recharges-http.service';
import { Observable } from 'rxjs';
import { ResumeRecharge } from '../../models/resume-recharge.model';

@Injectable()
export class GetResumeRechargesUseCase {
    private readonly rechargesHttpService: RechargesHttpService = inject(RechargesHttpService);

    execute = (): Observable<ResumeRecharge[]> => this.rechargesHttpService.getResumeRecharges();
}