import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { AddRechargeUseCase } from '../../../../core/domain/use-cases/recharges/add-recharge.usecase';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { GetOperatorsUseCase } from '../../../../core/domain/use-cases/operators/get-operators.usecase';
import { Operator } from '../../../../core/domain/models/operator.model';
import { catchResponse } from '../../../../infrastructure/methods/catch-response.operator';
import { GetResumeRechargesUseCase } from '../../../../core/domain/use-cases/recharges/get-resume-recharges.usecase';
import { ResumeRecharge } from '../../../../core/domain/models/resume-recharge.model';
import { Recharge } from './components/recharge/recharge';
import { ResumeRecharges } from './components/resume-recharges/resume-recharges';

@Component({
  selector: 'app-recharges',
  imports: [ReactiveFormsModule, Recharge, ResumeRecharges],
  templateUrl: './recharges.html',
  styleUrl: './recharges.scss'
})
export class Recharges  {

  

}
