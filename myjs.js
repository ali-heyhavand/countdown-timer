const startbtn = document.querySelector('.start');
const stopbtn = document.querySelector('.stop');
const resetbtn = document.querySelector('.reset');
const p = document.querySelector('p');
const input = document.querySelector('input');
let hour;
let minuet;
let second;
let totalSecond;
let control;

//convert time to hour and minuet and second
function convertTime (seconds) {
    hour = Math.floor(seconds / 3600);
    minuet = Math.floor((seconds % 3600) / 60);
    second = seconds % 60;
}


//display time
function displayTime() {
    convertTime(totalSecond)

    let h = hour < 10 ? `0${hour}` : hour;
    let m = minuet < 10 ? `0${minuet}` : minuet;
    let s = second < 10 ? `0${second}` : second;
    
    p.innerHTML = `${h} : ${m} : ${s}`;
}


startbtn.addEventListener('click' , () => {
    if(control)return;
    totalSecond = input.value * 60;
    displayTime();
    control = setInterval(() => {
        totalSecond--;
        if(totalSecond >= 0) {
            displayTime()
        }else {
            clearInterval(control);
        }
    } , 1000)
})


stopbtn.addEventListener('click' , () => {
    clearInterval(control);
})

resetbtn.addEventListener('click' , () => {
    clearInterval(control);
    control = null;
    input.value = '';
    p.innerHTML = '00 : 00 : 00'
})