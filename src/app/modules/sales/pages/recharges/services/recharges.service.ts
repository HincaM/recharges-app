import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RechargesService {

  private updateResumeRecharges$: Subject<void> = new Subject<void>();
  public onUpdateResumeRecharges$: Observable<void> = this.updateResumeRecharges$.asObservable();

  public updateResumeRecharges = () => this.updateResumeRecharges$.next();

}
