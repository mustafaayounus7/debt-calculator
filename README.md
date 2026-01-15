# Financial Freedom Calculator

A comprehensive debt consolidation calculator that helps users understand how consolidating credit card debt can save money and accelerate debt payoff. This calculator compares traditional credit card debt repayment with a consolidation loan strategy.

## Features

### 🧮 Core Calculations

- **Credit Card Debt Analysis**
  - Calculates payoff time using credit card formula (interest + principal payments)
  - Computes total interest paid over the life of the debt
  - Handles minimum payment calculations (2.5% of balance or interest + 1% principal)

- **Consolidation Loan Analysis**
  - Calculates monthly payment using PMT formula
  - Computes payoff time with extra principal payments
  - Accounts for program/refinancing costs added to the loan

- **Cash Flow Analysis**
  - Calculates monthly cash flow freed (difference between old and new payments)
  - Supports fixed dollar amount additions
  - Supports percentage-based increases to freed cash flow

- **Allocation System**
  - Allocates freed cash across four categories:
    - **Extra Principal**: Accelerates debt payoff
    - **Investing**: Retirement/investment accounts with compound growth
    - **Emergency Fund**: Cash reserves with savings account returns
    - **Savings**: Goal-specific savings with compound growth

### 📊 Financial Impact Tracking

- **Time-based Impact Analysis**
  - Shows financial impact at multiple timeframes:
    - 90 Days
    - 6 Months
    - 1 Year
    - 3 Years
    - 5 Years

- **Comprehensive Breakdown**
  - Tracks where freed cash goes over time
  - Calculates compound interest growth for investments and savings
  - Shows total interest saved
  - Displays cumulative financial impact

### 📈 Interactive Visualizations

- **Cash Growth Over Time Chart**
  - Stacked bar chart showing growth of:
    - Emergency Fund
    - Investing/Retirement
    - Savings
  - Updates dynamically with calculated values

- **Debt Paydown Comparison Chart**
  - Side-by-side comparison of:
    - Credit Card Debt (traditional repayment)
    - New Consolidation Loan (with extra principal)
  - Shows debt reduction over time (0 to 10 years)

### ⚡ Real-time Updates

- All calculations update automatically when any input changes
- Charts refresh with new data instantly
- Allocation percentages normalize automatically if they don't equal 100%

## File Structure

```
calculator/
├── index.html          # Main HTML structure
├── style.css           # Styling and layout
├── calculator.js       # Core calculation logic and chart management
├── charts.js           # (Legacy - charts now handled in calculator.js)
└── README.md           # This file
```

## How It Works

### Credit Card Debt Calculation

The calculator uses an iterative approach to determine how long it takes to pay off credit card debt:

1. Calculates monthly interest: `balance × (APR / 100 / 12)`
2. Determines principal payment: `monthly_payment - interest`
3. Reduces balance by principal payment
4. Repeats until balance reaches zero
5. Tracks total interest paid over the entire period

### Consolidation Loan Calculation

1. **Loan Amount**: Credit card balance + program costs
2. **Monthly Payment**: Calculated using PMT formula:
   ```
   PMT = P × (r(1+r)^n) / ((1+r)^n - 1)
   Where:
   P = Principal
   r = Monthly interest rate
   n = Number of payments
   ```
3. **Extra Principal**: Freed cash allocated to extra principal payments
4. **Payoff Time**: Calculated iteratively with extra principal applied

### Cash Flow Freed

```
Cash Flow Freed = Current Payment - Consolidation Payment + Fixed Amount + Percentage Increase
```

### Investment Growth

Uses compound interest formula for future value:
```
FV = PMT × (((1 + r)^n - 1) / r)
Where:
PMT = Monthly contribution
r = Monthly interest rate
n = Number of months
```

### Interest Saved

```
Interest Saved = Total Credit Card Interest - Total Consolidation Loan Interest
```

## Usage

1. **Open `index.html`** in a web browser
2. **Enter your current debt information**:
   - Total Credit Card Balance
   - Current Average APR (%)
   - Current Total Monthly Payment

3. **Configure consolidation loan**:
   - New Loan APR (%)
   - New Loan Term (Years)
   - One-time Program/Refinancing Costs

4. **Set additional cash flow** (optional):
   - Fixed Dollar Amount
   - Percentage Increase to Freed Cash Flow

5. **Allocate freed cash** (must total 100%):
   - Extra Principal (%)
   - Investing (%)
   - Emergency Fund (%)
   - Savings (%)

6. **Set expected returns**:
   - Investment Annual Return (%)
   - Savings Annual Return (%)

7. **View results**:
   - Monthly cash flow freed
   - Monthly breakdown by category
   - Financial impact over time
   - Debt-free date
   - Interactive charts

## Technical Details

### Dependencies

- **Chart.js**: Used for data visualization
  - Loaded via CDN: `https://cdn.jsdelivr.net/npm/chart.js`

### Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- Responsive design works on desktop, tablet, and mobile devices

### Key Classes and Functions

#### `DebtCalculator` Class

Main calculator class that handles all calculations and UI updates.

**Key Methods:**
- `getInputs()`: Retrieves all input values from the form
- `calculateCreditCardPayoffTime()`: Calculates time to pay off credit card debt
- `calculateLoanPayment()`: Calculates monthly loan payment using PMT formula
- `calculateConsolidationPayoffTime()`: Calculates consolidation loan payoff with extra principal
- `calculateFutureValue()`: Calculates compound interest growth
- `calculate()`: Main calculation function that orchestrates all calculations
- `updateUI()`: Updates all displayed values in the interface
- `updateCharts()`: Updates chart data and refreshes visualizations
- `initializeCharts()`: Initializes Chart.js instances
- `initializeEventListeners()`: Sets up input change listeners

### Calculation Formulas

#### Credit Card Minimum Payment
```
Minimum Payment = max(Interest + 1% Principal, 2.5% of Balance)
```

#### Loan Payment (PMT)
```
PMT = P × (r(1+r)^n) / ((1+r)^n - 1)
```

#### Future Value (Compound Interest)
```
FV = PMT × ((1+r)^n - 1) / r
```

## Features in Detail

### Allocation Normalization

If allocation percentages don't equal 100%, the calculator automatically normalizes them:
- If total is 0%, defaults to equal distribution (25% each)
- Otherwise, scales each percentage proportionally to sum to 100%

### Dynamic Chart Updates

Charts update in real-time when:
- Any input value changes
- Calculations complete
- Data is recalculated

Charts automatically:
- Resize to fit new data
- Update labels dynamically
- Maintain proper scaling

## Example Scenario

**Input:**
- Credit Card Balance: $50,000
- Current APR: 26%
- Current Payment: $1,267/month
- New Loan APR: 12%
- Loan Term: 5 years
- Program Costs: $5,700

**Results:**
- Monthly payment reduced to ~$1,239/month
- Cash flow freed: ~$28/month
- With allocations, debt can be paid off faster
- Significant interest savings over time

## Future Enhancements

Potential improvements:
- Export results to PDF
- Save/load scenarios
- Multiple credit card support
- More detailed breakdowns
- Comparison with other debt strategies

## License

This project is open source and available for personal and commercial use.

## Credits

Inspired by debt consolidation calculators like [Rogue Finance](https://roguefinance.us/debt-calculator).

---

**Note**: This calculator provides estimates for educational purposes. Actual loan terms and rates may vary. Consult with a financial advisor for personalized advice.

