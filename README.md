# HR Management Portal

A full-stack HR Management Portal built using the MERN stack,
designed to efficiently manage employee records through a
secure, responsive, and performance-optimized interface.

The application supports over 10,000 employee records with
server-side pagination, search, filtering, sorting, Redis
caching, and conditional UI virtualization.

## Live Application

- Frontend: https://hr-management-portal-iota.vercel.app
- Backend: https://hr-management-portal-kym4.onrender.com
- API Health: https://hr-management-portal-kym4.onrender.com/api/health

## Project Highlights

| Metric | Result |
|--------|--------|
| Employee records | 10,000+ |
| Backend automated tests | 81 |
| Frontend automated tests | 156 |
| Total automated tests | 237 |
| Frontend statement coverage | 83.67% |
| Frontend branch coverage | 72.70% |
| Frontend function coverage | 79.02% |
| Frontend line coverage | 84.41% |
| Rendered DOM element reduction | Approximately 79–85% |

## Features

### Authentication

- Secure HR user authentication using JWT.
- Password hashing using bcrypt.
- Protected frontend routes and backend endpoints.
- Session persistence using sessionStorage.
- Authentication state management using React Context.
- Query cache cleanup on logout.

### Employee Management

- Create, view, update, and delete employee records.
- Soft deletion with Undo functionality.
- Server-side pagination.
- Configurable page sizes: 10, 25, 50, and 100.
- Debounced employee search.
- Department and employment status filtering.
- Server-side sorting.
- Employee form validation.
- Partial updates using PATCH requests.
- Loading, empty, and error states.

### Dashboard

- Total employee count.
- Active, inactive, and on-leave employee statistics.
- Department-wise employee distribution.
- Employee status visualization.
- Total and average salary statistics.
- Interactive charts using Recharts.

### Responsive Design

- Responsive desktop, tablet, and mobile layouts.
- Desktop employee data table.
- Compact table for smaller desktop screens.
- Employee cards for mobile devices.
- Responsive navigation sidebar.
- Mobile navigation drawer.
- Responsive forms, modals, and dashboard charts.

## Technology Stack

### Frontend

| Technology | Purpose |
|------------|---------|
| React.js | Component-based user interface |
| JavaScript | Application development |
| Vite | Development server and build tooling |
| Tailwind CSS | Responsive styling |
| React Router | Client-side routing |
| TanStack Query | Server state management and caching |
| TanStack Table | Employee data table |
| TanStack Virtual | Conditional UI virtualization |
| Axios | HTTP communication |
| React Hook Form | Form state management |
| Zod | Schema validation |
| Recharts | Dashboard visualizations |
| Lucide React | Icons |
| Sonner | Toast notifications |

### Backend

| Technology | Purpose |
|------------|---------|
| Node.js | JavaScript runtime |
| Express.js | REST API framework |
| MongoDB | Database |
| Mongoose | Database modeling and queries |
| Redis | API caching and distributed rate limiting |
| JWT | Authentication |
| bcrypt | Password hashing |
| Zod | Request validation |
| Helmet | HTTP security headers |
| Express Rate Limit | API rate limiting |
| Swagger | API documentation |

### Testing

| Technology | Purpose |
|------------|---------|
| Vitest | Automated test runner |
| React Testing Library | Frontend component testing |
| Mock Service Worker | API request mocking |
| Supertest | Backend API integration testing |
| jsdom | Browser-like test environment |
| V8 Coverage | Frontend code coverage |

### Deployment

| Platform | Responsibility |
|----------|----------------|
| Vercel | Frontend hosting |
| Render | Backend hosting |
| MongoDB Atlas | Cloud database |
| Upstash | Managed Redis |
| GitHub | Version control and pull requests |

## System Architecture

```mermaid
flowchart TD
    U[HR User] --> FE[React Frontend - Vercel]
    FE --> AX[Axios and TanStack Query]
    AX --> API[Express REST API - Render]

    API --> MW[Authentication and Validation]
    MW --> CT[Controllers]

    CT --> RC[(Redis - Upstash)]
    CT --> DB[(MongoDB Atlas)]

    API --> RL[Redis-backed Rate Limiting]
    RL --> RC
```

