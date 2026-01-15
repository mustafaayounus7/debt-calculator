// Debt Calculator - Main Calculation Logic

class DebtCalculator {
    constructor() {
        this.charts = {
            cashGrowth: null,
            debtPaydown: null
        };
        this.initializeCharts();
        this.initializeEventListeners();
        this.calculate();
    }

    // Get all input values
    getInputs() {
        return {
            ccBalance: parseFloat(document.getElementById('cc-balance').value) || 0,
            currentAPR: parseFloat(document.getElementById('current-apr').value) || 0,
            currentPayment: parseFloat(document.getElementById('current-payment').value) || 0,
            fixedAmount: parseFloat(document.getElementById('fixed-amount').value) || 0,
            percentIncrease: parseFloat(document.getElementById('percent-increase').value) || 0,
            newAPR: parseFloat(document.getElementById('new-apr').value) || 0,
            loanTerm: parseFloat(document.getElementById('loan-term').value) || 0,
            programCosts: parseFloat(document.getElementById('program-costs').value) || 0,
            extraPrincipal: parseFloat(document.getElementById('extra-principal').value) || 0,
            investing: parseFloat(document.getElementById('investing').value) || 0,
            emergencyFund: parseFloat(document.getElementById('emergency-fund').value) || 0,
            savings: parseFloat(document.getElementById('savings').value) || 0,
            investmentReturn: parseFloat(document.getElementById('investment-annual-return').value) || 0,
            savingsReturn: parseFloat(document.getElementById('saving-annual-return').value) || 0
        };
    }

    // Calculate credit card minimum payment (Interest + 1% Principal, or 2.5% of balance)
    calculateCreditCardMinimumPayment(balance, apr) {
        const monthlyRate = apr / 100 / 12;
        const interestPayment = balance * monthlyRate;
        const principalPayment = balance * 0.01; // 1% of principal
        return Math.max(interestPayment + principalPayment, balance * 0.025); // Minimum 2.5% of balance
    }

    // Calculate time to pay off credit card debt
    calculateCreditCardPayoffTime(balance, apr, monthlyPayment) {
        if (monthlyPayment <= 0 || balance <= 0) return { years: 0, months: 0, totalMonths: 0 };
        
        const monthlyRate = apr / 100 / 12;
        let remainingBalance = balance;
        let months = 0;
        const maxMonths = 1000; // Safety limit

        while (remainingBalance > 0.01 && months < maxMonths) {
            const interest = remainingBalance * monthlyRate;
            const principalPayment = Math.min(monthlyPayment - interest, remainingBalance);
            
            if (principalPayment <= 0) {
                // Payment doesn't cover interest
                return { years: 0, months: 0, totalMonths: maxMonths };
            }
            
            remainingBalance -= principalPayment;
            months++;
        }

        return {
            years: Math.floor(months / 12),
            months: months % 12,
            totalMonths: months
        };
    }

    // Calculate loan payment using PMT formula
    calculateLoanPayment(principal, apr, years) {
        if (years <= 0 || principal <= 0) return 0;
        const monthlyRate = apr / 100 / 12;
        const numPayments = years * 12;
        if (monthlyRate === 0) return principal / numPayments;
        return principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
               (Math.pow(1 + monthlyRate, numPayments) - 1);
    }

    // Calculate consolidation loan payoff time with extra principal
    calculateConsolidationPayoffTime(principal, apr, basePayment, extraPrincipal) {
        if (basePayment <= 0 || principal <= 0) return { years: 0, months: 0, totalMonths: 0, totalInterest: 0 };
        
        const monthlyRate = apr / 100 / 12;
        let remainingBalance = principal;
        let months = 0;
        const maxMonths = 1000;
        let totalInterest = 0;

        while (remainingBalance > 0.01 && months < maxMonths) {
            const interest = remainingBalance * monthlyRate;
            const totalPayment = basePayment + extraPrincipal;
            const principalPayment = Math.min(totalPayment - interest, remainingBalance);
            
            if (principalPayment <= 0) {
                return { years: 0, months: 0, totalMonths: maxMonths, totalInterest: totalInterest };
            }
            
            remainingBalance -= principalPayment;
            totalInterest += interest;
            months++;
        }

        return {
            years: Math.floor(months / 12),
            months: months % 12,
            totalMonths: months,
            totalInterest: totalInterest
        };
    }

