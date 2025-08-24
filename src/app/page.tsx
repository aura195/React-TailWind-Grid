"use client";

import DataGrid, { ColumnDef } from "@/components/DataGrid";
import Combobox from "@/components/Combobox";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  age: number;
  city: string;
};

const columns: Array<ColumnDef<User>> = [
  { key: "id", header: "ID", className: "w-16" },
  { key: "name", header: "Name", editable: true },
  { key: "email", header: "Email", editable: true },
  {
    key: "role",
    header: "Role",
    editable: true,
    editor: (value, onChange) => (
      <Combobox
        value={(value as string) ?? "Viewer"}
        onChange={(v) => onChange(v)}
        options={["Admin", "Editor", "Viewer"].map((r) => ({ value: r, label: r }))}
        className="w-40"
      />
    ),
  },
  { key: "age", header: "Age", className: "w-20", editable: true },
  { key: "city", header: "City", editable: true },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">Users</h1>
      <DataGrid<User> columns={columns} fetchUrl="/api/users" initialPageSize={10} />
    </main>
  );
}
