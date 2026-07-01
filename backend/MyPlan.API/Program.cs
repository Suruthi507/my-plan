using Microsoft.EntityFrameworkCore;
using MyPlan.API.Data;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.WithOrigins("http://localhost:3000", "http://localhost:5173")
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

builder.Services.AddDbContext<MyPlanDbContext>(options =>
    options.UseSqlite("Data Source=myplan.db"));

var app = builder.Build();

app.UseCors("AllowReactApp");
app.MapControllers();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<MyPlanDbContext>();
    db.Database.EnsureCreated();
}

app.Run();
