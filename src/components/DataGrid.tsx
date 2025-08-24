"use client";

import React from "react";
import Button from "@/components/Button";
import Input from "@/components/Input";

export type ColumnDef<T> = {
  key: keyof T;
  header: string;
  className?: string;
  render?: (value: unknown, row: T) => React.ReactNode;
  editable?: boolean;
  editor?: (
    value: unknown,
    onChange: (next: unknown) => void,
    row: T
  ) => React.ReactNode;
};

export type DataGridResponse<T> = {
  data: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

type DataGridProps<T> = {
  columns: Array<ColumnDef<T>>;
  fetchUrl: string;
  initialPageSize?: number;
};

export function DataGrid<T extends { id: number }>({
  columns,
  fetchUrl,
  initialPageSize = 10,
}: DataGridProps<T>) {
  const [data, setData] = React.useState<T[]>([]);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(initialPageSize);
  const [total, setTotal] = React.useState(0);
  const [totalPages, setTotalPages] = React.useState(1);
  const [q, setQ] = React.useState("");
  const [sortBy, setSortBy] = React.useState<string>("");
  const [sortDir, setSortDir] = React.useState<"asc" | "desc">("asc");
  const [loading, setLoading] = React.useState(false);
  const [selectedIds, setSelectedIds] = React.useState<Set<number>>(new Set());
  const [editingRowId, setEditingRowId] = React.useState<number | null>(null);
  const [editDraft, setEditDraft] = React.useState<Partial<T>>({});

  const buildUrl = React.useCallback(() => {
    const url = new URL(fetchUrl, typeof window !== "undefined" ? window.location.origin : "http://localhost");
    url.searchParams.set("page", String(page));
    url.searchParams.set("pageSize", String(pageSize));
    if (q) url.searchParams.set("q", q);
    if (sortBy) url.searchParams.set("sortBy", sortBy);
    if (sortBy) url.searchParams.set("sortDir", sortDir);
    return url.toString();
  }, [fetchUrl, page, pageSize, q, sortBy, sortDir]);

  const load = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(buildUrl(), { cache: "no-store" });
      const json = (await res.json()) as DataGridResponse<T>;
      setData(json.data);
      setPage(json.page);
      setPageSize(json.pageSize);
      setTotal(json.total);
      setTotalPages(json.totalPages);
      const pageIds = new Set((json.data as any[]).map((r) => (r as any).id as number));
      setSelectedIds((prev) => {
        const next = new Set(prev);
        for (const id of Array.from(prev)) {
          if (!pageIds.has(id)) next.delete(id);
        }
        return next;
      });
    } finally {
      setLoading(false);
    }
  }, [buildUrl]);

  React.useEffect(() => {
    void load();
  }, [load]);

  function toggleSort(columnKey: string) {
    if (sortBy !== columnKey) {
      setSortBy(columnKey);
      setSortDir("asc");
    } else {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    }
  }

  function clearFilters() {
    setQ("");
    setSortBy("");
    setSortDir("asc");
    setPage(1);
    void load();
  }

  function isRowSelected(id: number) {
    return selectedIds.has(id);
  }

  function toggleRow(id: number) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAllVisible() {
    const allIds = (data as any[]).map((r) => (r as any).id as number);
    const allSelected = allIds.length > 0 && allIds.every((id) => selectedIds.has(id));
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allSelected) {
        for (const id of allIds) next.delete(id);
      } else {
        for (const id of allIds) next.add(id);
      }
      return next;
    });
  }

  async function deleteRows(ids: number[]) {
    if (ids.length === 0) return;
    setLoading(true);
    try {
      if (ids.length === 1) {
        await fetch(`${fetchUrl}?id=${ids[0]}`, { method: "DELETE" });
      } else {
        await fetch(fetchUrl, {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ids }),
        });
      }
      setSelectedIds((prev) => {
        const next = new Set(prev);
        ids.forEach((id) => next.delete(id));
        return next;
      });
      await load();
    } finally {
      setLoading(false);
    }
  }

  function beginEdit(row: T) {
    setEditingRowId(((row as any).id as number) ?? null);
    setEditDraft({ ...row });
  }

  function cancelEdit() {
    setEditingRowId(null);
    setEditDraft({});
  }

  async function saveEdit(rowId: number) {
    setLoading(true);
    try {
      const orig = (data as any[]).find((r) => (r as any).id === rowId) as any;
      const updates: Record<string, unknown> = {};
      for (const col of columns) {
        const key = col.key as string;
        if ((editDraft as any)[key] !== undefined && (editDraft as any)[key] !== orig[key]) {
          updates[key] = (editDraft as any)[key];
        }
      }
      if (Object.keys(updates).length > 0) {
        await fetch(fetchUrl, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: rowId, updates }),
        });
      }
      setEditingRowId(null);
      setEditDraft({});
      await load();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Input
          value={q}
          onChange={(e) => {
            setPage(1);
            setQ((e.target as HTMLInputElement).value);
          }}
          placeholder="Search..."
          className="w-64"
        />
        <Button
          onClick={() => {
            setPage(1);
          }}
          variant="default"
        >
          Search
        </Button>
        <Button variant="secondary" onClick={clearFilters}>Clear filters</Button>
        <div className="ml-auto flex items-center gap-2">
          <Button
            onClick={() => void deleteRows(Array.from(selectedIds))}
            disabled={selectedIds.size === 0 || loading}
            variant="outline"
          >
            Delete selected ({selectedIds.size})
          </Button>
        </div>
        {loading ? <span className="text-sm text-gray-500">Loading...</span> : null}
      </div>

      <div className="overflow-x-auto rounded border border-gray-300 dark:border-gray-600">
        <table className="min-w-full divide-y divide-gray-300 dark:divide-gray-600">
          <thead className="bg-gray-50 dark:bg-gray-900/50">
            <tr>
              <th className="w-10 px-4 py-3">
                <input
                  type="checkbox"
                  className="h-4 w-4 align-middle"
                  onChange={toggleAllVisible}
                  checked={data.length > 0 && (data as any[]).every((r) => selectedIds.has(((r as any).id as number)))}
                  aria-label="Select all rows"
                />
              </th>
              {columns.map((col) => {
                const isSorted = sortBy === String(col.key);
                return (
                  <th
                    key={String(col.key)}
                    className={`px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300 ${col.className || ""}`}
                  >
                    <button
                      className="flex items-center gap-1 hover:underline"
                      onClick={() => {
                        toggleSort(String(col.key));
                        setPage(1);
                      }}
                    >
                      <span>{col.header}</span>
                      {isSorted ? (
                        <span className="text-gray-400">{sortDir === "asc" ? "▲" : "▼"}</span>
                      ) : null}
                    </button>
                  </th>
                );
              })}
              <th className="w-36 px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-300 dark:divide-gray-600">
            {data.map((row, index) => {
              const isEditing = editingRowId === ((row as any).id as number);
              return (
                <tr 
                  key={row.id} 
                  className="even:bg-gray-200 odd:bg-white hover:bg-primary-50 dark:even:bg-gray-800 dark:odd:bg-gray-900 dark:hover:bg-primary-900/20"
                >
                  <td className="px-4 py-2">
                    <input
                      type="checkbox"
                      className="h-4 w-4 align-middle"
                      checked={isRowSelected(((row as any).id as number))}
                      onChange={() => toggleRow(((row as any).id as number))}
                      aria-label={`Select row ${((row as any).id as number)}`}
                    />
                  </td>
                  {columns.map((col) => {
                    const key = col.key as keyof T;
                    const value = row[key];
                    const draftVal = (editDraft as any)[key as string];
                    const showing = isEditing && draftVal !== undefined ? draftVal : value;
                    return (
                      <td key={String(col.key)} className={`px-4 py-2 text-sm text-gray-900 dark:text-gray-100 ${col.className || ""}`}>
                        {isEditing && (col.editable || col.editor)
                          ? col.editor
                            ? col.editor(showing, (next) => setEditDraft((d) => ({ ...(d as any), [key as string]: next })) as unknown as void, row)
                            : (() => {
                                const inputType = typeof value === "number" ? "number" : "text";
                                return (
                                  <Input
                                    type={inputType}
                                    value={(showing as any) ?? ""}
                                    onChange={(e) =>
                                      setEditDraft((d) => ({ ...(d as any), [key as string]: inputType === "number" ? Number((e.target as HTMLInputElement).value) : (e.target as HTMLInputElement).value }))
                                    }
                                  />
                                );
                              })()
                          : col.render
                          ? col.render(value as any, row)
                          : ((value as unknown) as React.ReactNode)}
                      </td>
                    );
                  })}
                  <td className="px-4 py-2">
                    {!isEditing ? (
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => beginEdit(row)}>Edit</Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => void deleteRows([((row as any).id as number)])}
                        >
                          Delete
                        </Button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Button size="sm" onClick={() => void saveEdit(((row as any).id as number))}>
                          Save
                        </Button>
                        <Button variant="outline" size="sm" onClick={cancelEdit}>
                          Cancel
                        </Button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 2} className="px-4 py-6 text-center text-sm text-gray-500 dark:text-gray-400">
                  No results
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
          <span>
            Page {page} of {totalPages}
          </span>
          <span className="ml-2">|</span>
          <span>
            {total.toLocaleString()} rows
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            disabled={page <= 1 || loading}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
            }}
            variant="outline"
          >
            Prev
          </Button>
          <Button
            disabled={page >= totalPages || loading}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
            }}
            variant="outline"
          >
            Next
          </Button>
          <select
            value={pageSize}
            onChange={(e) => {
              setPage(1);
              setPageSize(Number(e.target.value));
            }}
            className="rounded-md border border-gray-300 bg-white px-3 py-2 pr-9 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
          >
            {[10, 20, 50, 100].map((s) => (
              <option key={s} value={s}>
                {s} / page
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default DataGrid;


