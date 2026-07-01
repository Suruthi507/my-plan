using Microsoft.EntityFrameworkCore;
using MyPlan.API.Models;

namespace MyPlan.API.Data;

public class MyPlanDbContext : DbContext
{
    public MyPlanDbContext(DbContextOptions<MyPlanDbContext> options) : base(options) { }
    public DbSet<TaskItem> Tasks => Set<TaskItem>();
    public DbSet<BudgetItem> BudgetItems => Set<BudgetItem>();
}
