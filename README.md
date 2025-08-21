# Employee Managment System React App

This is a React-based Employee managment system web application that displays a list of employees with filtering, sorting, pagination, and search capabilities. The app fetches data from the NestJS API.

## Features

* Display employees in a table with:

  * Picture
  * Full name
  * Salary
  * Phone number
  * Date joined
* Search employees by name or location (debounced)
* Filter employees by department and position
* Sort and paginate employees
* Responsive design using Tailwind CSS
* Data fetching with React Query
* API integration with Axios

## Tech Stack

* React
* TypeScript
* Tailwind CSS
* React Query
* @tanstack/react-table
* Axios

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/alihammoud17/employees-project-react.git
cd employees-project-react
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the app

```bash
npm run dev
```

The app will run on [http://localhost:5173](http://localhost:5173).

### 4. Build for production

```bash
npm run build
```

## Project Structure

```
src/
├─ components/
│  └─ EmployeeTable.tsx
├─ pages/
│  └─ Home.tsx
├─ api/
│  └─ axios.ts
├─ App.tsx
└─ index.tsx
```

* `EmployeeTable.tsx`: Table with sorting, filtering, pagination
* `Home.tsx`: Main page with filters and search bar
* `api.ts`: Axios configuration for API requests

## Notes

* The project uses **React Query** for caching and async data fetching.
* The search bar is **debounced** to avoid excessive API calls.
* Table styling is fully handled with **Tailwind CSS**.
