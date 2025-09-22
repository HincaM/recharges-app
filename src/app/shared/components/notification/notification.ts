import { Component, DestroyRef, inject, signal } from '@angular/core';
import { NotificationService } from './notification.service';
import { BehaviorSubject, distinctUntilChanged } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-notification',
  imports: [AsyncPipe],
  templateUrl: './notification.html',
  styleUrl: './notification.scss'
})
export class Notification {
  private readonly notificationSvc: NotificationService = inject(NotificationService);
  private readonly destroyRef: DestroyRef = inject(DestroyRef);

  public message = signal<string>('');
  public show$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  public ngOnInit(): void {
    this.notificationSvc.onShow$.pipe(
      takeUntilDestroyed(this.destroyRef),
    ).subscribe((message: string) => {
      this.message.set(message);
      this.show$.next(true);
      setTimeout(() => {
        this.show$.next(false);
      }, 3000);
    });
  }
}
