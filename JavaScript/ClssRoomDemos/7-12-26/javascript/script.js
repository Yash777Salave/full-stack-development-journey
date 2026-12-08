const addColor=()=>{
    let ucolor=document.getElementById("select").value;
    console.log(ucolor);
    document.getElementById("bdy").style.backgroundColor=ucolor;
};

const changeBG=(div)=>{
    // console.log(div);
    div.style.backgroundColor="red";
}


const getName=()=>{
    let name=document.getElementById("uname").value;
    console.log(name);
    document.getElementById("name-holder").innerText=name;
};
const addFont=(element)=>{
    let fontName=element.value;
    console.log(fontName);
    document.getElementById("name-holder").style.fontFamily=fontName;
};

const fetchColor=(x)=>{
    console.log(x.innerText);
    if(x.innerText=="blue" || x.innerText=="purple"){
        document.getElementById("name-holder").style.color="white";
    }else{
        document.getElementById("name-holder").style.color="#000";
    }
    document.getElementById("name-holder").style.background=x.innerText;
};


const addBg=(input)=>{
    input.style.backgroundColor="orangered";
};

const removeBg=(input)=>{
    input.style.background="yellow";
};
const toggleBg=(ip)=>{
    ip.style.background="purple";
};