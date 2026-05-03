# 🎯 Placement Preparation Portal - COMPLETE BEGINNER GUIDE

## ✅ Project Complete! All files created successfully.

## 🚀 Step-by-Step Setup & Run Instructions

### Step 1: Install Dependencies (Open CMD as Administrator)
```
cd "C:\Users\MAHESH M SALAVADAGI\Desktop\placement-portal"
npm install
```

**If npm install fails:**
1. Close VSCode completely
2. Right-click CMD → \"Run as administrator\"
3. Run the command above

### Step 2: Setup MongoDB Atlas (FREE Cloud Database)
1. Go to https://mongodb.com/atlas → Sign up (free)
2. Create cluster → Shared → Create (~2 min)
3. Database → Browse → \"Create Database\" → Name: `placement_portal`
4. Go to **Connect** → **Drivers** → Copy connection string
5. Edit `.env` file:
```
MONGODB_URI=mongodb+srv://yourusername:yourpassword@cluster0.xxxx.mongodb.net/placement_portal?retryWrites=true&w=majority
PORT=3000
```
**Replace `yourusername:yourpassword@cluster0.xxxx` with your actual string**

### Step 3: Run the Project
```
npm start
```
**See: `🚀 Server running on http://localhost:3000`**

### Step 4: Test in Browser
1. Open browser → `http://localhost:3000`
2. Click links: Home → Quiz → Interviews → Coding → Resume
3. **Quiz works immediately!** (no DB needed for demo)

## 🧪 Features Working:
✅ **Home** - Navigation
✅ **Quiz** - Multiple choice (scores calculated)  
✅ **Interviews** - Common questions list
✅ **Coding** - Basic challenges
✅ **Resume Tips** - Quick tips
✅ **Beautiful UI** - Responsive design

## 🔧 Update Sample Data (Optional MongoDB)
**Replace `server.js` API routes with this DB version:**

```javascript
// Add after mongoose.connect()
const Quiz = mongoose.model('Quiz', new mongoose.Schema({
  question: String,
  options: [String],
  answer: String
}));

// Replace quizzes route:
app.get('/api/quizzes', async (req, res) => {
  const quizzes = await Quiz.find();
  res.json(quizzes);
});
```

## ❌ Common Errors & Fixes:

| Error | Fix |
|-------|-----|
| `npm not found` | Reinstall Node.js |
| `Cannot find module` | Run `npm install` as admin |
| `MongoServerError` | Check `.env` MONGODB_URI |
| `EADDRINUSE` | Kill process: `taskkill /f /im node.exe` |
| `CORS error` | Already fixed with cors() |
| Page blank | Check `http://localhost:3000` (not file://) |

## 📱 Test Checklist:
- [ ] `npm start` → Server running
- [ ] `localhost:3000` → Home page loads
- [ ] Quiz → Answer questions → See score
- [ ] Other pages → Data loads
- [ ] Mobile → Responsive design works

## 🎉 Success!
**You built a FULL-STACK app as a BEGINNER!**
Share: `http://localhost:3000`

**Next Steps:**
1. Add more questions to API routes
2. Connect real MongoDB
3. Deploy to Render.com (free)

**Made with ❤️ for placement prep!**
