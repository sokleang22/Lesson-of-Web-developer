let fruits = ["Apple", "Banana", "Cherry"]

fruits.forEach(function(item, idex, array){
    console.log(item, idex, array)
})

let students = [
    { name : "koder", age : 20},
    { name : "coder", age : 22},
    { name : "coder", age : 24}
]

students.forEach(function(student, index, array){
    console.log(student, index, array)
})