    // Calculate total interest paid on credit card
    calculateCreditCardTotalInterest(balance, apr, monthlyPayment) {
        const monthlyRate = apr / 100 / 12;
        let remainingBalance = balance;
        let totalInterest = 0;
        let months = 0;
        const maxMonths = 1000;

        while (remainingBalance > 0.01 && months < maxMonths) {
            const interest = remainingBalance * monthlyRate;
            const principalPayment = Math.min(monthlyPayment - interest, remainingBalance);
            
            if (principalPayment <= 0) break;
            
            remainingBalance -= principalPayment;
            totalInterest += interest;
            months++;
        }

        return totalInterest;
    }

    // Calculate future value with compound interest
    calculateFutureValue(monthlyContribution, annualRate, months) {
        if (months === 0 || monthlyContribution === 0) return 0;
        const monthlyRate = annualRate / 100 / 12;
        if (monthlyRate === 0) return monthlyContribution * months;
        return monthlyContribution * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
    }

    // Format currency
    formatCurrency(amount) {
        return '$' + Math.round(amount).toLocaleString();
    }

    // Format date
    formatDate(monthsFromNow) {
        const date = new Date();
        date.setMonth(date.getMonth() + monthsFromNow);
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return months[date.getMonth()] + ' ' + date.getFullYear();
    }

    // Main calculation function
    calculate() {
        const inputs = this.getInputs();

        // Normalize allocation percentages if they don't equal 100%
        let totalAllocation = inputs.extraPrincipal + inputs.investing + inputs.emergencyFund + inputs.savings;
        if (totalAllocation === 0) {
            inputs.extraPrincipal = 25;
            inputs.investing = 25;
            inputs.emergencyFund = 25;
            inputs.savings = 25;
            totalAllocation = 100;
        } else if (Math.abs(totalAllocation - 100) > 0.1) {
            inputs.extraPrincipal = (inputs.extraPrincipal / totalAllocation) * 100;
            inputs.investing = (inputs.investing / totalAllocation) * 100;
            inputs.emergencyFund = (inputs.emergencyFund / totalAllocation) * 100;
            inputs.savings = (inputs.savings / totalAllocation) * 100;
        }

        // Calculate credit card payoff
        const ccPayoff = this.calculateCreditCardPayoffTime(
            inputs.ccBalance,
            inputs.currentAPR,
            inputs.currentPayment
        );
        const ccTotalInterest = this.calculateCreditCardTotalInterest(
            inputs.ccBalance,
            inputs.currentAPR,
            inputs.currentPayment
        );

        // Calculate consolidation loan
        const totalLoanAmount = inputs.ccBalance + inputs.programCosts;
        const consolidationPayment = this.calculateLoanPayment(
            totalLoanAmount,
            inputs.newAPR,
            inputs.loanTerm
        );

        // Calculate monthly cash flow freed
        let cashFlowFreed = inputs.currentPayment - consolidationPayment;
        cashFlowFreed += inputs.fixedAmount;
        
        if (cashFlowFreed > 0) {
            cashFlowFreed += cashFlowFreed * (inputs.percentIncrease / 100);
        }

        // Calculate allocations
        const extraPrincipalAmount = cashFlowFreed * (inputs.extraPrincipal / 100);
        const investingAmount = cashFlowFreed * (inputs.investing / 100);
        const emergencyAmount = cashFlowFreed * (inputs.emergencyFund / 100);
        const savingsAmount = cashFlowFreed * (inputs.savings / 100);

        // Calculate consolidation payoff with extra principal
        const consolidationPayoff = this.calculateConsolidationPayoffTime(
            totalLoanAmount,
            inputs.newAPR,
            consolidationPayment,
            extraPrincipalAmount
        );

        // Calculate interest saved
        const consolidationTotalInterest = consolidationPayoff.totalInterest;
        const interestSaved = ccTotalInterest - consolidationTotalInterest;

        // Calculate time saved
        const timeSavedMonths = ccPayoff.totalMonths - consolidationPayoff.totalMonths;
        const timeSavedYears = timeSavedMonths / 12;

        // Calculate financial impact over time
        const timeframes = [
            { label: '90 Days', months: 3 },
            { label: '6 Months', months: 6 },
            { label: '1 Year', months: 12 },
            { label: '3 Years', months: 36 },
            { label: '5 Years', months: 60 }
        ];

        const impactData = timeframes.map(timeframe => {
            const months = Math.min(timeframe.months, consolidationPayoff.totalMonths || timeframe.months);
            
            const extraPrincipalTotal = extraPrincipalAmount * months;
            const investingTotal = this.calculateFutureValue(investingAmount, inputs.investmentReturn, months);
            const emergencyTotal = this.calculateFutureValue(emergencyAmount, inputs.savingsReturn, months);
            const savingsTotal = this.calculateFutureValue(savingsAmount, inputs.savingsReturn, months);
            
            const interestSavedProportion = consolidationPayoff.totalMonths > 0
                ? (interestSaved * months / consolidationPayoff.totalMonths)
                : 0;
            
            const totalImpact = extraPrincipalTotal + investingTotal + emergencyTotal + savingsTotal + interestSavedProportion;

            return {
                timeframe: timeframe.label,
                months: months,
                extraPrincipal: extraPrincipalTotal,
                investing: investingTotal,
                emergency: emergencyTotal,
                savings: savingsTotal,
                interestSaved: interestSavedProportion,
                totalImpact: totalImpact
            };
        });

        // Update UI
        this.updateUI({
            cashFlowFreed,
            extraPrincipalAmount,
            investingAmount,
            emergencyAmount,
            savingsAmount,
            consolidationPayoff,
            interestSaved,
            timeSavedYears,
            impactData
        });

        // Update charts
        this.updateCharts({
            cashFlowFreed,
            extraPrincipalAmount,
            investingAmount,
            emergencyAmount,
            savingsAmount,
            inputs,
            consolidationPayoff,
            ccPayoff,
            totalLoanAmount,
            ccBalance: inputs.ccBalance
        });
    }

