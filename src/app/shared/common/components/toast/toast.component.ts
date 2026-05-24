import { Component } from '@angular/core';
import { ToastMessage } from '../../interface/toast-message';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-toast',
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.scss'
})
export class ToastComponent {
  show: boolean = false;
  message: string = '';
  type: ToastMessage['type'] = 'success';
  icon: string = 'check2-circle';
  duration: number = 3000;

  constructor(
    private toastService: ToastService
  ) {}

  ngOnInit() {
    this.toastService.toast$.subscribe((toast: ToastMessage) => {
      this.message = toast.message;
      this.type = toast.type;
      this.icon = toast.icon;
      this.duration = toast.duration || 3000;
      this.show = true;

      setTimeout(() => {
        this.show = false;
      }, this.duration);
    });
  }

  close() {
    this.show = false;
    clearTimeout(this.duration);
  }

}
