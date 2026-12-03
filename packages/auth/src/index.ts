export interface SessionUser {
  id: number;
  email: string;
  full_name: string;
  tenant_id?: number;
  role: string;
  permissions: string[];
  is_platform_admin?: boolean;
}

export function hasPermission(user: SessionUser | null, perm: string): boolean {
  if (!user) return false;
  if (user.is_platform_admin) return true;
  return user.permissions.includes("*") || user.permissions.includes(perm);
}
