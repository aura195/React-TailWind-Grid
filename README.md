# DataGrid - Modern React Data Table Component

A feature-rich, modern data grid component built with React, TypeScript, and Tailwind CSS. Features include pagination, sorting, filtering, inline editing, row selection, and dark/light theme support.

![DataGrid Demo](https://img.shields.io/badge/React-18+-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3+-blue?logo=tailwind-css)
![Next.js](https://img.shields.io/badge/Next.js-14+-black?logo=next.js)

## ✨ Features

### 🎯 Core Functionality
- **Pagination** - Navigate through large datasets with configurable page sizes
- **Sorting** - Click column headers to sort data (ascending/descending)
- **Search & Filtering** - Global search across all columns
- **Row Selection** - Select individual rows or all rows with checkboxes
- **Bulk Operations** - Delete multiple selected rows at once

### 🎨 Modern UI Components
- **Shadcn-like Design** - Clean, modern interface with consistent styling
- **Dark/Light Theme** - Automatic theme switching with proper color adaptation
- **Responsive Design** - Works on desktop and mobile devices
- **Zebra Striping** - Alternating row colors for better readability
- **Hover Effects** - Interactive feedback on user actions

### ✏️ Inline Editing
- **Editable Cells** - Click "Edit" to modify data inline
- **Custom Editors** - Support for custom input components (text, number, dropdown)
- **Validation** - Built-in type checking and validation
- **Save/Cancel** - Confirm or discard changes

### 🎛️ Customizable Components
- **Button Variants** - Primary, secondary, tertiary, outline, ghost, destructive
- **Input Components** - Styled inputs with error states
- **Combobox** - Searchable dropdown with keyboard navigation
- **Color System** - Configurable primary, secondary, tertiary color tokens

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd datagrid
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Run the development server**
```bash
npm run dev
# or
yarn dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 Usage

### Basic Implementation

```tsx
import DataGrid, { ColumnDef } from "@/components/DataGrid";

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

export default function UsersPage() {
  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">
        Users
      </h1>
      <DataGrid<User> 
        columns={columns} 
        fetchUrl="/api/users" 
        initialPageSize={10} 
      />
    </main>
  );
}
```

### Column Configuration

```tsx
const columns: Array<ColumnDef<User>> = [
  // Basic column
  { key: "id", header: "ID" },
  
  // Editable column with default input
  { key: "name", header: "Name", editable: true },
  
  // Custom render function
  {
    key: "status",
    header: "Status",
    render: (value, row) => (
      <span className={`px-2 py-1 rounded text-xs ${
        value === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
      }`}>
        {value}
      </span>
    ),
  },
  
  // Custom editor component
  {
    key: "role",
    header: "Role",
    editable: true,
    editor: (value, onChange) => (
      <Combobox
        value={value as string}
        onChange={onChange}
        options={[
          { value: "admin", label: "Administrator" },
          { value: "user", label: "Regular User" },
          { value: "guest", label: "Guest" },
        ]}
      />
    ),
  },
];
```

## 🎨 Customization

### Color System

The project uses a configurable color system defined in `tailwind.config.ts`:

```ts
colors: {
  // Primary colors - main brand color (Blue)
  primary: {
    50: "#eff6ff", 100: "#dbeafe", ..., 900: "#1e3a8a",
    DEFAULT: "#3b82f6", // Blue-500
    foreground: "#ffffff"
  },
  // Secondary colors - complementary actions (Slate)
  secondary: {
    50: "#f8fafc", 100: "#f1f5f9", ..., 900: "#0f172a", 
    DEFAULT: "#64748b", // Slate-500
    foreground: "#ffffff"
  },
  // Tertiary colors - accent/highlight (Fuchsia)
  tertiary: {
    50: "#fdf4ff", 100: "#fae8ff", ..., 900: "#701a75",
    DEFAULT: "#d946ef", // Fuchsia-500  
    foreground: "#ffffff"
  }
}
```

### Button Variants

```tsx
// Available button variants
<Button variant="default">Primary Action</Button>
<Button variant="secondary">Secondary Action</Button>
<Button variant="tertiary">Tertiary Action</Button>
<Button variant="outline">Outline Style</Button>
<Button variant="ghost">Ghost Style</Button>
<Button variant="destructive">Delete Action</Button>

// Available sizes
<Button size="sm">Small</Button>
<Button size="md">Medium (default)</Button>
<Button size="lg">Large</Button>
```

### Theme Support

The application automatically supports dark/light themes:

```tsx
// Theme toggle component
import ThemeToggle from "@/components/ThemeToggle";

// Usage in layout
<ThemeToggle />
```

## 🔧 API Requirements

Your API endpoint should support the following parameters and return the specified format:

### Request Parameters
- `page` - Current page number (1-based)
- `pageSize` - Number of items per page
- `q` - Search query (optional)
- `sortBy` - Column to sort by (optional)
- `sortDir` - Sort direction: "asc" or "desc" (optional)

### Response Format
```ts
{
  data: T[];           // Array of data items
  page: number;        // Current page number
  pageSize: number;    // Items per page
  total: number;       // Total number of items
  totalPages: number;  // Total number of pages
}
```

### Example API Implementation

```ts
// GET /api/users
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  
  const page = Number(searchParams.get("page") || "1");
  const pageSize = Number(searchParams.get("pageSize") || "10");
  const q = searchParams.get("q") || "";
  const sortBy = searchParams.get("sortBy") || "";
  const sortDir = searchParams.get("sortDir") || "asc";
  
  // Your data fetching logic here...
  
  return NextResponse.json({
    data: filteredData,
    page,
    pageSize,
    total: totalCount,
    totalPages: Math.ceil(totalCount / pageSize),
  });
}

