# Maintenance Tracking System - King Khalid University, Tanumah

## System Overview

A comprehensive maintenance tracking system built with React, TypeScript, Tailwind CSS, and Supabase.

## Features Implemented

### 1. **Multi-Language Support (Arabic/English)**
- Context-based language switching
- Complete translations for all UI elements
- RTL support for Arabic
- Persistent language preference

### 2. **User Authentication**
- Sign up with email/password
- Role-based registration (Staff, Engineer, Manager)
- Secure login/logout
- Session management with Supabase Auth

### 3. **Role-Based Access Control**
- **Staff**: Can create and view their own maintenance requests
- **Engineer**: Can view assigned requests and update status
- **Manager**: Full access to all requests, assignment, and reports

### 4. **Maintenance Request Management**
- Create new requests with:
  - Title and description
  - Priority (Low, Medium, High)
  - Location
  - Asset type (Electrical, Plumbing, HVAC, Furniture, Building, Equipment, Other)
- View all requests with filtering and search
- Detailed request view with history
- Assign requests to engineers (Manager only)
- Update request status (Engineer/Manager)

### 5. **Real-Time Status Tracking**
- Status workflow: New → Assigned → In Progress → Completed
- Activity history for each request
- Timestamp tracking for all changes

### 6. **Notifications**
- In-app notifications for:
  - Request assignments
  - Status updates
- Unread notification badges
- Mark as read functionality

### 7. **Reports & Analytics (Manager Only)**
- Overview statistics
- Distribution charts:
  - By status (pie chart)
  - By priority (pie chart)
  - By asset type (bar chart)
  - By location (bar chart)
- Recent requests list

### 8. **Dark Mode**
- System-wide dark mode toggle
- Persistent theme preference
- Smooth transitions

### 9. **Responsive Design**
- Mobile-first approach
- Tablet and desktop optimized
- Adaptive navigation

## Pages Structure

1. **Home Page** (`/`) - Landing page with features overview
2. **Login** (`/login`) - User authentication
3. **Register** (`/register`) - New user registration
4. **Dashboard** (`/dashboard`) - Overview with statistics and quick actions
5. **Requests List** (`/requests`) - All maintenance requests with filters
6. **New Request** (`/new-request`) - Create new maintenance request
7. **Request Details** (`/requests/:id`) - Detailed view with actions
8. **Reports** (`/reports`) - Analytics dashboard (Manager only)

## Technical Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Shadcn/ui
- **Routing**: React Router v6
- **Charts**: Recharts
- **Icons**: Lucide React
- **Backend**: Supabase (Edge Functions + KV Store)
- **Authentication**: Supabase Auth

## Data Structure

The system uses Supabase KV Store with the following key patterns:

- `profile:{userId}` - User profiles
- `maintenance_request:{requestId}` - Maintenance requests
- `maintenance_log:{logId}` - Activity logs
- `notification:{notificationId}` - User notifications
- `all_profiles` - Index of all profile IDs
- `all_maintenance_requests` - Index of all request IDs
- `user_requests:{userId}` - User's request IDs
- `user_notifications:{userId}` - User's notification IDs
- `request_logs:{requestId}` - Request's log IDs

## Server Endpoints

- `POST /signup` - User registration
- `GET /profile` - Get current user profile
- `GET /engineers` - Get all engineers
- `POST /maintenance-requests` - Create new request
- `GET /maintenance-requests` - Get all requests (filtered by role)
- `GET /maintenance-requests/:id` - Get single request
- `POST /assign-request` - Assign request to engineer
- `POST /update-status` - Update request status
- `GET /notifications` - Get user notifications
- `POST /notifications/:id/read` - Mark notification as read
- `GET /reports` - Get analytics data (Manager only)

## Getting Started

1. The system is ready to use with Supabase integration
2. Register a new account with your desired role
3. Start creating and managing maintenance requests

## User Roles

### Staff
- Create maintenance requests
- View their own requests
- Receive notifications on status updates

### Engineer
- View unassigned requests
- View requests assigned to them
- Update request status
- Add comments to requests

### Manager
- View all requests
- Assign requests to engineers
- Update request status
- Access reports and analytics
- Full system oversight

## Default Language

The system defaults to Arabic (ar) but users can switch to English at any time using the language selector in the navbar.
