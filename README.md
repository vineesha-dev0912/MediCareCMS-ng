# MediCare Management UI

A web-based Hospital / Clinic Management System frontend built with **Angular 14**. The application provides role-based portals for an end-to-end clinic workflow — appointments, consultations, lab tests, pharmacy, billing and administration.

> Repository: [vineesha-dev/medicare-management-ui](https://github.com/vineesha-dev/medicare-management-ui)

---

## Features

The system is organised around the following user roles, each with its own dedicated module:

- **Admin** — manage doctors, departments, staff, master data and overall system configuration.
- **Receptionist** — patient registration, appointment booking, queue management and front-desk operations.
- **Doctor** — view scheduled appointments, record consultations, prescribe medicines and request lab tests.
- **Lab Technician** — view test requests, record results and share reports with the doctor / patient.
- **Pharmacist** — view prescriptions, manage stock and dispense medicines.
- **Auth** — login / signup with role-based redirection and route guards.

Additional capabilities include print-friendly bills & prescriptions, PDF export, search & pagination, toast notifications and confirmation dialogs.

---

## Screenshots

The login page (role-based redirection happens after sign-in):

![MediCare login page](docs/screenshots/login.png)

---

## Tech Stack

- **Framework:** Angular 14
- **Language:** TypeScript 4.7
- **Styling:** Bootstrap 4.6, Font Awesome, SCSS
- **Libraries:**
  - `ngx-pagination` — pagination
  - `ng2-search-filter` — list filtering
  - `ngx-toastr` — toast notifications
  - `sweetalert2` — confirmation / alert dialogs
  - `ngx-print`, `jspdf` — printing & PDF export
- **Testing:** Karma + Jasmine

---

## Project Structure

```
src/
  app/
    admins/          # Admin portal components
    auth/            # Login, signup, route guards
    doctors/         # Doctor portal components
    labs/            # Lab technician portal components
    pharmacists/     # Pharmacy portal components
    receptionists/   # Reception portal components
    shared/          # Shared services, models, pipes, components
    app-routing.module.ts
    app.module.ts
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) **16.x** or higher
- npm **8.x** or higher
- Angular CLI 14 — install globally with:
  ```bash
  npm install -g @angular/cli@14
  ```

### Installation

```bash
# Clone the repository
git clone https://github.com/vineesha-dev/medicare-management-ui.git
cd medicare-management-ui

# Install dependencies
npm install
```

### Run Development Server

```bash
npm start
# or
ng serve
```

Open [http://localhost:4200/](http://localhost:4200/) in your browser. The app reloads automatically on source changes.

### Build for Production

```bash
ng build
```

Build artifacts are emitted to the `dist/` folder.

### Run Unit Tests

```bash
ng test
```

---

## Backend API

This is the **frontend only**. It expects a REST API for authentication, patients, appointments, lab tests, prescriptions and billing. Update the API base URL in the relevant service files (`src/app/shared/...`) to point to your backend before running.

---

## Scripts

| Command         | Description                                      |
| --------------- | ------------------------------------------------ |
| `npm start`     | Run dev server on `http://localhost:4200`        |
| `npm run build` | Production build into `dist/`                    |
| `npm run watch` | Development build in watch mode                  |
| `npm test`      | Run unit tests via Karma                         |

---

## Contributing

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/my-feature`)
3. Commit your changes (`git commit -m 'Add my feature'`)
4. Push to the branch (`git push origin feature/my-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the **ISC License**.

---

## Author

Maintained by [vineesha-dev](https://github.com/vineesha-dev).
