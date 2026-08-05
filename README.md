# Enterprise LMS Frontend Architecture (Vue 3 + Shadcn-vue + Vue Query)

A production-grade, highly scalable, and modular LMS (Learning Management System) directory structure designed with **Feature-Driven Architecture (FDA)** and **Clean Architecture Principles**.

---

## 🚀 Tech Stack Integration
- **Framework**: Vue 3 (`<script setup lang="ts">`)
- **State Management**: Pinia (Client/UI State Only)
- **Data Fetching & Caching**: `@tanstack/vue-query` (Server State)
- **Forms & Validation**: `vee-validate` + `zod`
- **HTTP Client**: `axios` with global interceptors
- **UI Components**: `shadcn-vue` + `tailwindcss`
- **Utilities**: `lodash-es` (Curated exports)

---

## 📁 Architecture Overview

```text
src/
├── assets/                     # Styles, fonts, and static media
├── core/                       # Global Infrastructure (Axios, Query Client, Formatters, Constants)
│   ├── api/                    # Axios instance, interceptors, error normalizers, endpoints enum
│   ├── query/                  # Vue Query Client & Query Key Factory
│   ├── constants/              # Global constants & Storage keys
│   ├── utils/                  # Lodash curated utilities & date/currency formatters
│   └── types/                  # Generic API & Pagination TypeScript interfaces
│
├── components/                 # UI Component Library
│   ├── ui/                     # Shadcn-vue atomic UI components (Buttons, Inputs, Dialogs)
│   ├── common/                 # Composite DRY UI Components (FormTextField, PageHeader, StatusBadge)
│   └── layouts/                # AppLayout, Navbar, Sidebar
│
├── stores/                     # Pinia Stores (UI & Session ONLY - No Server Caching)
│   ├── auth.store.ts
│   ├── theme.store.ts
│   └── ui.store.ts
│
├── composables/                # Shared Vue Composables (useAuth, usePagination)
│
└── features/                   # Self-Contained LMS Domain Modules
    ├── auth/                   # Authentication domain (login, logout, schemas, types)
    ├── courses/                # Courses domain (API, components, composables, views)
    ├── assignments/            # Assignments & Submissions domain
    ├── quizzes/                # Quizzes & Examination engine domain
    └── users/                  # User management domain
```

---

## 🌟 Why This Architecture Wins (Key Pitch for Team Leader)

### 1. Server State vs. Client State Isolation
- **Problem**: Storing API response data in Pinia stores leads to bloated stores, stale data bugs, and manual refetching logic.
- **Solution**: **Vue Query** handles 100% of API caching, background refetching, and query invalidation. **Pinia** is kept strictly lean for UI state (e.g. Active Theme, Auth Token, Sidebar Toggle).

### 2. Zero Code Duplication on Forms (DRY)
- **Problem**: Writing label, input, error message, and `useField` hooks for every single input field in every form.
- **Solution**: Reusable form components like `FormTextField.vue` integrate VeeValidate `useField` directly with Shadcn styles. Form inputs are reduced to 1 line of code!

### 3. Feature-Driven Isolation (FDA)
- **Problem**: Monolithic folders (`/components`, `/views`, `/apis`) where files for courses, quizzes, and users are all mixed together.
- **Solution**: Each domain under `src/features/[feature-name]` owns its API calls, TypeScript types, validation schemas, components, and views. Deleting or modifying a feature never breaks other parts of the system.

### 4. Query Key Factory Pattern
- **Problem**: Typo bugs in cache keys (`['course-list']` vs `['courses', 'list']`).
- **Solution**: Centralized `queryKeys` object (`queryKeys.courses.list(filters)`) guarantees type safety and effortless invalidation across the app.

---

## 🛠️ Getting Started

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Type check TypeScript
npm run type-check

# Build for production
npm run build
```