The frontend communicates with the Express backend through
REST APIs. Protected endpoints validate JWT authentication
before processing requests.

Redis caches frequently requested employee and dashboard data.
MongoDB remains the primary source of persistent data.

## Project Structure

```text
hr-management-portal/
├── client/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   │   └── ui/
│   │   ├── config/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   └── employees/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── test/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vercel.json
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── scripts/
│   │   ├── app.js
│   │   └── server.js
│   └── package.json
│
└── README.md
```

The application uses a feature-based frontend architecture
and a layered backend architecture to improve maintainability,
reusability, and separation of concerns.

## Database Design

### Employee Model

| Field | Type | Description |
|-------|------|-------------|
| employeeId | String | Unique employee identifier |
| firstName | String | Employee first name |
| lastName | String | Employee last name |
| email | String | Unique email address |
| department | String | Employee department |
| designation | String | Job designation |
| salary | Number | Employee salary |
| joiningDate | Date | Employment joining date |
| status | String | Active, Inactive, or On Leave |
| isDeleted | Boolean | Soft deletion flag |
| deletedAt | Date | Deletion timestamp |
| createdAt | Date | Record creation timestamp |
| updatedAt | Date | Record modification timestamp |

### User Model

| Field | Type | Description |
|-------|------|-------------|
| name | String | HR user name |
| email | String | Unique login email |
| password | String | Hashed password |
| isActive | Boolean | Account status |
| createdAt | Date | Account creation timestamp |
| updatedAt | Date | Account modification timestamp |

HR accounts are provisioned through a backend script.
Public registration is not enabled.

## REST API Endpoints

Base URL:

```text
/api
```

### Health

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /health | API health check |

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /auth/login | Authenticate HR user |
| GET | /auth/me | Retrieve authenticated user |

### Employees

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /employees | Retrieve paginated employees |
| GET | /employees/:id | Retrieve employee details |
| POST | /employees | Create employee |
| PATCH | /employees/:id | Update employee |
| DELETE | /employees/:id | Soft-delete employee |
| PATCH | /employees/:id/restore | Restore deleted employee |

### Dashboard

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /dashboard/stats | Retrieve dashboard statistics |

Employee and dashboard endpoints require authentication.

### Authentication Header

```http
Authorization: Bearer <access_token>
```

### Employee Query Parameters

| Parameter | Description |
|-----------|-------------|
| page | Current page number |
| limit | Number of records per page |
| search | Employee search term |
| department | Department filter |
| status | Employment status filter |
| sortBy | Field used for sorting |
| sortOrder | asc or desc |

Example:

```http
GET /api/employees?page=1&limit=25&department=Engineering&status=Active&sortBy=salary&sortOrder=desc
```

### Pagination Response

```json
{
  "success": true,
  "message": "Employees fetched successfully",
  "data": [],
  "pagination": {
    "currentPage": 1,
    "totalPages": 1000,
    "totalEmployees": 10000,
    "limit": 10,
    "hasNextPage": true,
    "hasPreviousPage": false
  }
}
```

The response above is an illustrative example.

## Performance Optimization

### 1. MongoDB Query Optimization

Implemented database query optimizations using:

- MongoDB indexes.
- Compound indexes.
- Mongoose lean queries.
- Server-side pagination.
- Parallel data and count queries using Promise.all.
- Stable sorting.
- Validated query parameters.

Compound index:

```javascript
{
  isDeleted: 1,
  department: 1,
  status: 1
}
```

During development, MongoDB execution statistics were used
to compare collection scans and indexed queries.

For the tested department and status filtering scenario,
the compound index reduced examined documents from
approximately 1,669 to 560 compared with the department-only
index, a reduction of approximately 66.45%.

These measurements represent examined document counts,
not end-to-end API latency improvements.

### 2. Redis Caching

Redis is used to cache:

- Employee list responses.
- Individual employee details.
- Dashboard statistics.

Features include:

- Cache keys based on normalized query parameters.
- Cache expiration using a 60-second TTL.
- Cache invalidation after employee mutations.
- Cache hit and miss response headers.
- Graceful fallback to database queries when cache operations fail.

Redis is also used as a shared store for distributed API
rate limiting.

