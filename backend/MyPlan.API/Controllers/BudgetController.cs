using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MyPlan.API.Data;
using MyPlan.API.Models;

namespace MyPlan.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BudgetController : ControllerBase
{
    private readonly MyPlanDbContext _context;
    public BudgetController(MyPlanDbContext context) => _context = context;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<BudgetItem>>> GetBudgetItems() =>
        await _context.BudgetItems.OrderByDescending(b => b.CreatedAt).ToListAsync();

    [HttpPost]
    public async Task<ActionResult<BudgetItem>> CreateBudgetItem(BudgetItem item)
    {
        item.Id = string.IsNullOrWhiteSpace(item.Id) ? Guid.NewGuid().ToString() : item.Id;
        item.CreatedAt = DateTime.UtcNow;
        _context.BudgetItems.Add(item);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetBudgetItems), new { id = item.Id }, item);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateBudgetItem(string id, BudgetItem item)
    {
        if (id != item.Id) return BadRequest();
        _context.Entry(item).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteBudgetItem(string id)
    {
        var item = await _context.BudgetItems.FindAsync(id);
        if (item is null) return NotFound();
        _context.BudgetItems.Remove(item);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
