# MyPlan - Project Analysis & Architecture

## 📋 Executive Summary

**MyPlan** is a comprehensive daily activity monitoring and reminder application with integrated financial budget tracking.

**Project Status**: Initial Architecture & Setup Complete ✓
**Technology Stack**: React 18 + .NET 8 + SQL Server
**Repository**: Ready for GitHub setup
**Total Estimated Time**: 2-4 weeks for full development

---

## 🎯 Core Features Analysis

### 1. Work Tasks Management
| Feature | Details |
|---------|---------|
| **Create/Edit** | Title, description, due time, priority level |
| **Storage** | Local (browser) + Backend (SQL Server) |
| **Reminders** | Time-based notifications (client-side polling) |
| **Status Tracking** | Mark complete/incomplete |
| **Priority Levels** | Low, Medium, High (color-coded) |

### 2. Personal Tasks Management
| Feature | Details |
|---------|---------|
| **Create/Edit** | Same as work tasks |
| **Separation** | Different category from work tasks |
| **Display** | Separate tab in UI |
| **Flexibility** | Customizable per personal needs |

### 3. Financial Budget Planning
| Feature | Details |
|---------|---------|
| **Monthly Planning** | Set budget per category |
| **Expense Tracking** | Log actual spending |
| **Progress Tracking** | Visual progress bars |
| **Categories** | Groceries, Utilities, Entertainment, etc. |
| **Analytics** | Budget vs. Actual comparison |

---

## 🏗️ Architecture Overview

### System Design

```
┌─────────────────────────────────────────────────────────────┐
│                    USER BROWSER                              │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────┐   │
│  │      React 18 Application (Port 3000)                │   │
│  │                                                       │   │
│  │  ┌──────────────┬──────────────┬─────────────────┐  │   │
│  │  │  Dashboard   │  TaskForm    │  BudgetTracker  │  │   │
│  │  └──────────────┴──────────────┴─────────────────┘  │   │
│  │           ↓                                          │   │
│  │  ┌──────────────────────────────────────────────┐  │   │
│  │  │   Zustand State Store                        │  │   │
│  │  │   - Tasks (Work/Personal)                   │  │   │
│  │  │   - Budget Items                             │  │   │
│  │  │   - UI State (modals, active tabs)           │  │   │
│  │  └──────────────────────────────────────────────┘  │   │
│  │           ↓                                          │   │
│  │  ┌──────────────────────────────────────────────┐  │   │
│  │  │   API Client (Axios)                         │  │   │
│  │  │   - Task CRUD operations                     │  │   │
│  │  │   - Budget CRUD operations                   │  │   │
│  │  └──────────────────────────────────────────────┘  │   │
│  │           ↓                                          │   │
│  │  ┌──────────────────────────────────────────────┐  │   │
│  │  │   localStorage                                │  │   │
│  │  │   - Offline support                          │  │   │
│  │  │   - Local persistence                        │  │   │
│  │  └──────────────────────────────────────────────┘  │   │
│  └──────────────────────────────────────────────────────┘   │
│           ↓ HTTP/REST (Port 5000)                           │
└─────────────────────────────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│           ASP.NET Core API (Port 5000)                       │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Controllers                                         │   │
│  │  ┌────────────────┐     ┌─────────────────────┐    │   │
│  │  │ TaskController │     │ BudgetController    │    │   │
│  │  │ - GET, POST    │     │ - GET, POST         │    │   │
│  │  │ - PUT, DELETE  │     │ - PUT, DELETE       │    │   │
│  │  └────────────────┘     └─────────────────────┘    │   │
│  └──────────────────────────────────────────────────────┘   │
│           ↓ Entity Framework Core                           │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  MyPlanDbContext                                     │   │
│  │  - DbSet<Task>                                       │   │
│  │  - DbSet<BudgetItem>                                │   │
│  └──────────────────────────────────────────────────────┘   │
│           ↓ SQL Connection                                  │
└─────────────────────────────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│            SQL Server Database                               │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Tasks Table                                         │   │
│  │  - Id (Primary Key)                                  │   │
│  │  - Title, Description                               │   │
│  │  - Category (work/personal)                          │   │
│  │  - DueTime, Priority                                 │   │
│  │  - IsCompleted, ReminderEnabled                      │   │
│  │  - CreatedAt, UpdatedAt                              │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  BudgetItems Table                                   │   │
│  │  - Id (Primary Key)                                  │   │
│  │  - Category, Amount, Spent                           │   │
│  │  - Month (YYYY-MM)                                   │   │
│  │  - Notes, IsCompleted                                │   │
│  │  - CreatedAt                                         │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow

```
User Input
    ↓
React Component (TaskForm, BudgetTracker)
    ↓
Update State (Zustand Store)
    ↓
Save to localStorage
    ↓
Send to API (if connected)
    ↓
Backend saves to Database
    ↓
Response returns to frontend
    ↓
UI Updates (React re-render)
```

---

## 📦 Tech Stack Justification

### Frontend: React + Tailwind CSS + Vite

**Why React?**
- Component reusability (TaskForm, TaskList, BudgetTracker)
- Strong ecosystem (React Query, Zustand)
- Virtual DOM for performance
- Large community support

**Why Tailwind?**
- Utility-first CSS (faster development)
- Responsive design out-of-box
- Easy theme customization
- Smaller final bundle

**Why Vite?**
- Lightning-fast dev server (10x faster than CRA)
- Native ES modules
- Optimized build output
- Better HMR (Hot Module Replacement)

**State Management: Zustand**
- Lightweight (2KB)
- Simple API (no boilerplate)
- No provider wrapper needed
- Perfect for this app's complexity

### Backend: .NET 8

**Why .NET 8?**
- High performance (faster than Node.js)
- Strong typing (C#)
- Entity Framework Core (ORM)
- Built-in dependency injection
- Azure integration ready

**Why ASP.NET Core?**
- RESTful API support
- Built-in routing and middleware
- OpenAPI/Swagger support
- CORS handling

**Why SQL Server?**
- Reliable relational database
- Good for structured data (Tasks, Budget)
- SQL Server Express (free)
- Transactions support

---

## 🗄️ Data Models

### Task Entity

```csharp
public class Task
{
    public string Id { get; set; }              // UUID
    public string Title { get; set; }           // "Complete project"
    public string Description { get; set; }    // Optional details
    public string Category { get; set; }        // "work" or "personal"
    public string DueTime { get; set; }         // "17:30" (HH:mm)
    public string Priority { get; set; }        // "low", "medium", "high"
    public bool IsCompleted { get; set; }       // Completion flag
    public bool ReminderEnabled { get; set; }   // Notification flag
    public DateTime CreatedAt { get; set; }     // 