### 3. Server-Side Pagination

Instead of transferring all employee records to the browser,
the backend returns only the requested page.

Benefits:

- Smaller API responses.
- Reduced browser memory requirements.
- Reduced initial rendering workload.
- Support for large employee datasets.

### 4. Conditional Virtualization

TanStack Virtual is used to render only the visible employee
rows or cards, along with a small overscan region.

Virtualization is enabled for larger page sizes to avoid
unnecessary complexity for smaller datasets.

#### Measured Results

| Metric | Before | After |
|--------|--------|-------|
| Dataset size | 10,000+ | 10,000+ |
| Selected page size | 100 | 100 |
| Table body DOM elements | 3,700 | 557–781 |
| Rendered employee rows | 100 | Approximately 15–21 |

Observed DOM element reduction: approximately 79–85%.

Measurements were collected using browser developer tools
during local development. Results depend on viewport size,
scroll position, and rendered content.

These results represent DOM reduction rather than measured
FPS, memory, or rendering-time improvements.

### 5. TanStack Query Optimization

- Query caching.
- Stale-time configuration.
- Background data fetching.
- Previous page data retention.
- Next-page prefetching.
- Query invalidation after mutations.
- Employee detail cache synchronization.
- Loading and error state management.

### 6. Debounced Search

Employee search uses a 300-millisecond debounce to avoid
sending an API request for every individual keystroke.

## Security

The application implements:

- JWT-based authentication.
- Password hashing using bcrypt.
- Protected REST API endpoints.
- Protected frontend routes.
- Environment-based configuration.
- Helmet security headers.
- CORS origin restrictions.
- Redis-backed API rate limiting.
- Login-specific rate limiting.
- Request body validation using Zod.
- MongoDB identifier validation.
- Search input sanitization through regex escaping.
- Centralized error handling.
- Request body size restrictions.

Production database credentials, JWT secrets, and Redis
credentials are maintained on the backend and are not
included in the frontend bundle.

## Automated Testing

### Backend Testing

Backend tests are implemented using Vitest and Supertest.

| Test Area | Coverage Scope |
|-----------|----------------|
| Authentication | Login and protected endpoints |
| Employees | CRUD and soft deletion |
| Employee queries | Pagination, search, filters, sorting |
| Validation | Invalid requests and input constraints |
| Dashboard | Aggregated employee statistics |
| Redis | Caching and invalidation |
| Health | API and connection checks |

Backend automated tests implemented: 81.

### Frontend Testing

Frontend tests are implemented using Vitest, React Testing
Library, and Mock Service Worker.

Test coverage includes:

- Authentication and route protection.
- Login form validation.
- Employee API integration.
- Employee creation and update forms.
- Employee CRUD modals.
- Employee deletion and Undo functionality.
- Search, filtering, sorting, and pagination.
- Responsive employee table and card rendering.
- Dashboard components.
- Shared UI components.
- Custom React hooks.
- Loading, empty, and error states.

### Frontend Test Results

| Metric | Result |
|--------|--------|
| Test files | 13 |
| Tests passed | 156 |
| Tests failed | 0 |
| Statements | 83.67% |
| Branches | 72.70% |
| Functions | 79.02% |
| Lines | 84.41% |

Frontend API tests use mocked backend responses through MSW.
They do not require a running production backend.

## Local Development Setup

### Prerequisites

- Node.js 22.x
- npm
- Git
- MongoDB instance or MongoDB Atlas
- Redis instance or Docker

### 1. Clone the Repository

```bash
git clone https://github.com/Chinmayk19/hr-management-portal.git
cd hr-management-portal
```

### 2. Backend Setup

```bash
cd server
npm ci
```

Create a `.env` file inside the server directory using
the provided `.env.example` as a reference.

Example configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
REDIS_URL=redis://127.0.0.1:6379
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Never commit actual environment credentials.

### 3. Start Redis Locally

If using Docker:

```bash
docker run -d --name hr-portal-redis-dev -p 127.0.0.1:6379:6379 redis:7-alpine
```

If the container already exists:

```bash
docker start hr-portal-redis-dev
```

### 4. Create an HR User

Set the following environment variables in PowerShell:

