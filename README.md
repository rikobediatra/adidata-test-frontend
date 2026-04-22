# Frontend Developer Technical Test

A modern React application built for a Frontend Developer assessment using **React + TypeScript + Vite + Tailwind CSS + shadcn/ui**.

---

# 🚀 Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- React Router DOM
- Framer Motion
- Sonner Toast
- Lucide React Icons

---

# 📦 Features

## ✅ Task 1 — Scalable Form & Validation

Login page with:

- Email & Password fields
- Uncontrolled Components
- Validation on submit only
- Email format validation
- Password minimum 8 characters
- Auto clear error while typing
- Show / Hide password
- Success notification using Sonner

---

## ✅ Task 2 — Optimized Search & List

User directory page using public API:

- Fetch data from JSONPlaceholder API
- Search users
- Debounced search
- Responsive card grid layout
- Skeleton loading
- Empty state illustration
- Smooth card animation
- Reusable API service
- Rich user information:
  - Name
  - Email
  - Address
  - Website
  - Company
  - Phone

---

### 404 Not Found Page

- Custom page for unknown routes
- Navigation back to home
- Responsive UI
- Animation support

---

# 📁 Project Structure

```bash
src/
├── app/
│   └── router.tsx
│
├── pages/
│   ├── LoginPage.tsx
│   ├── UsersPage.tsx
│   └── NotFoundPage.tsx
│
├── components/
│   ├── ui/
│   └── common/
│       ├── UserCard.tsx
│       └── UserCardSkeleton.tsx
│
├── services/
│   └── userService.ts
│
├── main.tsx