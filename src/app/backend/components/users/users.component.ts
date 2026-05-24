import { Component } from '@angular/core';
import { TableColumnInterface } from '../../interfaces/TableColumnInterface';
import { UserResponseViewModel } from '../../../shared/common/models/UserResponseViewModel';
import { UserService } from '../../services/user.service';
import { ToastService } from '../../../shared/common/services/toast.service';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { UserModalComponent } from '../modals/user-modal/user-modal.component';
import { Subscription } from 'rxjs';
import { UserTableActionInterface } from '../../interfaces/UserTableActionInterface';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent {
  modalRef?: BsModalRef;
  context: string = 'User';
  columns: TableColumnInterface[] = [];
  users: UserResponseViewModel[] = [];
  actions: string[] = ['view', 'edit', 'delete'];
  private modalSub?: Subscription;

  constructor(
    private modalService: BsModalService,
    private readonly userService: UserService,
    private readonly toastService: ToastService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.initializeColumns();
    this.getUsers();
  }

  ngOnDestroy(): void {
    this.modalSub?.unsubscribe();
  }

  initializeColumns(): void {
    this.columns = [
      { key: 'id', label: '#'},
      { key: 'fullName', label: 'Name' },
      { key: 'email', label: 'Email' },
      { key: 'phoneNumber', label: 'Phone Number' },
      { key: 'isActive', label: 'Active' },
      { key: 'createdAt', label: 'Created At' },
      { key: 'role', label: 'Role' }
    ];
  }

  getUsers(): void {
    this.userService.getUsers().subscribe({
      next: (response: UserResponseViewModel[]) => {
        this.users = response;
      },
      error: (error) => {
        this.toastService.error('Failed to load users');
      }
    });
  }


  handleTableAction(action: UserTableActionInterface): void {
    switch (action.type) {
      case 'edit':
        this.openUserModal('edit', action.item);
        break;
      case 'view':
        this.getUserDetails(action.item);
        break;
      case 'delete':
        this.deleteUser(action.item);
        break;
      default:
        console.warn('Unknown action type:', action.type);
    }
  }

  deleteUser(user: UserResponseViewModel): void {
    if (!user || !user.id) {
      this.toastService.error('Invalid user data');
      return;
    }
    this.userService.deleteUser(user.id).subscribe({
      next: () => {
        this.toastService.success('User deleted successfully');
        this.getUsers();
      },
      error: (error) => {
        this.toastService.error('Failed to delete user');
      }
    });
  }

  openUserModal(action: 'add' | 'edit' | 'view', user?: UserResponseViewModel): void {
    this.modalRef = this.modalService.show(UserModalComponent, {
      class: 'modal-lg',
      initialState: {
        context: this.context,
        action,
        user
      }
    });
    this.modalSub = this.modalRef.content.onClose.subscribe((result: UserResponseViewModel) => {
      if (result) {
        this.getUsers();
      }
    });
  }

  addUser(): void {
    this.openUserModal('add');
  }

  getUserDetails(user: UserResponseViewModel): void {
    if (user && user.id) {
      this.router.navigate(['/admin/user/', user.id]);
    }
  }
}
