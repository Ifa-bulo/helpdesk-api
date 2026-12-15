# Architecture notes

## Modules
- AuthModule: registration, login, JWT strategy.
- UsersModule: in-memory users and admin user management.
- TicketsModule: ticket lifecycle and access policy.
- MessagesModule: message storage.
- AttachmentsModule: safe upload inspection and image processing.
- AiModule: external AI adapter and fallback classifier.
- NotificationsModule: async in-process queue, notification store and reminder scheduler.

## Dependency direction
Controllers depend on services. Services own business rules. The ticket service depends on users and notifications. The ticket controller composes message, AI and attachment services. The WebSocket gateway is registered with the ticket feature so it can use ticket authorization without a circular module dependency.

## In-memory concurrency
Node.js executes JavaScript callbacks on one event loop. A synchronous Map mutation runs to completion before another callback can interleave. However, this does not make the data durable or safe across multiple server processes. Database transactions and atomic operations are needed when persistence or multiple instances are introduced.

## Production migration
Replace each Map with a repository abstraction backed by a database. Move the notification queue to BullMQ + Redis, persist attachments in object storage, and use a real email provider. Add integration tests and deployment secrets.
