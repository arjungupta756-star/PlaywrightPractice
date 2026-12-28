
const {Person} = require('./Person.js')

class Student extends Person
{
    location = 'pak';

    constructor(firstName, lastName, third)
    {

        super(firstName, lastName);
        this.third=third;
    }
}

module.exports={Student}