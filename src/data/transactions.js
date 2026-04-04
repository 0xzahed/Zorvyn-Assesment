export const CATEGORIES = [
  'Salary', 'Food', 'Housing', 'Transport', 'Entertainment',
  'Healthcare', 'Investment', 'Shopping', 'Utilities', 'Other'
];

export const CAT_COLORS = {
  Salary: '#2ecc8f',
  Food: '#e85555',
  Housing: '#5b8def',
  Transport: '#f0a23c',
  Entertainment: '#9b77f0',
  Healthcare: '#3dd4b0',
  Investment: '#f07060',
  Shopping: '#d46ef0',
  Utilities: '#5be0f0',
  Other: '#888',
};

export const INITIAL_TRANSACTIONS = [
  { id: 1,  date: '2026-03-01', desc: 'Monthly Salary',       cat: 'Salary',        type: 'income',  amt: 85000 },
  { id: 2,  date: '2026-03-02', desc: 'House Rent',           cat: 'Housing',       type: 'expense', amt: 18000 },
  { id: 3,  date: '2026-03-05', desc: 'Grocery – Shwapno',    cat: 'Food',          type: 'expense', amt: 3200  },
  { id: 4,  date: '2026-03-07', desc: 'Uber rides',           cat: 'Transport',     type: 'expense', amt: 1400  },
  { id: 5,  date: '2026-03-10', desc: 'Freelance project',    cat: 'Salary',        type: 'income',  amt: 22000 },
  { id: 6,  date: '2026-03-12', desc: 'Netflix subscription', cat: 'Entertainment', type: 'expense', amt: 900   },
  { id: 7,  date: '2026-03-14', desc: 'Pharmacy',             cat: 'Healthcare',    type: 'expense', amt: 2100  },
  { id: 8,  date: '2026-03-16', desc: 'Grocery – Meena Bazar',cat: 'Food',          type: 'expense', amt: 2800  },
  { id: 9,  date: '2026-03-18', desc: 'MFS Investment',       cat: 'Investment',    type: 'income',  amt: 15000 },
  { id: 10, date: '2026-03-20', desc: 'Electric bill',        cat: 'Utilities',     type: 'expense', amt: 1800  },
  { id: 11, date: '2026-03-22', desc: 'Online shopping',      cat: 'Shopping',      type: 'expense', amt: 4500  },
  { id: 12, date: '2026-03-24', desc: 'Dinner out',           cat: 'Food',          type: 'expense', amt: 1600  },
  { id: 13, date: '2026-03-26', desc: 'Internet bill',        cat: 'Utilities',     type: 'expense', amt: 700   },
  { id: 14, date: '2026-03-28', desc: 'Performance bonus',    cat: 'Salary',        type: 'income',  amt: 10000 },
  { id: 15, date: '2026-02-01', desc: 'February Salary',      cat: 'Salary',        type: 'income',  amt: 85000 },
  { id: 16, date: '2026-02-03', desc: 'House Rent',           cat: 'Housing',       type: 'expense', amt: 18000 },
  { id: 17, date: '2026-02-08', desc: 'Grocery run',          cat: 'Food',          type: 'expense', amt: 4200  },
  { id: 18, date: '2026-02-15', desc: 'Freelance – UI design',cat: 'Salary',        type: 'income',  amt: 18000 },
  { id: 19, date: '2026-02-20', desc: 'Concert tickets',      cat: 'Entertainment', type: 'expense', amt: 3000  },
  { id: 20, date: '2026-02-22', desc: 'Doctor visit',         cat: 'Healthcare',    type: 'expense', amt: 1500  },
  { id: 21, date: '2026-02-25', desc: 'Transport card top-up',cat: 'Transport',     type: 'expense', amt: 500   },
  { id: 22, date: '2026-01-01', desc: 'January Salary',       cat: 'Salary',        type: 'income',  amt: 85000 },
  { id: 23, date: '2026-01-05', desc: 'House Rent',           cat: 'Housing',       type: 'expense', amt: 18000 },
  { id: 24, date: '2026-01-10', desc: 'New Year dinner',      cat: 'Food',          type: 'expense', amt: 5000  },
  { id: 25, date: '2026-01-20', desc: 'Freelance project',    cat: 'Salary',        type: 'income',  amt: 12000 },
  { id: 26, date: '2026-01-25', desc: 'Gym membership',       cat: 'Healthcare',    type: 'expense', amt: 2000  },
  { id: 27, date: '2026-01-28', desc: 'Electricity bill',     cat: 'Utilities',     type: 'expense', amt: 1900  },
];

export const TREND_DATA = [
  { month: 'Oct',  balance: 52000 },
  { month: 'Nov',  balance: 38000 },
  { month: 'Dec',  balance: 61000 },
  { month: 'Jan',  balance: 52100 },
  { month: 'Feb',  balance: 66800 },
  { month: 'Mar',  balance: null  },
];
