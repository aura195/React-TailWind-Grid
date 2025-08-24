"use client";

import React from "react";

export type ComboboxOption<T extends string | number = string> = {
  value: T;
  label: string;
};

export type ComboboxProps<T extends string | number = string> = {
  value: T | undefined;
  onChange: (next: T) => void;
  options: Array<ComboboxOption<T>>;
  placeholder?: string;
  className?: string;
};

export default function Combobox<T extends string | number = string>({
  value,
  onChange,
  options,
  placeholder = "Select",
  className = "",
}: ComboboxProps<T>) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const buttonRef = React.useRef<HTMLButtonElement | null>(null);
  const dropdownRef = React.useRef<HTMLDivElement | null>(null);

  const filtered = React.useMemo(() => {
    if (!query.trim()) return options;
    const q = query.toLowerCase();
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, query]);

  React.useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (buttonRef.current?.contains(e.target as Node)) return;
      if (dropdownRef.current?.contains(e.target as Node)) return;
      setOpen(false);
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  return (
    <div className={["relative", className].join(" ")}> 
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-9 w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="truncate">{options.find((o) => o.value === value)?.label ?? placeholder}</span>
        <svg className="ml-2 h-4 w-4 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      {open ? (
        <div ref={dropdownRef} className="absolute z-20 mt-1 w-full rounded-md border border-gray-300 bg-white shadow-lg dark:border-gray-600 dark:bg-gray-800">
          <div className="p-2">
            <input
              className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 dark:placeholder:text-gray-500"
              placeholder="Search..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <ul role="listbox" className="max-h-56 overflow-auto py-1">
            {filtered.map((o) => (
              <li key={String(o.value)}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between px-3 py-2 text-left text-sm text-gray-900 hover:bg-gray-100 dark:text-gray-100 dark:hover:bg-gray-700"
                  onClick={() => {
                    onChange(o.value);
                    setOpen(false);
                    setQuery("");
                  }}
                >
                  <span>{o.label}</span>
                  {o.value === value ? <svg className="h-4 w-4 text-primary dark:text-primary-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg> : null}
                </button>
              </li>
            ))}
            {filtered.length === 0 ? (
              <li>
                <div className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400">No results</div>
              </li>
            ) : null}
          </ul>
        </div>
      ) : null}
    </div>
  );
}