    // Update UI elements
    updateUI(data) {
        // Monthly cash flow freed (first result card)
        const cashFlowCard = document.querySelector('.result-card.large');
        if (cashFlowCard) {
            const resultValue = cashFlowCard.querySelector('.result-value');
            if (resultValue) {
                resultValue.textContent = this.formatCurrency(data.cashFlowFreed);
            }
        }

        // Monthly breakdown
        const breakdownValues = document.querySelectorAll('.breakdown-value');
        if (breakdownValues.length >= 4) {
            breakdownValues[0].textContent = this.formatCurrency(data.extraPrincipalAmount);
            breakdownValues[1].textContent = this.formatCurrency(data.investingAmount);
            breakdownValues[2].textContent = this.formatCurrency(data.emergencyAmount);
            breakdownValues[3].textContent = this.formatCurrency(data.savingsAmount);
        }

        // Financial impact over time
        const impactAmounts = document.querySelectorAll('.impact-amount');
        data.impactData.forEach((impact, index) => {
            if (impactAmounts[index]) {
                impactAmounts[index].textContent = this.formatCurrency(impact.totalImpact);
            }
        });

        // Where your money goes table
        const moneyGoesRows = document.querySelectorAll('.money-goes-table tbody tr');
        if (moneyGoesRows.length >= 6) {
            // Skip index 0 (90 days) and use indices 1-4 for the table (6mo, 1yr, 3yr, 5yr)
            const tableIndices = [1, 2, 3, 4];
            
            // Extra Principal row
            const extraPrincipalCells = moneyGoesRows[0].querySelectorAll('td');
            tableIndices.forEach((dataIdx, cellIdx) => {
                extraPrincipalCells[cellIdx + 1].textContent = this.formatCurrency(data.impactData[dataIdx].extraPrincipal);
            });

            // Investing row
            const investingCells = moneyGoesRows[1].querySelectorAll('td');
            tableIndices.forEach((dataIdx, cellIdx) => {
                investingCells[cellIdx + 1].textContent = this.formatCurrency(data.impactData[dataIdx].investing);
            });

            // Emergency row
            const emergencyCells = moneyGoesRows[2].querySelectorAll('td');
            tableIndices.forEach((dataIdx, cellIdx) => {
                emergencyCells[cellIdx + 1].textContent = this.formatCurrency(data.impactData[dataIdx].emergency);
            });

            // Savings row
            const savingsCells = moneyGoesRows[3].querySelectorAll('td');
            tableIndices.forEach((dataIdx, cellIdx) => {
                savingsCells[cellIdx + 1].textContent = this.formatCurrency(data.impactData[dataIdx].savings);
            });

            // Interest Saved row
            const interestCells = moneyGoesRows[4].querySelectorAll('td');
            tableIndices.forEach((dataIdx, cellIdx) => {
                interestCells[cellIdx + 1].textContent = this.formatCurrency(data.impactData[dataIdx].interestSaved);
            });

            // Total Impact row
            const totalCells = moneyGoesRows[5].querySelectorAll('td');
            tableIndices.forEach((dataIdx, cellIdx) => {
                totalCells[cellIdx + 1].textContent = this.formatCurrency(data.impactData[dataIdx].totalImpact);
            });
        }

        // Debt-free date
        const debtFreeCard = document.querySelectorAll('.result-card.large')[1];
        if (debtFreeCard) {
            const resultValue = debtFreeCard.querySelector('.result-value');
            const resultUnit = debtFreeCard.querySelector('.result-unit');
            if (resultValue && resultUnit) {
                resultValue.textContent = this.formatDate(data.consolidationPayoff.totalMonths);
                resultUnit.textContent = `(${data.consolidationPayoff.years.toFixed(1)} years)`;
            }
        }
    }

