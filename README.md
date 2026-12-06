# MediMitra — Frontend

> **MediMitra is a health portal where patients and their families keep every record, book doctors and lab tests, and follow progress over time with AI-assisted insights.**
>
> *Your family's health companion, wherever you are.*

This repository is the web frontend for the MediMitra platform. It talks to the MediMitra backend (16 Spring Boot services behind an API gateway) and serves four kinds of users from one codebase: patients and caregivers, doctors, lab staff, and administrators.

## Table of contents

- [1. Tech stack](#1-tech-stack)
- [2. Project structure](#2-project-structure)
- [3. Portals and pages](#3-portals-and-pages)
- [4. Getting started](#4-getting-started)
- [5. Branching workflow](#5-branching-workflow)

## 1. Tech stack

| Concern | Choice |
| --- | --- |
| Library | React |
| Build tool | Vite |
| Routing | React Router |
| Styling | Tailwind CSS |
| Data layer | Typed API client, backed by a mock layer until backend endpoints are wired in |
| State | React context + hooks for auth/session; local component state elsewhere |

## 2. Project structure

```
src/
├── app/           # routing, layout shells, route guards
├── pages/         # one folder per page, grouped by portal
├── components/    # shared UI building blocks
├── context/       # auth/session and other app-wide context
├── api/           # API client interfaces + mock implementations
└── lib/           # helpers, constants, formatting
```

## 3. Portals and pages

Pages are grouped by the actor who uses them, matching the backend's actor model. Status is tracked per page as the project grows.

### Patient & caregiver portal

| Page | Route | Status |
| --- | --- | --- |
| Login | `/login` | In progress |
| Sign up | `/signup` | In progress |
| OTP verification | `/verify-otp` | In progress |
| MFA challenge | `/mfa` | In progress |
| Dashboard / health overview | `/dashboard` | Planned |
| Family & caregiver access | `/family` | Planned |
| Medical records timeline | `/records` | Planned |
| Document upload | `/documents/upload` | Planned |
| Extraction review & confirm | `/documents/:id/review` | Planned |
| Doctor directory & search | `/doctors` | Planned |
| Doctor slots & booking | `/doctors/:id/book` | Planned |
| Appointment details | `/appointments/:id` | Planned |
| Lab test catalogue | `/labs` | Planned |
| Lab order booking | `/labs/:id/book` | Planned |
| Lab order tracking & results | `/lab-orders/:id` | Planned |
| Payment checkout | `/payments/:id/checkout` | Planned |
| Payment & refund history | `/payments` | Planned |
| Consent management | `/consents` | Planned |
| AI insights & progress reports | `/insights` | Planned |
| AI assistant chat | `/assistant` | Planned |
| Notifications | `/notifications` | Planned |
| Profile settings | `/settings` | Planned |

### Doctor portal

| Page | Route | Status |
| --- | --- | --- |
| Availability management | `/doctor/availability` | Planned |
| Appointment queue & check-in | `/doctor/appointments` | Planned |
| Patient pre-visit summary | `/doctor/appointments/:id/summary` | Planned |
| Visit notes & e-prescription | `/doctor/appointments/:id/notes` | Planned |

### Lab staff portal

| Page | Route | Status |
| --- | --- | --- |
| Test & slot management | `/lab-staff/tests` | Planned |
| Sample collection tracking | `/lab-staff/collections` | Planned |
| Result upload | `/lab-staff/orders/:id/results` | Planned |

### Admin console

| Page | Route | Status |
| --- | --- | --- |
| Provider verification | `/admin/providers` | Planned |
| Catalogue & policy management | `/admin/catalogue` | Planned |
| Audit log viewer | `/admin/audit` | Planned |

## 4. Getting started

```bash
npm install
npm run dev
```

## 5. Branching workflow

- `main` only ever receives documentation updates such as this README.
- `develop` is the integration branch; all work lands here through pull requests.
- Each feature is built on its own `feature/*` branch cut from `develop`, kept small, and opened as a pull request back into `develop`.
