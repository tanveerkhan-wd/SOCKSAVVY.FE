export class UserResponseViewModel {
  id?: number = 0;
  firstName: string = '';
  lastName: string = '';
  fullName?: string = '';
  email: string = '';
  phoneNumber: string = '';
  isActive: boolean = false;
  createdAt?: Date = new Date();
  updatedAt?: Date = new Date();
  role: string = '';
}
