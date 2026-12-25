# Finsight - Finance Dashboard UI

A clean, interactive finance dashboard for tracking and understanding financial activity. Built for the Zorvyn Frontend Developer Intern assignment.

## 🎯 Project Overview

Finsight is a modern finance dashboard that allows users to view their financial summary, explore transactions, and gain insights into spending patterns. The application demonstrates proficiency in React development, component architecture, state management, and responsive UI design.

### ✨ Key Features

- **📊 Interactive Dashboard** - Visual overview with summary cards and charts
- **💰 Transaction Management** - Comprehensive transaction list with filtering and search
- **👥 Role-Based Access Control** - Simulated RBAC with Viewer and Admin modes
- **📈 Financial Insights** - Intelligent spending analysis and patterns
- **🎨 Modern Design** - Professional dark theme with smooth animations
- **📱 Fully Responsive** - Optimized for desktop, tablet, and mobile devices

---

## 🚀 Live Demo

```bash
npm run dev
```

Visit `http://localhost:5173` after running the development server.

---

## 📦 Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/0xzahed/Zorvyn-Assesment.git
   cd Zorvyn-Assesment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

---

## 🏗️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 19.2.4** | UI library for component-based architecture |
| **Vite** | Fast build tool and development server |
| **Recharts** | Chart library for data visualizations |
| **Tailwind CSS** | Utility-first CSS framework |
| **Context API + useReducer** | State management solution |
| **Custom CSS** | Design system with CSS variables |

---

