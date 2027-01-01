let id = (id) => document.getElementById(id);

let kurl = id("kural");
let porul = id("porul");
let no = id("no");
let ln1 = id("ln1");
let ln2 = id("ln2");
let inp = id("inp");

let tk = function (num) {
    num=Number(num);
    
    if(num<1 || num>1330 || !num){
        alert("1 முதல் 1330 வரை உள்ள எண்ணை  உள்ளிடவும்");
        no.innerText="";
        return;
    }
    let kural = fetch(`https://getthirukkural.appspot.com/api/3.0/kural/${num}?appid=d31v7un79zvct&format=json`);

    kural.then(function (a) {
        return a.json();
    }).then(function (obj) {
        console.log(obj);
        no.innerText = obj.number;
        ln1.innerText = obj.line1;
        ln2.innerText = obj.line2;
        porul.innerText =obj.urai3;
        inp.value="";
    }).catch((err) => {
        console.log(err)
    })
};
tk(1)

