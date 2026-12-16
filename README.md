# RetroBid Web

## Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm
- [Git](https://git-scm.com/)

## Clone the repositories

Clone both repositories:

```bash
git clone https://github.com/avazawr/retrobid.git
git clone <RETROBID-WEB-REPOSITORY-URL>
```

## Backend setup

Open a terminal in the `retrobid` directory:

```bash
cd retrobid
npm install
```

Start the backend in development mode:

```bash
npm run start:dev
```

## RetroBid Web setup

Open another terminal in the `retrobidweb` directory:

```bash
cd retrobidweb
npm install
```

Create a `.env.local` file in the project root and configure the backend API URL:

```env
API_URL=http://localhost:4000
```

Start the RetroBid Web:
s

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages and access

| Page            | Route            | Access                   |
| --------------- | ---------------- | ------------------------ |
| Auction list    | `/`              | Everyone                 |
| Auction details | `/auctions/[id]` | Everyone                 |
| Create auction  | `/auctions/new`  | Authenticated users only |
| Login           | `/login`         | Everyone                 |
| Register        | `/register`      | Everyone                 |
| My Bids         | `/my-bids`       | Authenticated users only |

## Design decisions

### 1. JWT token storage

The authentication token is stored in an HTTP-only cookie managed by Next.js.

This prevents client-side JavaScript from directly accessing the token and reduces the risk of token theft through XSS attacks. Server-side code reads the cookie and uses the token when making authenticated requests to the backend.

### 2. Username extraction from JWT

The username is decoded from the JWT payload on the server instead of being stored separately.

This avoids maintaining duplicate user information. Server-side components can use the decoded username to determine user-specific UI, such as whether the current user owns an auction.

## Known limitations

### 1. Expired authentication tokens

When the backend rejects an authentication token with HTTP 401, the user is redirected to the login page. The application does not automatically refresh expired tokens, so the user must log in again.

### 2. Time zones

Auction end dates are displayed using the browser's German locale (`de-DE`). The displayed time is therefore converted to the user's local time zone. Different users may see different local times for the same auction deadline.

### 3. Data freshness

Auction data is fetched when a page is loaded or refreshed. Changes made by other users, such as new bids, are not pushed to an already open page in real time. Users may need to refresh the page to see the latest information.

### 4. My Bids data fetching

The My Bids page retrieves additional auction details for each auction separately. This requires multiple backend requests and may become slower as the number of auctions increases.
