fetch("/api/global")
.then(res=>res.json())
.then(data=>{

document.getElementById("cases").innerHTML=data.cases;

document.getElementById("recovered").innerHTML=data.recovered;

document.getElementById("deaths").innerHTML=data.deaths;

});

fetch("/api/countries")
.then(res=>res.json())
.then(data=>{

let tbody=document.querySelector("tbody");

data.forEach(country=>{

tbody.innerHTML+=`

<tr>

<td>${country.country}</td>

<td>${country.cases}</td>

<td>${country.recovered}</td>

<td>${country.deaths}</td>

</tr>

`;

});

});
//search filter
document.getElementById("search")
.addEventListener("keyup",function(){

let value=this.value.toLowerCase();

let rows=document.querySelectorAll("tbody tr");

rows.forEach(row=>{

row.style.display=row.innerText.toLowerCase().includes(value)
?"":"none";

});

});
//line chart
fetch("/api/history")
.then(res=>res.json())
.then(data=>{

const ctx=document.getElementById("chart");

new Chart(ctx,{

type:"line",

data:{

labels:Object.keys(data.cases),

datasets:[{

label:"Cases",

data:Object.values(data.cases)

}]

}

});

});
//error handling 
fetch("/api/global")
.then(response=>{

if(!response.ok){
throw new Error("API Error");
}

return response.json();

})
.then(data=>{

console.log(data);

})
.catch(error=>{

alert("Unable to fetch data.");

});