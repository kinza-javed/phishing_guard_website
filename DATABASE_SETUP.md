# Phishing Guard - Database Setup Instructions

## MongoDB Atlas Setup

Your MongoDB connection string:
```
mongodb+srv://phishingGuard:<db_password>@cluster0.bruuzuy.mongodb.net/?appName=Cluster0
```

## Setup Steps

### 1. Install Backend Dependencies
```bash
cd server
npm install
```

### 2. Configure Environment Variables

Edit `server/.env` and replace `<db_password>` with your actual MongoDB password:
```
MONGODB_URI=mongodb+srv://phishingGuard:YourActualPassword@cluster0.bruuzuy.mongodb.net/phishingGuard?retryWrites=true&w=majority&appName=Cluster0
PORT=5000
```

### 3. Start the Backend Server

Open a new terminal and run:
```bash
cd server
npm run dev
```

The server will start on http://localhost:5000

### 4. Update Frontend Environment

Edit `.env` in the root directory:
```
VITE_API_URL=http://localhost:5000/api
```

### 5. Start the Frontend

In another terminal:
```bash
npm run dev
```

## Database Collections

The backend automatically creates these collections:

- **scanhistories** - Stores all URL/email scan results
- **users** - User accounts (login/signup)
- **contacts** - Contact form submissions

## API Endpoints

- `POST /api/scans` - Save a scan
- `GET /api/scans` - Get scan history
- `DELETE /api/scans/:id` - Delete a scan
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/contact` - Submit contact form
- `GET /api/health` - Check server status

## Integration

The frontend will automatically use the database if the backend server is running. If the backend is not available, it will continue to work with local state only.

## Security Notes

⚠️ **IMPORTANT**: 
- Never commit `.env` files with real passwords
- In production, use proper password hashing (bcrypt)
- Add JWT authentication for secure user sessions
- Enable CORS only for trusted domains
- Use HTTPS in production

## Troubleshooting

**Cannot connect to MongoDB:**
1. Check your password in `server/.env`
2. Ensure your IP is whitelisted in MongoDB Atlas
3. Check network connectivity

**Backend not running:**
```bash
cd server
npm install
npm run dev
```

**Frontend can't reach backend:**
- Verify backend is running on port 5000
- Check `VITE_API_URL` in `.env`
- Check browser console for CORS errors
