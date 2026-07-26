# Complete AI-Powered WhatsApp Automation System

## 1. System Architecture

The EventFlow AI architecture consists of a modern decoupling of backend services, frontend dashboard, and AI layers.

```mermaid
graph TD
    A[Customer on WhatsApp] <-->|Meta Cloud API| B(Spring Boot Webhook Controller)
    B --> C{Customer Exists?}
    C -- No --> D[Create Customer -> Send Welcome]
    C -- Yes --> E[Save Incoming Message]
    
    E --> F[OpenAI / Gemini Services]
    F -->|1. Transcribe Voice (if needed)| E
    F -->|2. Image OCR (if needed)| E
    F -->|3. Intent Classification| G(Intent: Booking, Inquiry, Support)
    G --> H[OpenAI ChatCompletion for Response]
    
    H -->|Save Outgoing Message| I[(MySQL Database)]
    I <--> J[Spring Data JPA Repositories]
    
    J <--> K[Spring Boot REST APIs]
    K <-->|JWT / JSON| L[React Admin Dashboard]
```

## 2. Folder Structure

```text
c:\shahroz programing tasks\whatsapp automation event management\
├── schema.sql                     # Complete Database initialization script
├── src/                           # React Frontend (Vite + Tailwind)
│   ├── admin/                     # 👉 Admin Dashboard Components
│   │   ├── AdminLayout.jsx
│   │   ├── pages/
│   │   │   ├── Overview.jsx
│   │   │   ├── Customers.jsx
│   │   │   ├── Leads.jsx
│   │   │   └── Conversations.jsx
│   ├── components/                # Landing Page Components
│   ├── App.jsx                    # Core Router (Public + Admin)
│   └── main.jsx
├── backend/                       # Spring Boot Application
│   ├── pom.xml
│   ├── src/main/java/com/eventflow/whatsapp
│   │   ├── WhatsappApplication.java
│   │   ├── config/                # SecurityConfig, CorsConfig
│   │   ├── controller/            # WebhookController, AdminController
│   │   ├── model/                 # Customer, Message, Lead, Event
│   │   ├── repository/            # JpaRepository Interfaces
│   │   ├── security/              # JwtUtils, JwtAuthFilter
│   │   └── service/               # AIService, WhatsAppService
│   └── src/main/resources
│       └── application.yml
└── package.json                   # Frontend dependencies
```

## 3 & 4. Database Schema & ER Diagram Description

Please refer to the `schema.sql` file generated in the project root for the exact Data Definition Language configurations. 
**Relationships:**
- **One-to-Many**: `users` (organizers) → `events`
- **One-to-Many**: `customers` → `conversations` (a customer can have multiple conversation threads over time)
- **One-to-Many**: `conversations` → `messages`
- **One-to-One**: `customers` → `leads` (or One-to-Many if they convert multiple times for different events)
- **Many-to-Many (Resolved via `registrations`)**: `customers` ↔ `events`

## 5 & 6. Code Execution

The frontend has been fully laid out encompassing React Router routes for `/` and `/admin/*`. Ensure to run `npm run dev` to see the Admin interface toggle. The Spring Boot backend structure is initialized and dependency mapped within `backend/pom.xml`. 

## 7. REST API Documentation

### Public Webhook API
- `GET /api/webhook/whatsapp`: Meta's Verify Webhook Request. Requires matching verify token.
- `POST /api/webhook/whatsapp`: Receives incoming payloads containing user text, image links, or audio structures.

### Protected Admin APIs (Requires `Authorization: Bearer <JWT>`)
- `GET /api/admin/customers`: Returns paginated list of customers.
- `GET /api/admin/conversations/{id}/messages`: Gets chat history for dashboard display.
- `PUT /api/admin/leads/{id}/status`: Updates lead standing.
- `GET /api/admin/analytics`: Aggregated counts for the overview blocks.

## 8. JWT Security Setup

**Workflow:**
1. Extract token from `Authorization` header in `JwtAuthFilter`.
2. Validate signature via `Jwts.parser().verifyWith(secretKey)`.
3. If valid, setup `SecurityContextHolder.getContext().setAuthentication(...)`.
4. Role-based access handled via `@PreAuthorize("hasRole('SUPER_ADMIN')")`.

## 9. WhatsApp Integration Setup

1. Create App on **Meta for Developers**.
2. Add the **WhatsApp Product**.
3. Set your webhook URL to your production domain (e.g. `https://api.yourdomain.com/api/webhook/whatsapp`).
4. Set the Verify Token in both Meta Dashboard and `application.yml`.
5. Obtain the **Access Token** and **Phone Number ID**.

## 10. OpenAI/Gemini Integration

**Flow within `AIService.java`:**
1. Text arrives from the WhatsApp service.
2. Build Prompt: *"You are an event booking assistant... Previous chat context: [Context]. The user just said: [Message]. Define intent (json) and response."*
3. Execute POST to `https://api.openai.com/v1/chat/completions`.
4. Filter json blocks to determine if local DB inserts are required (e.g., if intent == `Event Registration`).

## 11. Deployment Guide

- **Database**: Host MySQL on AWS RDS or Supabase.
- **Backend Image**: Package via `mvn clean package`. Create a `Dockerfile` using `openjdk:21-jdk-slim`. Push to AWS ECS, Heroku, or Render.
- **Frontend**: Execute `npm run build`. Host the `dist/` directory on Vercel, Netlify, or AWS S3+Cloudfront.

## 12. Sample Data Execution

```sql
INSERT INTO users (email, full_name, role) VALUES ('admin@eventflow.com', 'Super Admin', 'super_admin');
INSERT INTO customers (phone_number, name) VALUES ('+1234567890', 'John Doe');
INSERT INTO events (title, event_date, ticket_price) VALUES ('Tech Summit 2026', '2026-10-15', 99.00);
```

## 13. Test Cases Configuration

- **Unit Tests**: Mock `OpenAIService` and `WhatsAppService` using Mockito in Java. Test fallback parsing when AI returns corrupted JSON.
- **Integration Tests**: `@SpringBootTest` ensuring the webhook endpoint correctly returns a 200 OK immediately for Meta timeout policies.

## 14. Production Best Practices

- **Idempotency**: WhatsApp may retry webhooks if latency is high. Always check if a `message_id` from Meta has already been processed to prevent sending duplicate replies.
- **Rate Limiting**: AI inferences are expensive. Implement a bucket4j rate limiter for the webhook endpoints based on customer phone numbers.
- **Immediate ACK**: Meta expects an HTTP 200 OK within seconds. Offload AI processing and DB writes to a background Async thread (`@Async` in Spring Java) or use Kafka/RabbitMQ immediately after receiving the request.
