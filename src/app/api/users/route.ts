import { NextResponse } from "next/server";

type User = {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
  age: number;
  city: string;
};

function generateUsers(total: number): User[] {
  const roles: Array<User["role"]> = ["Admin", "Editor", "Viewer"];
  const cities = [
    "New York",
    "San Francisco",
    "London",
    "Berlin",
    "Tokyo",
    "Sydney",
    "Paris",
    "Toronto",
  ];
  const users: User[] = [];
  for (let i = 1; i <= total; i++) {
    users.push({
      id: i,
      name: `User ${i}`,
      email: `user${i}@example.com`,
      role: roles[i % roles.length],
      age: 18 + (i % 50),
      city: cities[i % cities.length],
    });
  }
  return users;
}

let USERS = generateUsers(250);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const page = Math.max(1, Number.parseInt(searchParams.get("page") || "1", 10));
  const pageSize = Math.min(
    100,
    Math.max(1, Number.parseInt(searchParams.get("pageSize") || "10", 10))
  );
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  const sortBy = (searchParams.get("sortBy") || "").trim();
  const sortDir = ((searchParams.get("sortDir") || "asc").toLowerCase() === "desc"
    ? "desc"
    : "asc") as "asc" | "desc";

  let filtered = USERS;

  if (q) {
    filtered = filtered.filter((u) => {
      return (
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.city.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q)
      );
    });
  }

  if (sortBy) {
    filtered = [...filtered].sort((a, b) => {
      const aVal = (a as Record<string, unknown>)[sortBy];
      const bVal = (b as Record<string, unknown>)[sortBy];

      if (aVal == null && bVal == null) return 0;
      if (aVal == null) return sortDir === "asc" ? -1 : 1;
      if (bVal == null) return sortDir === "asc" ? 1 : -1;

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortDir === "asc" ? aVal - bVal : bVal - aVal;
      }

      const aStr = String(aVal).toLowerCase();
      const bStr = String(bVal).toLowerCase();
      if (aStr < bStr) return sortDir === "asc" ? -1 : 1;
      if (aStr > bStr) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
  }

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const clampedPage = Math.min(page, totalPages);
  const start = (clampedPage - 1) * pageSize;
  const end = start + pageSize;
  const data = filtered.slice(start, end);

  return NextResponse.json({
    data,
    page: clampedPage,
    pageSize,
    total,
    totalPages,
  });
}

export async function PUT(request: Request) {
  try {
    const body = (await request.json()) as { id?: number; updates?: Partial<User> };
    const { id, updates } = body || {};
    if (!id || !updates) {
      return NextResponse.json({ error: "Missing id or updates" }, { status: 400 });
    }
    const idx = USERS.findIndex((u) => u.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    const allowed: Partial<User> = {};
    for (const key of ["name", "email", "role", "age", "city"] as const) {
      if (key in updates!) {
        // @ts-expect-error indexing fine for copy
        allowed[key] = updates[key];
      }
    }
    USERS[idx] = { ...USERS[idx], ...allowed };
    return NextResponse.json({ ok: true, user: USERS[idx] });
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const idParam = searchParams.get("id");
  if (idParam) {
    const id = Number.parseInt(idParam, 10);
    const before = USERS.length;
    USERS = USERS.filter((u) => u.id !== id);
    const removed = before - USERS.length;
    return NextResponse.json({ ok: true, removed });
  }
  try {
    const body = (await request.json()) as { ids?: number[] };
    const ids = body?.ids ?? [];
    if (!Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json({ error: "Missing ids" }, { status: 400 });
    }
    const idSet = new Set(ids);
    const before = USERS.length;
    USERS = USERS.filter((u) => !idSet.has(u.id));
    const removed = before - USERS.length;
    return NextResponse.json({ ok: true, removed });
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
}


