import { Role } from 'src/common/enums/role.enum';

export class AuthUserResponse {
  'id': string;
  'email': string;
  'firstName': string;
  'lastName': string;
  'role': Role;
  'companyId': string | null;
  'isActive': boolean;
}

export class AuthResponse {
  'accessToken': string;
  'user': AuthUserResponse;
}

export interface AuthTokenResult extends AuthResponse {
  refreshToken: string;
}
