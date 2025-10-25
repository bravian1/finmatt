# FinMatt - Development Todo List

**Team:** Barrack, Bravian, Godwin  
**Project:** Escrow Platform for Service Businesses (MVP)  
**Timeline:** 4 Weeks (160 hours)

---

## Phase 1: Project Setup & Authentication (Week 1)
**Duration:** Week 1  
**Goal:** Get the foundation ready with auth, DB, and basic layouts

### 🔵 Barrack's Tasks

- [ ] Initialize Next.js 14 project with TypeScript and App Router
- [ ] Configure Tailwind CSS and install shadcn/ui
- [ ] Set up project folder structure (see mvp.md Project Structure)
- [ ] Create basic layout components:
  - [ ] Header component
  - [ ] Sidebar navigation component
  - [ ] Main layout wrapper
- [ ] Implement role-based routing middleware
- [ ] Create protected route wrappers for Customer/Provider/Admin
- [ ] Build registration page UI with role selection
- [ ] Build login page UI

### 🟢 Bravian's Tasks

- [ ] Set up Prisma with SQLite
- [ ] Create complete database schema (see mvp.md Database Schema):
  - [ ] User model with UserRole enum
  - [ ] ServiceProvider model
  - [ ] Service model
  - [ ] Availability model
  - [ ] Booking model with BookingStatus enum
  - [ ] Transaction model with TransactionStatus enum
- [ ] Create Prisma seed file with test data:
  - [ ] Seed admin user
  - [ ] Seed 2-3 service providers with services
  - [ ] Seed 2-3 customers
  - [ ] Seed sample availability slots
- [ ] Run initial migration and seed database
- [ ] Create `lib/prisma.ts` utility for database connection

### 🟡 Godwin's Tasks

- [ ] Set up NextAuth.js v5 (Auth.js) configuration
- [ ] Create auth configuration in `lib/auth.ts`
- [ ] Implement credential provider (email/password)
- [ ] Set up password hashing with bcrypt
- [ ] Create API routes for authentication:
  - [ ] `/api/auth/register` - User registration
  - [ ] NextAuth sign-in/sign-out handlers
- [ ] Create auth helper functions:
  - [ ] `getServerSession()` wrapper
  - [ ] `requireAuth()` middleware
  - [ ] `requireRole()` helper
- [ ] Implement session management with HTTP-only cookies
- [ ] Test authentication flow for all three roles

---

## Phase 2: Service Provider Features (Week 2)
**Duration:** Week 2  
**Goal:** Service providers can create profiles, services, and set availability

### 🔵 Barrack's Tasks

- [ ] Create service provider onboarding UI:
  - [ ] Profile setup form (business name, description, category)
  - [ ] Profile image upload placeholder
  - [ ] Onboarding wizard/stepper component
- [ ] Build service management interface:
  - [ ] Service listing page (`/provider/services`)
  - [ ] Create service form with validation
  - [ ] Edit service form
  - [ ] Service card component
  - [ ] Delete confirmation modal
- [ ] Create provider dashboard page (`/provider/dashboard`):
  - [ ] Statistics cards (services, bookings, earnings)
  - [ ] Recent bookings list
  - [ ] Quick action buttons

### 🟢 Bravian's Tasks

- [ ] Create API routes for service provider operations:
  - [ ] `POST /api/provider/profile` - Create/update provider profile
  - [ ] `GET /api/provider/profile` - Get provider profile
  - [ ] `POST /api/services` - Create service
  - [ ] `GET /api/services` - List provider's services
  - [ ] `PUT /api/services/[id]` - Update service
  - [ ] `DELETE /api/services/[id]` - Delete/archive service
- [ ] Create API routes for availability:
  - [ ] `POST /api/provider/availability` - Set weekly availability
  - [ ] `GET /api/provider/availability` - Get availability schedule
  - [ ] `PUT /api/provider/availability/[id]` - Update availability
- [ ] Implement validation schemas with Zod for all forms
- [ ] Create database queries with proper error handling

### 🟡 Godwin's Tasks

- [ ] Build availability management UI:
  - [ ] Weekly schedule interface (`/provider/schedule`)
  - [ ] Day-by-day availability toggle
  - [ ] Time slot selection (start/end time pickers)
  - [ ] Save availability button
  - [ ] Display current schedule
