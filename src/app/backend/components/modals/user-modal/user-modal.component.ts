import { Component, EventEmitter, Output } from '@angular/core';
import { UserResponseViewModel } from '../../../../shared/common/models/UserResponseViewModel';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { AuthService } from '../../../../shared/common/services/auth.service';
import { UserService } from '../../../services/user.service';
import { RoleInterface } from '../../../../shared/common/interface/role-interface';
import { ToastService } from '../../../../shared/common/services/toast.service';

@Component({
  selector: 'app-user-modal',
  templateUrl: './user-modal.component.html',
  styleUrl: './user-modal.component.scss'
})
export class UserModalComponent {
  context: string = 'User';
  action: string = 'Add';
  user?: UserResponseViewModel;
  userRoles: RoleInterface[] = [];
  private fb = new FormBuilder();

  userForm = this.fb.group({
    firstName: [this.user?.firstName, [Validators.required, Validators.minLength(2), Validators.maxLength(30)]],
    lastName: [this.user?.lastName, [Validators.required, Validators.minLength(2), Validators.maxLength(30)]],
    email: [this.user?.email, [Validators.required, Validators.email]],
    phoneNumber: [this.user?.phoneNumber, [Validators.required, Validators.pattern(/^\+?[1-9]\d{1,14}$/)]],
    isActive: [this.user?.isActive, false],
    role: [this.user?.role, [Validators.required]],
  });

  @Output() onClose: EventEmitter<UserResponseViewModel> = new EventEmitter<UserResponseViewModel>();

  constructor(
    public bsModalRef: BsModalRef,
    private readonly authService: AuthService,
    private readonly userService: UserService,
    private readonly toastService: ToastService,
  ) {}

  ngOnInit(): void {
    if (this.action === 'edit' && this.user) {
      this.userForm.patchValue(this.user);
    }
    this.getUserRoles();
  }

  ngOnDestroy(): void {
  }

  getUserRoles(): void {
    this.userRoles = this.authService.getUser()?.allRoles;
  }

  save(): void {
    if (this.userForm.valid) {
      const result = this.userForm.value;
      result.isActive = result.isActive === true ? true : false;

      if (this.action === 'edit' && this.user) {
        this.editUser(result);
      }
      if (this.action === 'add') {
        this.addUser(result);
      }

      this.bsModalRef.hide();
    } else {
      this.userForm.markAllAsTouched();
    }
  }

  editUser(result: any): void {
    const userId = this.user && this.user.id ? this.user.id : 0;
    this.userService.updateUser(userId, result).subscribe({
      next: (response: UserResponseViewModel) => {
        this.onClose.emit(response);
        this.bsModalRef.hide();
        this.toastService.success('User updated successfully');
      },
      error: (error: any) => {
        console.error('Error updating user:', error);
        this.toastService.error('Failed to Update user');
      }
    });
  }

  addUser(result: any): void {
    this.userService.addUser(result).subscribe({
      next: (response: UserResponseViewModel) => {
        this.onClose.emit(response);
        this.bsModalRef.hide();
        this.toastService.success('User added successfully');
      },
      error: (error: any) => {
        console.error('Error adding user:', error);
        this.toastService.error('Failed to add user');
      }
    });
  }

  close(): void {
    this.bsModalRef.hide();
  }

}
