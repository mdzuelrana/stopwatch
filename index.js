const cnk=document.getElementById("cn");
const startk=document.getElementById("start");
const stopk=document.getElementById("stop");
const resetk=document.getElementById("reset");
let startt=0;
let elapsedt=0;
let timerinterval;
function starttm(){
    startt=Date.now()-elapsedt;
    timerinterval=setInterval(()=>{
        elapsedt=Date.now()-startt;
        cnk.textContent=calc(elapsedt);
    });
    startk.disabled=true;
    stopk.disabled=false;
}
function calc(elapsedt){
    const mil=Math.floor((elapsedt%1000)/10);
    const sec=Math.floor((elapsedt%(1000*60))/(1000));
    const mint=Math.floor((elapsedt%(1000*60*60))/(1000*60));
    const h=Math.floor((elapsedt/(1000*60*60)));
    return (
        (h ? (h>9 ? h:"0"+h):"00")+
        ":"+
        (mint ?(mint>9? mint:"0"+mint):"00")+":"+
        (sec? (sec>9 ? sec:"0"+sec):"00")+":"+
        (mil>9 ? mil:"0"+mil)
    );

}
function stoptm(){
    clearInterval(timerinterval);
    startk.disabled=false;
    stopk.disabled=true;

}
function resettm(){
    clearInterval(timerinterval);
    elapsedt=0;
    cnk.textContent="00:00:00";
    startk.disabled==false;
    stopk.disabled=true;
}
startk.addEventListener("click",starttm);
stopk.addEventListener("click",stoptm);
resetk.addEventListener("click",resettm);