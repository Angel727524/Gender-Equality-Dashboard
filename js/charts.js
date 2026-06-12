let educationData = [];
let workData = [];
let marriageData = [];

let educationChart;
let employmentChart;
let marriageChart;
let pieChart;

// Load Education Data
Papa.parse("data/education.csv", {
    download: true,
    header: true,
    delimiter: ";",
    complete: function (results) {
        educationData = results.data;
        loadWorkData();
    }
});

// Load Work Data
function loadWorkData() {
    Papa.parse("data/work.csv", {
        download: true,
        header: true,
        delimiter: ";",
        complete: function (results) {
            workData = results.data;
            loadMarriageData();
        }
    });
}

// Load Marriage Data
function loadMarriageData() {
    Papa.parse("data/child_marriage.csv", {
        download: true,
        header: true,
        delimiter: ";",
        complete: function (results) {
            marriageData = results.data;
            updateDashboard("Koshi");
        }
    });
}

// Province Filter
document.addEventListener("change", function (e) {
    if (e.target.id === "provinceFilter") {
        updateDashboard(e.target.value);
    }
});

// Update Dashboard
function updateDashboard(province) {
    createEducationChart(province);
    createEmploymentChart(province);
    createMarriageChart(province);
    createPieChart(province);
    updateKPIs(province);
}

// KPI Cards
function updateKPIs(province) {

    const education =
        educationData.filter(d => d.prov_name === province);

    const work =
        workData.filter(d => d.prov_name === province);

    if (education.length === 0 || work.length === 0) return;

    const latestEducation =
        education[education.length - 1];

    const latestWork =
        work[work.length - 1];

    document.getElementById("femaleRate").innerHTML =
        latestEducation.girls_edu + "%";

    document.getElementById("employmentRate").innerHTML =
        latestWork.women_work + "%";
}

// Education Chart
function createEducationChart(province) {

    const filtered =
        educationData.filter(d => d.prov_name === province);

    if (educationChart) {
        educationChart.destroy();
    }

    educationChart = new Chart(
        document.getElementById("educationChart"),
        {
            type: "line",
            data: {
                labels: filtered.map(d => d.year),
                datasets: [
                    {
                        label: "Boys Education",
                        data: filtered.map(d => d.boys_edu),
                        borderWidth: 3,
                        tension: 0.4
                    },
                    {
                        label: "Girls Education",
                        data: filtered.map(d => d.girls_edu),
                        borderWidth: 3,
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        }
    );
}

// Employment Chart
function createEmploymentChart(province) {

    const filtered =
        workData.filter(d => d.prov_name === province);

    if (employmentChart) {
        employmentChart.destroy();
    }

    employmentChart = new Chart(
        document.getElementById("employmentChart"),
        {
            type: "bar",
            data: {
                labels: filtered.map(d => d.year),
                datasets: [
                    {
                        label: "Men Employment",
                        data: filtered.map(d => d.men_work)
                    },
                    {
                        label: "Women Employment",
                        data: filtered.map(d => d.women_work)
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        }
    );
}

// Marriage Chart
function createMarriageChart(province) {

    const filtered =
        marriageData.filter(d => d.prov_name === province);

    if (marriageChart) {
        marriageChart.destroy();
    }

    marriageChart = new Chart(
        document.getElementById("marriageChart"),
        {
            type: "line",
            data: {
                labels: filtered.map(d => d.year),
                datasets: [
                    {
                        label: "Girls Marriage Rate",
                        data: filtered.map(d => d.girls_rate),
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: "Boys Marriage Rate",
                        data: filtered.map(d => d.boys_rate),
                        tension: 0.4,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        }
    );
}

// Pie Chart
function createPieChart(province) {

    const filtered =
        educationData.filter(d => d.prov_name === province);

    if (filtered.length === 0) return;

    const latest =
        filtered[filtered.length - 1];

    if (pieChart) {
        pieChart.destroy();
    }

    pieChart = new Chart(
        document.getElementById("genderPieChart"),
        {
            type: "pie",
            data: {
                labels: [
                    "Boys Education",
                    "Girls Education"
                ],
                datasets: [
                    {
                        data: [
                            latest.boys_edu,
                            latest.girls_edu
                        ]
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        }
    );
}