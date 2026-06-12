Papa.parse("data/work.csv", {

download:true,
header:true,
delimiter:";",

complete:function(results){

const tbody =
document.getElementById(
"employmentTableBody"
);

results.data.forEach(row=>{

if(!row.prov_name) return;

const gap =
(
parseFloat(row.men_work)
-
parseFloat(row.women_work)
).toFixed(1);

tbody.innerHTML += `
<tr>
<td>${row.prov_name}</td>
<td>${row.year}</td>
<td>${row.men_work}%</td>
<td>${row.women_work}%</td>
<td>${gap}%</td>
</tr>
`;

});

}

});