# VC Investment Platform

A comprehensive investment management platform built for Venture Capital firms to manage deal pipeline, portfolio companies, and investor relations.

## Features

### Deal Pipeline Management
- Track potential investments from lead to close
- Manage deal stages (Lead, Initial Review, Due Diligence, Investment Committee, Term Sheet, Closed)
- Record key metrics, founders, and company information
- Add notes and track next steps
- Filter and search deals by status, sector, and stage

### Portfolio Management
- Track all portfolio companies and investments
- Monitor company performance and key metrics
- Record funding rounds and ownership stakes
- Quarterly reporting and performance scoring
- Calculate returns and multiples
- Track board seats and key contacts

### Investor Relations (LP Management)
- Manage Limited Partners and commitments
- Track capital calls and distributions
- Monitor investor relationships
- Maintain contact information and preferences
- Support multiple investor types (Individual, Institution, Family Office, etc.)

### Analytics & Reporting
- Dashboard with key metrics and KPIs
- Deal pipeline analytics and conversion tracking
- Portfolio performance and valuation tracking
- Investor capital management overview
- Sector-wise portfolio distribution

## Tech Stack

### Backend
- Node.js with Express
- MongoDB with Mongoose ODM
- JWT authentication
- RESTful API architecture
- Security features (Helmet, CORS, Rate Limiting)

### Frontend
- React 18
- React Router for navigation
- Axios for API calls
- Context API for state management
- Responsive CSS design

## Project Structure

```
Investment-01/
├── server/                 # Backend application
│   ├── config/            # Database configuration
│   ├── middleware/        # Auth and other middleware
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   └── server.js          # Entry point
├── client/                # Frontend application
│   ├── public/            # Static files
│   └── src/
│       ├── components/    # React components
│       ├── context/       # Context providers
│       ├── pages/         # Page components
│       ├── services/      # API services
│       └── App.js         # Main app component
├── package.json           # Backend dependencies
└── README.md             # This file
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vc_platform
JWT_SECRET=your_secret_key_here
CLIENT_URL=http://localhost:3000
```

4. Start MongoDB (if running locally):
```bash
mongod
```

5. Start the backend server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

The API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

### Running Full Stack

From the root directory:
```bash
npm run dev:full
```

This will start both backend and frontend concurrently.

## Initial User Setup

To create your first user, you can either:

### Option 1: Use the API directly
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@vcplatform.com",
    "password": "admin123",
    "role": "admin"
  }'
```

### Option 2: Use MongoDB directly
Connect to your MongoDB database and insert a user document into the `users` collection.

### User Roles
- **admin**: Full access to all features
- **partner**: Can manage deals, portfolio, and investors
- **analyst**: Can view and edit deals and portfolio
- **viewer**: Read-only access

## API Documentation

### Authentication Endpoints

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "analyst"
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "data": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "analyst",
    "token": "jwt_token_here"
  }
}
```

### Deal Endpoints

All deal endpoints require authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer your_jwt_token
```

- `GET /api/deals` - Get all deals (supports filtering by status, sector, stage)
- `GET /api/deals/:id` - Get single deal
- `POST /api/deals` - Create new deal (analyst+)
- `PUT /api/deals/:id` - Update deal (analyst+)
- `DELETE /api/deals/:id` - Delete deal (partner+)
- `POST /api/deals/:id/notes` - Add note to deal

### Portfolio Endpoints

- `GET /api/portfolio` - Get all portfolio companies
- `GET /api/portfolio/:id` - Get single company
- `POST /api/portfolio` - Create portfolio company (partner+)
- `PUT /api/portfolio/:id` - Update company (analyst+)
- `POST /api/portfolio/:id/quarterly-report` - Add quarterly report
- `DELETE /api/portfolio/:id` - Delete company (admin only)

### Investor Endpoints

- `GET /api/investors` - Get all investors
- `GET /api/investors/:id` - Get single investor
- `POST /api/investors` - Create investor (partner+)
- `PUT /api/investors/:id` - Update investor (partner+)
- `POST /api/investors/:id/capital-call` - Add capital call
- `POST /api/investors/:id/distribution` - Add distribution
- `DELETE /api/investors/:id` - Delete investor (admin only)

### Analytics Endpoints

- `GET /api/analytics/dashboard` - Get dashboard metrics
- `GET /api/analytics/portfolio-performance` - Get portfolio performance
- `GET /api/analytics/deal-funnel` - Get deal funnel metrics

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- Helmet.js for security headers
- CORS protection
- Rate limiting on API endpoints
- Input validation

## Development

### Running Tests
```bash
npm test
```

### Building for Production

Backend:
```bash
npm start
```

Frontend:
```bash
cd client
npm run build
```

## Deployment

### Environment Variables for Production
Ensure you set the following environment variables:
- `NODE_ENV=production`
- `MONGODB_URI` - Your production MongoDB connection string
- `JWT_SECRET` - Strong secret key (use a random generator)
- `CLIENT_URL` - Your frontend URL

### Recommended Deployment Platforms
- **Backend**: Heroku, DigitalOcean, AWS, Railway
- **Frontend**: Vercel, Netlify, AWS S3 + CloudFront
- **Database**: MongoDB Atlas

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - feel free to use this project for your venture capital firm.

## Support

For issues and questions, please create an issue in the repository.

---

Built with Node.js, Express, React, and MongoDB
