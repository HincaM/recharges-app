import { Component, DestroyRef, inject, signal } from '@angular/core';
import { Operator } from '../../../../core/domain/models/operator.model';
import { GetOperatorsUseCase } from '../../../../core/domain/use-cases/operators/get-operators.usecase';
import { catchResponse } from '../../../../core/infrastructure/methods/catch-response.operator';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { CreateOperatorUseCase } from '../../../../core/domain/use-cases/operators/create-operator.usecase';
import { NotificationService } from '../../../../shared/components/notification/notification.service';

@Component({
  selector: 'app-operators',
  imports: [ReactiveFormsModule],
  templateUrl: './operators.html',
  styleUrl: './operators.scss'
})
export class Operators {

  private readonly getOperatorsUseCase: GetOperatorsUseCase = inject(GetOperatorsUseCase);
  private readonly createOperatorUseCase: CreateOperatorUseCase = inject(CreateOperatorUseCase);
  private readonly destroyRef: DestroyRef = inject(DestroyRef);
  private readonly fb: FormBuilder = inject(FormBuilder);
  private readonly notificationSvc: NotificationService = inject(NotificationService);

  public operators = signal<Operator[]>([]);
  public loading = signal<boolean>(false);
  public operatorForm: FormGroup = this.fb.group({
    name: ['', Validators.required],
  });

  public ngOnInit(): void {
    this.getOperators();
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

  public addOperator(): void {
    if (this.operatorForm.invalid || this.loading()) return;

    this.loading.set(true);
    const { name } = this.operatorForm.getRawValue();
    this.createOperatorUseCase.execute({
      name: name,
    })
      .pipe(
        catchResponse<Operator>(this.destroyRef)
      )
      .subscribe((operator) => {
        if (operator > 0) {
          this.operatorForm.reset();
          this.operators.set([...this.operators(), { id: operator, name: name }]);
          this.notificationSvc.show(`Operador ${name} agregado correctamente`);
        } else {
          this.notificationSvc.show(`Error al agregar el operador ${name}`);
        }
        this.loading.set(false);
      });
  }
}
