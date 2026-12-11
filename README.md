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
| Theming | Light/dark mode via Tailwind's class strategy, toggled in Settings and persisted per device |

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
| Login | `/login` | Done |
| Sign up | `/signup` | Done |
| OTP verification | `/verify-otp` | Done |
| MFA challenge | `/mfa` | Done |
| Dashboard / health overview | `/dashboard` | Done |
| Family & caregiver access | `/family` | Done |
| Medical records timeline | `/records` | Done |
| Document upload | `/documents` | Done |
| Extraction review & confirm | `/documents/:id/review` | Done |
| Doctor directory & search | `/doctors` | Done |
| Doctor slots & booking | `/doctors/:id/book` | Done |
| Appointment details | `/appointments/:id` | Done |
| Lab test catalogue | `/labs` | Done |
| Lab order booking | `/labs/:id/book` | Done |
| Lab order tracking & results | `/lab-orders/:id` | Done |
| Payment checkout | `/payments/:id/checkout` | Done |
| Payment & refund history | `/payments` | Done |
| Consent management | `/consents` | Done |
| AI insights & progress reports | `/insights` | Done |
| AI assistant chat | `/assistant` | Planned |
| Notifications | `/notifications` | Done |
| Profile settings (includes light/dark theme) | `/settings` | Done |

### Doctor portal

| Page | Route | Status |
| --- | --- | --- |
| Availability management | `/doctor/availability` | Done |
| Appointment queue & check-in | `/doctor/appointments` | Done |
| Patient pre-visit summary | `/doctor/appointments/:id/summary` | Done |
| Visit notes & e-prescription | `/doctor/appointments/:id/notes` | Done |

The doctor portal is reachable from "Switch to doctor portal" in the patient sidebar. There is no real role separation yet — any signed-in session can open it; a `DOCTOR` role check against the backend's actual auth claims is future work.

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
