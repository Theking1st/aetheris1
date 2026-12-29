import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { ensureSchema, sql } from "./db";

const COOKIE = "aetheris_admin";

function secret() {
  const value = process.env.ADMIN_SECRET;
  if (!value) throw new Error("ADMIN_SECRET manquant.");
  return new TextEncoder().encode(value);
}

export async function ensureAdmin() {
  await ensureSchema();
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return;
  const db = sql();
  const existing = await db`select id from admin_users where email = ${email}`;
  if (existing.length > 0) return;
  const hash = await bcrypt.hash(password, 10);
  await db`insert into admin_users (email, password_hash) values (${email}, ${hash})`;
}

export async function login(email: string, password: string) {
  await ensureAdmin();
  const db = sql();
  const rows = await db`select id, email, password_hash from admin_users where email = ${email}`;
  const user = rows[0] as { id: number; email: string; password_hash: string } | undefined;
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return null;
  const token = await new SignJWT({ email: user.email, sub: String(user.id) })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(secret());
  const jar = await cookies();
  jar.set(COOKIE, token, { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 });
  return user.email;
}

export async function logout() {
  const jar = await cookies();
  jar.delete(COOKIE);
}

export async function currentAdmin(): Promise<string | null> {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return typeof payload.email === "string" ? payload.email : null;
  } catch {
    return null;
  }
}
