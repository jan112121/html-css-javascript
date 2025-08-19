// lineCharts
export function renderSubjectChart() {
  const canvas = document.getElementById("subjectChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  new Chart(ctx, {
    type: "line",
    data: {
      labels: ["January", "February", "March", "April", "May", "June"],
      datasets: [
        {
          label: "Subject Enrollments",
          data: [12, 19, 15, 22, 17, 25],
          borderColor: "#007bff",
          backgroundColor: "#007bff",
          fill: false,
          tension: 0.4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: "Monthly Subject Enrollments",
        },
        legend: {
          position: "top",
        },
      },
      scales: {
        y: { beginAtZero: true },
      },
    },
  });
}

// ✅ FIXED: removed DOMContentLoaded
export function renderBarchart() {
  const canvas = document.getElementById("barChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Math", "Science", "English", "History", "PE", "Arts"],
      datasets: [
        {
          label: "Enrollment Count",
          data: [40, 55, 32, 20, 60, 45],
          backgroundColor: "#4a90e2",
          borderColor: "#357ab8",
          borderWidth: 1,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "top",
        },
        title: {
          display: true,
          text: "Enrollment by Subject",
        },
      },
      scales: {
        y: {
          beginAtZero: true,
        },
      },
    },
  });
}

// ✅ FIXED: removed DOMContentLoaded
export function renderPieChart() {
  const canvas = document.getElementById("pieChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Math", "Science", "English", "Arts", "History"],
      datasets: [
        {
          label: "Subject Distribution",
          data: [25, 20, 15, 10, 30],
          backgroundColor: [
            "#FF6384", // Math
            "#36A2EB", // Science
            "#FFCE56", // English
            "#4BC0C0", // Arts
            "#9966FF", // History
          ],
          borderWidth: 1,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
        },
        title: {
          display: true,
          text: "Popular Subjects by Percentage",
        },
      },
    },
  });
}

// EventTimelineChart
export function eventTimelineChart() {
  const canvas = document.getElementById("eventTimelineChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: [
        "Process01", "Process02", "Process03", "Process04",
        "Process05", "Process06", "Process07", "Process08", "Process09"
      ],
      datasets: [
        {
          label: "Start",
          data: [1, 2, 3, 2, 1, 5, 6, 3, 10], // starting point
          backgroundColor: "rgba(0,0,0,0)", // transparent start filler
          borderSkipped: false,
        },
        {
          label: "Duration",
          data: [2, 1, 2, 4, 3, 2, 2, 3, 1], // duration for each
          backgroundColor: "#00bcd4", // actual bar color
          borderSkipped: false,
        }
      ]
    },
    options: {
      indexAxis: 'y', // Horizontal bars
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: "Project Timeline Chart"
        },
        legend: {
          display: false
        },
        tooltip: {
          enabled: false
        }
      },
      scales: {
        x: {
          stacked: true,
          ticks: {
            stepSize: 1,
            callback: (value) => {
              const months = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
              return months[value] || "";
            }
          },
          max: 13 // 12 months + 1
        },
        y: {
          stacked: true
        }
      }
    }
  });
}
