const validate=()=>{
    event.preventDefault();
    console.log("Hello");

    if(document.getElementById("username").value.length>=3 && document.getElementById("pass").value!=""){
    document.getElementById("username").style.borderColor="green";
    document.getElementById("pass").style.borderColor="green";
        document.getElementById("myform").submit();
    }else{

        document.getElementById("username").style.borderColor="red";
        document.getElementById("pass").style.borderColor="red";

    }

};

// ds

// array, object

// var arr=["akdsfjd",23423,true]
var arr=[20,30,40,50,60];
// 0,1,2,3,4

console.log(arr[1]);
console.log(arr[5]);

// name,streee,address,gender,age,phone,landmark,city,state,country,card details,pin code,email,cod
var data=["omakr","main street","adfhadfasdf","male",34,"984568745","dsf","pune","MH","IND",3984567546,410507,"omkarp@gmail.com",false]



// for(let i=0;i<data.length;i++){
//     console.log(data[i])
// }


var dataobj={
    "username":"omkar",
    "street":"main street",
    "address":"ajsdhfjasgdftwyr749843 ",
    "gender":"male",
    "age":34,
    "phno":98724534534,
    "landmark":"dsf",
    "city":"pune",
    "state":"MH",
    "country":"IND",
    card:934589345,
    "pin-code":422348
}
console.log(dataobj.card);



// for(let i=0;i<dataobj.length;i++){
//     console.log(dataobj[i])
// }

// destructuring

// let myarr=[30,40,50,60,70]

// let [a,b,c,d,e]=myarr;

// console.log(a,b);

let {username}=dataobj;
console.log(username)