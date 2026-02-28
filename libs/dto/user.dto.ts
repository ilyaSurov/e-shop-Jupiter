/** Общие DTO для пользователя и аутентификации (user-service, api) */

export interface UserDTO {
  id: string;
  email: string;
  role: string;
  createdAt?: string;
}

export interface UserCreateDTO {
  email: string;
  password: string;
  role?: string;
}

export interface UserLoginDTO {
  email: string;
  password: string;
}

export interface TokensDTO {
  access: string;
  refresh: string;
}
