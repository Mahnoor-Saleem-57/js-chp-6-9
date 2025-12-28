var subOne = prompt("First subject Name");
var subTwo = prompt("Second subject Name");
var subThree = prompt("Third subject Name");
var totalMarks = 100;
var obtMarks = prompt(subOne + " Obt Marks: ");
var obtMarks = prompt(subTwo + " Obt Marks: ");
var obtMarks = prompt(subThree + " Obt Marks: ");
var perOne = (subOne /totalMarks)* 100;
var perTwo = subTwo * 100 / totalMarks;
var perThree = subThree * 100 / totalMarks;
var grandTotal = totalMarks * 3;
var totalObtMarks = subOne+subTwo+subThree;

document.write("Subject Name     Total Marks       Obt Marks         Per"+"<br>" + subOne + totalMarks + obtMarks +perOne + "<br>")



