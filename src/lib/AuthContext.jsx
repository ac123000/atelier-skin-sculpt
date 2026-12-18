// The standalone site has no sign-in; this keeps the old interface for any component that asks.
const value = { user: null, isAuthenticated: false, isLoadingAuth: false, authError: null };
export function AuthProvider({ children }) { return children; }
export function useAuth() { return value; }
