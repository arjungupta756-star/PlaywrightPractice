

class Person
{

    age=24;
    get location()
    {
        return "India"
    }

    constructor(firstName, lastName)
    {
        this.firstName = firstName;
        this.lastName=lastName;
    }

   fullName()
   {
    return this.firstName + this.lastName;
   }
}

module.exports = {Person}