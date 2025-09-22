import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private show$ = new Subject<string>();
  public onShow$ = this.show$.asObservable();

  public show(message: string): void {
    this.show$.next(message);
  }
}
