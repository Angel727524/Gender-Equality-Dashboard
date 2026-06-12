Papa.parse(
"data/child_marriage.csv",
{

download:true,
header:true,
delimiter:";",

complete:function(results){

const tbody =
document.getElementById(
"marriageTableBody"
);

results.data.forEach(row=>{

if(!row.prov_name) return;

const gap =
(
parseFloat(row.girls_rate)
-
parseFloat(row.boys_rate)
).toFixed(1);

tbody.innerHTML += `
<tr>
<td>${row.prov_name}</td>
<td>${row.year}</td>
<td>${row.boys_rate}%</td>
<td>${row.girls_rate}%</td>
<td>${gap}%</td>
</tr>
`;

});

}

});