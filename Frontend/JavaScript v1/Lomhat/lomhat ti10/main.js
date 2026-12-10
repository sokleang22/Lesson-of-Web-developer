let salaries = {
    Leang : 100,
    Hak : 160,
    Mony : 130,
}


let sumSalary = 0;
for(salary in salaries){
    sumSalary += salaries[salary];
}
console.log(sumSalary);