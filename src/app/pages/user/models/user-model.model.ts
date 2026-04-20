export class UserModel {
  userId!: number;
  personName!: string;
  contactNo!: string;
  username!: string;
  password!: string;
  companyId!: number;
  companyName!: string;
  userTypeId!: number;
  userTypeName!: string;
  createdDate!: Date;
  allowLogin!: boolean;
  totalCount!: number;
}

export class UserType {
  userTypeId!: number;
  userTypeName!: string;
}
