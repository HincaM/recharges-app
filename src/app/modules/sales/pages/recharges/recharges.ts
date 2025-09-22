import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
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
