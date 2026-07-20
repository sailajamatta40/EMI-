function formatNumber(input){

let value=input.value.replace(/,/g,'');


value=value.replace(/[^\d]/g,'');


if(value===""){

input.value="";

return;

}


input.value=Number(value).toLocaleString("en-IN");

}





function changeValue(id,value){


let input=document.getElementById(id);


let number=parseFloat(
input.value.replace(/,/g,'')
);



number+=value;


if(number<0)
number=0;



if(id==="loanAmount"){

input.value=number.toLocaleString("en-IN");

}

else{

input.value=number;

}


}





function calculateEMI(){


let principal=Number(

document.getElementById("loanAmount")
.value.replace(/,/g,'')

);



let rate=parseFloat(

document.getElementById("interestRate").value

);



let years=parseFloat(

document.getElementById("loanTenure").value

);



let monthlyRate=rate/12/100;


let months=years*12;




let emi=

(principal*monthlyRate*
Math.pow(1+monthlyRate,months))

/

(Math.pow(1+monthlyRate,months)-1);




let total=emi*months;


let interest=total-principal;





document.getElementById("emi").innerHTML=

"₹ "+emi.toLocaleString("en-IN",
{
minimumFractionDigits:2
});



document.getElementById("interest").innerHTML=

"₹ "+interest.toLocaleString("en-IN",
{
minimumFractionDigits:2
});



document.getElementById("total").innerHTML=

"₹ "+total.toLocaleString("en-IN",
{
minimumFractionDigits:2
});


}





function downloadReport(){


let report=`

<html>

<head>

<title>EMI Report</title>


<style>

body{

font-family:Arial;

padding:40px;

}


h1{

text-align:center;

color:#0077b6;

}


table{

width:100%;

border-collapse:collapse;

}


td{

border:1px solid #ccc;

padding:15px;

font-size:18px;

}


</style>


</head>


<body>


<h1>EMI Calculator Report</h1>


<table>


<tr>

<td>Loan Amount</td>

<td>${loanAmount.value}</td>

</tr>


<tr>

<td>Interest Rate</td>

<td>${interestRate.value}%</td>

</tr>


<tr>

<td>Tenure</td>

<td>${loanTenure.value} Years</td>

</tr>


<tr>

<td>Monthly EMI</td>

<td>${emi.innerHTML}</td>

</tr>


<tr>

<td>Total Interest</td>

<td>${interest.innerHTML}</td>

</tr>


<tr>

<td>Total Payment</td>

<td>${total.innerHTML}</td>

</tr>


</table>


<script>

window.print();

</script>


</body>

</html>

`;



let win=window.open("");

win.document.write(report);

win.document.close();


}





function toggleTheme(){


document.body.classList.toggle("dark");


let btn=document.getElementById("theme-toggle");


if(document.body.classList.contains("dark")){


btn.innerHTML="☀️";

localStorage.setItem("theme","dark");


}

else{


btn.innerHTML="🌙";

localStorage.setItem("theme","light");


}


}




window.onload=function(){


if(localStorage.getItem("theme")=="dark"){

document.body.classList.add("dark");

document.getElementById("theme-toggle").innerHTML="☀️";

}

}