- [ ] Create reusable form components:
  - [ ] Time picker component
  - [ ] Text input with validation errors
  - [ ] Textarea component
  - [ ] Select/dropdown component
  - [ ] Price input component
- [ ] Implement React Hook Form integration for all forms
- [ ] Add form validation error displays

---

## Phase 3: Customer Booking Flow (Week 2-3)
**Duration:** Week 2-3  
**Goal:** Customers can browse services and complete bookings

### 🔵 Barrack's Tasks

- [ ] Build service browsing interface:
  - [ ] Service listing page (`/customer/browse`)
  - [ ] Service card component for browsing
  - [ ] Service detail page
  - [ ] Filter sidebar (category, price range)
  - [ ] Search bar component
- [ ] Create booking interface:
  - [ ] Booking summary component
  - [ ] Payment confirmation dialog
  - [ ] Booking success page
- [ ] Build customer bookings view:
  - [ ] My Bookings page (`/customer/bookings`)
  - [ ] Booking list with status badges
  - [ ] Booking detail modal
  - [ ] Cancel booking button

### 🟢 Bravian's Tasks

- [ ] Create booking calendar logic:
  - [ ] API: `GET /api/services/[id]/availability` - Get available dates/times
  - [ ] API: `POST /api/bookings` - Create booking
  - [ ] API: `GET /api/bookings` - List user's bookings
  - [ ] API: `PUT /api/bookings/[id]/cancel` - Cancel booking
- [ ] Implement availability checking algorithm:
  - [ ] Check provider's weekly availability
  - [ ] Check for conflicting bookings (prevent double-booking)
  - [ ] Return available time slots in 30-min increments
- [ ] Create wallet balance check logic
- [ ] Implement search and filter logic for services
- [ ] Handle timezone conversions (UTC storage, local display)

### 🟡 Godwin's Tasks

- [ ] Build booking calendar UI components:
  - [ ] Date picker component (show available dates)
  - [ ] Time slot selector component
  - [ ] Calendar view with availability indicators
  - [ ] Selected date/time display
- [ ] Implement real-time availability checking on frontend
- [ ] Create wallet balance display component
- [ ] Build booking status badge component
- [ ] Add booking notes textarea
- [ ] Implement booking confirmation workflow

---

## Phase 4: Escrow & Transaction Management (Week 3)
**Duration:** Week 3  
**Goal:** Handle payment holding, releasing, and refunds with mock wallet

### 🔵 Barrack's Tasks

- [ ] Create transaction UI components:
  - [ ] Transaction history page for customers (`/customer/transactions`)
  - [ ] Transaction history page for providers (`/provider/transactions`)
  - [ ] Transaction detail/receipt page
  - [ ] Transaction status badge component
  - [ ] Wallet balance card component
- [ ] Build payment action interfaces:
  - [ ] Release payment button/modal for providers
  - [ ] Refund button/modal
  - [ ] Confirmation dialogs for payment actions
- [ ] Create receipt view:
  - [ ] Receipt layout with transaction details
  - [ ] Printable receipt styling
  - [ ] Customer and provider info display

### 🟢 Bravian's Tasks

- [ ] Implement transaction processing API:
  - [ ] `POST /api/transactions/hold` - Hold funds on booking creation
  - [ ] `POST /api/transactions/[id]/release` - Release payment to provider
  - [ ] `POST /api/transactions/[id]/refund` - Refund to customer
  - [ ] `GET /api/transactions` - Get transaction history
  - [ ] `GET /api/transactions/[id]` - Get transaction details
- [ ] Implement atomic balance updates:
  - [ ] Use Prisma transactions for wallet updates
  - [ ] Ensure no race conditions
  - [ ] Validate sufficient balance before operations
- [ ] Create transaction audit trail logic:
  - [ ] Log all balance changes
  - [ ] Record timestamps for all status changes
  - [ ] Link transactions to bookings
- [ ] Add transaction status state machine validation

### 🟡 Godwin's Tasks

- [ ] Integrate transaction flow with booking flow:
  - [ ] Trigger payment hold when booking is created
  - [ ] Update transaction status when booking status changes
  - [ ] Handle booking cancellation → refund logic
- [ ] Build wallet management components:
  - [ ] Wallet balance display with refresh
  - [ ] Transaction history list component
  - [ ] Filter transactions by status/date