    // Update charts
    updateCharts(data) {
        // Cash Growth Over Time Chart
        const cashGrowthLabels = ['3 Mo', '6 Mo', '1 Yr', '2 Yr', '3 Yr', '4 Yr', '5 Yr'];
        const cashGrowthMonths = [3, 6, 12, 24, 36, 48, 60];
        
        const emergencyData = cashGrowthMonths.map(months => {
            const maxMonths = data.consolidationPayoff.totalMonths > 0 
                ? Math.min(months, data.consolidationPayoff.totalMonths) 
                : months;
            return this.calculateFutureValue(data.emergencyAmount, data.inputs.savingsReturn, maxMonths);
        });

        const investingData = cashGrowthMonths.map(months => {
            const maxMonths = data.consolidationPayoff.totalMonths > 0 
                ? Math.min(months, data.consolidationPayoff.totalMonths) 
                : months;
            return this.calculateFutureValue(data.investingAmount, data.inputs.investmentReturn, maxMonths);
        });

        const savingsData = cashGrowthMonths.map(months => {
            const maxMonths = data.consolidationPayoff.totalMonths > 0 
                ? Math.min(months, data.consolidationPayoff.totalMonths) 
                : months;
            return this.calculateFutureValue(data.savingsAmount, data.inputs.savingsReturn, maxMonths);
        });

        if (this.charts.cashGrowth) {
            this.charts.cashGrowth.data.datasets[0].data = emergencyData;
            this.charts.cashGrowth.data.datasets[1].data = investingData;
            this.charts.cashGrowth.data.datasets[2].data = savingsData;
            this.charts.cashGrowth.update('none');
        }

        // Debt Paydown Comparison Chart
        const maxYears = Math.max(
            Math.ceil(data.ccPayoff.totalMonths / 12), 
            Math.ceil(data.consolidationPayoff.totalMonths / 12),
            5
        ) + 1;
        
        const debtPaydownLabels = [];
        const ccDebtData = [];
        const newLoanData = [];

        // Calculate debt paydown over time for credit card
        const ccMonthlyRate = data.inputs.currentAPR / 100 / 12;
        const ccMonthlyPayment = data.inputs.currentPayment;
        let ccRemaining = data.ccBalance;

        // Calculate debt paydown over time for consolidation loan
        const loanMonthlyRate = data.inputs.newAPR / 100 / 12;
        const loanMonthlyPayment = this.calculateLoanPayment(
            data.totalLoanAmount, 
            data.inputs.newAPR, 
            data.inputs.loanTerm
        );
        const loanExtraPrincipal = data.extraPrincipalAmount;
        let loanRemaining = data.totalLoanAmount;

        for (let year = 0; year <= maxYears; year++) {
            debtPaydownLabels.push(year === 0 ? '0' : `${year} Yr`);
            
            if (year === 0) {
                ccDebtData.push(data.ccBalance);
                newLoanData.push(data.totalLoanAmount);
            } else {
                // Calculate credit card balance at this year
                for (let month = 0; month < 12 && ccRemaining > 0.01; month++) {
                    const interest = ccRemaining * ccMonthlyRate;
                    const principal = Math.min(ccMonthlyPayment - interest, ccRemaining);
                    if (principal > 0) {
                        ccRemaining -= principal;
                    } else {
                        break;
                    }
                }
                ccDebtData.push(Math.max(0, ccRemaining));

                // Calculate consolidation loan balance at this year
                for (let month = 0; month < 12 && loanRemaining > 0.01; month++) {
                    const interest = loanRemaining * loanMonthlyRate;
                    const principal = Math.min(loanMonthlyPayment + loanExtraPrincipal - interest, loanRemaining);
                    if (principal > 0) {
                        loanRemaining -= principal;
                    } else {
                        break;
                    }
                }
                newLoanData.push(Math.max(0, loanRemaining));
            }
        }

        if (this.charts.debtPaydown) {
            this.charts.debtPaydown.data.labels = debtPaydownLabels;
            this.charts.debtPaydown.data.datasets[0].data = ccDebtData;
            this.charts.debtPaydown.data.datasets[1].data = newLoanData;
            this.charts.debtPaydown.update('none');
        }
    }

