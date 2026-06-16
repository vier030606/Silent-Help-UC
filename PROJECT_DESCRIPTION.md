# Project Description: Silent Help UC

## 1. Project Overview
**Silent Help UC** is a confidential, peer-to-peer community support web application designed exclusively for Universitas Ciputra (UC) students. The platform bridges the gap between students who are struggling (whether academically, financially, or personally) and students who are willing to offer a helping hand. 

The core philosophy of the platform is to provide a safe, stigma-free environment where students can seek assistance with absolute dignity. To ensure this, the platform supports anonymous requests and facilitates direct, secure, and private real-time communication between the requester and the helper.

## 2. Tech Stack
- **Backend**: Laravel 11 (PHP)
- **Frontend**: React 18, Inertia.js, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui, Framer Motion (for micro-animations)
- **Database**: MySQL / SQLite (via Laravel Eloquent ORM)
- **Real-Time Communication**: Laravel Reverb (WebSocket server), Laravel Echo, Pusher-js
- **Authentication**: Laravel Breeze, Laravel Socialite (Google OAuth)

## 3. Core Features & Capabilities

### A. Exclusive Student Access (Authentication)
The platform utilizes Google OAuth (via Laravel Socialite) for authentication. The intention is to restrict access exclusively to verified university students (e.g., locking authentication to the `@ciputra.ac.id` Google Workspace domain) to maintain a secure and trusted community.

### B. Multi-Page Informative Frontend
Before logging in, visitors are greeted by a premium, modern landing page showcasing the platform's mission, support categories, and a 3-step visual guide on how the platform works. The frontend is built using Inertia.js to provide a fast, Single-Page Application (SPA) experience without full page reloads.

### C. Community Requests Board
The heart of the application is the `Community Requests` page.
- **Dynamic Feed**: Displays all active, unresolved requests from other students.
- **Visual Cues**: Requests are tagged with visually distinct labels for Categories (e.g., Food Assistance, Academic Resources, Device Borrowing) and Urgency Levels (High, Medium, Low).
- **Search & Filter**: Users can instantly filter requests by category or search by keywords to find specific ways they can help.
- **Anonymity**: If a requester chooses to be anonymous, their name is hidden from the public feed and replaced with "Anonymous Student".

### D. Requesting Help
Students can easily submit a new request. They provide a Title, Description, select a Category, define the Urgency, and have the option to toggle "Post Anonymously". Once submitted, the request goes live on the Community Board.

### E. Offering Support & Real-Time Chat
The platform avoids complicated bidding or approval workflows to ensure help is delivered as quickly as possible.
- **Direct Offers**: Any verified student can click "Offer Help" on an active request.
- **Instant Messaging**: Clicking "Offer Help" instantly opens a chat modal, initiating a 1-on-1 private conversation between the helper and the requester.
- **WebSockets (Laravel Reverb)**: The chat is fully real-time. Messages are broadcasted over WebSocket channels using Laravel Reverb and Laravel Echo. 
- **Optimistic UI Updates**: When a user sends a message, it immediately appears on their screen (Optimistic UI) while being processed in the background, making the chat feel blazing fast. Network interceptions are configured to prevent duplicate message rendering from WebSocket broadcasts.

### F. Personal Activity Tracking
Users have access to dedicated dashboards to track their engagements:
- **My Requests**: A list of all requests the user has created. From here, they can check the status, open active chats with potential helpers, and manage the lifecycle of the request.
- **My Support Offers**: A list of requests the user has volunteered to help with, allowing them to easily resume chats and coordinate assistance.

### G. Request Lifecycle Management
To keep the community board clean and relevant, requesters have full control over the status of their requests. Once the assistance is successfully delivered, the requester can mark the request as **Completed**. If they no longer need help, they can mark it as **Canceled**. Changing the status removes the request from the public feed but retains the history and chat logs in the user's personal dashboard.

## 4. User Journey / Application Flow

