export class LoginResponseViewModel {
  email: string;
  id: number;
  phoneNumber: string;
  role: string;
  token: string;
  allRoles: string[];

  constructor(email: string, id: number, phoneNumber: string, role: string, token: string, allRoles: string[] = []) {
    this.email = email;
    this.id = id;
    this.phoneNumber = phoneNumber;
    this.role = role;
    this.token = token;
    this.allRoles = allRoles;
  }
}
