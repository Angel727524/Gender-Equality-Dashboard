Papa.parse("data/education.csv", {

    download: true,
    header: true,
    delimiter: ";",

    complete: function(results){

        const tbody =
        document.getElementById("educationTableBody");

        results.data.forEach(row => {

            if(!row.prov_name) return;

            const gap =
            (
                parseFloat(row.boys_edu)
                -
                parseFloat(row.girls_edu)
            ).toFixed(1);

            tbody.innerHTML += `
            <tr>
                <td>${row.prov_name}</td>
                <td>${row.year}</td>
                <td>${row.boys_edu}%</td>
                <td>${row.girls_edu}%</td>
                <td>${gap}%</td>
            </tr>
            `;
        });

    }

});