### Flow 1: The Requester (Seeking Help)
1. **Login**: Student logs in via their University Google Account.
2. **Create Request**: Navigates to "Request Help", fills out the details, toggles "Anonymous" if desired, and submits.
3. **Wait & Monitor**: The request appears on the Community Board. The student can view their request under "My Requests".
4. **Receive Help**: Another student sees the request and clicks "Offer Help", sending a chat message.
5. **Coordinate**: The requester receives the real-time chat message and coordinates the meetup or delivery of the assistance.
6. **Resolution**: Once the help is received (e.g., a meal voucher is handed over), the requester marks the request as "Completed".

### Flow 2: The Helper (Offering Support)
1. **Login**: Student logs in via their University Google Account.
2. **Browse**: Navigates to "Community Requests" and filters by "Academic Resources" because they have an old textbook to give away.
3. **Find Match**: Finds an anonymous request titled "Looking for Calculus Textbook".
4. **Initiate Contact**: Clicks "Offer Help" and sends a message: *"Hey, I have the 10th edition, you can borrow it!"*
5. **Coordinate**: Chats in real-time with the requester to arrange a meetup location at the campus library.
6. **Track**: The helper can always return to this conversation via their "My Support Offers" page.

## 5. UI/UX Highlights
- **Premium Aesthetics**: The app features a highly polished, modern design language utilizing glassmorphism, dynamic glowing backgrounds, and smooth micro-animations powered by Framer Motion.
- **Dark Mode Support**: Fully responsive Light and Dark modes integrated via Tailwind CSS variables.
- **Sticky Layouts & Modals**: Complex interactions like real-time chatting are handled seamlessly within floating modals over the dashboard, preventing the user from losing their context.

## 6. Technical Highlights for Portfolio

This project demonstrates advanced, production-ready capabilities that go beyond standard CRUD applications. When presenting this project in a portfolio, the following technical achievements stand out:

### ⚡ Event-Driven Real-Time Architecture (WebSockets)
Instead of relying on inefficient HTTP polling, the chat system is engineered using a robust event-driven architecture.
- Implemented **Laravel Reverb** as a first-party, high-performance WebSocket server to handle concurrent connections.
- Utilized **Laravel Echo** and **Pusher-js** on the React frontend to subscribe to private, authenticated channels (`private-chat.{conversation_id}`).
- **Advanced State Management**: Built an **Optimistic UI** where messages sent by the user are immediately rendered on the DOM before server confirmation. 
- **Axios Interceptors**: Engineered an interceptor to append the `X-Socket-ID` header to all outgoing requests. This leverages Laravel's `broadcast()->toOthers()` functionality, elegantly solving the complex problem of the sender receiving duplicate events from their own WebSocket broadcast.

### 🔐 Secure Identity Verification (OAuth & Pseudo-2FA)
The platform deals with sensitive and confidential student information, requiring a highly secure authentication flow.
- Bypassed standard email/password registration to implement **Single Sign-On (SSO)** via **Google OAuth 2.0** using Laravel Socialite.
- **Domain Restriction**: Programmatically enforces that only users authenticating with official university Google Workspace accounts (e.g., `@ciputra.ac.id`) can access the platform, automatically filtering out external actors.
- **Implicit 2FA**: By delegating authentication to Google Workspace, the application inherits the robust security policies (including mandated **Two-Factor Authentication / 2FA** and active threat detection) enforced by the university's IT department, ensuring a significantly higher baseline of security without reinventing the wheel.

### 🚀 Modern SPAs with Server-Side Routing (Inertia.js)
Demonstrates the ability to bridge modern frontend frameworks with robust backend ecosystems without the overhead of building a standalone REST/GraphQL API.
- Leveraged **Inertia.js** to closely couple a React frontend with a Laravel backend, sharing state (like authenticated user data and flash messages) effortlessly across page boundaries.
- Designed a sophisticated, multi-layout routing system where the landing pages (`FrontendLayout`) and the authenticated application (`AppLayout`) coexist gracefully within the same SPA context.
