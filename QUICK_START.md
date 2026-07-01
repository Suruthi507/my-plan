# MyPlan - Quick Start Guide

Get MyPlan up and running in 5 minutes!

## Prerequisites

- **Node.js 18+** - Download from [nodejs.org](https://nodejs.org/)
- **.NET 8 SDK** - Download from [dotnet.microsoft.com](https://dotnet.microsoft.com/download)
- **SQL Server** - LocalDB (included with Visual Studio) or SQL Server Express
- **Git** - For version control

## Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/MyPlan.git
cd MyPlan
```

## Step 2: Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

✅ Frontend starts on `http://localhost:3000`

## Step 3: Setup Backend

Open a new terminal/command prompt:

```bash
cd backend
dotnet restore
dotnet ef database update
dotnet run
```

✅ Backend API runs on `http://localhost:5000`

## Step 4: Access the Application

Open your browser and go to:
```
http://localhost:3000
```

## 🎉 You're Ready!

Now you can:
- ✅ Create work and personal tasks
- ✅ Set reminders for tasks
- ✅ Track your daily activities
- ✅ Manage your monthly budget
- ✅ Get notifications when tasks are due

## Common Commands

### Frontend
```bash
npm run dev        # Start dev server
npm run build      # Build for production
npm run lint       # Lint code
npm run format     # Format code
```

### Backend
```bash
dotnet run                          # Run dev server
dotnet build                        # Build solution
dotnet ef database update           # Apply migrations
dotnet ef database drop -f          # Reset database
dotnet add package <package-name>   # Add NuGet package
```

## Troubleshooting

### Port Already in Use
**Frontend**: Edit `frontend/vite.config.ts` and change the port
**Backend**: Edit `backend/MyPlan.API/Program.cs`

### Database Connection Error
Check your SQL Server is running:
```bash
# Windows
sqlcmd -S (localdb)\mssqllocaldb

# Or use SQL Server Management Studio (SSMS)
```

### CORS Errors
Ensure backend is running on port 5000 and frontend on port 3000/5173

### Dependencies Installation Issues
```bash
# Clear npm cache
npm cache clean --force

# Clear .NET cache
rm -r ~/.nuget/packages  # Linux/Mac
rmdir %userprofile%\.nuget\packages /s  # Windows

# Reinstall
npm install
dotnet restore
```

## Project Structure

```
MyPlan/
├── frontend/         ← React app (port 3000)
│   ├── src/
│   └── package.json
├── backend/          ← .NET API (port 5000)
│   ├── MyPlan.API/
│   └── MyPlan.sln
├── docs/             ← Documentation
└── README.md
```

## API Quick Reference

Base URL: `http://localhost:5000/api`

**Work With Tasks:**
```bash
# Get all tasks
curl http://localhost:5000/api/tasks

# Create task
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Complete project","category":"work","dueTime":"17:00","priority":"high"}'

# Update task
curl -X PUT http://localhost:5000/api/tasks/{id} \
  -H "Content-Type: application/json" \
  -d '{"isCompleted":true}'

# Delete task
curl -X DELETE http://localhost:5000/api/tasks/{id}
```

**Work With Budget:**
```bash
# Get budget items
curl http://localhost:5000/api/budget

# Create budget item
curl -X POST http://localhost:5000/api/budget \
  -H "Content-Type: application/json" \
  -d '{"category":"Groceries","amount":300,"spent":150,"month":"2024-07"}'
```

## Next Steps

1. **Explore the Code**
   - Check out `frontend/src/components/` for React components
   - Review `backend/MyPlan.API/Controllers/` for API logic

2. **Customize**
   - Update colors in `frontend/tailwind.config.ts`
   - Modify database schema in `backend/MyPlan.API/Models/`

3. **Add Features**
   - User authentication
   - Task categories
   - Recurring tasks
   - Email notifications

4. **Deploy**
   - Frontend: Vercel, Netlify
   - Backend: Azure, AWS, Heroku

## Support & Documentation

- 📖 [Full Implementation Plan](./IMPLEMENTATION_PLAN.md)
- 📱 [Frontend Guide](./docs/FRONTEND.md)
- 🔌 [Backend Guide](./docs/BACKEND.md)
- 🤔 Check GitHub Issues for common problems

## Happy Planning! 🚀

Built with ❤️ for better daily routine management
