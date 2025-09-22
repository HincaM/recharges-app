import { Component, DestroyRef, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AddRechargeUseCase } from '../../../../../../core/domain/use-cases/recharges/add-recharge.usecase';
import { GetOperatorsUseCase } from '../../../../../../core/domain/use-cases/operators/get-operators.usecase';
import { Operator } from '../../../../../../core/domain/models/operator.model';
import { catchResponse } from '../../../../../../core/infrastructure/methods/catch-response.operator';
import { RechargesService } from '../../services/recharges.service';
import { NotificationService } from '../../../../../../shared/components/notification/notification.service';

@Component({
  selector: 'app-recharge',
  imports: [ReactiveFormsModule],
  templateUrl: './recharge.html',
  styleUrl: './recharge.scss'
})
export class Recharge {
  private readonly addRechargeUseCase: AddRechargeUseCase = inject(AddRechargeUseCase);
  private readonly getOperatorsUseCase: GetOperatorsUseCase = inject(GetOperatorsUseCase);
  private readonly fb: FormBuilder = inject(FormBuilder);
  private readonly destroyRef: DestroyRef = inject(DestroyRef);
  private readonly rechargesSvc: RechargesService = inject(RechargesService);
  private readonly notificationSvc: NotificationService = inject(NotificationService);

  public rechargeForm: FormGroup | undefined;
  public operators = signal<Operator[]>([]);
  public loading = signal<boolean>(false);

  public ngOnInit(): void {
    this.initForm();
    this.getOperators();
    this.rechargesSvc.updateResumeRecharges();
  }

  private initForm(): void {
    this.rechargeForm = this.fb.group({
      amount: [0, [Validators.required, Validators.min(1000)]],
      operator: [null, [Validators.required]],
      phoneNumber: [null, [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    });
  }

  private getOperators(): void {
    this.getOperatorsUseCase.execute()
      .pipe(
        catchResponse<Operator[]>(this.destroyRef)
      )
      .subscribe((operators) => {
        this.operators.set(operators);
      });
  }

  public addRecharge(): void {
    if (this.rechargeForm?.invalid || this.loading()) return;

    this.loading.set(true);
    const { amount, phoneNumber, operator } = this.rechargeForm?.getRawValue();
    this.addRechargeUseCase.execute({
      amount: amount,
      phoneNumber: phoneNumber,
      operatorId: operator,
    })
      .pipe(
        catchResponse<boolean>(this.destroyRef)
      )
      .subscribe((response) => {
        console.log(response);
        if (response) {
          this.rechargeForm?.reset();
          this.rechargesSvc.updateResumeRecharges();
          this.notificationSvc.show(`Recarga agregada correctamente`);
        } else {
          this.notificationSvc.show(`Error al agregar la recarga`);
        }
        this.loading.set(false);
      });
  }
}
