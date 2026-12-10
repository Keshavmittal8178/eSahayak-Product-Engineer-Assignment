# GST Registration – Customer Journey & Application Tracking Portal

A functional frontend prototype built for the **eSahayak Product Engineer Intern** take-home assignment. It demonstrates an end-to-end customer journey for **CA-assisted GST Registration**—from service discovery and order placement to document upload, waiting-state transparency, CA communication, and simulated certificate delivery.

## Tech Stack
- **React.js** (with Vite)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** icons
- **LocalStorage** persistence with pre-loaded realistic mock scenarios

## Installation & Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build
```

## Key Features Implemented
1. **Service Overview Landing Page**: Explains the GST registration service, illustrative pricing (₹1,499 all-inclusive), 5 required documents, and 7–10 working days estimated turnaround.
2. **Multi-Step Order Placement Form**: 3-step form (Applicant Details → Business & Address → Review & Simulated Payment) that creates a live order in `localStorage`.
3. **Document Vault & Simulated Validation**: Upload PDF/JPG/PNG files with client-side type and size validation, plus support for re-uploading rejected documents.
4. **Interactive Customer Tracking Dashboard**:
   - **6-Stage Timeline**: `Order placed` → `Documents uploaded` → `Professional verification` → `Application submitted` → `Government processing` → `Certificate delivered`.
   - **Assigned CA & Chat**: Displays assigned Chartered Accountant details (`CA Ananya Sharma`) and a simulated messaging interface.
   - **Edge-Case Handling**: Pre-loaded demo orders showcase **Action Required (rejected/missing document)**, **Government Processing Delay**, and **Certificate Delivered (Form GST REG-06 download)**.
   - **Prototype Simulator**: Controls to advance stages or trigger a government delay for easy demoing.
5. **4-Week Business Performance Metrics**: Dedicated view detailing Order-to-Completion Rate, Average Service Completion Time, and Customer Support Requests per Order.

## Product Decisions & Simulated Boundaries
- **Simulated vs. Real Integration**: All payments, document verification, ARN generation (`AA...`), GSTIN allotment, and Form GST REG-06 downloads are simulated locally in the browser using `localStorage`. There is no backend or live GSTN/MCA API connection.
- **Pre-loaded Scenarios**: Three realistic orders are seeded on first load so reviewers can immediately inspect every state without having to manually click through from scratch.

## AI-Assisted Development
This prototype was built using AI-assisted engineering:
- **Architecture & Scaffolding**: Used AI to scaffold the Vite + React + Tailwind v4 project and structure modular components (`LandingPage`, `OrderForm`, `DocumentUpload`, `TrackingDashboard`, `MetricsView`).
- **Product & UX Iteration**: Used AI to draft realistic Indian GST workflows (Form GST REG-01, REG-03 clarification, REG-06 certificate, ARN format) and edge-case copy for waiting states.
- **Verification**: Ran `npm run build` to verify zero build/bundling errors.
