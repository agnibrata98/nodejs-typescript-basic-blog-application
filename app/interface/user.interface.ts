export interface UserInterface {
  name: string;
  email: string;
  phone: string;
  address: string;
  password: string;
  role: "user" | "admin" | "author";
  isVerified: boolean;
}
