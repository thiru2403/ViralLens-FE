# ViralLens Frontend

Next.js user interface for the ViralLens document-chat application.

## Stack
- Next.js and React
- TypeScript
- Tailwind CSS
- REST API integration with the NestJS backend

## Prerequisites
- Node.js 20+
- npm
- ViralLens backend running and reachable

## Install

```bash
npm install
```

Create `.env.local` in the frontend root:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

This variable is exposed to the browser. Do not put secrets or credentials in `NEXT_PUBLIC_` variables.

## Run locally

```bash
npm run dev
```

Open http://localhost:3000.

For production, use the build and start scripts defined in the frontend `package.json` (typically `npm run build` followed by `npm run start`).

## Main user flow

1. Register or log in.
2. Upload a PDF.
3. Wait for document processing to complete.
4. View uploaded documents and their status.
5. Ask a question about the uploaded content.
6. Read the answer and inspect source references.
7. Delete a document when it is no longer needed.

## Backend API integration

The frontend uses `NEXT_PUBLIC_API_URL` as its API base URL.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/register` | Create an account |
| POST | `/auth/login` | Sign in |
| GET | `/documents` | Load the user's documents |
| POST | `/documents/upload` | Upload a PDF (`multipart/form-data`, field `file`) |
| DELETE | `/documents/:id` | Delete a document |
| POST | `/chat/ask` | Ask a question and display the answer/sources |

Protected requests must send:

```http
Authorization: Bearer <accessToken>
```

Keep frontend request types and response handling aligned with the backend DTOs and controllers.

## Run the complete application

Start MongoDB and Ollama. Ensure the models are installed:

```bash
ollama pull llama3.2:1b
ollama pull nomic-embed-text
```

In terminal 1, start the backend:

```bash
cd backend
npm install
npm run start:dev
```

In terminal 2, start the frontend:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000.

## Security notes

- The demo frontend may store the JWT in browser local storage. This is convenient for a prototype but increases exposure if an XSS vulnerability exists.
- For production, consider secure HttpOnly cookies, CSRF protections, refresh-token rotation, and session-expiration handling.
- Never expose API keys, JWT secrets, or database credentials through `NEXT_PUBLIC_` variables.
- Render document text and model responses safely; do not inject untrusted HTML.

## Possible improvements

- Persistent chat history.
- Streaming chat responses.
- Upload progress and processing-status polling.
- Accessible keyboard navigation and clear loading, error, and empty states.
- Automated tests for authentication, upload, deletion, and chat flows.

## License

Add the license required by your repository or submission.
