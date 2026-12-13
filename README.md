# HelpDesk API — : Building the Core REST API

The first ticket endpoint, routing and controllers, REST CRUD, DTO validation, and consistent basic error handling. It uses in-memory `Map` storage only. No database is required.

## Requirements

- Node.js 20 or newer (the project was prepared for the Node.js 24 environment used in this learning project)
- npm

## Run locally

```bash
npm install
cp .env.example .env
npm run start:dev
```

The API starts at `http://localhost:3000/api`. Change `PORT` in `.env` if needed. Data is stored in memory and is reset whenever the server restarts.

## features

- Create a ticket and assign it to a customer.
- List tickets, optionally filtering by status, priority, customer, assigned agent, or text search.
- Retrieve one ticket by ID.
- Update ticket details, status, priority, and assigned agent.
- Delete a ticket.
- List users and retrieve one user.
- Validate request bodies and query parameters with DTOs, `class-validator`, `class-transformer`, and the global `ValidationPipe`.
- Return a consistent error response through a global exception filter.

## Sample users

The app starts with three sample users so you can test ticket creation and assignment without building authentication yet.

| Role | ID | Email |
|---|---|---|
| Customer | `11111111-1111-4111-8111-111111111111` | `amina.customer@example.com` |
| Agent | `22222222-2222-4222-8222-222222222222` | `bekele.agent@example.com` |
| Admin | `33333333-3333-4333-8333-333333333333` | `sara.admin@example.com` |

These are development-only sample records, not real accounts. Authentication and authorization are later-stage work.

## Endpoints

All routes are prefixed with `/api`.

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/tickets` | Create a ticket |
| `GET` | `/tickets` | List tickets |
| `GET` | `/tickets/:id` | Get one ticket |
| `PATCH` | `/tickets/:id` | Update a ticket |
| `DELETE` | `/tickets/:id` | Delete a ticket |
| `GET` | `/users` | List sample users |
| `GET` | `/users/:id` | Get one user |
| `GET` | `/messages` | List messages (foundation for a later stage) |

### Create a ticket

```bash
curl -X POST http://localhost:3000/api/tickets \
  -H 'Content-Type: application/json' \
  -d '{
    "subject": "Cannot access my account",
    "description": "I reset my password but I still cannot sign in to the portal.",
    "customerId": "11111111-1111-4111-8111-111111111111",
    "priority": "high",
    "assignedAgentId": "22222222-2222-4222-8222-222222222222"
  }'
```

### Filter and search tickets

```bash
curl 'http://localhost:3000/api/tickets?status=open&priority=high'
curl 'http://localhost:3000/api/tickets?search=account'
curl 'http://localhost:3000/api/tickets?customerId=11111111-1111-4111-8111-111111111111'
```

### Update a ticket

Replace `TICKET_ID` with the `id` returned by ticket creation.

```bash
curl -X PATCH http://localhost:3000/api/tickets/TICKET_ID \
  -H 'Content-Type: application/json' \
  -d '{ "status": "in_progress", "priority": "urgent" }'
```

### Delete a ticket

```bash
curl -X DELETE http://localhost:3000/api/tickets/TICKET_ID
```

## Validation and errors

The global `ValidationPipe` has three important options:

- `whitelist`: removes properties that have no validation decorators.
- `forbidNonWhitelisted`: rejects unexpected properties instead of silently accepting them.
- `transform`: converts incoming values where DTO metadata allows it.

Invalid requests return a JSON error with `success`, `statusCode`, `message`, `path`, and `timestamp`. Missing records return HTTP `404`; invalid DTOs return HTTP `400`.

## Architecture

- Controllers receive HTTP requests and delegate work to services.
- Services own the business rules and in-memory `Map` storage.
- Modules group controllers and providers.
- `TicketsModule` imports `UsersModule` so the ticket service can verify that the customer exists and that an assigned user is an agent or admin.
- All relative TypeScript imports use `.js` specifiers to match the project's ESM/NodeNext convention.

## Important limitations 
It does not yet include JWT authentication, role guards, ownership checks, rate limiting, Helmet, CORS configuration, persistent storage, or production deployment settings. Do not expose this sample API publicly as a production service. 





