import { UserResponseViewModel } from "../../shared/common/models/UserResponseViewModel";

export interface UserTableActionInterface {
  type: string;
  item: UserResponseViewModel;
}
