//3 array functions

let marks = [100,25,34,12,7]

let sum =  marks.reduce((sum,mark)=>sum + mark, 0)

console.log(sum);

let marks1 = marks.filter(mark=>mark%2==0)
console.log(marks1);

let marks2 = marks.map(mark=>mark*2)
console.log(marks2);

//chaining

let finalsum = marks.filter(mark=>mark%2==0).map(mark=>mark*5).reduce((mark,sum)=> mark+ sum,0)
console.log(finalsum);


// split function

let name = 'Arjun Gupta';
let split1 = name.split(' ');
console.log(split1[1]);

// slice

let name1 = "Meenakshi Meenakshi"
let modName = name1.slice(4,7);
console.log(modName)

//indexOf

console.log(name1.indexOf("kshi"));
console.log(name1.indexOf("kshi",6));

let arr1 = [12,15,12,16,19]

arr1.unshift(11);
arr1.push(25);
arr1.pop();
arr1[3] = 121;
console.log(arr1);


let a1 = 23.23;
let b1;
let c1= null;
let d1 = true;
let e1 = -22;
let f1= 'abc';

console.log(typeof(a1))
console.log(typeof(b1))
console.log(typeof(c1))
console.log(typeof(d1))
console.log(typeof(e1))
console.log(typeof(f1))


var a2=5
var a2= "arjun"
a2= "meenu"

console.log(a2)


let a3=5
//let a2= "arjun"
a3= "meenu ji"

console.log(a3)

let i1=0;
while(i1<3)
{
    console.log(i1);
    i1++;
};

let ArrNew = Array(6);

ArrNew[0] = "Arjun";
console.log(ArrNew);
ArrNew[1] = "Arjun";
ArrNew[2] = "Arjun";
ArrNew[3] = "Arjun";
ArrNew[4] = "Arjun";
ArrNew[5] = "Arjun";
console.log(ArrNew);

let ArrNew1 = new Array(1,2,3);
console.log(ArrNew1);

console.log(ArrNew1.length)
console.log(ArrNew.indexOf('Arjun',3))


let ArrayNum = [12,-3,15,9,1]
let sortArray = ArrayNum.sort((a,b)=>a-b)
console.log(sortArray)

let ArrayString = ["Arjun","meenu","pakhu","hari"]
console.log(ArrayString.sort());
console.log(ArrayString.reverse());



function add(a,b)
{
    return a+b;
}

console.log(add(12,13));


let sum1 = function(a,b)
{
    return a+b;
}


console.log(sum1(2,5));

let sum2 = (a,b)=>a+b;
console.log(sum2(1,1));


var a11=5;
{
     var a11= 71;
}
console.log(a11);


let Person = {
    firstName: 'Arjun',
    lastName : 'Gupta'
}

Person.age=24;

console.log(Person.firstName);
console.log(Person.age);
console.log(Person['lastName'])

console.log('age' in Person)

for(let key in Person)
{
    console.log(key, Person[key])
}


delete Person.age
console.log('age' in Person)