// PUT /api/users (for editing)
export async function PUT(request: Request) {
  const body = await request.json();
  const { id, updates } = body;
  
  // Your update logic here...
  
  return NextResponse.json({ ok: true });
}

// DELETE /api/users (for deletion)
export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  
  // Your deletion logic here...
  
  return NextResponse.json({ ok: true });
}
```

## 🏗️ Project Structure

```
datagrid/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── users/
│   │   │       └── route.ts          # API endpoints
│   │   ├── globals.css               # Global styles
│   │   ├── layout.tsx                # Root layout
│   │   └── page.tsx                  # Main page
│   ├── components/
│   │   ├── Button.tsx                # Button component
│   │   ├── Combobox.tsx              # Dropdown component
│   │   ├── DataGrid.tsx              # Main grid component
│   │   ├── Input.tsx                 # Input component
│   │   ├── ThemeProvider.tsx         # Theme context
│   │   └── ThemeToggle.tsx           # Theme switcher
│   └── ...
├── tailwind.config.ts                # Tailwind configuration
├── package.json
└── README.md
```

## 🎯 Key Components

### DataGrid
The main component that handles all data grid functionality.

**Props:**
- `columns` - Array of column definitions
- `fetchUrl` - API endpoint URL
- `initialPageSize` - Default page size (optional)

### Button
Reusable button component with multiple variants and sizes.

**Props:**
- `variant` - "default" | "secondary" | "tertiary" | "outline" | "ghost" | "destructive"
- `size` - "sm" | "md" | "lg"
- All standard button HTML attributes

### Input
Styled input component with error state support.

**Props:**
- `hasError` - Boolean for error styling
- All standard input HTML attributes

### Combobox
Searchable dropdown component with keyboard navigation.

**Props:**
- `value` - Current selected value
- `onChange` - Change handler
- `options` - Array of options with value and label
- `placeholder` - Placeholder text (optional)
- `className` - Additional CSS classes (optional)

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
The application can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Lucide React](https://lucide.dev/)
- Theme support with [next-themes](https://github.com/pacocoursey/next-themes)

---

**Made with ❤️ using modern web technologies**
