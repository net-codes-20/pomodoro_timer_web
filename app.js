const bells=new Audio('./sounds.bell.wav');
const startBtn=document.querySelector('.buttonStart');
const pauseBtn=document.querySelector('.buttonPause');
const resetBtn=document.querySelector('.buttonReset');
const resumeBtn=document.querySelector('.buttonResume');
const session=document.querySelector('.minutes');


let myInterval;
let state=true;

let sessionAmount=Number.parseInt(session.textContent);
let totalSeconds=sessionAmount*60;
// once button pressed-show 
//if  is pressed-pause
const updateSeconds=()=>{

  const minutes=document.querySelector('.minutes');
  const seconds=document.querySelector('.seconds');
  
  let leftOverMins=Math.floor(totalSeconds/60);
  let leftOverSecs=totalSeconds%60;
  if(leftOverSecs<10){
    seconds.textContent='0'+leftOverSecs;

  }else{
    seconds.textContent=leftOverSecs;
  }
  minutes.textContent=`${leftOverMins}`;
  totalSeconds--;
  if(leftOverMins==0 && leftOverSecs==0){
    bells.play();
    clearInterval(myInterval);
    
  }
      
}
const appTimer=()=>{
  if(state){
    state='false';
    // start button pressed-> reset and pause 
    pauseBtn.style.display="inline-block";
    resetBtn.style.display="inline-block";
    startBtn.style.display="none";
    state=false;
    updateSeconds();
    myInterval=setInterval(updateSeconds,1000);
  }

  else{
    alert('Session has already began.');
  }



}

startBtn.addEventListener('click',appTimer);
// when pause button is pressed 
const pauseTimer=()=>{
  state='true';
  // time paused
  clearInterval(myInterval);
  // view resume button,no pause button
  pauseBtn.style.display='none';
  resumeBtn.style.display='inline-block';
}
pauseBtn.addEventListener('click',pauseTimer);
// resume button
const resumeTimer=()=>{
  resumeBtn.style.display='none';
  appTimer();

}
resumeBtn.addEventListener('click',resumeTimer);
// done
const resetTimer=()=>{
  // stop timer
  clearInterval(myInterval);
  const minutes=document.querySelector('.minutes');
  const seconds=document.querySelector('.seconds');
  state=true;
  minutes.textContent='25';
  seconds.textContent='00';
  startBtn.style.display='inline-block';
  pauseBtn.style.display='none';
  resetBtn.style.display='none';
  resumeBtn.style.display='none';
  
}
resetBtn.addEventListener('click',resetTimer);