- [ ] Create payment confirmation flows:
  - [ ] Pre-payment balance check UI
  - [ ] Success/failure notifications
  - [ ] Error handling for insufficient balance
- [ ] Add loading states for all payment operations
- [ ] Implement optimistic UI updates for transactions

---

## Phase 5: Bookkeeping Dashboard (Week 4)
**Duration:** Week 4  
**Goal:** Financial dashboard with analytics and CSV export

### 🔵 Barrack's Tasks

- [ ] Create financial dashboard UI (`/provider/financials`):
  - [ ] Overview statistics cards:
    - [ ] Total Earnings
    - [ ] Pending Amount (in escrow)
    - [ ] Total Transactions
    - [ ] Available Balance
  - [ ] Date range selector component
  - [ ] Daily/Weekly/Monthly view toggle
- [ ] Implement charts with Recharts:
  - [ ] Revenue by service type (pie chart)
  - [ ] Revenue over time (line/bar chart)
  - [ ] Transaction count chart
- [ ] Build CSV export button and download functionality
- [ ] Create printable reports view

### 🟢 Bravian's Tasks

- [ ] Create analytics API endpoints:
  - [ ] `GET /api/provider/analytics/overview` - Stats summary
  - [ ] `GET /api/provider/analytics/revenue` - Revenue breakdown
  - [ ] `GET /api/provider/analytics/transactions` - Transaction analytics
  - [ ] `GET /api/provider/analytics/export` - CSV export
- [ ] Implement aggregate queries:
  - [ ] Total earnings (sum of RELEASED transactions)
  - [ ] Pending amount (sum of HELD transactions)
  - [ ] Revenue by service category
  - [ ] Revenue trends by date range
- [ ] Create CSV generation logic:
  - [ ] Format transaction data for export
  - [ ] Include all relevant fields
  - [ ] Apply filters from user selection
- [ ] Optimize dashboard queries for performance

### 🟡 Godwin's Tasks

- [ ] Implement date filtering logic:
  - [ ] Date range picker component
  - [ ] Apply filters to queries
  - [ ] Update charts based on date range
- [ ] Build transaction filter UI:
  - [ ] Filter by status dropdown
  - [ ] Filter by service type
  - [ ] Filter by date range
  - [ ] Search by customer name or transaction ID
- [ ] Create data formatting helpers:
  - [ ] Format currency values
  - [ ] Format dates consistently
  - [ ] Calculate percentages for charts
- [ ] Add loading states for dashboard data
- [ ] Implement error handling for failed data loads

---

## Phase 6: Admin Panel (Week 4)
**Duration:** Week 4  
**Goal:** Admin oversight of all users, bookings, and transactions

### 🔵 Barrack's Tasks

- [ ] Create admin dashboard UI (`/admin/dashboard`):
  - [ ] System-wide statistics cards
  - [ ] Recent activity feed
  - [ ] User count by role
  - [ ] Total bookings/transactions metrics
- [ ] Build user management interface (`/admin/users`):
  - [ ] User list with role badges
  - [ ] User detail modal/page
  - [ ] Enable/disable account toggle
  - [ ] User search and filter
- [ ] Create admin bookings view (`/admin/bookings`):
  - [ ] All bookings list
  - [ ] Booking detail view
  - [ ] Status filter

### 🟢 Bravian's Tasks

- [ ] Create admin API endpoints:
  - [ ] `GET /api/admin/stats` - System-wide statistics
  - [ ] `GET /api/admin/users` - List all users
  - [ ] `GET /api/admin/users/[id]` - User details
  - [ ] `PUT /api/admin/users/[id]` - Update user (enable/disable)
  - [ ] `GET /api/admin/bookings` - All bookings
  - [ ] `GET /api/admin/transactions` - All transactions
- [ ] Implement admin transaction override:
  - [ ] `POST /api/admin/transactions/[id]/release` - Manual release
  - [ ] `POST /api/admin/transactions/[id]/refund` - Manual refund
- [ ] Add admin authorization checks to all admin routes
- [ ] Create admin activity logging

### 🟡 Godwin's Tasks

- [ ] Build admin transaction management UI (`/admin/transactions`):
  - [ ] All transactions list
  - [ ] Transaction detail view
  - [ ] Manual release button (admin override)
  - [ ] Manual refund button
  - [ ] Confirmation dialogs for admin actions
