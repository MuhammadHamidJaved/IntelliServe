# AI Bot Project

A full-stack AI-powered application that provides various AI tools including article writing, blog title generation, image generation, background removal, object removal, and resume review.

## Tech Stack

### Frontend
- React.js with Vite
- Tailwind CSS
- Clerk for authentication
- Axios for API calls
- React Hot Toast for notifications
- Lucide React for icons

### Backend
- Node.js with Express
- PostgreSQL database
- Clerk for authentication
- OpenAI/Gemini API for text generation
- ClipDrop API for image generation
- Cloudinary for image processing
- Multer for file uploads
- PDF-Parse for resume processing

## Setup Instructions

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd "AI Bot"
```

### 2. Backend Setup
```bash
cd Backend
npm install
```

Create a `.env` file in the Backend directory using `.env.example` as a template:
```bash
cp .env.example .env
```

Fill in your actual API keys and configuration:
- **DATABASE_URL**: Your PostgreSQL database connection string
- **CLERK_PUBLISHABLE_KEY** & **CLERK_SECRET_KEY**: From your Clerk dashboard
- **GEMINI_API_KEY**: From Google AI Studio
- **CLIPDROP_API_KEY**: From ClipDrop API
- **CLOUDINARY_CLOUD_NAME**, **CLOUDINARY_API_KEY**, **CLOUDINARY_API_SECRET**: From Cloudinary dashboard

Start the backend server:
```bash
npm start
# or for development with auto-reload
npm run server
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

Create a `.env.local` file in the frontend directory using `.env.example` as a template:
```bash
cp .env.example .env.local
```

Fill in your configuration:
- **VITE_BASE_URL**: Your backend URL (http://localhost:3000 for development)
- **VITE_CLERK_PUBLISHABLE_KEY**: Same as backend Clerk publishable key

Start the frontend development server:
```bash
npm run dev
```

## Features

- **Authentication**: Secure login/signup with Clerk
- **Article Writing**: AI-powered article generation
- **Blog Title Generation**: Creative blog title suggestions
- **Image Generation**: AI image creation with style options
- **Background Removal**: Remove backgrounds from images
- **Object Removal**: Remove specific objects from images
- **Resume Review**: AI-powered resume analysis and feedback
- **Community**: Share and like AI-generated images
- **Dashboard**: View your creations and statistics
- **Premium Features**: Advanced AI tools for premium users

## Environment Variables

### Required API Keys and Services

1. **Database**: PostgreSQL database (recommend Neon, Supabase, or Railway)
2. **Authentication**: Clerk account
3. **AI Text Generation**: Google Gemini API key
4. **Image Generation**: ClipDrop API key
5. **Image Processing**: Cloudinary account

### Security Notes

- Never commit `.env` files to version control
- Use strong, unique API keys
- Rotate API keys regularly
- Use environment-specific configurations for production

## Project Structure

```
AI Bot/
├── Backend/
│   ├── configs/         # Database and service configurations
│   ├── controllers/     # Route handlers
│   ├── middlewares/     # Authentication and other middlewares
│   ├── routes/          # API routes
│   ├── uploads/         # File upload directory
│   ├── .env.example     # Environment variables template
│   └── server.js        # Main server file
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   └── assets/      # Static assets
│   ├── .env.example     # Frontend environment template
│   └── package.json
└── .gitignore          # Git ignore rules
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

This project is for educational purposes.
