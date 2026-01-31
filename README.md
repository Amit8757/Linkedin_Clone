# LinkedIn Clone MVP (MERN Stack)

A high-fidelity, full-stack LinkedIn clone built with the MERN stack (MongoDB, Express, React, Node.js). This project features real-time messaging, a professional social feed, and premium UI designs.

## Key Features

- **Authentication**: Secure JWT-based auth with HTTP-only cookies.
- **User Profiles**: Custom banner and profile picture uploads (Cloudinary), professional headline, about, experience, education, and skills management.
- **Social Feed**: Create, like, and comment on posts with image support.
- **Connections**: Send, accept, reject, and manage networking invitations.
- **Real-time Messaging**: 1-to-1 chat with Socket.io, online status indicators, and instant message delivery.
- **Premium UI**: Polished LinkedIn aesthetic using Tailwind CSS and Lucide icons.

## Tech Stack

- **Frontend**: React (Vite), Redux Toolkit, Tailwind CSS, Lucide Icons, Socket.io-client.
- **Backend**: Node.js, Express, MongoDB (Mongoose), Socket.io, Cloudinary SDK.
- **Security**: Helmet, CORS, Bcrypt.js, Cookie-parser.

## Getting Started

### Prerequisites

- Node.js installed.
- MongoDB Atlas account.
- Cloudinary account.

### Installation

1. Clone the repository.
2. **Backend Setup**:
    - `cd backend`
    - `npm install`
    - Create a `.env` file with:
      ```env
      PORT=5000
      MONGODB_URI=your_mongodb_uri
      JWT_SECRET=your_secret
      NODE_ENV=development
      CLIENT_URL=http://localhost:5173
      CLOUDINARY_CLOUD_NAME=...
      CLOUDINARY_API_KEY=...
      CLOUDINARY_API_SECRET=...
      ```
    - `npm start`
3. **Frontend Setup**:
    - `cd frontend`
    - `npm install`
    - `npm run dev`

## Project Structure

```text
/backend
  /src
    /controllers  # Request handlers
    /models       # Mongoose schemas
    /routes       # API endpoints
    /socket       # Socket.io logic
    /middlewares  # Auth & error handling
/frontend
  /src
    /components   # Reusable UI parts
    /pages        # App views (Feed, Profile, Chat)
    /store        # Redux Toolkit slices
    /context      # Socket context
```

## Contributing

Feel free to open issues or submit pull requests to improve the platform!

## License

MIT
