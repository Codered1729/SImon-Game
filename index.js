
var level =1;
let started = false;
const max = 4;
var un = [];
var nums = [];
const COLOR = Object.freeze({
  red: 0,
  yellow: 1,
  green: 2,
  blue: 3
});

const COLORS = Object.freeze({
  0: "red",
  1: "yellow",
  2: "green",
  3: "blue"
});

$(document).keydown(function(){
    if(!started){
        started = true;
        $("body").removeClass("game-over");
        $("body").addClass("start");
        start();
    }
});

function flash(color){
    new Audio(`sounds/${color}.mp3`).play();  

    let button = $(`#${color}`);  

    button.addClass("pressed");

    setTimeout(function(){
        button.removeClass("pressed");    
    }, 200);
}

function nextstep(){
    let x = Math.floor(Math.random() * max);
    nums.push(x);
    flash(COLORS[x]);

}

function game(){

    $("#level-title").text(`level : ${level}`);

    var n = un.length;
    var m = nums.length;

    if(un[n-1] !== nums[n-1]){
        un = [];
        $("body").removeClass("start");
        $("body").addClass("game-over");
         $("#level-title").text("Game Over, Press Any Key to Restart");
        nums = [];
        level = 1;
        started = false;
        return;
    }
    if(n === m ){
        setTimeout(() => {
            nextlevel();
        }, 500);
    }

    
}

function nextlevel(){
    level++;
    un = [];
     $("#level-title").text(`Level ${level}`);
    nextstep();
}

function sequence(){
    nums.forEach((num,index)=>{
        setTimeout(()=>{
            flash(COLORS[num]);
        },index*500);
    } )
}

function start(){
    nums = [];
    un = [];
    level = 1;
    $("#level-title").text(`Level ${level}`);
    nextstep();
}



$(".btn").click(function(){
    let color = this.id;

    flash(color);
    un.push(COLOR[color]);

    game();
});