- [ ] Create admin action components:
  - [ ] User status toggle
  - [ ] Payment override confirmation
  - [ ] Audit log display
- [ ] Implement admin-specific filters:
  - [ ] Filter by user role
  - [ ] Filter by transaction status
  - [ ] Filter by booking status
- [ ] Add warning messages for sensitive admin actions
- [ ] Create admin documentation tooltips

---

## Shared/Final Tasks (All Team Members)

### 🔵 Barrack
- [ ] Conduct UI/UX review across all pages
- [ ] Ensure consistent styling with Tailwind
- [ ] Test responsive design on mobile/tablet
- [ ] Create loading skeletons for all pages
- [ ] Add error boundaries for React components

### 🟢 Bravian
- [ ] Write API documentation for all endpoints
- [ ] Implement comprehensive error handling
- [ ] Add input validation to all API routes
- [ ] Test all database queries for performance
- [ ] Ensure SQL injection protection via Prisma

### 🟡 Godwin
- [ ] End-to-end testing of all user workflows:
  - [ ] Provider onboarding → service creation → booking
  - [ ] Customer registration → browsing → booking → payment
  - [ ] Service completion → payment release
  - [ ] Booking cancellation → refund
  - [ ] Admin oversight and overrides
- [ ] Test edge cases (insufficient balance, double-booking, etc.)
- [ ] Create user-facing error messages
- [ ] Test all role-based access controls

---

## Success Criteria Checklist

### Technical Validation
- [ ] All three user roles can register and login
- [ ] Service providers can create services and set availability
- [ ] Customers can browse and book services
- [ ] No double-booking occurs
- [ ] Funds correctly held in escrow on booking
- [ ] Payment release updates wallets correctly
- [ ] Refunds work properly
- [ ] Transaction history is accurate and complete
- [ ] Bookkeeping dashboard shows correct data
- [ ] Admin can view and manage all system data
- [ ] All forms validate input with helpful errors
- [ ] Role-based access control works on all routes
- [ ] Database queries perform under 500ms

### User Experience Validation
- [ ] Registration takes less than 2 minutes
- [ ] Booking flow takes less than 3 minutes
- [ ] Dashboards load in under 2 seconds
- [ ] Payment release is one-click for providers
- [ ] UI is responsive on mobile and desktop
- [ ] Error messages are clear and helpful

### Security Validation
- [ ] Passwords are hashed with bcrypt
- [ ] Sessions use HTTP-only cookies
- [ ] API routes validate user roles
- [ ] Users can only access their own data
- [ ] Input validation prevents SQL injection/XSS
- [ ] CSRF protection is enabled

---

## Communication & Coordination

### Daily Standups
- Share what you completed yesterday
- Share what you're working on today
- Flag any blockers or dependencies

### Code Reviews
- Review each other's PRs before merging
- Check for code quality, security issues, and performance
- Ensure consistent coding style

### Testing Protocol
- Test your own features thoroughly
- Test integration points with other team members' work
- Report bugs immediately in a shared document or issue tracker

### Git Workflow
- Create feature branches from `main`
- Use descriptive commit messages
- Merge to `main` only after review and testing
- Pull latest changes before starting new work

---

## Notes

- **Dependencies:** Barrack's UI work depends on Bravian's API routes being defined
- **Integration:** Godwin will handle integration between frontend and backend
- **Shared Components:** Coordinate on reusable component library (buttons, cards, forms)
- **Database:** Bravian owns the schema, notify team before migrations
- **Authentication:** Godwin's auth work blocks everything else - priority task
- **Testing Data:** Use the seeded data for development and testing

---

## Timeline Summary

| Week | Focus | Team Distribution |
|------|-------|-------------------|
| Week 1 | Setup & Auth | All hands on foundation |
| Week 2 | Provider & Customer Features | Parallel development |
| Week 3 | Transactions & Escrow | Critical payment flows |
| Week 4 | Analytics & Admin | Polish and oversight |

**Target Launch:** End of Week 4

---

## Quick Reference Links

- MVP Spec: `mvp.md`
- Project Idea: `idea.md`
- This Todo: `todo.md`

---

**Last Updated:** October 25, 2025  
**Status:** Ready to start Phase 1

Good luck team! 🚀

