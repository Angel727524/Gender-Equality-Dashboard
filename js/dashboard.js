let educationChart;
let employmentChart;
let marriageChart;

function loadDashboard() {

    Papa.parse("data/education.csv", {
        download: true,
        header: true,
        delimiter: ";",

        complete: function(results) {

            const data = results.data.filter(d => d.year);

            createEducationChart(data);
        }
    });

    Papa.parse("data/work.csv", {
        download: true,
        header: true,
        delimiter: ";",

        complete: function(results) {

            const data = results.data.filter(d => d.year);

            createEmploymentChart(data);
        }
    });

    Papa.parse("data/child_marriage.csv", {
        download: true,
        header: true,
        delimiter: ";",

        complete: function(results) {

            const data = results.data.filter(d => d.year);

            createMarriageChart(data);
        }
    });
}

function createEducationChart(data){

    if(educationChart){
        educationChart.destroy();
    }

    educationChart = new Chart(
        document.getElementById("educationChart"),
        {
            type:"line",

            data:{
                labels:data.map(d=>d.year),

                datasets:[
                {
                    label:"Boys",
                    data:data.map(d=>d.boys_edu)
                },
                {
                    label:"Girls",
                    data:data.map(d=>d.girls_edu)
                }]
            }
        }
    );
}

function createEmploymentChart(data){

    if(employmentChart){
        employmentChart.destroy();
    }

    employmentChart = new Chart(
        document.getElementById("employmentChart"),
        {
            type:"bar",

            data:{
                labels:data.map(d=>d.year),

                datasets:[
                {
                    label:"Men",
                    data:data.map(d=>d.men_work)
                },
                {
                    label:"Women",
                    data:data.map(d=>d.women_work)
                }]
            }
        }
    );
}

function createMarriageChart(data){

    if(marriageChart){
        marriageChart.destroy();
    }

    marriageChart = new Chart(
        document.getElementById("marriageChart"),
        {
            type:"line",

            data:{
                labels:data.map(d=>d.year),

                datasets:[
                {
                    label:"Boys",
                    data:data.map(d=>d.boys_rate)
                },
                {
                    label:"Girls",
                    data:data.map(d=>d.girls_rate)
                }]
            }
        }
    );
}

loadDashboard();