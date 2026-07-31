export interface UIAsset {
  id: string;
  name: string;
  category: 'Hero' | 'Dashboard' | 'Cards' | 'Buttons' | 'Pricing' | 'Landing Pages' | 'Mobile UI' | 'Icons' | 'Illustrations';
  description: string;
  type: 'Free' | 'Premium';
  popularity: number;
  createdAt: string;
  codeTemplate: string;
}

export const UI_ASSETS: UIAsset[] = [
  {
    "id": "fintech-hero-1",
    "name": "Modern Fintech Hero Section",
    "category": "Hero",
    "description": "Design a premium fintech website hero section for a modern digital banking platform. Features Stripe-quality typography, announcement banner, and trusted partner badges.",
    "type": "Premium",
    "popularity": 890,
    "createdAt": "2026-07-30",
    "codeTemplate": "<div className=\"relative overflow-hidden bg-gray-950 text-white rounded-3xl border border-white/5 shadow-2xl p-8 md:p-16\">\n  <div className=\"absolute top-0 left-1/4 w-96 h-96 bg-brand-primary/10 rounded-full blur-[120px] pointer-events-none\" />\n  <div className=\"absolute bottom-0 right-1/4 w-96 h-96 bg-brand-secondary/5 rounded-full blur-[150px] pointer-events-none\" />\n  \n  <div className=\"relative max-w-4xl mx-auto text-center space-y-8\">\n    <div className=\"inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-gray-300 hover:border-brand-primary/30 transition-colors cursor-pointer\">\n      <span className=\"flex h-2 w-2 relative\">\n        <span className=\"animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75\"></span>\n        <span className=\"relative inline-flex rounded-full h-2 w-2 bg-brand-accent\"></span>\n      </span>\n      <span>Introducing PaletteKit 2.0</span>\n      <span className=\"text-gray-500 font-bold\">|</span>\n      <span className=\"text-brand-primary hover:underline\">Read Release Notes →</span>\n    </div>\n\n    <h1 className=\"text-4xl md:text-6xl font-black tracking-tight leading-tight max-w-3xl mx-auto\">\n      The new standard for <span className=\"text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent\">digital banking</span> infrastructure.\n    </h1>\n\n    <p className=\"text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed\">\n      Empower your product team with pre-built UI components, global tokens, and Stripe-quality styling designed to scale from Series A to IPO.\n    </p>\n\n    <div className=\"flex flex-col sm:flex-row justify-center items-center gap-4\">\n      <button className=\"px-8 py-3.5 rounded-xl font-bold bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary hover:shadow-[0_0_30px_rgba(var(--brand-primary-rgb),0.35)] transition-all cursor-pointer\">\n        Get Started Free\n      </button>\n      <button className=\"px-8 py-3.5 rounded-xl font-bold bg-white/5 border border-white/10 hover:border-white/20 transition-all cursor-pointer\">\n        Talk to Sales\n      </button>\n    </div>\n\n    <div className=\"pt-8 border-t border-white/5 space-y-4\">\n      <span className=\"text-[10px] uppercase tracking-widest font-extrabold text-gray-500 block\">Trusted by industry-leading startups</span>\n      <div className=\"flex flex-wrap justify-center items-center gap-x-8 gap-y-4 opacity-50 grayscale hover:opacity-75 transition-opacity\">\n        <span className=\"font-extrabold text-sm tracking-tighter\">STRIPE</span>\n        <span className=\"font-extrabold text-sm tracking-tighter\">VERCEL</span>\n        <span className=\"font-extrabold text-sm tracking-tighter\">LINEAR</span>\n        <span className=\"font-extrabold text-sm tracking-tighter\">FRAMER</span>\n        <span className=\"font-extrabold text-sm tracking-tighter\">FIGMA</span>\n      </div>\n    </div>\n  </div>\n</div>"  },
  {
    "id": "fintech-dashboard-2",
    "name": "Expense Analytics Dashboard",
    "category": "Dashboard",
    "description": "Design a premium analytics dashboard for a personal finance and expense management product. Features Total Balance, Cash Flow Chart, and Budget trackers.",
    "type": "Premium",
    "popularity": 920,
    "createdAt": "2026-07-30",
    "codeTemplate": "<div className=\"bg-gray-950 text-white rounded-3xl border border-white/5 shadow-2xl p-6 md:p-8 space-y-6\">\n  <div className=\"flex justify-between items-center pb-4 border-b border-white/5\">\n    <div>\n      <h2 className=\"text-xl font-bold\">Expense Analytics</h2>\n      <p className=\"text-xs text-gray-400\">Real-time spending insights</p>\n    </div>\n    <div className=\"px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-gray-300\">\n      Last 30 Days\n    </div>\n  </div>\n\n  <div className=\"grid grid-cols-1 md:grid-cols-2 gap-4\">\n    <div className=\"p-5 rounded-2xl bg-gray-900/40 border border-white/5 flex flex-col justify-between h-32\">\n      <span className=\"text-[10px] uppercase font-bold text-gray-500 tracking-wider\">Total Balance</span>\n      <h3 className=\"text-3xl font-black mt-2\">$142,384.50</h3>\n      <span className=\"text-[10px] text-brand-primary font-semibold mt-1\">↑ 12.4% from last month</span>\n    </div>\n    <div className=\"p-5 rounded-2xl bg-gray-900/40 border border-white/5 flex flex-col justify-between h-32\">\n      <span className=\"text-[10px] uppercase font-bold text-gray-500 tracking-wider\">Monthly Spending</span>\n      <h3 className=\"text-3xl font-black mt-2\">$12,492.10</h3>\n      <span className=\"text-[10px] text-brand-secondary font-semibold mt-1\">↓ 4.2% budget remaining</span>\n    </div>\n  </div>\n\n  <div className=\"grid grid-cols-1 lg:grid-cols-3 gap-4\">\n    <div className=\"lg:col-span-2 p-5 rounded-2xl bg-gray-900/40 border border-white/5 space-y-4\">\n      <span className=\"text-[10px] uppercase font-bold text-gray-500 tracking-wider block\">Cash Flow Overview</span>\n      <div className=\"h-40 flex items-end justify-between gap-2 pt-4\">\n        <div className=\"flex-1 flex flex-col items-center gap-2\">\n          <div className=\"w-full bg-brand-primary/20 rounded-t-lg transition-all hover:bg-brand-primary h-[40%]\" />\n          <span className=\"text-[9px] text-gray-500 uppercase font-semibold\">W1</span>\n        </div>\n        <div className=\"flex-1 flex flex-col items-center gap-2\">\n          <div className=\"w-full bg-brand-primary/20 rounded-t-lg transition-all hover:bg-brand-primary h-[60%]\" />\n          <span className=\"text-[9px] text-gray-500 uppercase font-semibold\">W2</span>\n        </div>\n        <div className=\"flex-1 flex flex-col items-center gap-2\">\n          <div className=\"w-full bg-brand-primary/20 rounded-t-lg transition-all hover:bg-brand-primary h-[45%]\" />\n          <span className=\"text-[9px] text-gray-500 uppercase font-semibold\">W3</span>\n        </div>\n        <div className=\"flex-1 flex flex-col items-center gap-2\">\n          <div className=\"w-full bg-brand-primary/20 rounded-t-lg transition-all hover:bg-brand-primary h-[80%]\" />\n          <span className=\"text-[9px] text-gray-500 uppercase font-semibold\">W4</span>\n        </div>\n        <div className=\"flex-1 flex flex-col items-center gap-2\">\n          <div className=\"w-full bg-brand-primary/20 rounded-t-lg transition-all hover:bg-brand-primary h-[55%]\" />\n          <span className=\"text-[9px] text-gray-500 uppercase font-semibold\">W5</span>\n        </div>\n        <div className=\"flex-1 flex flex-col items-center gap-2\">\n          <div className=\"w-full bg-brand-primary/20 rounded-t-lg transition-all hover:bg-brand-primary h-[95%]\" />\n          <span className=\"text-[9px] text-gray-500 uppercase font-semibold\">W6</span>\n        </div>\n        <div className=\"flex-1 flex flex-col items-center gap-2\">\n          <div className=\"w-full bg-brand-primary/20 rounded-t-lg transition-all hover:bg-brand-primary h-[70%]\" />\n          <span className=\"text-[9px] text-gray-500 uppercase font-semibold\">W7</span>\n        </div>\n      </div>\n    </div>\n    \n    <div className=\"p-5 rounded-2xl bg-gray-900/40 border border-white/5 space-y-4\">\n      <span className=\"text-[10px] uppercase font-bold text-gray-500 tracking-wider block\">Spending Categories</span>\n      <div className=\"space-y-3 pt-2\">\n        <div className=\"flex justify-between items-center text-xs\">\n          <span className=\"flex items-center gap-2 text-gray-400\">\n            <span className=\"w-2.5 h-2.5 rounded-full bg-brand-primary\" /> Software SaaS\n          </span>\n          <span className=\"font-bold\">$4,820.00</span>\n        </div>\n        <div className=\"flex justify-between items-center text-xs\">\n          <span className=\"flex items-center gap-2 text-gray-400\">\n            <span className=\"w-2.5 h-2.5 rounded-full bg-brand-secondary\" /> Marketing\n          </span>\n          <span className=\"font-bold\">$3,150.10</span>\n        </div>\n        <div className=\"flex justify-between items-center text-xs\">\n          <span className=\"flex items-center gap-2 text-gray-400\">\n            <span className=\"w-2.5 h-2.5 rounded-full bg-brand-accent\" /> Travel\n          </span>\n          <span className=\"font-bold\">$2,840.00</span>\n        </div>\n      </div>\n    </div>\n  </div>\n\n  <div className=\"grid grid-cols-1 md:grid-cols-2 gap-4\">\n    <div className=\"p-5 rounded-2xl bg-gray-900/40 border border-white/5 space-y-4\">\n      <span className=\"text-[10px] uppercase font-bold text-gray-500 tracking-wider block\">Recent Transactions</span>\n      <div className=\"space-y-3\">\n        <div className=\"flex justify-between items-center text-xs pb-2 border-b border-white/5\">\n          <div>\n            <p className=\"font-bold\">Stripe Payout</p>\n            <p className=\"text-[9px] text-gray-500\">Today, 2:40 PM</p>          </div>\n          <span className=\"text-brand-accent font-bold\">+$12,450.00</span>\n        </div>\n        <div className=\"flex justify-between items-center text-xs pb-2 border-b border-white/5\">\n          <div>\n            <p className=\"font-bold\">AWS Hosting</p>\n            <p className=\"text-[9px] text-gray-500\">Yesterday, 9:15 AM</p>\n          </div>\n          <span className=\"text-gray-300 font-bold\">-$1,492.00</span>\n        </div>\n        <div className=\"flex justify-between items-center text-xs\">\n          <div>\n            <p className=\"font-bold\">Figma Plan</p>\n            <p className=\"text-[9px] text-gray-500\">July 28, 4:30 PM</p>\n          </div>\n          <span className=\"text-gray-300 font-bold\">-$450.00</span>\n        </div>\n      </div>\n    </div>\n\n    <div className=\"p-5 rounded-2xl bg-gray-900/40 border border-white/5 space-y-5\">\n      <div className=\"space-y-2\">\n        <div className=\"flex justify-between text-[10px] uppercase font-bold text-gray-500 tracking-wider\">\n          <span>Monthly Budget</span>\n          <span className=\"text-brand-primary\">78% Used</span>\n        </div>\n        <div className=\"w-full h-2 rounded-full bg-white/5 overflow-hidden\">\n          <div className=\"h-full bg-brand-primary rounded-full\" style={{ width: '78%' }} />\n        </div>\n      </div>\n\n      <div className=\"space-y-2 pt-2 border-t border-white/5\">\n        <div className=\"flex justify-between text-[10px] uppercase font-bold text-gray-500 tracking-wider\">\n          <span>Savings Goal</span>\n          <span className=\"text-brand-secondary\">$45,000 / $50,000</span>\n        </div>\n        <div className=\"w-full h-2 rounded-full bg-white/5 overflow-hidden\">\n          <div className=\"h-full bg-brand-secondary rounded-full\" style={{ width: '90%' }} />\n        </div>\n      </div>\n    </div>\n  </div>\n</div>"
  },
  {
    "id": "fintech-bill-splitting-3",
    "name": "Modern Bill Splitting Dashboard",
    "category": "Dashboard",
    "description": "A premium bill splitting and group expense dashboard designed to reduce financial anxiety. Features settlement trackers, outstanding balances, activity feeds, and clean visual cards.",
    "type": "Premium",
    "popularity": 910,
    "createdAt": "2026-07-30",
    "codeTemplate": "<div className=\"bg-gray-950 text-white rounded-3xl border border-white/5 shadow-2xl p-5 md:p-6 space-y-5 w-full max-w-2xl text-left\">\n  <div className=\"flex flex-col sm:flex-row justify-between items-start sm:items-center pb-3 border-b border-white/5 gap-3\">\n    <div>\n      <h2 className=\"text-sm font-bold flex items-center gap-1.5\">\n        <span className=\"w-2 h-2 rounded-full bg-brand-primary animate-pulse\" />\n        Apartment 4B Expenses\n      </h2>\n      <p className=\"text-[10px] text-gray-400\">Active bill splitting & group balances</p>\n    </div>\n    <div className=\"flex gap-2\">\n      <span className=\"px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-[9px] font-semibold text-gray-300\">\n        3 Active Groups\n      </span>\n      <button className=\"px-2.5 py-1 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-[9px] font-bold shadow-glow-primary transition-all cursor-pointer\">\n        + New Expense\n      </button>\n    </div>\n  </div>\n\n  <div className=\"grid grid-cols-1 sm:grid-cols-3 gap-3\">\n    <div className=\"p-3.5 rounded-xl bg-gray-900/40 border border-white/5 flex flex-col justify-between h-20\">\n      <span className=\"text-[9px] uppercase font-bold text-gray-500 tracking-wider\">Total Balance</span>\n      <h3 className=\"text-lg font-black mt-1 text-brand-accent\">+$180.45</h3>\n      <span className=\"text-[8px] text-gray-400 font-medium\">You are owed overall</span>\n    </div>\n    <div className=\"p-3.5 rounded-xl bg-gray-900/40 border border-white/5 flex flex-col justify-between h-20\">\n      <span className=\"text-[9px] uppercase font-bold text-gray-500 tracking-wider\">You Owe</span>\n      <h3 className=\"text-lg font-black mt-1 text-amber-500\">$65.00</h3>\n      <span className=\"text-[8px] text-gray-400 font-medium\">To Marcus (Rent split)</span>\n    </div>\n    <div className=\"p-3.5 rounded-xl bg-gray-900/40 border border-white/5 flex flex-col justify-between h-20\">\n      <span className=\"text-[9px] uppercase font-bold text-gray-500 tracking-wider\">You Are Owed</span>\n      <h3 className=\"text-lg font-black mt-1 text-brand-primary\">$245.45</h3>\n      <span className=\"text-[8px] text-gray-400 font-medium\">From Sarah & Alex</span>\n    </div>\n  </div>\n\n  <div className=\"grid grid-cols-1 md:grid-cols-3 gap-3\">\n    <div className=\"space-y-3 md:col-span-1\">\n      <div className=\"p-3.5 rounded-xl bg-gray-900/40 border border-white/5 space-y-2.5\">\n        <span className=\"text-[9px] uppercase font-bold text-gray-500 tracking-wider block\">Active Groups</span>\n        <div className=\"space-y-1.5\">\n          <div className=\"flex justify-between items-center text-[10px] p-1.5 rounded bg-brand-primary/10 border border-brand-primary/20\">\n            <span className=\"font-semibold text-brand-primary\">Apartment 4B</span>\n            <span className=\"text-[9px] text-brand-primary font-bold\">Active</span>\n          </div>\n          <div className=\"flex justify-between items-center text-[10px] p-1.5 rounded hover:bg-white/5 cursor-pointer\">\n            <span className=\"text-gray-300\">Iceland Trip</span>\n            <span className=\"text-[9px] text-gray-500\">Settled</span>\n          </div>\n          <div className=\"flex justify-between items-center text-[10px] p-1.5 rounded hover:bg-white/5 cursor-pointer\">\n            <span className=\"text-gray-300\">Dinner Club</span>\n            <span className=\"text-[9px] text-amber-500 font-semibold\">-$15.00</span>\n          </div>\n        </div>\n      </div>\n\n      <div className=\"p-3.5 rounded-xl bg-gray-900/40 border border-white/5 space-y-2.5\">\n        <span className=\"text-[9px] uppercase font-bold text-gray-500 tracking-wider block\">Categories</span>\n        <div className=\"space-y-2\">\n          <div className=\"space-y-1\">\n            <div className=\"flex justify-between text-[9px] text-gray-400\">\n              <span>Rent & Utilities</span>\n              <span className=\"font-semibold text-white\">$450.00</span>\n            </div>\n            <div className=\"w-full h-1 bg-white/5 rounded-full overflow-hidden\">\n              <div className=\"h-full bg-brand-primary rounded-full\" style={{ width: '65%' }} />\n            </div>\n          </div>\n          <div className=\"space-y-1\">\n            <div className=\"flex justify-between text-[9px] text-gray-400\">\n              <span>Groceries & Food</span>\n              <span className=\"font-semibold text-white\">$180.20</span>\n            </div>\n            <div className=\"w-full h-1 bg-white/5 rounded-full overflow-hidden\">\n              <div className=\"h-full bg-brand-secondary rounded-full\" style={{ width: '40%' }} />\n            </div>\n          </div>\n          <div className=\"space-y-1\">\n            <div className=\"flex justify-between text-[9px] text-gray-400\">\n              <span>Household Goods</span>\n              <span className=\"font-semibold text-white\">$65.00</span>\n            </div>\n            <div className=\"w-full h-1 bg-white/5 rounded-full overflow-hidden\">\n              <div className=\"h-full bg-brand-accent rounded-full\" style={{ width: '20%' }} />\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>\n\n    <div className=\"md:col-span-2 space-y-3\">\n      <div className=\"p-3.5 rounded-xl bg-gray-900/40 border border-white/5 space-y-3\">\n        <div className=\"flex justify-between items-center\">\n          <span className=\"text-[9px] uppercase font-bold text-gray-500 tracking-wider\">Settlement Tracker</span>\n          <span className=\"text-[8px] text-brand-primary font-bold hover:underline cursor-pointer\">Settle All</span>\n        </div>\n        <div className=\"space-y-2.5\">\n          <div className=\"flex items-center justify-between p-2 rounded bg-white/5 border border-white/5\">\n            <div className=\"flex items-center gap-2\">\n              <div className=\"w-6 h-6 rounded-full bg-brand-primary/20 flex items-center justify-center font-bold text-[10px] text-brand-primary border border-brand-primary/30\">\n                S\n              </div>\n              <div>\n                <h4 className=\"text-[10px] font-bold\">Sarah Jenkins</h4>\n                <p className=\"text-[8px] text-gray-400\">Owes you for Grocery split</p>\n              </div>\n            </div>\n            <div className=\"flex items-center gap-2\">\n              <span className=\"text-[10px] text-brand-primary font-black\">+$145.45</span>\n              <button className=\"px-2 py-0.5 rounded text-[8px] font-bold bg-brand-primary hover:bg-brand-primary-hover text-white cursor-pointer transition-colors\">\n                Remind\n              </button>\n            </div>\n          </div>\n\n          <div className=\"flex items-center justify-between p-2 rounded bg-white/5 border border-white/5\">\n            <div className=\"flex items-center gap-2\">\n              <div className=\"w-6 h-6 rounded-full bg-brand-secondary/20 flex items-center justify-center font-bold text-[10px] text-brand-secondary border border-brand-secondary/30\">\n                M\n              </div>\n              <div>\n                <h4 className=\"text-[10px] font-bold\">Marcus Thorne</h4>\n                <p className=\"text-[8px] text-gray-400\">You owe for Electricity split</p>\n              </div>\n            </div>\n            <div className=\"flex items-center gap-2\">\n              <span className=\"text-[10px] text-amber-500 font-black\">-$65.00</span>\n              <button className=\"px-2 py-0.5 rounded text-[8px] font-bold bg-white/10 hover:bg-white/20 border border-white/10 text-white cursor-pointer transition-colors\">\n                Pay\n              </button>\n            </div>\n          </div>\n\n          <div className=\"flex items-center justify-between p-2 rounded bg-white/5 border border-white/5\">\n            <div className=\"flex items-center gap-2\">\n              <div className=\"w-6 h-6 rounded-full bg-brand-accent/20 flex items-center justify-center font-bold text-[10px] text-brand-accent border border-brand-accent/30\">\n                A\n              </div>\n              <div>\n                <h4 className=\"text-[10px] font-bold\">Alex Rivera</h4>\n                <p className=\"text-[8px] text-gray-400\">Owes you for Wifi split</p>\n              </div>\n            </div>\n            <div className=\"flex items-center gap-2\">\n              <span className=\"text-[10px] text-brand-primary font-black\">+$100.00</span>\n              <button className=\"px-2 py-0.5 rounded text-[8px] font-bold bg-brand-primary hover:bg-brand-primary-hover text-white cursor-pointer transition-colors\">\n                Remind\n              </button>\n            </div>\n          </div>\n        </div>\n      </div>\n\n      <div className=\"grid grid-cols-1 sm:grid-cols-2 gap-3\">\n        <div className=\"p-3.5 rounded-xl bg-gray-900/40 border border-white/5 space-y-2.5\">\n          <span className=\"text-[9px] uppercase font-bold text-gray-500 tracking-wider block\">Activity Feed</span>\n          <div className=\"space-y-2\">\n            <div className=\"text-[9px] pb-1.5 border-b border-white/5 space-y-0.5\">\n              <p className=\"text-gray-300 font-medium\">\n                <span className=\"font-bold text-white\">Sarah</span> added <span className=\"font-bold text-brand-primary\">Trader Joe's</span>\n              </p>\n              <p className=\"text-[8px] text-gray-500\">Today, 11:30 AM • Split equally</p>\n            </div>\n            <div className=\"text-[9px] pb-1.5 border-b border-white/5 space-y-0.5\">\n              <p className=\"text-gray-300 font-medium\">\n                <span className=\"font-bold text-white\">You</span> settled with <span className=\"font-bold text-brand-secondary\">Alex</span>\n              </p>\n              <p className=\"text-[8px] text-gray-500\">Yesterday, 4:15 PM • Received $45.00</p>\n            </div>\n            <div className=\"text-[9px] space-y-0.5\">\n              <p className=\"text-gray-300 font-medium\">\n                <span className=\"font-bold text-white\">Marcus</span> added <span className=\"font-bold text-brand-accent\">Electricity Bill</span>\n              </p>\n              <p className=\"text-[8px] text-gray-500\">July 28 • You owe $65.00</p>\n            </div>\n          </div>\n        </div>\n\n        <div className=\"p-3.5 rounded-xl bg-gray-900/40 border border-white/5 space-y-2.5\">\n          <span className=\"text-[9px] uppercase font-bold text-gray-500 tracking-wider block\">Monthly Spending</span>\n          <div className=\"h-16 flex items-end justify-between gap-1 pt-2\">\n            <div className=\"flex-1 flex flex-col items-center gap-1\">\n              <div className=\"w-full bg-brand-primary/20 rounded transition-all hover:bg-brand-primary h-[25%]\" />\n              <span className=\"text-[7px] text-gray-500\">M1</span>\n            </div>\n            <div className=\"flex-1 flex flex-col items-center gap-1\">\n              <div className=\"w-full bg-brand-primary/20 rounded transition-all hover:bg-brand-primary h-[45%]\" />\n              <span className=\"text-[7px] text-gray-500\">M2</span>\n            </div>\n            <div className=\"flex-1 flex flex-col items-center gap-1\">\n              <div className=\"w-full bg-brand-primary/20 rounded transition-all hover:bg-brand-primary h-[30%]\" />\n              <span className=\"text-[7px] text-gray-500\">M3</span>\n            </div>\n            <div className=\"flex-1 flex flex-col items-center gap-1\">\n              <div className=\"w-full bg-brand-primary/20 rounded transition-all hover:bg-brand-primary h-[85%]\" />\n              <span className=\"text-[7px] text-gray-500\">M4</span>\n            </div>\n            <div className=\"flex-1 flex flex-col items-center gap-1\">\n              <div className=\"w-full bg-brand-primary/20 rounded transition-all hover:bg-brand-primary h-[60%]\" />\n              <span className=\"text-[7px] text-gray-500\">M5</span>\n            </div>\n            <div className=\"flex-1 flex flex-col items-center gap-1\">\n              <div className=\"w-full bg-brand-primary/20 rounded transition-all hover:bg-brand-primary h-[50%]\" />\n              <span className=\"text-[7px] text-gray-500\">M6</span>\n            </div>\n          </div>\n          <div className=\"text-center pt-1 border-t border-white/5\">\n            <span className=\"text-[8px] text-brand-secondary font-bold\">Average: $215.40/mo</span>\n          </div>\n        </div>\n      </div>\n    </div>\n  </div>\n</div>"
  },
      {
    "id": "ai-saas-landing-4",
    "name": "AI Product Landing Page",
    "category": "Landing Pages",
    "description": "A premium AI SaaS landing page. Includes hero headers, product console previews, capability features, workflow animations, dual price lists, and accordions.",
    "type": "Premium",
    "popularity": 940,
    "createdAt": "2026-07-30",
    "codeTemplate": "<div className=\\\"bg-gray-950 text-white rounded-3xl border border-white/5 shadow-2xl overflow-hidden w-full max-w-3xl text-left font-sans\\\">\\n  <div className=\\\"flex justify-between items-center px-6 py-4 border-b border-white/5 bg-gray-900/10 backdrop-blur-md sticky top-0 z-50\\\">\\n    <div className=\\\"flex items-center gap-2\\\">\\n      <div className=\\\"w-5 h-5 rounded-lg bg-gradient-to-tr from-brand-primary via-brand-secondary to-brand-accent flex items-center justify-center font-bold text-[11px] text-white\\\">\\n        N\\n      </div>\\n      <span className=\\\"text-xs font-bold tracking-tight\\\">nexus.ai</span>\\n    </div>\\n    <div className=\\\"hidden sm:flex gap-5 text-[10px] font-medium text-gray-400\\\">\\n      <span className=\\\"hover:text-white transition-colors cursor-pointer\\\">Features</span>\\n      <span className=\\\"hover:text-white transition-colors cursor-pointer\\\">Workflow</span>\\n      <span className=\\\"hover:text-white transition-colors cursor-pointer\\\">Pricing</span>\\n      <span className=\\\"hover:text-white transition-colors cursor-pointer\\\">FAQ</span>\\n    </div>\\n    <button className=\\\"px-3 py-1.5 rounded-lg bg-white text-black text-[10px] font-bold hover:bg-gray-200 transition-colors cursor-pointer\\\">\\n      Launch App\\n    </button>\\n  </div>\\n\\n  <div className=\\\"max-h-[600px] overflow-y-auto space-y-16 pb-16 scrollbar-none\\\">\\n    <section className=\\\"relative pt-16 px-6 text-center space-y-6\\\">\\n      <div className=\\\"absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-brand-primary/10 rounded-full blur-[100px] pointer-events-none\\\" />\\n      <div className=\\\"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-semibold text-gray-300 hover:border-brand-primary/30 transition-colors cursor-pointer\\\">\\n        <span className=\\\"px-1.5 py-0.5 rounded-full bg-brand-primary/20 text-brand-primary font-bold text-[8px] uppercase\\\">New</span>\\n        <span>Nexus agent workflows are now live</span>\\n      </div>\\n      <h1 className=\\\"text-3xl md:text-5xl font-black tracking-tight leading-tight max-w-2xl mx-auto\\\">\\n        Deploy autonomous <span className=\\\"text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent\\\">AI agents</span> to automate production operations.\\n      </h1>\\n      <p className=\\\"text-gray-400 text-xs md:text-sm max-w-lg mx-auto leading-relaxed\\\">\\n        Connect your codebase, databases, and APIs. Nexus continuously monitors system telemetry, automates code updates, and alerts your team in plain English.\\n      </p>\\n      <div className=\\\"flex justify-center items-center gap-3\\\">\\n        <button className=\\\"px-5 py-2.5 rounded-xl text-xs font-bold bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all cursor-pointer\\\">\\n          Start Free Trial\\n        </button>\\n        <button className=\\\"px-5 py-2.5 rounded-xl text-xs font-bold bg-white/5 border border-white/10 hover:border-white/20 transition-all cursor-pointer\\\">\\n          Talk to Sales\\n        </button>\\n      </div>\\n      <div className=\\\"max-w-xl mx-auto mt-10 p-2 rounded-2xl bg-gray-900/40 border border-white/5 shadow-2xl relative\\\">\\n        <div className=\\\"w-full h-44 rounded-xl bg-gray-950 border border-white/5 overflow-hidden flex flex-col\\\">\\n          <div className=\\\"flex items-center justify-between px-3 py-2 border-b border-white/5 bg-gray-900/20 text-[9px] text-gray-400\\\">\\n            <div className=\\\"flex items-center gap-1.5\\\">\\n              <span className=\\\"w-1.5 h-1.5 rounded-full bg-red-500/80\\\" />\\n              <span className=\\\"w-1.5 h-1.5 rounded-full bg-yellow-500/80\\\" />\\n              <span className=\\\"w-1.5 h-1.5 rounded-full bg-green-500/80\\\" />\\n            </div>\\n            <span>agent_nexus_prod.log</span>\\n            <span className=\\\"w-1.5 h-1.5\\\" />\\n          </div>\\n          <div className=\\\"p-3 text-[8px] font-mono text-gray-400 space-y-1.5 text-left overflow-y-hidden\\\">\\n            <p className=\\\"text-brand-primary font-bold\\\">INFO: agent initialization complete. Target: repository_production</p>\\n            <p className=\\\"text-brand-secondary\\\">DEBUG: scanning schema migrations ... found 1 unsynced file</p>\\n            <p className=\\\"text-amber-500\\\">WARNING: potential table lock detected on table \\\"orders\\\"</p>\\n            <p className=\\\"text-brand-accent\\\">AGENT ACTION: applying non-blocking index patch to orders(created_at)</p>\\n            <p className=\\\"text-green-400 font-bold\\\">SUCCESS: telemetry latency reduced by 40% • pull request #452 merged</p>\\n          </div>\\n        </div>\\n      </div>\\n    </section>\\n\\n    <section className=\\\"px-6 space-y-8\\\">\\n      <div className=\\\"text-center space-y-2\\\">\\n        <span className=\\\"text-[9px] uppercase font-bold text-brand-primary tracking-widest\\\">Capabilities</span>\\n        <h2 className=\\\"text-xl md:text-2xl font-bold\\\">Designed for deep engineering integration</h2>\\n      </div>\\n      <div className=\\\"grid grid-cols-1 sm:grid-cols-3 gap-4\\\">\\n        <div className=\\\"p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-3 hover:border-brand-primary/20 transition-colors\\\">\\n          <div className=\\\"w-8 h-8 rounded-lg bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary text-xs\\\">\\n            ⌥\\n          </div>\\n          <h3 className=\\\"text-xs font-bold\\\">Predictive Tuning</h3>\\n          <p className=\\\"text-[10px] text-gray-400 leading-relaxed\\\">\\n            Automatically scans logs to optimize configuration parameters before issues impact clients.\\n          </p>\\n        </div>\\n        <div className=\\\"p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-3 hover:border-brand-secondary/20 transition-colors\\\">\\n          <div className=\\\"w-8 h-8 rounded-lg bg-brand-secondary/10 border border-brand-secondary/20 flex items-center justify-center text-brand-secondary text-xs\\\">\\n            ✦\\n          </div>\\n          <h3 className=\\\"text-xs font-bold\\\">Autonomous Repair</h3>\\n          <p className=\\\"text-[10px] text-gray-400 leading-relaxed\\\">\\n            Writes clean code patches, runs local regression checks, and opens PRs on GitHub instantly.\\n          </p>\\n        </div>\\n        <div className=\\\"p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-3 hover:border-brand-accent/20 transition-colors\\\">\\n          <div className=\\\"w-8 h-8 rounded-lg bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent text-xs\\\">\\n            ❈\\n          </div>\\n          <h3 className=\\\"text-xs font-bold\\\">Semantic Alerts</h3>\\n          <p className=\\\"text-[10px] text-gray-400 leading-relaxed\\\">\\n            Translates complex microservice tracing traces into plain English messages delivered via Slack.\\n          </p>\\n        </div>\\n      </div>\\n    </section>\\n\\n    <section className=\\\"px-6 space-y-8\\\">\\n      <div className=\\\"text-center space-y-2\\\">\\n        <span className=\\\"text-[9px] uppercase font-bold text-brand-secondary tracking-widest\\\">Workflow Engine</span>\\n        <h2 className=\\\"text-xl md:text-2xl font-bold\\\">How Nexus agent loops execute</h2>\\n      </div>\\n      <div className=\\\"p-5 rounded-2xl bg-gray-900/40 border border-white/5 relative\\\">\\n        <div className=\\\"grid grid-cols-1 sm:grid-cols-4 gap-4 relative z-10\\\">\\n          <div className=\\\"flex flex-col items-center text-center space-y-2\\\">\\n            <div className=\\\"w-6 h-6 rounded-full bg-brand-primary flex items-center justify-center font-bold text-[9px] text-white\\\">\\n              1\\n            </div>\\n            <span className=\\\"text-[10px] font-bold text-white\\\">Telemetry Sync</span>\\n            <span className=\\\"text-[8px] text-gray-400 max-w-[120px]\\\">Scrapes metrics from Datadog or Prometheus</span>\\n          </div>\\n          <div className=\\\"flex flex-col items-center text-center space-y-2\\\">\\n            <div className=\\\"w-6 h-6 rounded-full bg-brand-secondary flex items-center justify-center font-bold text-[9px] text-white\\\">\\n              2\\n            </div>\\n            <span className=\\\"text-[10px] font-bold text-white\\\">Cognitive Analysis</span>\\n            <span className=\\\"text-[8px] text-gray-400 max-w-[120px]\\\">Nexus LLM maps traces to repository files</span>\\n          </div>\\n          <div className=\\\"flex flex-col items-center text-center space-y-2\\\">\\n            <div className=\\\"w-6 h-6 rounded-full bg-brand-accent flex items-center justify-center font-bold text-[9px] text-white\\\">\\n              3\\n            </div>\\n            <span className=\\\"text-[10px] font-bold text-white\\\">Patch Execution</span>\\n            <span className=\\\"text-[8px] text-gray-400 max-w-[120px]\\\">Local Docker sandbox applies and verifies fixes</span>\\n          </div>\\n          <div className=\\\"flex flex-col items-center text-center space-y-2\\\">\\n            <div className=\\\"w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-[9px] text-white\\\">\\n              4\\n            </div>\\n            <span className=\\\"text-[10px] font-bold text-white\\\">Production Release</span>\\n            <span className=\\\"text-[8px] text-gray-400 max-w-[120px]\\\">Deploys via GitHub action with monitoring</span>\\n          </div>\\n        </div>\\n        <div className=\\\"hidden sm:block absolute top-[30px] left-12 right-12 h-[1px] bg-gradient-to-r from-brand-primary via-brand-secondary to-emerald-500 z-0 opacity-30\\\" />\\n      </div>\\n    </section>\\n\\n    <section className=\\\"px-6 py-6 border-y border-white/5 bg-white/[0.01]\\\">\\n      <div className=\\\"max-w-xl mx-auto text-center space-y-4\\\">\\n        <p className=\\\"text-xs md:text-sm font-medium italic text-gray-300\\\">\\n          \\\"Nexus has changed how we manage microservice reliability. Our engineering team no longer takes weekend pages. The agent identifies and resolves anomalies autonomously in minutes.\\\"\\n        </p>\\n        <div className=\\\"flex items-center justify-center gap-2\\\">\\n          <div className=\\\"w-6 h-6 rounded-full bg-brand-primary/20 flex items-center justify-center text-[10px] font-bold text-brand-primary\\\">\\n            JD\\n          </div>\\n          <div>\\n            <h4 className=\\\"text-[9px] font-bold\\\">Jason Drake</h4>\\n            <p className=\\\"text-[8px] text-gray-500\\\">VP Engineering, LinearStack</p>\\n          </div>\\n        </div>\\n      </div>\\n    </section>\\n\\n    <section className=\\\"px-6 space-y-8\\\">\\n      <div className=\\\"text-center space-y-2\\\">\\n        <span className=\\\"text-[9px] uppercase font-bold text-brand-accent tracking-widest\\\">Pricing Plan</span>\\n        <h2 className=\\\"text-xl md:text-2xl font-bold\\\">Transparent, scale-aligned pricing</h2>\\n      </div>\\n      <div className=\\\"grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto\\\">\\n        <div className=\\\"p-5 rounded-xl bg-gray-900/40 border border-white/5 space-y-4\\\">\\n          <div>\\n            <h3 className=\\\"text-xs font-bold text-gray-400\\\">Team Starter</h3>\\n            <div className=\\\"flex items-baseline gap-1 mt-1\\\">\\n              <span className=\\\"text-2xl font-black text-white\\\">$49</span>\\n              <span className=\\\"text-[9px] text-gray-500\\\">/ agent / month</span>\\n            </div>\\n          </div>\\n          <ul className=\\\"text-[9px] text-gray-400 space-y-2\\\">\\n            <li className=\\\"flex items-center gap-1.5\\\">✓ Up to 5 connected repositories</li>\\n            <li className=\\\"flex items-center gap-1.5\\\">✓ Standard agent telemetry scanning</li>\\n            <li className=\\\"flex items-center gap-1.5\\\">✓ Slack & GitHub integrations</li>\\n          </ul>\\n          <button className=\\\"w-full py-2 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 text-[10px] font-bold transition-colors cursor-pointer\\\">\\n            Get Started\\n          </button>\\n        </div>\\n        <div className=\\\"p-5 rounded-xl bg-gray-900/40 border border-brand-primary/30 shadow-glow-primary relative overflow-hidden space-y-4\\\">\\n          <div className=\\\"absolute top-0 right-0 px-2 py-0.5 rounded-bl bg-brand-primary text-white text-[7px] uppercase font-bold tracking-wider\\\">\\n            Recommended\\n          </div>\\n          <div>\\n            <h3 className=\\\"text-xs font-bold text-brand-primary\\\">Production Scale</h3>\\n            <div className=\\\"flex items-baseline gap-1 mt-1\\\">\\n              <span className=\\\"text-2xl font-black text-white\\\">$149</span>\\n              <span className=\\\"text-[9px] text-gray-400\\\">/ agent / month</span>\\n            </div>\\n          </div>\\n          <ul className=\\\"text-[9px] text-gray-400 space-y-2\\\">\\n            <li className=\\\"flex items-center gap-1.5 text-white\\\">✓ Unlimited connected repositories</li>\\n            <li className=\\\"flex items-center gap-1.5 text-white\\\">✓ High-priority autonomous PR agent</li>\\n            <li className=\\\"flex items-center gap-1.5 text-white\\\">✓ Telemetry anomaly detection under 5s</li>\\n            <li className=\\\"flex items-center gap-1.5 text-white\\\">✓ Dedicated staging sandbox checks</li>\\n          </ul>\\n          <button className=\\\"w-full py-2 rounded-lg bg-brand-primary text-white text-[10px] font-bold hover:bg-brand-primary-hover shadow-glow-primary transition-colors cursor-pointer\\\">\\n            Upgrade to Scale\\n          </button>\\n        </div>\\n      </div>\\n    </section>\\n\\n    <section className=\\\"px-6 space-y-6 max-w-xl mx-auto\\\">\\n      <div className=\\\"text-center space-y-2\\\">\\n        <span className=\\\"text-[9px] uppercase font-bold text-gray-500 tracking-wider\\\">Common Inquiries</span>\\n        <h2 className=\\\"text-xl font-bold\\\">Frequently Asked Questions</h2>\\n      </div>\\n      <div className=\\\"space-y-2 text-left\\\">\\n        <div className=\\\"p-3.5 rounded-lg bg-white/[0.02] border border-white/5 space-y-1\\\">\\n          <h4 className=\\\"text-[10px] font-bold text-white flex justify-between items-center\\\">\\n            Is Nexus secure with proprietary codebase logic?\\n            <span className=\\\"text-brand-primary\\\">+</span>\\n          </h4>\\n          <p className=\\\"text-[9px] text-gray-400 leading-relaxed\\\">\\n            Yes. Nexus hosts local sandboxed models and operates completely client-side or within a private VPN tunnel if required.\\n          </p>\\n        </div>\\n        <div className=\\\"p-3.5 rounded-lg bg-white/[0.02] border border-white/5\\\">\\n          <h4 className=\\\"text-[10px] font-bold text-white flex justify-between items-center cursor-pointer hover:text-brand-primary transition-colors\\\">\\n            Can agents execute PRs without approvals?\\n            <span className=\\\"text-gray-500\\\">+</span>\\n          </h4>\\n        </div>\\n        <div className=\\\"p-3.5 rounded-lg bg-white/[0.02] border border-white/5\\\">\\n          <h4 className=\\\"text-[10px] font-bold text-white flex justify-between items-center cursor-pointer hover:text-brand-primary transition-colors\\\">\\n            What monitoring services are supported?\\n            <span className=\\\"text-gray-500\\\">+</span>\\n          </h4>\\n        </div>\\n      </div>\\n    </section>\\n\\n    <section className=\\\"px-6 max-w-xl mx-auto\\\">\\n      <div className=\\\"p-8 rounded-2xl bg-gradient-to-tr from-brand-primary/10 via-brand-secondary/5 to-white/5 border border-white/5 text-center space-y-5 relative\\\">\\n        <div className=\\\"absolute top-0 left-1/4 w-32 h-32 bg-brand-primary/15 rounded-full blur-[50px] pointer-events-none\\\" />\\n        <h2 className=\\\"text-lg md:text-2xl font-bold\\\">Ready to deploy your first Nexus agent?</h2>\\n        <p className=\\\"text-[10px] text-gray-400 max-w-xs mx-auto\\\">\\n          Get started in under 3 minutes. Zero setup fees. Cancel or modify active agents at any time.\\n        </p>\\n        <button className=\\\"px-5 py-2.5 rounded-xl text-xs font-bold bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all cursor-pointer\\\">\\n          Launch Nexus Now\\n        </button>\\n      </div>\\n    </section>\\n  </div>\\n</div>\""
  },
  {
    "id": "ai-chat-interface-5",
    "name": "AI Chat Interface",
    "category": "Dashboard",
    "description": "A world-class AI chat interface focusing on spacing, readability, and usability. Features prompt suggestions, file upload status, model selectors, message actions, code blocks, and workspace sources sidebars.",
    "type": "Premium",
    "popularity": 965,
    "createdAt": "2026-07-30",
    "codeTemplate": "<div className=\"bg-gray-950 text-white rounded-3xl border border-white/5 shadow-2xl overflow-hidden w-full max-w-3xl flex flex-col md:flex-row h-[550px] text-left font-sans\">\n  <div className=\"w-full md:w-56 border-r border-white/5 bg-gray-900/20 flex flex-col justify-between p-4 gap-4\">\n    <div className=\"space-y-4\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-[9px] uppercase font-bold text-gray-500 tracking-wider\">Sources & Context</span>\n        <span className=\"text-[8px] text-brand-primary font-bold hover:underline cursor-pointer\">Add context</span>\n      </div>\n      <div className=\"space-y-2\">\n        <div className=\"p-2 rounded bg-white/5 border border-white/5 space-y-1 hover:border-brand-primary/20 cursor-pointer transition-colors\">\n          <div className=\"flex justify-between items-center text-[9px]\">\n            <span className=\"font-bold text-gray-300 flex items-center gap-1.5\">\n              <span className=\"text-brand-primary\">📄</span> vector_utils.py\n            </span>\n            <span className=\"text-gray-500 font-semibold\">94% match</span>\n          </div>\n          <p className=\"text-[8px] text-gray-500 line-clamp-2\">Contains standard Euclidean and cosine distance formulas used in indexing.</p>\n        </div>\n        <div className=\"p-2 rounded bg-white/5 border border-white/5 space-y-1 hover:border-brand-secondary/20 cursor-pointer transition-colors\">\n          <div className=\"flex justify-between items-center text-[9px]\">\n            <span className=\"font-bold text-gray-300 flex items-center gap-1.5\">\n              <span className=\"text-brand-secondary\">📄</span> similarity_docs.md\n            </span>\n            <span className=\"text-gray-500 font-semibold\">82% match</span>\n          </div>\n          <p className=\"text-[8px] text-gray-500 line-clamp-2\">Documentation on high-dimensional search indices and pruning algorithms.</p>\n        </div>\n        <div className=\"p-2 rounded bg-white/5 border border-white/5 space-y-1 hover:border-brand-accent/20 cursor-pointer transition-colors\">\n          <div className=\"flex justify-between items-center text-[9px]\">\n            <span className=\"font-bold text-gray-300 flex items-center gap-1.5\">\n              <span className=\"text-brand-accent\">📄</span> dataset.csv\n            </span>\n            <span className=\"text-gray-500 font-semibold\">Attached</span>\n          </div>\n          <p className=\"text-[8px] text-gray-500 line-clamp-2\">500 sample test embeddings representing user query vectors.</p>\n        </div>\n      </div>\n    </div>\n    <div className=\"p-3 rounded-lg bg-brand-primary/5 border border-brand-primary/10 text-center\">\n      <span className=\"text-[8px] text-brand-primary font-bold block mb-1\">Nexus Knowledge Index</span>\n      <span className=\"text-[7px] text-gray-400 block\">3 files indexed • 4,821 tokens</span>\n    </div>\n  </div>\n\n  <div className=\"flex-1 flex flex-col justify-between h-full bg-gray-950\">\n    <div className=\"flex justify-between items-center px-4 py-3 border-b border-white/5 bg-gray-900/10 backdrop-blur-md\">\n      <div className=\"flex items-center gap-2\">\n        <span className=\"text-[10px] font-bold text-gray-400\">Model:</span>\n        <div className=\"inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 transition-all cursor-pointer text-[9px] font-bold\">\n          <span className=\"w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse\" />\n          <span>nexus-ultra-1.5</span>\n          <span className=\"text-gray-500 text-[8px]\">▼</span>\n        </div>\n      </div>\n      <div className=\"flex gap-2\">\n        <span className=\"text-[8px] text-gray-500 flex items-center gap-1\">\n          <span className=\"w-1.5 h-1.5 rounded-full bg-emerald-500\" /> API: Online\n        </span>\n      </div>\n    </div>\n\n    <div className=\"flex-1 overflow-y-auto p-4 space-y-4 scrollbar-none\">\n      <div className=\"flex gap-3 justify-end\">\n        <div className=\"bg-brand-primary/10 border border-brand-primary/20 rounded-2xl rounded-tr-sm p-3 max-w-[85%] text-[10px] leading-relaxed text-gray-200\">\n          <p>Write a cosine similarity function in Python using NumPy. Add standard docstrings explaining the math.</p>\n        </div>\n      </div>\n      <div className=\"flex gap-3 items-start\">\n        <div className=\"w-6 h-6 rounded-full bg-gradient-to-tr from-brand-primary via-brand-secondary to-brand-accent flex items-center justify-center font-black text-[9px] text-white shrink-0 mt-0.5 shadow-glow-primary\">\n          N\n        </div>\n        <div className=\"space-y-2.5 max-w-[85%]\">\n          <div className=\"bg-white/[0.02] border border-white/5 rounded-2xl rounded-tl-sm p-3.5 text-[10px] leading-relaxed space-y-2.5\">\n            <p className=\"text-gray-300\">Here is the implementation of cosine similarity using NumPy. This computes the dot product of vectors normalized by their Euclidean norms:</p>\n            <div className=\"rounded-xl border border-white/10 overflow-hidden font-mono text-[9px] bg-gray-900/60 shadow-lg\">\n              <div className=\"flex justify-between items-center bg-gray-900 px-3 py-1.5 border-b border-white/5 text-gray-400\">\n                <span>cosine_similarity.py</span>\n                <button className=\"hover:text-white transition-colors cursor-pointer text-[8px] font-bold\">Copy</button>\n              </div>\n              <div className=\"p-3 space-y-1 overflow-x-auto text-left text-gray-350\">\n                <p><span className=\"text-brand-secondary\">import</span> numpy <span className=\"text-brand-secondary\">as</span> np</p>\n                <p className=\"text-gray-500\"># Cosine similarity formula: (A · B) / (||A|| * ||B||)</p>\n                <p><span className=\"text-brand-primary\">def</span> <span className=\"text-brand-accent\">cosine_similarity</span>(a, b):</p>\n                <p className=\"pl-4 text-emerald-500\">\"\"\"Computes similarity index.\"\"\"</p>\n                <p className=\"pl-4\">dot_product = np.dot(a, b)</p>\n                <p className=\"pl-4\">norm_a = np.linalg.norm(a)</p>\n                <p className=\"pl-4\">norm_b = np.linalg.norm(b)</p>\n                <p className=\"pl-4\"><span className=\"text-brand-secondary\">return</span> dot_product / (norm_a * norm_b)</p>\n              </div>\n            </div>\n          </div>\n          <div className=\"flex items-center gap-3 pl-1 text-[8px] text-gray-500\">\n            <button className=\"hover:text-white transition-colors cursor-pointer flex items-center gap-1\">👍 Helpful</button>\n            <span className=\"text-gray-800\">|</span>\n            <button className=\"hover:text-white transition-colors cursor-pointer flex items-center gap-1\">👎 Unhelpful</button>\n            <span className=\"text-gray-800\">|</span>\n            <button className=\"hover:text-white transition-colors cursor-pointer flex items-center gap-1\">⟲ Retry</button>\n          </div>\n        </div>\n      </div>\n    </div>\n\n    <div className=\"p-4 border-t border-white/5 space-y-3 bg-gray-900/10\">\n      <div className=\"flex gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[8px]\">\n        <button className=\"px-2.5 py-1 rounded-full bg-white/5 border border-white/5 hover:border-brand-primary/30 transition-all cursor-pointer whitespace-nowrap text-gray-400 hover:text-white\">\n          Explain mathematical derivation\n        </button>\n        <button className=\"px-2.5 py-1 rounded-full bg-white/5 border border-white/5 hover:border-brand-secondary/30 transition-all cursor-pointer whitespace-nowrap text-gray-400 hover:text-white\">\n          Optimize for sparse matrices\n        </button>\n        <button className=\"px-2.5 py-1 rounded-full bg-white/5 border border-white/5 hover:border-brand-accent/30 transition-all cursor-pointer whitespace-nowrap text-gray-400 hover:text-white\">\n          Translate to TypeScript\n        </button>\n      </div>\n      <div className=\"relative rounded-2xl bg-white/5 border border-white/10 focus-within:border-brand-primary/40 transition-colors p-2.5 flex flex-col gap-2\">\n        <div className=\"flex gap-1\">\n          <div className=\"inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-brand-primary/10 border border-brand-primary/20 text-[8px] font-bold text-brand-primary\">\n            <span>dataset.csv</span>\n            <span className=\"text-gray-500 hover:text-white cursor-pointer font-normal\">×</span>\n          </div>\n        </div>\n        <div className=\"flex items-center justify-between gap-2\">\n          <button className=\"p-1 rounded bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer text-gray-400 hover:text-white text-xs\">\n            📎\n          </button>\n          <input \n            type=\"text\" \n            placeholder=\"Ask Nexus agent or discuss context...\" \n            className=\"flex-1 bg-transparent border-none outline-none text-[10px] text-white placeholder-gray-500\"\n          />\n          <button className=\"px-3 py-1.5 rounded-xl bg-brand-primary hover:bg-brand-primary-hover text-white text-[9px] font-bold shadow-glow-primary transition-all cursor-pointer\">\n            Send\n          </button>\n        </div>\n      </div>\n    </div>\n  </div>\n</div>"
  },
  {
    "id": "real-estate-landing-6",
    "name": "Property Marketplace Landing Page",
    "category": "Landing Pages",
    "description": "A premium real estate marketplace landing page. Includes property search filters, category selectors, featured listing cards, testimonial carousels, and agent inquiry forms.",
    "type": "Premium",
    "popularity": 925,
    "createdAt": "2026-07-30",
    "codeTemplate": "<div className=\"bg-gray-950 text-white rounded-3xl border border-white/5 shadow-2xl overflow-hidden w-full max-w-3xl text-left font-sans\">\n  <div className=\"flex justify-between items-center px-6 py-4 border-b border-white/5 bg-gray-900/10 backdrop-blur-md sticky top-0 z-50\">\n    <div className=\"flex items-center gap-2\">\n      <div className=\"w-5 h-5 rounded-lg bg-gradient-to-tr from-brand-primary via-brand-secondary to-brand-accent flex items-center justify-center font-bold text-[11px] text-white\">\n        A\n      </div>\n      <span className=\"text-xs font-bold tracking-tight\">aethera.co</span>\n    </div>\n    <div className=\"hidden sm:flex gap-5 text-[10px] font-medium text-gray-400\">\n      <span className=\"hover:text-white transition-colors cursor-pointer\">Explore</span>\n      <span className=\"hover:text-white transition-colors cursor-pointer\">Featured</span>\n      <span className=\"hover:text-white transition-colors cursor-pointer\">Benefits</span>\n      <span className=\"hover:text-white transition-colors cursor-pointer\">Testimonials</span>\n    </div>\n    <button className=\"px-3 py-1.5 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-[10px] font-bold shadow-glow-primary transition-colors cursor-pointer\">\n      List Property\n    </button>\n  </div>\n\n  <div className=\"max-h-[600px] overflow-y-auto space-y-12 pb-16 scrollbar-none\">\n    <section className=\"relative pt-12 px-6 text-center space-y-6\">\n      <div className=\"absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-brand-primary/10 rounded-full blur-[100px] pointer-events-none\" />\n      \n      <div className=\"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-semibold text-gray-300\">\n        <span className=\"px-1.5 py-0.5 rounded-full bg-brand-primary/20 text-brand-primary font-bold text-[8px] uppercase\">New Preset</span>\n        <span>Premium properties now available</span>\n      </div>\n\n      <h1 className=\"text-3xl md:text-5xl font-black tracking-tight leading-tight max-w-2xl mx-auto\">\n        Find your dream home in your <span className=\"text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent\">favorite neighborhood</span>.\n      </h1>\n      \n      <p className=\"text-gray-400 text-xs md:text-sm max-w-lg mx-auto leading-relaxed\">\n      <p className=\"text-[10px] text-gray-400\">Discover hand-verified premium properties from private mountain lodges to beachfront penthouses. Managed securely, closed transparently.</p>\n      </p>\n\n      <div className=\"max-w-xl mx-auto mt-8 p-3 rounded-2xl bg-gray-900/40 border border-white/5 shadow-2xl relative space-y-3\">\n        <div className=\"grid grid-cols-1 sm:grid-cols-3 gap-2\">\n          <div className=\"flex flex-col text-left p-2 rounded-lg bg-white/5 border border-white/5\">\n            <span className=\"text-[7px] uppercase font-bold text-gray-500 tracking-wider\">Location</span>\n            <input \n              type=\"text\" \n              placeholder=\"Aspen, Colorado\" \n              className=\"bg-transparent border-none outline-none text-[10px] text-white placeholder-gray-400 mt-0.5\"\n              readOnly\n            />\n          </div>\n          <div className=\"flex flex-col text-left p-2 rounded-lg bg-white/5 border border-white/5\">\n            <span className=\"text-[7px] uppercase font-bold text-gray-500 tracking-wider\">Price Range</span>\n            <div className=\"flex justify-between items-center mt-0.5\">\n              <span className=\"text-[10px] text-white font-medium\">$500k - $1.2M</span>\n              <span className=\"text-gray-500 text-[8px]\">▼</span>\n            </div>\n          </div>\n          <div className=\"flex flex-col text-left p-2 rounded-lg bg-white/5 border border-white/5\">\n            <span className=\"text-[7px] uppercase font-bold text-gray-500 tracking-wider\">Property Type</span>\n            <div className=\"flex justify-between items-center mt-0.5\">\n              <span className=\"text-[10px] text-white font-medium\">Luxury Cabin</span>\n              <span className=\"text-gray-500 text-[8px]\">▼</span>\n            </div>\n          </div>\n        </div>\n        <button className=\"w-full py-2.5 rounded-xl text-xs font-bold bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all cursor-pointer\">\n          Search Properties\n        </button>\n      </div>\n    </section>\n\n    <section className=\"px-6 space-y-4\">\n      <div className=\"flex justify-between items-center\">\n        <span className=\"text-[9px] uppercase font-bold text-gray-500 tracking-wider\">Property Categories</span>\n        <span className=\"text-[8px] text-brand-primary font-bold hover:underline cursor-pointer\">View All</span>\n      </div>\n      <div className=\"flex gap-2 overflow-x-auto pb-1 scrollbar-none text-[9px]\">\n        <button className=\"px-3 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary font-bold whitespace-nowrap\">\n          🏕️ Luxury Cabins\n        </button>\n        <button className=\"px-3 py-1.5 rounded-full bg-white/5 border border-white/5 hover:border-brand-secondary/30 text-gray-400 hover:text-white transition-all whitespace-nowrap cursor-pointer\">\n          🏡 Private Villas\n        </button>\n        <button className=\"px-3 py-1.5 rounded-full bg-white/5 border border-white/5 hover:border-brand-accent/30 text-gray-400 hover:text-white transition-all whitespace-nowrap cursor-pointer\">\n          🏢 Glass Penthouses\n        </button>\n        <button className=\"px-3 py-1.5 rounded-full bg-white/5 border border-white/5 hover:border-brand-secondary/30 text-gray-400 hover:text-white transition-all whitespace-nowrap cursor-pointer\">\n          🏖️ Beachfront Lofts\n        </button>\n      </div>\n    </section>\n\n    <section className=\"px-6 space-y-6\">\n      <div className=\"text-center sm:text-left space-y-1\">\n        <span className=\"text-[9px] uppercase font-bold text-brand-primary tracking-widest block\">Featured Listings</span>\n        <h2 className=\"text-xl font-bold\">Hand-picked premium estates</h2>\n      </div>\n\n      <div className=\"grid grid-cols-1 sm:grid-cols-3 gap-4\">\n        <div className=\"rounded-2xl border border-white/5 bg-gray-900/40 overflow-hidden flex flex-col justify-between hover:border-brand-primary/20 transition-all cursor-pointer group\">\n          <div className=\"relative h-28 w-full bg-gray-800\">\n            <div className=\"absolute top-2 right-2 px-2 py-0.5 rounded bg-brand-primary/95 text-[7px] uppercase font-bold tracking-wider text-white\">\n              Trending\n            </div>\n            <div className=\"w-full h-full bg-gradient-to-tr from-brand-primary/20 via-brand-secondary/10 to-transparent flex items-center justify-center text-xs font-semibold text-gray-500\">\n              🏔️ Cabin Image\n            </div>\n          </div>\n          <div className=\"p-3 space-y-2 text-left\">\n            <div className=\"flex justify-between items-start\">\n              <h4 className=\"text-[10px] font-bold truncate max-w-[70%]\">Mountain Peak Lodge</h4>\n              <span className=\"text-[9px] text-brand-accent font-black\">$750,000</span>\n            </div>\n            <p className=\"text-[8px] text-gray-400\">Aspen, Colorado</p>\n            <div className=\"flex justify-between items-center pt-2 border-t border-white/5 text-[8px] text-gray-400\">\n              <span>3 Beds • 2 Baths</span>\n              <span className=\"text-brand-primary font-bold\">★ 4.9</span>\n            </div>\n          </div>\n        </div>\n\n        <div className=\"rounded-2xl border border-white/5 bg-gray-900/40 overflow-hidden flex flex-col justify-between hover:border-brand-secondary/20 transition-all cursor-pointer group\">\n          <div className=\"relative h-28 w-full bg-gray-800\">\n            <div className=\"absolute top-2 right-2 px-2 py-0.5 rounded bg-brand-secondary/95 text-[7px] uppercase font-bold tracking-wider text-white\">\n              Featured\n            </div>\n            <div className=\"w-full h-full bg-gradient-to-tr from-brand-secondary/20 via-brand-accent/10 to-transparent flex items-center justify-center text-xs font-semibold text-gray-500\">\n              🌊 Sunset Villa\n            </div>\n          </div>\n          <div className=\"p-3 space-y-2 text-left\">\n            <div className=\"flex justify-between items-start\">\n              <h4 className=\"text-[10px] font-bold truncate max-w-[70%]\">Sunset Ocean Villa</h4>\n              <span className=\"text-[9px] text-brand-accent font-black\">$1,850,000</span>\n            </div>\n            <p className=\"text-[8px] text-gray-400\">Malibu, California</p>\n            <div className=\"flex justify-between items-center pt-2 border-t border-white/5 text-[8px] text-gray-400\">\n              <span>4 Beds • 4.5 Baths</span>\n              <span className=\"text-brand-primary font-bold\">★ 4.8</span>\n            </div>\n          </div>\n        </div>\n\n        <div className=\"rounded-2xl border border-white/5 bg-gray-900/40 overflow-hidden flex flex-col justify-between hover:border-brand-accent/20 transition-all cursor-pointer group\">\n          <div className=\"relative h-28 w-full bg-gray-800\">\n            <div className=\"absolute top-2 right-2 px-2 py-0.5 rounded bg-brand-accent/95 text-[7px] uppercase font-bold tracking-wider text-white\">\n              Exclusive\n            </div>\n            <div className=\"w-full h-full bg-gradient-to-tr from-brand-accent/20 via-brand-primary/10 to-transparent flex items-center justify-center text-xs font-semibold text-gray-500\">\n              🏙️ Glass Penthouse\n            </div>\n          </div>\n          <div className=\"p-3 space-y-2 text-left\">\n            <div className=\"flex justify-between items-start\">\n              <h4 className=\"text-[10px] font-bold truncate max-w-[70%]\">Glass Skyline Loft</h4>\n              <span className=\"text-[9px] text-brand-accent font-black\">$2,200,000</span>\n            </div>\n            <p className=\"text-[8px] text-gray-400\">New York, New York</p>\n            <div className=\"flex justify-between items-center pt-2 border-t border-white/5 text-[8px] text-gray-400\">\n              <span>2 Beds • 2.5 Baths</span>\n              <span className=\"text-brand-primary font-bold\">★ 4.95</span>\n            </div>\n          </div>\n        </div>\n      </div>\n    </section>\n\n    <section className=\"px-6 space-y-6\">\n      <div className=\"text-center space-y-1\">\n        <span className=\"text-[9px] uppercase font-bold text-brand-secondary tracking-widest block\">Safe & Trustworthy</span>\n        <h2 className=\"text-lg font-bold\">Why buyers prefer Aethera Marketplace</h2>\n      </div>\n\n      <div className=\"grid grid-cols-1 sm:grid-cols-3 gap-3\">\n        <div className=\"p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-2 text-center\">\n          <span className=\"text-brand-primary text-base\">🛡️</span>\n          <h3 className=\"text-[10px] font-bold\">Verified Listings</h3>\n          <p className=\"text-[8px] text-gray-400\">Every single property undergoes strict inspection and title clearance checks before listing.</p>\n        </div>\n        <div className=\"p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-2 text-center\">\n          <span className=\"text-brand-secondary text-base\">🔒</span>\n          <h3 className=\"text-[10px] font-bold\">Secure Transactions</h3>\n          <p className=\"text-[8px] text-gray-400\">Safe online escrow systems and digital deposits make buying contracts completely secure.</p>\n        </div>\n        <div className=\"p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-2 text-center\">\n          <span className=\"text-brand-accent text-base\">👔</span>\n          <h3 className=\"text-[10px] font-bold\">Local Advisors</h3>\n          <p className=\"text-[8px] text-gray-400\">Get connected with dedicated real estate attorneys and advisors at no additional cost.</p>\n        </div>\n      </div>\n    </section>\n\n    <section className=\"px-6 py-6 border-y border-white/5 bg-white/[0.01]\">\n      <div className=\"max-w-xl mx-auto text-center space-y-4\">\n        <p className=\"text-xs md:text-sm font-medium italic text-gray-300\">\n          \"Finding our cabin in Aspen through Aethera was completely stress-free. The verification logs and escrow service gave us total peace of mind.\"\n        </p>\n        <div className=\"flex items-center justify-center gap-2\">\n          <div className=\"w-6 h-6 rounded-full bg-brand-primary/20 flex items-center justify-center text-[10px] font-bold text-brand-primary\">\n            OV\n          </div>\n          <div>\n            <h4 className=\"text-[9px] font-bold\">Olivia Vance</h4>\n            <p className=\"text-[8px] text-gray-500\">Cabin Buyer, Aspen Presets</p>\n          </div>\n        </div>\n      </div>\n    </section>\n\n    <section className=\"px-6 max-w-xl mx-auto space-y-6\">\n      <div className=\"text-center space-y-1\">\n        <span className=\"text-[9px] uppercase font-bold text-gray-500 tracking-wider block\">Have Questions?</span>\n        <h2 className=\"text-lg font-bold\">Request property documentation</h2>\n      </div>\n\n      <div className=\"p-5 rounded-2xl bg-gray-900/40 border border-white/5 space-y-4\">\n        <div className=\"grid grid-cols-1 sm:grid-cols-2 gap-3\">\n          <div className=\"flex flex-col text-left gap-1\">\n            <label className=\"text-[8px] uppercase font-bold text-gray-500 tracking-wider\">Full Name</label>\n            <input \n              type=\"text\" \n              placeholder=\"Sarah Jenkins\" \n              className=\"p-2.5 rounded-lg bg-white/5 border border-white/10 focus:border-brand-primary/40 outline-none text-[10px] text-white placeholder-gray-500\"\n            />\n          </div>\n          <div className=\"flex flex-col text-left gap-1\">\n            <label className=\"text-[8px] uppercase font-bold text-gray-500 tracking-wider\">Email Address</label>\n            <input \n              type=\"email\" \n              placeholder=\"sarah@example.com\" \n              className=\"p-2.5 rounded-lg bg-white/5 border border-white/10 focus:border-brand-primary/40 outline-none text-[10px] text-white placeholder-gray-500\"\n            />\n          </div>\n        </div>\n        <div className=\"flex flex-col text-left gap-1\">\n          <label className=\"text-[8px] uppercase font-bold text-gray-500 tracking-wider\">Inquiry Message</label>\n          <textarea \n            placeholder=\"I am interested in Mountain Peak Lodge. Please send the inspection log...\" \n            rows={3}\n            className=\"p-2.5 rounded-lg bg-white/5 border border-white/10 focus:border-brand-primary/40 outline-none text-[10px] text-white placeholder-gray-500 resize-none\"\n          />\n        </div>\n        <button className=\"w-full py-2.5 rounded-xl text-xs font-bold bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all cursor-pointer\">\n          Submit Inquiry\n        </button>\n      </div>\n    </section>\n  </div>\n</div>"
  },
  {
    "id": "real-estate-landlord-7",
    "name": "Landlord Management Dashboard",
    "category": "Dashboard",
    "description": "A premium landlord management dashboard designed for professional property managers managing multiple estates. Features occupancy rates, collection trackers, maintenance requests, and tenant vacancy logs.",
    "type": "Premium",
    "popularity": 910,
    "createdAt": "2026-07-30",
    "codeTemplate": "<div className=\"bg-gray-950 text-white rounded-3xl border border-white/5 shadow-2xl overflow-hidden w-full max-w-3xl text-left font-sans\">\n  <div className=\"flex flex-col sm:flex-row justify-between items-start sm:items-center px-6 py-4 border-b border-white/5 bg-gray-900/10 backdrop-blur-md gap-3\">\n    <div>\n      <h2 className=\"text-sm font-bold flex items-center gap-2\">\n        <span className=\"w-2 h-2 rounded-full bg-brand-primary animate-pulse\" />\n        Aethera Landlord Console\n      </h2>\n      <p className=\"text-[10px] text-gray-400\">Professional multi-property analytics</p>\n    </div>\n    <div className=\"flex gap-2\">\n      <div className=\"inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[9px] font-bold text-gray-300\">\n        <span>Show: All Properties (12)</span>\n        <span className=\"text-gray-500 text-[8px]\">▼</span>\n      </div>\n      <button className=\"px-3 py-1 rounded-lg bg-brand-primary hover:bg-brand-primary-hover text-white text-[9px] font-bold shadow-glow-primary transition-all cursor-pointer\">\n        + Add Property\n      </button>\n    </div>\n  </div>\n\n  <div className=\"max-h-[600px] overflow-y-auto space-y-5 p-5 md:p-6 scrollbar-none\">\n    <div className=\"grid grid-cols-2 sm:grid-cols-4 gap-3\">\n      <div className=\"p-3.5 rounded-xl bg-gray-900/40 border border-white/5 flex flex-col justify-between h-22\">\n        <span className=\"text-[9px] uppercase font-bold text-gray-500 tracking-wider\">Occupancy Rate</span>\n        <div className=\"mt-1\">\n          <h3 className=\"text-lg font-black\">94.2%</h3>\n          <span className=\"text-[7px] text-gray-400\">48 / 51 Units leased</span>\n        </div>\n        <div className=\"w-full h-1 bg-white/5 rounded-full overflow-hidden\">\n          <div className=\"h-full bg-brand-primary rounded-full\" style={{ width: '94.2%' }} />\n        </div>\n      </div>\n\n      <div className=\"p-3.5 rounded-xl bg-gray-900/40 border border-white/5 flex flex-col justify-between h-22\">\n        <span className=\"text-[9px] uppercase font-bold text-gray-500 tracking-wider\">Rent Collection</span>\n        <div className=\"mt-1\">\n          <h3 className=\"text-lg font-black text-brand-primary\">92.5%</h3>\n          <span className=\"text-[7px] text-gray-400\">$124,500 collected</span>\n        </div>\n        <div className=\"w-full h-1 bg-white/5 rounded-full overflow-hidden\">\n          <div className=\"h-full bg-brand-secondary rounded-full\" style={{ width: '92.5%' }} />\n        </div>\n      </div>\n\n      <div className=\"p-3.5 rounded-xl bg-gray-900/40 border border-white/5 flex flex-col justify-between h-22\">\n        <span className=\"text-[9px] uppercase font-bold text-gray-500 tracking-wider\">MTD Revenue</span>\n        <div className=\"mt-1\">\n          <h3 className=\"text-lg font-black\">$142,300</h3>\n          <span className=\"text-[7px] text-emerald-500 font-semibold\">↑ 8.4% YoY increase</span>\n        </div>\n        <span className=\"text-[7px] text-gray-500\">Gross rental analytics</span>\n      </div>\n\n      <div className=\"p-3.5 rounded-xl bg-gray-900/40 border border-white/5 flex flex-col justify-between h-22\">\n        <span className=\"text-[9px] uppercase font-bold text-gray-500 tracking-wider\">Maintenance Load</span>\n        <div className=\"mt-1\">\n          <h3 className=\"text-lg font-black text-amber-500\">5 Open</h3>\n          <span className=\"text-[7px] text-gray-400\">2 flagged as urgent</span>\n        </div>\n        <span className=\"text-[7px] text-gray-500\">Avg. 4.2h resolution speed</span>\n      </div>\n    </div>\n\n    <div className=\"grid grid-cols-1 lg:grid-cols-3 gap-3\">\n      <div className=\"lg:col-span-2 p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-3\">\n        <div className=\"flex justify-between items-center\">\n          <span className=\"text-[9px] uppercase font-bold text-gray-500 tracking-wider\">Property Performance (MTD Revenue)</span>\n          <span className=\"text-[8px] text-gray-500 font-semibold\">Jul 2026</span>\n        </div>\n        <div className=\"space-y-2\">\n          <div className=\"space-y-1\">\n            <div className=\"flex justify-between text-[9px] text-gray-300\">\n              <span className=\"font-medium\">Mountain Peak Lodge (Aspen)</span>\n              <span className=\"font-bold text-brand-primary\">$68,500</span>\n            </div>\n            <div className=\"w-full h-2 bg-white/5 rounded-full overflow-hidden\">\n              <div className=\"h-full bg-brand-primary rounded-full\" style={{ width: '85%' }} />\n            </div>\n          </div>\n          <div className=\"space-y-1\">\n            <div className=\"flex justify-between text-[9px] text-gray-300\">\n              <span className=\"font-medium\">Sunset Ocean Villa (Malibu)</span>\n              <span className=\"font-bold text-brand-secondary\">$42,300</span>\n            </div>\n            <div className=\"w-full h-2 bg-white/5 rounded-full overflow-hidden\">\n              <div className=\"h-full bg-brand-secondary rounded-full\" style={{ width: '55%' }} />\n            </div>\n          </div>\n          <div className=\"space-y-1\">\n            <div className=\"flex justify-between text-[9px] text-gray-300\">\n              <span className=\"font-medium\">Glass Skyline Loft (NYC)</span>\n              <span className=\"font-bold text-brand-accent\">$31,500</span>\n            </div>\n            <div className=\"w-full h-2 bg-white/5 rounded-full overflow-hidden\">\n              <div className=\"h-full bg-brand-accent rounded-full\" style={{ width: '40%' }} />\n            </div>\n          </div>\n        </div>\n      </div>\n\n      <div className=\"p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-3 flex flex-col justify-between\">\n        <span className=\"text-[9px] uppercase font-bold text-gray-500 tracking-wider block\">Maintenance Queue</span>\n        <div className=\"space-y-2\">\n          <div className=\"p-2 rounded bg-white/5 border border-white/5 flex justify-between items-center text-[9px]\">\n            <div>\n              <p className=\"font-bold text-gray-300\">HVAC Failure - Apt 4B</p>\n              <p className=\"text-[7px] text-gray-500\">Sarah Jenkins • Peak Lodge</p>\n            </div>\n            <span className=\"px-1.5 py-0.5 rounded bg-red-500/10 text-red-500 font-bold text-[7px] uppercase\">Urgent</span>\n          </div>\n          <div className=\"p-2 rounded bg-white/5 border border-white/5 flex justify-between items-center text-[9px]\">\n            <div>\n              <p className=\"font-bold text-gray-300\">Leaky Faucet - Unit 12</p>\n              <p className=\"text-[7px] text-gray-500\">Unassigned • Skyline Loft</p>\n            </div>\n            <span className=\"px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-500 font-bold text-[7px] uppercase\">Normal</span>\n          </div>\n        </div>\n        <button className=\"w-full py-1.5 rounded bg-white/5 border border-white/10 hover:border-white/20 text-[9px] font-bold transition-all text-center cursor-pointer\">\n          Manage Tickets (5)\n        </button>\n      </div>\n    </div>\n\n    <div className=\"p-4 rounded-xl bg-gray-900/40 border border-white/5 space-y-3\">\n      <div className=\"flex justify-between items-center pb-2 border-b border-white/5\">\n        <span className=\"text-[9px] uppercase font-bold text-gray-500 tracking-wider\">Tenant Directory & Vacancies</span>\n        <span className=\"text-[8px] text-brand-primary font-bold hover:underline cursor-pointer\">Export Ledger</span>\n      </div>\n\n      <div className=\"overflow-x-auto\">\n        <table className=\"w-full text-left border-collapse text-[9px]\">\n          <thead>\n            <tr className=\"text-gray-500 uppercase tracking-wider font-bold border-b border-white/5\">\n              <th className=\"pb-2\">Property Unit</th>\n              <th className=\"pb-2\">Tenant</th>\n              <th className=\"pb-2\">Rent Status</th>\n              <th className=\"pb-2\">Lease End</th>\n              <th className=\"pb-2 text-right\">Action</th>\n            </tr>\n          </thead>\n          <tbody className=\"divide-y divide-white/5\">\n            <tr className=\"hover:bg-white/[0.01]\">\n              <td className=\"py-2.5 font-bold\">Peak Lodge - Apt 3A</td>\n              <td className=\"py-2.5 text-gray-300\">Sarah Jenkins</td>\n              <td className=\"py-2.5\">\n                <span className=\"px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 font-bold text-[7px] uppercase\">Paid</span>\n              </td>\n              <td className=\"py-2.5 text-gray-400\">Oct 12, 2026</td>\n              <td className=\"py-2.5 text-right\">\n                <span className=\"text-brand-primary font-bold hover:underline cursor-pointer\">Manage</span>\n              </td>\n            </tr>\n            <tr className=\"hover:bg-white/[0.01]\">\n              <td className=\"py-2.5 font-bold\">Sunset Villa - Unit B</td>\n              <td className=\"py-2.5 text-gray-300\">Marcus Thorne</td>\n              <td className=\"py-2.5\">\n                <span className=\"px-2 py-0.5 rounded bg-red-500/10 text-red-500 font-bold text-[7px] uppercase\">Overdue</span>\n              </td>\n              <td className=\"py-2.5 text-gray-400\">Dec 01, 2026</td>\n              <td className=\"py-2.5 text-right\">\n                <span className=\"text-brand-accent font-bold hover:underline cursor-pointer\">Remind</span>\n              </td>\n            </tr>\n            <tr className=\"hover:bg-white/[0.01]\">\n              <td className=\"py-2.5 font-bold\">Skyline Loft - Unit 12</td>\n              <td className=\"py-2.5 text-amber-500 font-bold\">Vacant</td>\n              <td className=\"py-2.5 text-gray-500\">-- ($4,200/mo)</td>\n              <td className=\"py-2.5 text-gray-500\">Immediate</td>\n              <td className=\"py-2.5 text-right\">\n                <button className=\"px-2 py-0.5 rounded bg-brand-primary hover:bg-brand-primary-hover text-white text-[8px] font-bold shadow-glow-primary transition-colors cursor-pointer\">\n                  List Unit\n                </button>\n              </td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n    </div>\n  </div>\n</div>"
  },
  {
    "id": "hero-1",
    "name": "Glowing Intro Layout",
    "category": "Hero",
    "description": "A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs. Part of our premium glowing UI series.",
    "type": "Premium",
    "popularity": 570,
    "createdAt": "2026-07-17",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Hero</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Glowing Intro Layout</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "dashboard-2",
    "name": "Futuristic Stats Card",
    "category": "Dashboard",
    "description": "A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists. Part of our premium futuristic UI series.",
    "type": "Free",
    "popularity": 493,
    "createdAt": "2026-07-04",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Dashboard</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Futuristic Stats Card</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "cards-3",
    "name": "Dynamic Team Bio Card",
    "category": "Cards",
    "description": "A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines. Part of our premium dynamic UI series.",
    "type": "Free",
    "popularity": 340,
    "createdAt": "2026-07-27",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Cards</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Dynamic Team Bio Card</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "buttons-4",
    "name": "Dynamic Neon Glow Action Button",
    "category": "Buttons",
    "description": "An interactive button component designed with rich spring animations, glows, and custom hover states. Part of our premium dynamic UI series.",
    "type": "Free",
    "popularity": 182,
    "createdAt": "2026-07-12",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Buttons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Dynamic Neon Glow Action Button</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">An interactive button component designed with rich spring animations, glows, and custom hover states.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "pricing-5",
    "name": "Adaptive Feature Comparison Matrix",
    "category": "Pricing",
    "description": "A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters. Part of our premium adaptive UI series.",
    "type": "Premium",
    "popularity": 235,
    "createdAt": "2026-07-14",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Pricing</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Adaptive Feature Comparison Matrix</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "landing-pages-6",
    "name": "Dynamic Mobile App Promotion Layout",
    "category": "Landing Pages",
    "description": "A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements. Part of our premium dynamic UI series.",
    "type": "Premium",
    "popularity": 991,
    "createdAt": "2026-07-15",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Landing Pages</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Dynamic Mobile App Promotion Layout</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "mobile-ui-7",
    "name": "Premium Mobile Bottom Bar Selector",
    "category": "Mobile UI",
    "description": "A compact layout template designed for responsive mobile layouts, screens, and menus. Part of our premium premium UI series.",
    "type": "Free",
    "popularity": 280,
    "createdAt": "2026-07-15",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Mobile UI</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Premium Mobile Bottom Bar Selector</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A compact layout template designed for responsive mobile layouts, screens, and menus.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "icons-8",
    "name": "Futuristic Dashboard Core Actions Icons",
    "category": "Icons",
    "description": "A set of vector-based outline icons configured with custom glowing accents and responsive scaling. Part of our premium futuristic UI series.",
    "type": "Premium",
    "popularity": 108,
    "createdAt": "2026-07-23",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Icons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Futuristic Dashboard Core Actions Icons</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A set of vector-based outline icons configured with custom glowing accents and responsive scaling.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "illustrations-9",
    "name": "Minimal Abstract Glass Geometric Shapes",
    "category": "Illustrations",
    "description": "A premium vector illustration to add rich art design details to your empty states, pages, and landing headers. Part of our premium minimal UI series.",
    "type": "Premium",
    "popularity": 592,
    "createdAt": "2026-07-11",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Illustrations</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Minimal Abstract Glass Geometric Shapes</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A premium vector illustration to add rich art design details to your empty states, pages, and landing headers.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "hero-10",
    "name": "Interactive Centered Hero",
    "category": "Hero",
    "description": "A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs. Part of our premium interactive UI series.",
    "type": "Free",
    "popularity": 516,
    "createdAt": "2026-06-29",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Hero</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Interactive Centered Hero</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "dashboard-11",
    "name": "Sleek Recent Transactions List",
    "category": "Dashboard",
    "description": "A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists. Part of our premium sleek UI series.",
    "type": "Free",
    "popularity": 852,
    "createdAt": "2026-07-06",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Dashboard</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Sleek Recent Transactions List</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "cards-12",
    "name": "Sleek Interactive hover-glow Card",
    "category": "Cards",
    "description": "A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines. Part of our premium sleek UI series.",
    "type": "Premium",
    "popularity": 133,
    "createdAt": "2026-07-19",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Cards</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Sleek Interactive hover-glow Card</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "buttons-13",
    "name": "Minimal Glassmorphic Border Button",
    "category": "Buttons",
    "description": "An interactive button component designed with rich spring animations, glows, and custom hover states. Part of our premium minimal UI series.",
    "type": "Free",
    "popularity": 940,
    "createdAt": "2026-07-26",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Buttons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Minimal Glassmorphic Border Button</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">An interactive button component designed with rich spring animations, glows, and custom hover states.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "pricing-14",
    "name": "Dark Billing Cycle Toggle Card",
    "category": "Pricing",
    "description": "A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters. Part of our premium dark UI series.",
    "type": "Free",
    "popularity": 433,
    "createdAt": "2026-07-27",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Pricing</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Dark Billing Cycle Toggle Card</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "landing-pages-15",
    "name": "Isometric Fintech Platform Intro",
    "category": "Landing Pages",
    "description": "A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements. Part of our premium isometric UI series.",
    "type": "Free",
    "popularity": 917,
    "createdAt": "2026-07-07",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Landing Pages</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Isometric Fintech Platform Intro</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "mobile-ui-16",
    "name": "Clean Mobile Message Feed Bubble",
    "category": "Mobile UI",
    "description": "A compact layout template designed for responsive mobile layouts, screens, and menus. Part of our premium clean UI series.",
    "type": "Premium",
    "popularity": 423,
    "createdAt": "2026-07-28",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Mobile UI</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Clean Mobile Message Feed Bubble</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A compact layout template designed for responsive mobile layouts, screens, and menus.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "icons-17",
    "name": "Futuristic Dashboard Core Actions Icons",
    "category": "Icons",
    "description": "A set of vector-based outline icons configured with custom glowing accents and responsive scaling. Part of our premium futuristic UI series.",
    "type": "Premium",
    "popularity": 321,
    "createdAt": "2026-07-01",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Icons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Futuristic Dashboard Core Actions Icons</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A set of vector-based outline icons configured with custom glowing accents and responsive scaling.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "illustrations-18",
    "name": "Dynamic Abstract Glass Geometric Shapes",
    "category": "Illustrations",
    "description": "A premium vector illustration to add rich art design details to your empty states, pages, and landing headers. Part of our premium dynamic UI series.",
    "type": "Free",
    "popularity": 962,
    "createdAt": "2026-07-16",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Illustrations</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Dynamic Abstract Glass Geometric Shapes</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A premium vector illustration to add rich art design details to your empty states, pages, and landing headers.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "hero-19",
    "name": "Sleek Centered Hero",
    "category": "Hero",
    "description": "A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs. Part of our premium sleek UI series.",
    "type": "Premium",
    "popularity": 782,
    "createdAt": "2026-07-14",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Hero</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Sleek Centered Hero</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "dashboard-20",
    "name": "Minimal Metrics Overview Grid",
    "category": "Dashboard",
    "description": "A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists. Part of our premium minimal UI series.",
    "type": "Premium",
    "popularity": 911,
    "createdAt": "2026-07-05",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Dashboard</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Minimal Metrics Overview Grid</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "cards-21",
    "name": "Dynamic Testimonial Block",
    "category": "Cards",
    "description": "A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines. Part of our premium dynamic UI series.",
    "type": "Free",
    "popularity": 838,
    "createdAt": "2026-07-19",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Cards</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Dynamic Testimonial Block</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "buttons-22",
    "name": "Sleek Pill Tag Toggle",
    "category": "Buttons",
    "description": "An interactive button component designed with rich spring animations, glows, and custom hover states. Part of our premium sleek UI series.",
    "type": "Free",
    "popularity": 189,
    "createdAt": "2026-07-22",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Buttons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Sleek Pill Tag Toggle</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">An interactive button component designed with rich spring animations, glows, and custom hover states.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "pricing-23",
    "name": "Isometric Billing Cycle Toggle Card",
    "category": "Pricing",
    "description": "A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters. Part of our premium isometric UI series.",
    "type": "Premium",
    "popularity": 124,
    "createdAt": "2026-07-25",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Pricing</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Isometric Billing Cycle Toggle Card</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "landing-pages-24",
    "name": "Glassmorphic SaaS App Home Page",
    "category": "Landing Pages",
    "description": "A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements. Part of our premium glassmorphic UI series.",
    "type": "Free",
    "popularity": 315,
    "createdAt": "2026-07-21",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Landing Pages</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Glassmorphic SaaS App Home Page</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "mobile-ui-25",
    "name": "Dark Mobile Settings List",
    "category": "Mobile UI",
    "description": "A compact layout template designed for responsive mobile layouts, screens, and menus. Part of our premium dark UI series.",
    "type": "Premium",
    "popularity": 897,
    "createdAt": "2026-07-16",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Mobile UI</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Dark Mobile Settings List</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A compact layout template designed for responsive mobile layouts, screens, and menus.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "icons-26",
    "name": "Modern Weather Forecast Glow Icons",
    "category": "Icons",
    "description": "A set of vector-based outline icons configured with custom glowing accents and responsive scaling. Part of our premium modern UI series.",
    "type": "Premium",
    "popularity": 366,
    "createdAt": "2026-07-18",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Icons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Modern Weather Forecast Glow Icons</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A set of vector-based outline icons configured with custom glowing accents and responsive scaling.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "illustrations-27",
    "name": "Geometric Project Launch Rocket Art",
    "category": "Illustrations",
    "description": "A premium vector illustration to add rich art design details to your empty states, pages, and landing headers. Part of our premium geometric UI series.",
    "type": "Premium",
    "popularity": 495,
    "createdAt": "2026-07-09",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Illustrations</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Geometric Project Launch Rocket Art</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A premium vector illustration to add rich art design details to your empty states, pages, and landing headers.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "hero-28",
    "name": "Glassmorphic Newsletter Header",
    "category": "Hero",
    "description": "A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs. Part of our premium glassmorphic UI series.",
    "type": "Premium",
    "popularity": 119,
    "createdAt": "2026-07-06",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Hero</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Glassmorphic Newsletter Header</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "dashboard-29",
    "name": "Minimal Settings Form Panel",
    "category": "Dashboard",
    "description": "A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists. Part of our premium minimal UI series.",
    "type": "Premium",
    "popularity": 137,
    "createdAt": "2026-07-10",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Dashboard</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Minimal Settings Form Panel</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "cards-30",
    "name": "Isometric Feature Grid Card",
    "category": "Cards",
    "description": "A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines. Part of our premium isometric UI series.",
    "type": "Premium",
    "popularity": 665,
    "createdAt": "2026-07-17",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Cards</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Isometric Feature Grid Card</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "buttons-31",
    "name": "Modern Double Accent Button",
    "category": "Buttons",
    "description": "An interactive button component designed with rich spring animations, glows, and custom hover states. Part of our premium modern UI series.",
    "type": "Premium",
    "popularity": 534,
    "createdAt": "2026-07-09",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Buttons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Modern Double Accent Button</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">An interactive button component designed with rich spring animations, glows, and custom hover states.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "pricing-32",
    "name": "Premium Single Tier Starter Pack",
    "category": "Pricing",
    "description": "A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters. Part of our premium premium UI series.",
    "type": "Free",
    "popularity": 341,
    "createdAt": "2026-07-11",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Pricing</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Premium Single Tier Starter Pack</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "landing-pages-33",
    "name": "Sleek Fintech Platform Intro",
    "category": "Landing Pages",
    "description": "A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements. Part of our premium sleek UI series.",
    "type": "Premium",
    "popularity": 755,
    "createdAt": "2026-07-20",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Landing Pages</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Sleek Fintech Platform Intro</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "mobile-ui-34",
    "name": "Minimal Mobile Settings List",
    "category": "Mobile UI",
    "description": "A compact layout template designed for responsive mobile layouts, screens, and menus. Part of our premium minimal UI series.",
    "type": "Free",
    "popularity": 525,
    "createdAt": "2026-07-01",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Mobile UI</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Minimal Mobile Settings List</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A compact layout template designed for responsive mobile layouts, screens, and menus.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "icons-35",
    "name": "Clean Weather Forecast Glow Icons",
    "category": "Icons",
    "description": "A set of vector-based outline icons configured with custom glowing accents and responsive scaling. Part of our premium clean UI series.",
    "type": "Free",
    "popularity": 520,
    "createdAt": "2026-07-20",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Icons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Clean Weather Forecast Glow Icons</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A set of vector-based outline icons configured with custom glowing accents and responsive scaling.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "illustrations-36",
    "name": "Isometric Abstract Glass Geometric Shapes",
    "category": "Illustrations",
    "description": "A premium vector illustration to add rich art design details to your empty states, pages, and landing headers. Part of our premium isometric UI series.",
    "type": "Premium",
    "popularity": 513,
    "createdAt": "2026-07-09",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Illustrations</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Isometric Abstract Glass Geometric Shapes</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A premium vector illustration to add rich art design details to your empty states, pages, and landing headers.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "hero-37",
    "name": "Flat Intro Layout",
    "category": "Hero",
    "description": "A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs. Part of our premium flat UI series.",
    "type": "Premium",
    "popularity": 433,
    "createdAt": "2026-07-22",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Hero</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Flat Intro Layout</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "dashboard-38",
    "name": "Dark Metrics Overview Grid",
    "category": "Dashboard",
    "description": "A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists. Part of our premium dark UI series.",
    "type": "Premium",
    "popularity": 872,
    "createdAt": "2026-07-09",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Dashboard</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Dark Metrics Overview Grid</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "cards-39",
    "name": "Adaptive Interactive hover-glow Card",
    "category": "Cards",
    "description": "A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines. Part of our premium adaptive UI series.",
    "type": "Free",
    "popularity": 386,
    "createdAt": "2026-07-09",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Cards</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Adaptive Interactive hover-glow Card</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "buttons-40",
    "name": "Premium Pill Tag Toggle",
    "category": "Buttons",
    "description": "An interactive button component designed with rich spring animations, glows, and custom hover states. Part of our premium premium UI series.",
    "type": "Premium",
    "popularity": 568,
    "createdAt": "2026-07-21",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Buttons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Premium Pill Tag Toggle</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">An interactive button component designed with rich spring animations, glows, and custom hover states.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "pricing-41",
    "name": "Glowing Single Tier Starter Pack",
    "category": "Pricing",
    "description": "A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters. Part of our premium glowing UI series.",
    "type": "Free",
    "popularity": 460,
    "createdAt": "2026-07-03",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Pricing</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Glowing Single Tier Starter Pack</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "landing-pages-42",
    "name": "Premium SaaS App Home Page",
    "category": "Landing Pages",
    "description": "A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements. Part of our premium premium UI series.",
    "type": "Free",
    "popularity": 943,
    "createdAt": "2026-07-26",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Landing Pages</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Premium SaaS App Home Page</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "mobile-ui-43",
    "name": "Dark Mobile Message Feed Bubble",
    "category": "Mobile UI",
    "description": "A compact layout template designed for responsive mobile layouts, screens, and menus. Part of our premium dark UI series.",
    "type": "Premium",
    "popularity": 213,
    "createdAt": "2026-07-09",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Mobile UI</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Dark Mobile Message Feed Bubble</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A compact layout template designed for responsive mobile layouts, screens, and menus.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "icons-44",
    "name": "Bold Weather Forecast Glow Icons",
    "category": "Icons",
    "description": "A set of vector-based outline icons configured with custom glowing accents and responsive scaling. Part of our premium bold UI series.",
    "type": "Premium",
    "popularity": 323,
    "createdAt": "2026-07-10",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Icons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Bold Weather Forecast Glow Icons</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A set of vector-based outline icons configured with custom glowing accents and responsive scaling.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "illustrations-45",
    "name": "Interactive Abstract Glass Geometric Shapes",
    "category": "Illustrations",
    "description": "A premium vector illustration to add rich art design details to your empty states, pages, and landing headers. Part of our premium interactive UI series.",
    "type": "Premium",
    "popularity": 857,
    "createdAt": "2026-07-28",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Illustrations</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Interactive Abstract Glass Geometric Shapes</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A premium vector illustration to add rich art design details to your empty states, pages, and landing headers.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "hero-46",
    "name": "Dynamic Launch Screen",
    "category": "Hero",
    "description": "A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs. Part of our premium dynamic UI series.",
    "type": "Premium",
    "popularity": 334,
    "createdAt": "2026-07-03",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Hero</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Dynamic Launch Screen</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "dashboard-47",
    "name": "Modern Metrics Overview Grid",
    "category": "Dashboard",
    "description": "A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists. Part of our premium modern UI series.",
    "type": "Free",
    "popularity": 314,
    "createdAt": "2026-07-07",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Dashboard</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Modern Metrics Overview Grid</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "cards-48",
    "name": "Glowing Call to Action Block",
    "category": "Cards",
    "description": "A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines. Part of our premium glowing UI series.",
    "type": "Premium",
    "popularity": 437,
    "createdAt": "2026-07-16",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Cards</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Glowing Call to Action Block</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "buttons-49",
    "name": "Sleek Pill Tag Toggle",
    "category": "Buttons",
    "description": "An interactive button component designed with rich spring animations, glows, and custom hover states. Part of our premium sleek UI series.",
    "type": "Free",
    "popularity": 312,
    "createdAt": "2026-07-23",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Buttons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Sleek Pill Tag Toggle</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">An interactive button component designed with rich spring animations, glows, and custom hover states.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "pricing-50",
    "name": "Interactive Single Tier Starter Pack",
    "category": "Pricing",
    "description": "A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters. Part of our premium interactive UI series.",
    "type": "Premium",
    "popularity": 568,
    "createdAt": "2026-07-11",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Pricing</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Interactive Single Tier Starter Pack</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "landing-pages-51",
    "name": "Geometric Mobile App Promotion Layout",
    "category": "Landing Pages",
    "description": "A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements. Part of our premium geometric UI series.",
    "type": "Premium",
    "popularity": 475,
    "createdAt": "2026-07-19",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Landing Pages</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Geometric Mobile App Promotion Layout</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "mobile-ui-52",
    "name": "Sleek Mobile Message Feed Bubble",
    "category": "Mobile UI",
    "description": "A compact layout template designed for responsive mobile layouts, screens, and menus. Part of our premium sleek UI series.",
    "type": "Free",
    "popularity": 378,
    "createdAt": "2026-07-19",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Mobile UI</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Sleek Mobile Message Feed Bubble</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A compact layout template designed for responsive mobile layouts, screens, and menus.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "icons-53",
    "name": "Bold Payment Provider Badges",
    "category": "Icons",
    "description": "A set of vector-based outline icons configured with custom glowing accents and responsive scaling. Part of our premium bold UI series.",
    "type": "Premium",
    "popularity": 780,
    "createdAt": "2026-07-16",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Icons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Bold Payment Provider Badges</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A set of vector-based outline icons configured with custom glowing accents and responsive scaling.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "illustrations-54",
    "name": "Isometric Success Action Feedback Graph",
    "category": "Illustrations",
    "description": "A premium vector illustration to add rich art design details to your empty states, pages, and landing headers. Part of our premium isometric UI series.",
    "type": "Premium",
    "popularity": 957,
    "createdAt": "2026-07-11",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Illustrations</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Isometric Success Action Feedback Graph</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A premium vector illustration to add rich art design details to your empty states, pages, and landing headers.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "hero-55",
    "name": "Glassmorphic Launch Screen",
    "category": "Hero",
    "description": "A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs. Part of our premium glassmorphic UI series.",
    "type": "Free",
    "popularity": 764,
    "createdAt": "2026-07-18",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Hero</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Glassmorphic Launch Screen</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "dashboard-56",
    "name": "Minimal Sidebar Menu",
    "category": "Dashboard",
    "description": "A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists. Part of our premium minimal UI series.",
    "type": "Free",
    "popularity": 372,
    "createdAt": "2026-06-30",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Dashboard</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Minimal Sidebar Menu</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "cards-57",
    "name": "Bold Blog Post Preview",
    "category": "Cards",
    "description": "A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines. Part of our premium bold UI series.",
    "type": "Premium",
    "popularity": 726,
    "createdAt": "2026-07-25",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Cards</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Bold Blog Post Preview</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "buttons-58",
    "name": "Glassmorphic Neon Glow Action Button",
    "category": "Buttons",
    "description": "An interactive button component designed with rich spring animations, glows, and custom hover states. Part of our premium glassmorphic UI series.",
    "type": "Free",
    "popularity": 960,
    "createdAt": "2026-07-22",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Buttons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Glassmorphic Neon Glow Action Button</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">An interactive button component designed with rich spring animations, glows, and custom hover states.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "pricing-59",
    "name": "Minimal Billing Cycle Toggle Card",
    "category": "Pricing",
    "description": "A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters. Part of our premium minimal UI series.",
    "type": "Free",
    "popularity": 250,
    "createdAt": "2026-07-23",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Pricing</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Minimal Billing Cycle Toggle Card</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "landing-pages-60",
    "name": "Futuristic Mobile App Promotion Layout",
    "category": "Landing Pages",
    "description": "A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements. Part of our premium futuristic UI series.",
    "type": "Free",
    "popularity": 788,
    "createdAt": "2026-07-08",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Landing Pages</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Futuristic Mobile App Promotion Layout</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "mobile-ui-61",
    "name": "Flat Mobile Settings List",
    "category": "Mobile UI",
    "description": "A compact layout template designed for responsive mobile layouts, screens, and menus. Part of our premium flat UI series.",
    "type": "Premium",
    "popularity": 100,
    "createdAt": "2026-07-17",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Mobile UI</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Flat Mobile Settings List</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A compact layout template designed for responsive mobile layouts, screens, and menus.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "icons-62",
    "name": "Premium SaaS Interface Icons Set",
    "category": "Icons",
    "description": "A set of vector-based outline icons configured with custom glowing accents and responsive scaling. Part of our premium premium UI series.",
    "type": "Free",
    "popularity": 303,
    "createdAt": "2026-07-18",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Icons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Premium SaaS Interface Icons Set</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A set of vector-based outline icons configured with custom glowing accents and responsive scaling.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "illustrations-63",
    "name": "Adaptive Project Launch Rocket Art",
    "category": "Illustrations",
    "description": "A premium vector illustration to add rich art design details to your empty states, pages, and landing headers. Part of our premium adaptive UI series.",
    "type": "Free",
    "popularity": 518,
    "createdAt": "2026-07-19",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Illustrations</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Adaptive Project Launch Rocket Art</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A premium vector illustration to add rich art design details to your empty states, pages, and landing headers.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "hero-64",
    "name": "Interactive Header",
    "category": "Hero",
    "description": "A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs. Part of our premium interactive UI series.",
    "type": "Premium",
    "popularity": 205,
    "createdAt": "2026-07-03",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Hero</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Interactive Header</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "dashboard-65",
    "name": "Premium Settings Form Panel",
    "category": "Dashboard",
    "description": "A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists. Part of our premium premium UI series.",
    "type": "Premium",
    "popularity": 909,
    "createdAt": "2026-07-27",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Dashboard</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Premium Settings Form Panel</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "cards-66",
    "name": "Geometric Blog Post Preview",
    "category": "Cards",
    "description": "A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines. Part of our premium geometric UI series.",
    "type": "Premium",
    "popularity": 863,
    "createdAt": "2026-07-02",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Cards</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Geometric Blog Post Preview</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "buttons-67",
    "name": "Interactive Social Authentication Group",
    "category": "Buttons",
    "description": "An interactive button component designed with rich spring animations, glows, and custom hover states. Part of our premium interactive UI series.",
    "type": "Premium",
    "popularity": 856,
    "createdAt": "2026-07-16",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Buttons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Interactive Social Authentication Group</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">An interactive button component designed with rich spring animations, glows, and custom hover states.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "pricing-68",
    "name": "Sleek Feature Comparison Matrix",
    "category": "Pricing",
    "description": "A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters. Part of our premium sleek UI series.",
    "type": "Premium",
    "popularity": 896,
    "createdAt": "2026-07-23",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Pricing</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Sleek Feature Comparison Matrix</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "landing-pages-69",
    "name": "Glowing SaaS App Home Page",
    "category": "Landing Pages",
    "description": "A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements. Part of our premium glowing UI series.",
    "type": "Free",
    "popularity": 872,
    "createdAt": "2026-07-18",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Landing Pages</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Glowing SaaS App Home Page</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "mobile-ui-70",
    "name": "Minimal Mobile Message Feed Bubble",
    "category": "Mobile UI",
    "description": "A compact layout template designed for responsive mobile layouts, screens, and menus. Part of our premium minimal UI series.",
    "type": "Premium",
    "popularity": 420,
    "createdAt": "2026-07-16",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Mobile UI</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Minimal Mobile Message Feed Bubble</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A compact layout template designed for responsive mobile layouts, screens, and menus.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "icons-71",
    "name": "Premium Weather Forecast Glow Icons",
    "category": "Icons",
    "description": "A set of vector-based outline icons configured with custom glowing accents and responsive scaling. Part of our premium premium UI series.",
    "type": "Free",
    "popularity": 117,
    "createdAt": "2026-07-19",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Icons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Premium Weather Forecast Glow Icons</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A set of vector-based outline icons configured with custom glowing accents and responsive scaling.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "illustrations-72",
    "name": "Isometric 404 Empty State Vector Illustration",
    "category": "Illustrations",
    "description": "A premium vector illustration to add rich art design details to your empty states, pages, and landing headers. Part of our premium isometric UI series.",
    "type": "Premium",
    "popularity": 521,
    "createdAt": "2026-07-02",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Illustrations</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Isometric 404 Empty State Vector Illustration</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A premium vector illustration to add rich art design details to your empty states, pages, and landing headers.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "hero-73",
    "name": "Bold Intro Layout",
    "category": "Hero",
    "description": "A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs. Part of our premium bold UI series.",
    "type": "Premium",
    "popularity": 344,
    "createdAt": "2026-07-25",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Hero</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Bold Intro Layout</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "dashboard-74",
    "name": "Adaptive Stats Card",
    "category": "Dashboard",
    "description": "A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists. Part of our premium adaptive UI series.",
    "type": "Free",
    "popularity": 618,
    "createdAt": "2026-07-09",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Dashboard</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Adaptive Stats Card</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "cards-75",
    "name": "Geometric Call to Action Block",
    "category": "Cards",
    "description": "A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines. Part of our premium geometric UI series.",
    "type": "Free",
    "popularity": 200,
    "createdAt": "2026-07-17",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Cards</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Geometric Call to Action Block</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "buttons-76",
    "name": "Clean Gradient Action Button",
    "category": "Buttons",
    "description": "An interactive button component designed with rich spring animations, glows, and custom hover states. Part of our premium clean UI series.",
    "type": "Premium",
    "popularity": 208,
    "createdAt": "2026-07-06",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Buttons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Clean Gradient Action Button</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">An interactive button component designed with rich spring animations, glows, and custom hover states.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "pricing-77",
    "name": "Clean Enterprise Quote Form",
    "category": "Pricing",
    "description": "A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters. Part of our premium clean UI series.",
    "type": "Premium",
    "popularity": 965,
    "createdAt": "2026-07-06",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Pricing</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Clean Enterprise Quote Form</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "landing-pages-78",
    "name": "Dynamic Fintech Platform Intro",
    "category": "Landing Pages",
    "description": "A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements. Part of our premium dynamic UI series.",
    "type": "Premium",
    "popularity": 550,
    "createdAt": "2026-07-16",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Landing Pages</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Dynamic Fintech Platform Intro</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "mobile-ui-79",
    "name": "Isometric Mobile Message Feed Bubble",
    "category": "Mobile UI",
    "description": "A compact layout template designed for responsive mobile layouts, screens, and menus. Part of our premium isometric UI series.",
    "type": "Premium",
    "popularity": 882,
    "createdAt": "2026-07-13",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Mobile UI</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Isometric Mobile Message Feed Bubble</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A compact layout template designed for responsive mobile layouts, screens, and menus.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "icons-80",
    "name": "Isometric Payment Provider Badges",
    "category": "Icons",
    "description": "A set of vector-based outline icons configured with custom glowing accents and responsive scaling. Part of our premium isometric UI series.",
    "type": "Premium",
    "popularity": 715,
    "createdAt": "2026-07-17",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Icons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Isometric Payment Provider Badges</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A set of vector-based outline icons configured with custom glowing accents and responsive scaling.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "illustrations-81",
    "name": "Sleek Project Launch Rocket Art",
    "category": "Illustrations",
    "description": "A premium vector illustration to add rich art design details to your empty states, pages, and landing headers. Part of our premium sleek UI series.",
    "type": "Premium",
    "popularity": 810,
    "createdAt": "2026-07-19",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Illustrations</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Sleek Project Launch Rocket Art</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A premium vector illustration to add rich art design details to your empty states, pages, and landing headers.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "hero-82",
    "name": "Adaptive Banner",
    "category": "Hero",
    "description": "A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs. Part of our premium adaptive UI series.",
    "type": "Premium",
    "popularity": 168,
    "createdAt": "2026-07-15",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Hero</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Adaptive Banner</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "dashboard-83",
    "name": "Glowing Analytics Panel",
    "category": "Dashboard",
    "description": "A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists. Part of our premium glowing UI series.",
    "type": "Premium",
    "popularity": 695,
    "createdAt": "2026-07-13",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Dashboard</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Glowing Analytics Panel</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "cards-84",
    "name": "Adaptive Call to Action Block",
    "category": "Cards",
    "description": "A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines. Part of our premium adaptive UI series.",
    "type": "Free",
    "popularity": 984,
    "createdAt": "2026-07-09",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Cards</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Adaptive Call to Action Block</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "buttons-85",
    "name": "Dark Glassmorphic Border Button",
    "category": "Buttons",
    "description": "An interactive button component designed with rich spring animations, glows, and custom hover states. Part of our premium dark UI series.",
    "type": "Free",
    "popularity": 895,
    "createdAt": "2026-06-30",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Buttons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Dark Glassmorphic Border Button</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">An interactive button component designed with rich spring animations, glows, and custom hover states.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "pricing-86",
    "name": "Premium Enterprise Quote Form",
    "category": "Pricing",
    "description": "A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters. Part of our premium premium UI series.",
    "type": "Premium",
    "popularity": 387,
    "createdAt": "2026-07-11",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Pricing</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Premium Enterprise Quote Form</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "landing-pages-87",
    "name": "Glassmorphic Mobile App Promotion Layout",
    "category": "Landing Pages",
    "description": "A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements. Part of our premium glassmorphic UI series.",
    "type": "Free",
    "popularity": 563,
    "createdAt": "2026-07-24",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Landing Pages</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Glassmorphic Mobile App Promotion Layout</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "mobile-ui-88",
    "name": "Bold Mobile Auth Lockscreen",
    "category": "Mobile UI",
    "description": "A compact layout template designed for responsive mobile layouts, screens, and menus. Part of our premium bold UI series.",
    "type": "Premium",
    "popularity": 510,
    "createdAt": "2026-07-02",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Mobile UI</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Bold Mobile Auth Lockscreen</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A compact layout template designed for responsive mobile layouts, screens, and menus.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "icons-89",
    "name": "Bold Social Media Branding Set",
    "category": "Icons",
    "description": "A set of vector-based outline icons configured with custom glowing accents and responsive scaling. Part of our premium bold UI series.",
    "type": "Free",
    "popularity": 997,
    "createdAt": "2026-07-20",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Icons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Bold Social Media Branding Set</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A set of vector-based outline icons configured with custom glowing accents and responsive scaling.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "illustrations-90",
    "name": "Isometric Abstract Glass Geometric Shapes",
    "category": "Illustrations",
    "description": "A premium vector illustration to add rich art design details to your empty states, pages, and landing headers. Part of our premium isometric UI series.",
    "type": "Premium",
    "popularity": 563,
    "createdAt": "2026-07-12",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Illustrations</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Isometric Abstract Glass Geometric Shapes</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A premium vector illustration to add rich art design details to your empty states, pages, and landing headers.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "hero-91",
    "name": "Isometric Newsletter Header",
    "category": "Hero",
    "description": "A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs. Part of our premium isometric UI series.",
    "type": "Free",
    "popularity": 367,
    "createdAt": "2026-07-13",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Hero</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Isometric Newsletter Header</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "dashboard-92",
    "name": "Dark Recent Transactions List",
    "category": "Dashboard",
    "description": "A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists. Part of our premium dark UI series.",
    "type": "Premium",
    "popularity": 116,
    "createdAt": "2026-07-04",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Dashboard</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Dark Recent Transactions List</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A structured, high-density dashboard component perfect for displaying metrics, layouts, and lists.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "cards-93",
    "name": "Dynamic Team Bio Card",
    "category": "Cards",
    "description": "A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines. Part of our premium dynamic UI series.",
    "type": "Premium",
    "popularity": 649,
    "createdAt": "2026-07-12",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Cards</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Dynamic Team Bio Card</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A versatile card component featuring custom hover zoom scaling, rounded corners, and brand color outlines.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "buttons-94",
    "name": "Glassmorphic Loading Spinner Button",
    "category": "Buttons",
    "description": "An interactive button component designed with rich spring animations, glows, and custom hover states. Part of our premium glassmorphic UI series.",
    "type": "Free",
    "popularity": 971,
    "createdAt": "2026-07-10",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Buttons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Glassmorphic Loading Spinner Button</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">An interactive button component designed with rich spring animations, glows, and custom hover states.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "pricing-95",
    "name": "Glassmorphic Enterprise Quote Form",
    "category": "Pricing",
    "description": "A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters. Part of our premium glassmorphic UI series.",
    "type": "Premium",
    "popularity": 143,
    "createdAt": "2026-07-03",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Pricing</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Glassmorphic Enterprise Quote Form</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A clear, high-conversion pricing component designed to display plans, cycles, and comparison parameters.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "landing-pages-96",
    "name": "Dark SaaS App Home Page",
    "category": "Landing Pages",
    "description": "A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements. Part of our premium dark UI series.",
    "type": "Premium",
    "popularity": 353,
    "createdAt": "2026-07-02",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Landing Pages</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Dark SaaS App Home Page</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A complete layout mockup displaying headers, feature lists, pricing matrices, and footer elements.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "mobile-ui-97",
    "name": "Interactive Mobile Header Navigation",
    "category": "Mobile UI",
    "description": "A compact layout template designed for responsive mobile layouts, screens, and menus. Part of our premium interactive UI series.",
    "type": "Premium",
    "popularity": 559,
    "createdAt": "2026-07-06",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Mobile UI</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Interactive Mobile Header Navigation</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A compact layout template designed for responsive mobile layouts, screens, and menus.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "icons-98",
    "name": "Interactive Social Media Branding Set",
    "category": "Icons",
    "description": "A set of vector-based outline icons configured with custom glowing accents and responsive scaling. Part of our premium interactive UI series.",
    "type": "Premium",
    "popularity": 355,
    "createdAt": "2026-07-25",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Icons</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Interactive Social Media Branding Set</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A set of vector-based outline icons configured with custom glowing accents and responsive scaling.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "illustrations-99",
    "name": "Interactive Success Action Feedback Graph",
    "category": "Illustrations",
    "description": "A premium vector illustration to add rich art design details to your empty states, pages, and landing headers. Part of our premium interactive UI series.",
    "type": "Premium",
    "popularity": 112,
    "createdAt": "2026-07-28",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Illustrations</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Interactive Success Action Feedback Graph</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A premium vector illustration to add rich art design details to your empty states, pages, and landing headers.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  },
  {
    "id": "hero-100",
    "name": "Flat Header",
    "category": "Hero",
    "description": "A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs. Part of our premium flat UI series.",
    "type": "Premium",
    "popularity": 329,
    "createdAt": "2026-07-13",
    "codeTemplate": "<div className=\"p-6 rounded-3xl border border-white/5 bg-gray-900/40 hover:border-brand-primary/20 transition-all duration-300\">\n  <span className=\"text-[10px] uppercase font-bold text-brand-primary\">Hero</span>\n  <h3 className=\"text-lg font-black text-white mt-1\">Flat Header</h3>\n  <p className=\"text-gray-400 text-xs mt-2\">A visually stunning hero banner designed to grab users’ attention and direct them towards primary platform CTAs.</p>\n  <button className=\"mt-4 px-4 py-2 text-xs font-bold text-white rounded-xl bg-brand-primary hover:bg-brand-primary-hover shadow-glow-primary transition-all\">\n    Deploy Component\n  </button>\n</div>"
  }
];