## 📂 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Topbar.jsx      # Navigation and role switcher
│   ├── SummaryCards.jsx # Financial summary cards
│   ├── Charts.jsx      # Trend and donut charts
│   └── AddTransactionModal.jsx # Add transaction form
├── pages/              # Main page components
│   ├── Dashboard.jsx   # Overview page
│   ├── Transactions.jsx # Transaction list with filters
│   └── Insights.jsx    # Financial insights page
├── context/            # State management
│   └── AppContext.jsx  # Global app state with reducer
├── data/               # Mock data
│   └── transactions.js # Sample transactions and categories
├── styles/             # Global styles
│   └── global.css      # CSS variables and animations
├── App.jsx             # Main app component
└── main.jsx            # App entry point
```

---

## 🎨 Features Breakdown

### 1. Dashboard Overview ✅

**Summary Cards:**
- Net Balance with savings rate
- Total Income with transaction count
- Total Expenses with transaction count
- Total Transactions with category count

**Visualizations:**
- **Balance Trend Chart** - 6-month area chart showing balance history
- **Spending Breakdown** - Donut chart with top spending categories

### 2. Transactions Section ✅

**Features:**
- Comprehensive transaction table (Date, Description, Category, Type, Amount)
- **Search** - Search by description or category
- **Filter** - By transaction type (Income/Expense) and category
- **Sort** - Toggle date sorting (ascending/descending)
- **Add Transaction** - Admin-only feature with validation
- **Delete Transaction** - Admin-only with single-click delete
- **Empty State** - Graceful handling when no transactions match filters

### 3. Role-Based UI ✅

**Viewer Mode:**
- Read-only access to all data
- Cannot add or delete transactions
- Visual indicator (green glow)

**Admin Mode:**
- Full access to all features
- Can add new transactions
- Can delete existing transactions
- Visual indicator (amber glow)

**Role Switching:**
- Dropdown in top-right corner
- Instant UI updates based on role
- All role-specific buttons disabled/enabled accordingly

### 4. Insights Section ✅

**Key Insights Displayed:**
- Top Spending Category with total amount
- Savings Rate with color-coded indicator
- Average Transaction value
- Net Balance with cashflow status
- Best Income Month
- Total Categories Tracked

**Visual Analytics:**
- Monthly Comparison Bar Chart (Income vs Expenses)
- Category-wise Spending Progress Bars

### 5. State Management ✅

**Implementation:**
- React Context API for global state
- useReducer for predictable state updates
- useMemo for performance optimization

**State Structure:**
```javascript
{
  transactions: [],    // All transactions
  role: 'viewer',      // Current user role
  filters: {},         // Active filters
  sortAsc: false,      // Sort direction
  activePage: 'dashboard'  // Current page
}
```

**Actions:**
- `SET_ROLE` - Change user role
- `SET_PAGE` - Navigate between pages
- `SET_FILTER` - Update filter values
- `TOGGLE_SORT` - Toggle sort direction
- `ADD_TRANSACTION` - Add new transaction (admin only)
- `DELETE_TRANSACTION` - Remove transaction (admin only)

### 6. UI/UX Excellence ✅

**Design System:**
- Custom CSS variables for consistent theming
- Professional dark color palette
- Three font families (DM Sans, DM Mono, Cormorant Garamond)
- Smooth fade-in and slide-up animations
- Staggered animation delays for card grids

**Responsive Design:**
- Mobile-first approach
- Flexible grid layouts with auto-fit
- Overflow handling for tables
- Touch-friendly interactive elements

**Accessibility:**
- Semantic HTML elements
- ARIA labels for screen readers
- Keyboard navigation support
- Focus management in modals
- Clear visual feedback for all interactions

---

## 💡 Design Decisions

### Why Context API instead of Redux?

For this application's scope, Context API with useReducer provides:
- Simpler setup with less boilerplate
- Sufficient for moderate state complexity
- Built into React (no additional dependencies)
- Easier to understand and maintain

### Why Mock Data?

As per assignment requirements:
- No backend dependency needed
- Realistic Bangladesh-based financial transactions
- Sample data includes BDT currency (৳)
- Demonstrates frontend capabilities independently

### Why Dark Theme Only?

- Modern fintech applications trend toward dark themes
- Better for prolonged use (reduced eye strain)
- Professional appearance
- Highlights data visualization colors effectively

### Styling Approach

**Hybrid CSS Strategy:**
- Tailwind CSS for utility-based styling and rapid development
- CSS variables for design tokens (colors, fonts, spacing)
- Inline styles kept for component-specific dynamic styles
- Custom animations in global CSS

**Trade-offs:**
- **Speed:** Tailwind enables rapid prototyping
- **Maintainability:** CSS variables ensure consistency
- **Performance:** Animations are hardware-accelerated

---

## 🧪 Testing

### Manual Testing Checklist

- [x] Dashboard loads with correct summary data
- [x] Charts render properly with data
- [x] Transaction search works correctly
- [x] Filters update transaction list
- [x] Sort toggle changes order
- [x] Add transaction (Admin mode)
- [x] Delete transaction (Admin mode)
- [x] Viewer mode restrictions work
- [x] Role switching updates UI instantly
- [x] Insights calculations are accurate
- [x] Responsive design works on mobile/tablet
- [x] Empty states display correctly

---

## 📊 Data Structure

### Transaction Object

```javascript
{
  id: 1,                    // Unique identifier
  date: '2026-03-01',       // ISO date string
  desc: 'Monthly Salary',   // Description
  cat: 'Salary',            // Category
  type: 'income',           // 'income' or 'expense'
  amt: 85000                // Amount in BDT
}
```

### Categories

Salary, Food, Housing, Transport, Entertainment, Healthcare, Investment, Shopping, Utilities, Other

---

## 🎯 Requirements Fulfillment

| Requirement | Status | Implementation |
|------------|--------|---------------|
| Dashboard Overview | ✅ Complete | Summary cards + 2 charts (trend & donut) |
| Transactions Section | ✅ Complete | Table with search, filter, sort |
| Role-Based UI | ✅ Complete | Viewer/Admin modes with UI changes |
| Insights Section | ✅ Complete | 6 insights + monthly comparison |
| State Management | ✅ Complete | Context + useReducer + useMemo |
| Clean Design | ✅ Complete | Dark theme + custom design system |
| Responsive | ✅ Complete | Mobile-first grid layouts |
| Empty States | ✅ Complete | Handled in all sections |

### Optional Enhancements Implemented

- ✅ Smooth animations and transitions
- ✅ Advanced filtering (combined filters)
- ✅ Professional design system
- ✅ Accessibility improvements

### Future Enhancements (Not Implemented)

- ⏳ Dark/Light mode toggle
- ⏳ Data persistence (localStorage)
- ⏳ Export functionality (CSV/JSON)
- ⏳ Mock API integration
- ⏳ Unit tests with Jest/Vitest

---

## 🌟 Key Highlights

1. **Component Modularity** - Reusable, well-structured components
2. **Performance Optimization** - useMemo for expensive calculations
3. **Clean Code** - Consistent naming, readable structure
4. **User Experience** - Smooth animations, intuitive navigation
5. **Design Quality** - Professional appearance with attention to detail
6. **Functional Completeness** - All core requirements met

---

## 🐛 Known Limitations

1. **No Data Persistence** - Transactions reset on page refresh (by design for demo)
2. **Static Trend Data** - Balance trend uses predefined data for Oct-Feb
3. **No Backend** - All data operations are client-side only
4. **Single Currency** - Only supports BDT (৳)
5. **No Authentication** - Role switching is simulated, not authenticated

---

## 👨‍💻 Development by Abu Zahed

**Assignment for:** Zorvyn FinTech Pvt. Ltd.
**Position:** Frontend Developer Intern
**Email:** 0xzahed@gmail.com
**Submission Date:** April 2026

---

## 📝 Assignment Submission Notes

This project was built from scratch specifically for the Zorvyn Frontend Developer Intern assignment. It demonstrates:

- Strong understanding of React fundamentals
- Ability to design intuitive user interfaces
- Clean code architecture and component structure
- Responsive design implementation
- State management best practices
- Attention to UI/UX details

The application focuses on showcasing frontend development skills with a clean, functional implementation rather than over-engineering with unnecessary complexity.

---

## 📄 License

This project is created for educational and evaluation purposes as part of an internship assignment.

---

## 🙏 Acknowledgments

- **Recharts** for beautiful chart components
- **Google Fonts** for DM Sans, DM Mono, and Cormorant Garamond
- **Zorvyn FinTech** for the opportunity

---

**Built with ❤️ using React + Vite**
# Zorvyn-Assesment
