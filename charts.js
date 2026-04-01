// Function to display attendance chart
function showAttendanceChart() {
    const ctx = document.getElementById('attendanceChart')?.getContext('2d');
    if (!ctx) return;

    // Load students from localStorage
    const students = JSON.parse(localStorage.getItem("students")) || [];

    // Prepare labels (student names) and data (number of days present)
    const labels = students.map(student => student.name);
    const data = students.map(student => student.attendance.length);

    // Destroy previous chart instance if exists (to avoid duplication)
    if (window.attendanceChartInstance) {
        window.attendanceChartInstance.destroy();
    }

    // Create bar chart
    window.attendanceChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Days Present',
                data: data,
                backgroundColor: 'rgba(54, 162, 235, 0.7)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                title: {
                    display: true,
                    text: 'Student Attendance Analytics'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    precision: 0,
                    title: {
                        display: true,
                        text: 'Days Present'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Students'
                    }
                }
            }
        }
    });
}

// Call the function when page loads
window.onload = showAttendanceChart;