    // Initialize event listeners
    initializeEventListeners() {
        const inputs = document.querySelectorAll('input[type="number"]');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.calculate();
            });
        });
    }

    // Initialize charts
    initializeCharts() {
        const cashGrowthCanvas = document.getElementById('cashGrowthChart');
        const debtPaydownCanvas = document.getElementById('debtPaydownChart');
        
        if (!cashGrowthCanvas || !debtPaydownCanvas) {
            console.error('Chart canvas elements not found');
            return;
        }
        
        // Destroy existing chart instances
        if (Chart.getChart(cashGrowthCanvas)) {
            Chart.getChart(cashGrowthCanvas).destroy();
        }
        if (Chart.getChart(debtPaydownCanvas)) {
            Chart.getChart(debtPaydownCanvas).destroy();
        }

        // Cash Growth Over Time Chart
        const cashGrowthCtx = cashGrowthCanvas.getContext('2d');
        this.charts.cashGrowth = new Chart(cashGrowthCtx, {
            type: 'bar',
            data: {
                labels: ['3 Mo', '6 Mo', '1 Yr', '2 Yr', '3 Yr', '4 Yr', '5 Yr'],
                datasets: [
                    {
                        label: 'Emergency Fund',
                        data: [0, 0, 0, 0, 0, 0, 0],
                        backgroundColor: '#cb746b',
                    },
                    {
                        label: 'Investing/Retirement',
                        data: [0, 0, 0, 0, 0, 0, 0],
                        backgroundColor: '#f8c4b7',
                    },
                    {
                        label: 'Savings',
                        data: [0, 0, 0, 0, 0, 0, 0],
                        backgroundColor: '#8b3534',
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                // barThickness : 4,
                plugins: {
                    legend: {
                        display: true,
                        position: 'bottom',
                    },
                },
                scales: {
                    x: {
                        stacked: true,
                    },
                    y: {
                        stacked: true,
                        beginAtZero: true,
                        ticks: {
                            callback: function (value) {
                                return '$' + value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });

        // Debt Paydown Comparison Chart
        const debtPaydownCtx = debtPaydownCanvas.getContext('2d');
        this.charts.debtPaydown = new Chart(debtPaydownCtx, {
            type: 'bar',
            data: {
                labels: ['0', '1 Yr', '2 Yr', '3 Yr', '4 Yr', '5 Yr'],
                datasets: [
                    {
                        label: 'Credit Card Debt',
                        data: [0, 0, 0, 0, 0, 0],
                        backgroundColor: '#8b3534',
                        barThickness: 40,
                        barThickness: 10
                    },
                    {
                        label: 'New Loan',
                        data: [0, 0, 0, 0, 0, 0],
                        backgroundColor: '#cb746b',
                        barThickness: 40,
                        barThickness: 10
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                barThickness : 4,
                plugins: {
                    legend: {
                        display: true,
                        position: 'bottom',
                    },
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function (value) {
                                return '$' + value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
    }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    setTimeout(() => {
        const calculator = new DebtCalculator();
        window.debtCalculator = calculator;
    }, 100);
});