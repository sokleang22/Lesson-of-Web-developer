let person = {
    firstname: "John",
    lastname: "Doe",
    greeting: function(){
        console.log("Hello!!")
    },
    getFullname: function(){
        return this.firstname + " " + this.lastname
    }
}

console.log(person.getFullname())