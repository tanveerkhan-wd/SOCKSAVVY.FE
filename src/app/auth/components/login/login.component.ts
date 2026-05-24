import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastService } from '../../../shared/common/services/toast.service';
import { Router } from '@angular/router';
import { AuthService } from '../../../shared/common/services/auth.service';
import { LoginService } from '../../services/login.service';
import { RolesEnum } from '../../../shared/enums/rolesEnum';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
  loginForm: FormGroup;
  showPassword = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private toastService: ToastService,
    private router: Router,
    private loginService: LoginService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onContinue() {
    if (this.loginForm.get('email')?.valid) {
      this.showPassword = true;
    } else {
      this.loginForm.get('email')?.markAsTouched();
    }
  }

  onLogin() {
    if (this.loginForm.valid) {
      this.loginService.login(this.loginForm.value).subscribe({
        next: (response) => {
          this.authService.setToken(response.token);
          this.authService.setUser(response);

          if (response.role && response.role === RolesEnum.ADMIN) {
            this.router.navigate(['/admin/dashboard']);
          } else {
            this.router.navigate(['/']);
          }
          this.toastService.success('Welcome back!');
        },
        error: (error) => {
          this.toastService.error(error.error);
        }
      })
    } else {
      console.log('Form is invalid');
    }
  }
}
