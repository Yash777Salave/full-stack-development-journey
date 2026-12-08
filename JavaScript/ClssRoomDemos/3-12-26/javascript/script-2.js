
// function makeTable(){
//     document.write("<table border='2'>");
//     for(let i=1;i<=10;i++){
//         document.write("<tr>");
//         document.write("<td>"+i*2+"</td>")
//         document.write("</tr>");
//     }
//     document.write("</table>");
// }

// makeTable();
// parameterless function (default)



// function makeTable(no){
//     document.write("<table border='2'>");
//     for(let i=1;i<=10;i++){
//         document.write("<tr>");
//         document.write("<td>"+i*no+"</td>")
//         document.write("</tr>");
//     }
//     document.write("</table>");
// }
// parameterised function


// makeTable(2);
// makeTable(3);
// makeTable(4);
// makeTable(5);




function total(shirt,shoes,pant,glasses){
    return shirt+shoes+pant+glasses;
    console.log("Hello");
}

var amount=total(350,400,250,1000);


function tax(total){
    var tax=total*0.1;
    console.log("The total amount to be paid "+ (tax+total));
}


tax(amount);