# Social Network Application

A full-stack social network application built with Django REST Framework and React, featuring user authentication, profiles, and social posts with image uploads.

## Features

- **User Authentication**: JWT-based authentication with access and refresh tokens
- **User Profiles**: Custom user profiles with profile pictures
- **Social Posts**: Create and share posts with image uploads
- **Responsive UI**: Modern React interface with Tailwind CSS
- **Token Refresh**: Automatic token refresh for seamless user experience

## Tech Stack

### Backend
- **Django 5.2.7**: Web framework
- **Django REST Framework**: API development
- **Simple JWT**: Token-based authentication
- **PostgreSQL/SQLite**: Database (PostgreSQL for production, SQLite fallback for local)
- **Pillow**: Image processing
- **CORS Headers**: Cross-origin resource sharing

### Frontend
- **React 19**: UI library
- **Vite 7**: Build tool and dev server
- **Tailwind CSS 4**: Styling
- **Axios**: HTTP client
- **React Router**: Navigation

## Getting Started

### Prerequisites

- Python 3.11+
- Node.js 20+
- PostgreSQL (optional, SQLite used as fallback)

### Environment Variables

The application requires the following environment variables:

#### Backend
-  `PGHOST`: PostgreSQL host (if using PostgreSQL)
- `PGDATABASE`: PostgreSQL database name
- `PGUSER`: PostgreSQL username
- `PGPASSWORD`: PostgreSQL password
- `PGPORT`: PostgreSQL port (default: 5432)

#### Frontend
- `VITE_BACKEND_URL`: Backend API URL (default: `http://localhost:8000/api/`)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd <repository-name>
   ```

2. **Install backend dependencies**
   ```bash
   activate venv
   cd backend/social_network
   pip install -r requirements.txt
   ```

3. **Install frontend dependencies**
   ```bash
   cd frontend/socialapp
   npm install
   ```

4. **Set up the database**
   ```bash
   cd backend/social_network
   python manage.py migrate
   ```

5. **Create a superuser (optional)**
   ```bash
   python manage.py createsuperuser
   ```

### Running the Application

#### Development Mode

1. **Start the backend server**
   ```bash
   cd backend/social_network
   python manage.py runserver 0.0.0.0:8000
   ```

2. **Start the frontend server**
   ```bash
   cd frontend/socialapp
   npm run dev
   ```

3. **Access the application**
   - Frontend: http://localhost:5000
   - Backend API: http://localhost:8000
   - Admin Panel: http://localhost:8000/admin

## Project Structure

```
.
├── backend/
│   └── social_network/
│       ├── accounts/              # User authentication app
│       │   ├── models.py          # Custom User model
│       │   ├── serializers.py     # User serializers
│       │   ├── views.py           # Authentication views
│       │   └── urls.py            # Account URLs
│       ├── posts/                 # Social posts app
│       │   ├── models.py          # Post model
│       │   ├── serializers.py     # Post serializers
│       │   ├── views.py           # Post views
│       │   └── urls.py            # Post URLs
│       ├── social_network/        # Django project settings
│       │   ├── settings.py        # Configuration
│       │   └── urls.py            # Main URL routing
│       ├── media/                 # User-uploaded files
│       │   ├── profile_pictures/  # Profile images
│       │   └── post_images/       # Post images
│       ├── manage.py              # Django management script
│       └── requirements.txt       # Python dependencies
│
├── frontend/
│   └── socialapp/
│       ├── src/
│       │   ├── components/        # React components
│       │   │   ├── LoginForm.jsx  # Login form
│       │   │   └── SignupForm.jsx # Signup form
│       │   ├── pages/             # Page components
│       │   │   ├── ProfilePage.jsx       # User profile
│       │   │   └── SharedProfilePage.jsx # Public profile
│       │   ├── api.js             # Axios API client
│       │   ├── App.jsx            # Main app component
│       │   └── main.jsx           # Entry point
│       ├── package.json           # Node dependencies
│       └── vite.config.js         # Vite configuration
│
└── README.md                      # This file
```

## API Endpoints

### Authentication
- `POST /api/token/` - Obtain JWT token pair (login)
- `POST /api/token/refresh/` - Refresh access token

### Users
- Managed by the `accounts` app
- User registration, profile management

### Posts
- Managed by the `posts` app
- Create, read, update, delete posts
- Image upload support

## Database

The application uses PostgreSQL in production and SQLite as a fallback for local development:

- **PostgreSQL**: Automatically used when `PGHOST` environment variable is set
- **SQLite**: Used when PostgreSQL environment variables are not available

## Security

- JWT tokens for secure authentication
- CORS configured for frontend-backend communication
- Environment-based configuration for secrets
- CSRF protection enabled
- Password validation and hashing

## Development

### Running Migrations

When you make changes to models:

```bash
cd backend/social_network
python manage.py makemigrations
python manage.py migrate
```

### Building for Production

```bash
cd frontend/socialapp
npm run build
```

The built files will be in `frontend/socialapp/dist/`



## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request
