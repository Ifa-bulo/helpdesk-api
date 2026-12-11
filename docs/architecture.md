# HelpDesk API Architecture

## Project purpose
A REST API for managing customer support requests (tickets), users, and ticket conversations.

## Main roles
- CUSTOMER: submits support requests.
- AGENT: works on assigned support requests.
- ADMIN: manages the support system.

## Feature modules
- UsersModule: user-related functionality.
- TicketsModule: ticket-related functionality.
- MessagesModule: conversation messages related to tickets.

Each feature module has its own controller and service.

## Responsibilities
- Controllers receive HTTP requests. Stage 2 will add routes.
- Services hold business logic and in-memory data.
- Interfaces define the shape of users, tickets, and messages.
- Modules group controllers and providers.

## Storage
In-memory Maps are used for this learning project. Data is temporary and is lost when the server restarts. No database is required by the project brief.

## Planned API resources
- `/api/users`
- `/api/tickets`
- `/api/messages`

The actual CRUD endpoints will be implemented in Stage 2.
