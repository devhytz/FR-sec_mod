export interface User {

  id?: number;
  name?: string;
  email?: string;
  password?: string;
  twoFactorEnabled?: boolean;
  token?: string;
  
}