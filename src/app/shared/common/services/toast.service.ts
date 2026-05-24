import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { ToastMessage } from '../interface/toast-message';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private toastSubject = new Subject<ToastMessage>();
  constructor() { }

  get toast$(): Observable<ToastMessage> {
    return this.toastSubject.asObservable();
  }

  show(toast: ToastMessage): void {
    this.toastSubject.next(toast);
  }

  success(message: string, duration: number = 4000): void {
    this.show({
      message,
      type: 'success',
      duration,
      icon: 'check2-circle'
    });
  }

  error(message: string, duration: number = 4000): void {
    this.show({
      message,
      type: 'danger',
      duration,
      icon: 'exclamation-triangle-fill'
    });
  }

  info(message: string, duration: number = 4000): void {
    this.show({
      message,
      type: 'info',
      duration,
      icon: 'info-circle'
    });
  }

  warning(message: string, duration: number = 4000): void {
    this.show({
      message,
      type: 'warning',
      duration,
      icon: 'exclamation-triangle'
    });
  }
}
