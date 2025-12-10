const prenoms=["ali","sara","mohamed","yassine"];

function capitalize(str){
   
    return str[0].toUpperCase()+ str.slice(1);
    
}
const res=function(prenoms){
    return prenoms.map(n=>capitalize(n));
}

console.log(res(prenoms));