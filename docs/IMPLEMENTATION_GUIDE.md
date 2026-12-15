# Implementation guide: 19 learning days

Use this sequence to learn the code rather than treating the ZIP as a black box.

1. **Backend fundamentals:** run the server and inspect HTTP methods, status codes, headers and JSON responses.
2. **TypeScript I:** study types, functions, async/await and enums in `src/common/types`.
3. **TypeScript II:** study interfaces, classes, Maps and arrays in `UsersService` and `TicketsService`.
4. **Nest foundations:** trace `AppModule`, feature modules, providers and constructor dependency injection.
5. **First API:** follow `POST /api/tickets` from DTO to controller to service.
6. **Routing/controllers:** compare the Auth, Users and Tickets controllers.
7. **REST:** test create/list/read/update/delete ticket routes and their status codes.
8. **Validation:** inspect DTO decorators and the global `ValidationPipe`.
9. **Middleware:** inspect request ID and timing logs.
10. **Logging/docs:** inspect Nest Logger usage and Swagger at `/api/docs`.
11. **JWT:** register, log in, decode the access token and inspect expiry.
12. **Roles:** create an agent/admin and test role-protected endpoints.
13. **Security:** test throttling, forbidden ticket access, Helmet headers and invalid DTOs.
14. **Uploads:** upload a real JPEG/PNG/PDF and try a renamed non-image file.
15. **Notifications:** create a ticket and inspect notification records.
16. **WebSockets:** connect with Socket.IO, join an authorized ticket room and send a message.
17. **AI:** classify ticket text; configure an AI endpoint or observe local fallback.
18. **Background jobs:** inspect the notification queue and scheduled reminder sweep.
19. **Postman:** import the collection, set variables and test each route. Add negative tests for expired tokens, invalid roles and cross-user ticket access.

At every stage, make a small Git commit and write down one design decision you can explain.