```powershell
$env:HR_NAME="HR Manager"
$env:HR_EMAIL="hr@example.com"
$env:HR_PASSWORD="your_secure_password"
```

From the server directory, run:

```bash
node src/scripts/createHRUser.js
```

Use a development database when provisioning local accounts.

### 5. Start the Backend

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### 6. Frontend Setup

Open another terminal from the project root:

```bash
cd client
npm ci
```

Create a `.env` file inside the client directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## Running Tests

### Backend

Configure the dedicated test database and test Redis instance
before executing backend integration tests.

Never run integration tests against the production database.

From the server directory:

```bash
npm test
```

Watch mode:

```bash
npm run test:watch
```

### Frontend

From the client directory:

```bash
npm test
```

Watch mode:

```bash
npm run test:watch
```

Generate coverage:

```bash
npm run test:coverage
```

The HTML coverage report is available at:

```text
client/coverage/index.html
```

### Code Quality and Production Build

From the client directory:

```bash
npm run lint
npm run build
```

## API Documentation

Swagger documentation is available in the backend
development environment.

```text
http://localhost:5000/api-docs
```

Swagger is disabled in the production environment.

## Production Deployment

### Deployment Architecture

```mermaid
flowchart LR
    GH[GitHub Repository] --> V[Vercel Frontend]
    GH --> R[Render Backend]
    V --> R
    R --> M[(MongoDB Atlas)]
    R --> U[(Upstash Redis)]
```

### Frontend Deployment

- Platform: Vercel
- Framework: Vite
- Root directory: client
- Install command: npm ci
- Build command: npm run build
- Output directory: dist

Production environment variable:

```env
VITE_API_URL=https://hr-management-portal-kym4.onrender.com/api
```

SPA routing is configured using `client/vercel.json`
to support direct navigation and page refresh.

### Backend Deployment

- Platform: Render
- Root directory: server
- Build command: npm ci --omit=dev
- Start command: npm start
- Health check: /api/health
- Runtime: Node.js 22.x

The production backend connects to MongoDB Atlas and
Upstash Redis using environment variables.

## Development Workflow

The project was developed incrementally using a
feature-branch and pull-request workflow.

```text
Create Feature Branch
        |
Implement Functionality
        |
Test and Validate
        |
Commit Changes
        |
Create Pull Request
        |
Review and Merge
        |
Update Local Main
```

This approach maintains a structured development history
and separates individual features and improvements.

## Known Limitations

- HR users currently share the same access permissions.
- Role-based access control is not implemented.
- Public user registration is not available.
- JWT refresh-token rotation and server-side token
  revocation are not implemented.
- Employee search uses case-insensitive regular expressions.
- Offset pagination may become less efficient for very
  large datasets and deep pages.
- Cache consistency during concurrent updates can be
  improved further.
- Navigation layouts require additional automated tests.
- Browser-level virtualization and chart rendering are
  not fully covered by automated tests.
- Free-tier backend hosting may introduce cold-start delays.
- Production infrastructure security hardening remains
  an area for further improvement.

## Future Improvements

- Role-based access control.
- Employee activity and audit logs.
- Refresh-token authentication.
- Cursor-based pagination.
- Advanced database search.
- Employee data import and export.
- Bulk employee operations.
- Advanced dashboard analytics.
- End-to-end browser testing using Playwright.
- GitHub Actions CI/CD pipeline.
- Application monitoring and error tracking.
- Automated performance and load testing.
- Accessibility improvements.

## Author

**Chinmay Kulkarni**

Full Stack Developer

GitHub: https://github.com/Chinmayk19

## Project Objective

This project was developed to demonstrate practical
full-stack engineering skills, including scalable data
management, REST API development, authentication,
database optimization, Redis caching, responsive UI
development, virtualization, automated testing, and
cloud deployment.


## Application Screenshots

### Login Page

![Login Page](docs/screenshots/login.png)

### HR Dashboard

![HR Dashboard](docs/screenshots/dashboard.png)

### Employee Management

![Employee Management](docs/screenshots/employees.png)

### Add Employee

![Add Employee](docs/screenshots/add-employee.png)

### Mobile Responsive Layout

![Mobile Layout](docs/screenshots/mobile-employees.png)
