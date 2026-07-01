# MyPlan - Testing Instructions

## 🧪 How to Test Tasks & Budget

### Step 1: Open Browser
Go to: **http://localhost:5173**

### Step 2: Open Browser Console
Press: **F12** (or Ctrl+Shift+I)
- Go to **Console** tab
- This will show you what's happening

### Step 3: Add a Task

1. Click **💼 Work** tab
2. Click **+ Add Task** button
3. Fill in the form:
   - **Title**: "Test task" (required)
   - **Due Time**: Leave as 09:00
   - **Priority**: Select "Medium"
   - **Reminder**: Keep checked
4. Click **✅ Add Task** button

### Expected Results:
- ✅ You should see in console: `addTask called with: {...}`
- ✅ Form should clear
- ✅ Toast notification should show "✓ Test task added!"
- ✅ **Task should appear BELOW the form**

### Step 4: Check TaskList
You should see your task displayed with:
- ☑️ Checkbox (unchecked)
- 📌 Title: "Test task"
- ⏰ Time: "09:00"
- 🔔 "Reminder On" badge
- 🗑️ Delete button

### Step 5: Add Budget Item

1. Click **💰 Budget** tab
2. Click **+ Add Budget Item** button
3. Fill in:
   - **Category**: "Groceries"
   - **Budget Amount**: "300"
   - **Amount Spent**: "150"
4. Click **Add Item** button

### Expected Results:
- ✅ Toast shows "✓ Budget item created!"
- ✅ Budget item appears below
- ✅ Progress bar shows 50%

---

## 🐛 Troubleshooting

### If tasks don't appear:

1. **Check Console (F12)**
   - Look for error messages
   - Should see: `addTask called with: {...}`

2. **Check Network Tab**
   - See if fetch requests are working
   - API calls might fail (that's OK - offline mode handles it)

3. **Hard Refresh**
   - Press: **Ctrl+Shift+R** (clear cache)

4. **Check Browser Storage**
   - Open F12 → Storage → LocalStorage
   - Should see `tasks` and `budgets` keys with JSON data

### If form doesn't clear:

- Check console for errors
- The form should reset after successful submit

### If nothing appears:

1. Check if you're on the right URL: http://localhost:5173
2. Check if frontend server is running
3. Try hard refresh: Ctrl+Shift+R

---

## 📊 Expected Behavior

| Action | Result |
|--------|--------|
| Add work task | Shows in 💼 Work tab, tab count +1 |
| Add personal task | Shows in 👤 Personal tab, tab count +1 |
| Add budget | Shows in 💰 Budget tab with progress bar |
| Check task | Task text gets strikethrough, grayed out |
| Delete task | Task removed from list |
| Page refresh | All tasks persist (localStorage) |

---

## 🧪 Quick Test

Copy this into the browser console (F12) and press Enter:

```javascript
// Check if store is working
console.log('Store working test...');
// Tasks should be in localStorage
console.log('Tasks:', localStorage.getItem('tasks'));
console.log('Budgets:', localStorage.getItem('budgets'));
```

---

## 📞 Need Help?

If tasks still don't appear:

1. **Open F12 (Developer Tools)**
2. **Go to Console tab**
3. **Add a task**
4. **Look for error messages or logs**
5. **Send/note the error message**

