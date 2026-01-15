// Initialize charts with dummy data
document.addEventListener('DOMContentLoaded', function () {
    // Cash Growth Over Time Chart
    // const cashGrowthCtx = document.getElementById('cashGrowthChart').getContext('2d');
    // new Chart(cashGrowthCtx, {
    //     type: 'bar',
    //     data: {
    //         labels: ['3 Mo', '6 Mo', '1 Yr', '2 Yr', '3 Yr', '4 Yr', '5 Yr'],
    //         datasets: [
    //             {
    //                 label: 'Emergency Fund',
    //                 data: [250, 500, 1000, 2000, 3000, 4000, 5000],
    //                 backgroundColor: '#cb746b',
    //                 // borderRadius: 5,
    //                 // borderSkipped: false,
    //             },
    //             {
    //                 label: 'Investing/Retirement',
    //                 data: [250, 500, 1000, 2000, 3000, 4000, 5000],
    //                 backgroundColor: '#f8c4b7',
    //                 // borderRadius: 5,
    //                 // borderSkipped: false,
    //             },
    //             {
    //                 label: 'Savings',
    //                 data: [250, 500, 1000, 2000, 3000, 4000, 5000],
    //                 backgroundColor: '#8b3534',
    //                 // borderRadius: 5,
    //                 // borderSkipped: false,
    //             }
    //         ]
    //     },
    //     options: {
    //         responsive: true,
    //         maintainAspectRatio: true,
    //         plugins: {
    //             legend: {
    //                 display: true,
    //                 position: 'bottom',
    //             },
    //         },
    //         scales: {
    //             x: {
    //                 stacked: true,
    //             },
    //             y: {
    //                 stacked: true,
    //                 beginAtZero: true,
    //                 ticks: {
    //                     callback: function (value) {
    //                         return '$' + value.toLocaleString();
    //                     }
    //                 }
    //             }
    //         }
    //     }
    // });

    // Debt Paydown Comparison Chart
    // const debtPaydownCtx = document.getElementById('debtPaydownChart').getContext('2d');
    // new Chart(debtPaydownCtx, {
    //     type: 'bar',
    //     data: {
    //         labels: ['0', '1 Yr', '2 Yr', '3 Yr', '4 Yr', '5 Yr', '6 Yr', '7 Yr', '8 Yr', '9 Yr', '10 Yr'],
    //         datasets: [
    //             {
    //                 label: 'Credit Card Debt',
    //                 data: [50000, 45000, 40000, 35000, 30000, 25000, 20000, 15000, 10000, 5000, 0],
    //                 backgroundColor: '#8b3534',
    //                 fill: true,
    //                 barThickness: 10

    //             },
    //             {
    //                 label: 'New Loan',
    //                 data: [35000, 30000, 20000, 10000, 5000, 0, 0, 0, 0, 0],
    //                 backgroundColor: '#cb746b',
    //                 fill: true,
    //                 barThickness: 10
    //             }
    //         ]
    //     },
    //     options: {
    //         responsive: true,
    //         maintainAspectRatio: true,
    //         plugins: {
    //             legend: {
    //                 display: true,
    //                 position: 'bottom',
    //             },
    //         },
    //         scales: {
    //             y: {
    //                 beginAtZero: true,
    //                 ticks: {
    //                     callback: function (value) {
    //                         return '$' + value.toLocaleString();
    //                     }
    //                 }
    //             }
    //         }
    //     }
    // });

    // Allocation of Freed Cash Chart
    // const allocationCtx = document.getElementById('allocationChart').getContext('2d');
    // new Chart(allocationCtx, {
    //     type: 'doughnut',
    //     data: {
    //         labels: ['Extra Principal', 'Investing', 'Emergency Fund', 'Savings'],
    //         datasets: [
    //             {
    //                 data: [25, 25, 25, 25],
    //                 backgroundColor: [
    //                     '#e74c3c',
    //                     '#27ae60',
    //                     '#3498db',
    //                     '#f39c12'
    //                 ],
    //                 borderColor: '#fff',
    //                 borderWidth: 2,
    //             }
    //         ]
    //     },
    //     options: {
    //         responsive: true,
    //         maintainAspectRatio: true,
    //         plugins: {
    //             legend: {
    //                 display: true,
    //                 position: 'bottom',
    //             },
    //         }
    //     }
    // });
});