# API Gateway and practices
The Express gateway (`microservices/gateway.js`, port 3000) serves the frontend and routes requests to local services. It validates sessions through the user service and checks a demo manager key for delivery administration.

| Method | Public endpoint | Destination |
|---|---|---|
| POST | /api/register, /api/login, /api/logout | User 3001 |
| GET | /api/restaurants | Restaurant 3002 |
| GET | /api/menu | Menu 3003 |
| GET, POST | /api/cart | Cart 3004 |
| POST | /api/orders | Order 3005 |
| GET | /api/orders | Order, tracking and delivery |
| GET | /api/manage | Order, tracking and delivery |
| POST | /api/manage/:id | Delivery and tracking |

Payment (3006), tracking (3007) and delivery (3008) are internal services. The gateway aggregates order details and returns JSON errors.

## Implemented practices
Separate service processes, REST/JSON communication, session checks, service-owned state, and centralized frontend access.

## Recommended improvements (not implemented)
HTTPS, private service networking, rate limiting, request validation, timeouts, structured logging, automated tests, CI/CD, secure secret management, idempotent payments and robust failure recovery. Never expose the demo manager key in production.
