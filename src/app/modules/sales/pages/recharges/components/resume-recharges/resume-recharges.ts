import { Component, DestroyRef, inject, signal } from '@angular/core';
import { GetResumeRechargesUseCase } from '../../../../../../core/domain/use-cases/recharges/get-resume-recharges.usecase';
import { ResumeRecharge } from '../../../../../../core/domain/models/resume-recharge.model';
import { catchResponse } from '../../../../../../core/infrastructure/methods/catch-response.operator';
import { RechargesService } from '../../services/recharges.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CurrencyPipe, DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-resume-recharges',
  imports: [CurrencyPipe, DecimalPipe],
  templateUrl: './resume-recharges.html',
  styleUrl: './resume-recharges.scss'
})
export class ResumeRecharges {
  private readonly getResumeRechargesUseCase: GetResumeRechargesUseCase = inject(GetResumeRechargesUseCase);
  private readonly destroyRef: DestroyRef = inject(DestroyRef);
  private readonly rechargesSvc: RechargesService = inject(RechargesService);

  public resumeRecharges = signal<ResumeRecharge[]>([]);

  constructor() {
    this.subscriptions();
  }

  public subscriptions(): void {
    this.rechargesSvc.onUpdateResumeRecharges$
      .pipe(
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        this.updateResumeRecharges();
      });
  }

  private updateResumeRecharges(): void {
    this.getResumeRechargesUseCase.execute()
      .pipe(
        catchResponse<ResumeRecharge[]>(this.destroyRef)
      )
      .subscribe((resumeRecharges) => {
        this.resumeRecharges.set(resumeRecharges);
      });
  }

}
