export interface SendOtpRequest {
  contactNo: string;
}

export interface SendOtpResponse {
  sent: boolean;
}

export interface VerifyOtpRequest {
  contactNo: string;
  otp: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface AuthRole {
  id: string;
  name: string;
  slug: string;
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AuthUser {
  id: string;
  name: string;
  contactNo: string;
  role: AuthRole | null;
  isActive: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface LogoutResponse {
  revoked: boolean;
}

export interface AuthContextType {
  contactNo: string;
  setContactNo: (value: string) => void;
  hasToken: boolean;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitialized: boolean;
  user: AuthUser | null;
  userRole: AuthRole | null;
  setAuthProfile: (profile: AuthUser | null) => void;
  login: (tokens: AuthTokens) => void;
  logout: () => Promise<void>;
}
