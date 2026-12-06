import type { Access, FieldAccess } from "payload";

type Role = "admin" | "editor" | "sales";
const hasRole = (user: unknown, ...roles: Role[]) => !!user && roles.includes((user as { role?: Role }).role as Role);

export const isAdmin: Access = ({ req }) => hasRole(req.user, "admin");
export const isEditor: Access = ({ req }) => hasRole(req.user, "admin", "editor");
export const isSales: Access = ({ req }) => hasRole(req.user, "admin", "sales");
export const isLoggedIn: Access = ({ req }) => !!req.user;
export const anyone: Access = () => true;
export const publishedOrEditor: Access = ({ req }) => (hasRole(req.user, "admin", "editor") ? true : { _status: { equals: "published" } });
export const adminField: FieldAccess = ({ req }) => hasRole(req.user, "admin");
