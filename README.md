# MyPlan - Daily Activity Monitor & Reminder App

A comprehensive web application to monitor and manage daily routine activities with reminders and financial budget tracking.

## 🎯 Features

### 1. **Work Tasks Management**
- Add custom work-related tasks
- Set specific reminder times
- Track completion status
- Local storage for offline access
- Real-time notifications

### 2. **Personal Tasks Management**
- Add custom personal activities
- Schedule reminders
- Priority levels
- Local persistence
- Quick status updates

### 3. **Financial Budget Planner**
- Monthly budget planning
- Customizable budget categories
- Expense tracking checklist
- Budget analytics
- Monthly reset automation

## 💻 Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Query** - Server state management
- **TypeScript** - Type safety
- **React Toastify** - Notifications

### Backend
- **.NET 8** - Framework
- **ASP.NET Core** - Web API
- **Entity Framework Core** - ORM
- **SQL Server** - Database

## 📁 Project Structure

```
MyPlan/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── pages/
│   │   ├── types/
│   │   └── App.tsx
│   ├── package.json
│   └── vite.config.ts
├── backend/
│   ├── MyPlan.API/
│   ├── MyPlan.Data/
│   └── MyPlan.sln
├── docs/
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- .NET 8 SDK
- SQL Server

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:3000
```

### Backend Setup
```bash
cd backend
dotnet restore
dotnet ef database update
dotnet run
# API on http://localhost:5000
```

## 📚 Documentation

- [Frontend Guide](./docs/FRONTEND.md)
- [Backend Guide](./docs/BACKEND.md)

## 🔄 API Endpoints

Base URL: `http://localhost:5000/api`

**Tasks:**
- `GET /tasks` - Get all tasks
- `POST /tasks` - Create task
- `PUT /tasks/{id}` - Update task
- `DELETE /tasks/{id}` - Delete task

**Budget:**
- `GET /budget` - Get budget items
- `POST /budget` - Create budget entry
- `PUT /budget/{id}` - Update budget
- `DELETE /budget/{id}` - Delete budget

## 🎨 Features Highlight

✅ Local-first storage with server sync
✅ Time-based reminder notifications
✅ Beautiful, responsive UI with Tailwind CSS
✅ Real-time budget tracking
✅ Multi-category task management
✅ Priority-based task organization
✅ Monthly budget reset automation

## 🔮 Future Enhancements

- WebSocket support for real-time updates
- Mobile app (React Native)
- Cloud sync (Azure/AWS)
- AI-powered recommendations
- Team collaboration features
- Advanced analytics dashboard
- Dark mode
- PWA capabilities

## 📝 License

MIT

## 🤝 Contributing

Contributions welcome! Please follow project conventions.

---

Built with ❤️ for better daily planning
