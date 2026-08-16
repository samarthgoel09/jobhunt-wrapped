# 🎯 JobHuntWrapped

**Your job application season, visualized.**

Turn your rejections into shareable insights. Like Spotify Wrapped, but for your job search.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![React](https://img.shields.io/badge/React-18-blue?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green)

🔗 **[Live Demo](https://jobhuntwrapped.vercel.app)**

---

## ✨ Features

### 📊 12 Beautiful Animated Slides
- **Intro** — Welcome to your Wrapped
- **Total Applications** — Animated counter reveal
- **Status Breakdown** — Progress bars for each status
- **Ghosted Reveal** — Dramatic ghost percentage
- **Top Roles** — Your most applied positions
- **Top Companies** — Companies you targeted
- **Lucky Day** — Your most active day
- **Peak Month** — Your grindiest month
- **Streak** — Consecutive application days
- **Funnel** — Visual conversion pipeline
- **Personality** — Your job hunt personality type + roast
- **Summary** — Shareable stats overview

### 🎭 Personality Types
Get your "Job Hunt Personality" based on your data:
- 🤖 **The Machine** — Applied every day for a month
- 🙏 **The Spray & Prayer** — 200+ applications
- 👻 **The Ghost Whisperer** — 80%+ ghosted rate
- 👑 **The Chosen One** — Multiple offers
- 📞 **The Callback King** — 15%+ interview rate
- ⚔️ **The Warrior** — Triple digit applications

### 😂 Personalized Roasts
> "Your resume is playing hide and seek with recruiters. It's winning."

> "More ghosted than a haunted house. Maybe try carrier pigeons next time?"

### 🔒 Privacy First
- **100% client-side** — Your data never leaves your browser
- No account required
- No data stored on servers

### 📤 Share Your Wrapped
- Download individual slides as PNG
- Native share on mobile
- Copy to clipboard fallback

---

## 🚀 Quick Start

### Try it Now
1. Visit [jobhuntwrapped.vercel.app](https://jobhuntwrapped.vercel.app)
2. Upload your CSV/JSON or enter stats manually
3. Watch your Wrapped unfold!

### Run Locally

```bash
# Clone the repo
git clone https://github.com/samarthgoel/jobhuntwrapped.git
cd jobhuntwrapped

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

---

## 📄 Data Format

### CSV Format
```csv
company,role,location,date,status
Google,Software Engineer Intern,Mountain View,2024-09-15,Ghosted
Meta,SWE Intern,Menlo Park,2024-09-20,Rejected
Amazon,SDE Intern,Seattle,2024-10-01,Interview
Stripe,Software Engineer,San Francisco,2024-10-15,Offer
```

### JSON Format
```json
[
  {
    "company": "Google",
    "role": "Software Engineer Intern",
    "location": "Mountain View, CA",
    "date": "2024-09-15",
    "status": "Ghosted"
  }
]
```

### Supported Status Values
| Input | Normalized To |
|-------|---------------|
| `Ghosted`, `No Response`, `Pending` | Ghosted |
| `Rejected`, `Declined`, `No` | Rejected |
| `Interview`, `Phone Screen`, `OA` | Interview |
| `Offer`, `Accepted` | Offer |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 14** | React framework with App Router |
| **React 18** | UI components |
| **Tailwind CSS** | Styling |
| **Framer Motion** | Animations |
| **html2canvas** | Screenshot export |
| **react-dropzone** | File upload |
| **PapaParse** | CSV parsing |

---

## 📊 Stats Calculated

| Metric | Description |
|--------|-------------|
| Total Applications | Number of jobs applied |
| Status Breakdown | Ghosted, Rejected, Interview, Offer counts |
| Ghost Rate | Percentage with no response |
| Interview Rate | Applications → Interview conversion |
| Top Roles | Most applied positions |
| Top Companies | Companies with multiple applications |
| Lucky Day | Day of week with most applications |
| Peak Month | Busiest application month |
| Max Streak | Longest consecutive application days |
| Personality | Your job hunt archetype |

---

## 🗂️ Project Structure

```
jobhuntwrapped/
├── src/
│   ├── app/
│   │   ├── page.jsx          # Main landing + state
│   │   ├── layout.jsx        # Root layout + metadata
│   │   └── globals.css       # Global styles
│   └── components/
│       ├── WrappedSlides.jsx # 12 animated slides
│       ├── DataInput.jsx     # Upload + manual entry
│       └── utils.js          # Stats calculation
├── public/
├── package.json
├── tailwind.config.js
└── README.md
```

---

## 🚢 Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/samarthgoel/jobhuntwrapped)

Or manually:

```bash
npm install -g vercel
vercel
```

---

## 🤝 Contributing

Contributions welcome! Feel free to:
- Add new personality types
- Create more roasts
- Improve animations
- Add new slide types

---

## 📄 License

MIT License — feel free to use, modify, and share!

---

## 👨‍💻 Author

**Samarth Goel**
- 🔗 [LinkedIn](https://linkedin.com/in/samarth-goel-417177170)
- 📧 goel.sama@northeastern.edu
- 🐙 [GitHub](https://github.com/samarthgoel)

---

## ⭐ Show Your Support

If this helped make your job search a little less painful:
- Give it a ⭐ on GitHub
- Share your Wrapped on social media
- Tell a friend who's also job hunting

**Good luck with your applications!** 🍀
