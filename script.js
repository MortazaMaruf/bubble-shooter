          //gobal Variable starts
var bubble = "";
var timer = 60;
var getHit = 0;
var score = 0;

              //gobal Variable end
         //Make Bubble function starts
function makeBubble(){
    for (var i = 1; i <= 204; i++) {
        const bubbleNumber = Math.floor(Math.random()*10);
        bubble += `<div class="bubble">${bubbleNumber}</div>`
    }
    document.querySelector("#panelBottom").innerHTML = bubble;
}

           //Make bubble function end

           //Timer function Starts
function runTimer (){
    var endTimer = setInterval(function(){
        if(timer > 0 ){
            timer--;

        }
        else{
            clearInterval(endTimer);
            document.querySelector("#panelBottom").innerHTML = `<h1 id="over">Game Over</h1><h1>Scores: ${score}</h1>`;
            

        }
        document.querySelector("#timer").textContent = timer;
    },1000)
}

     //Timer function  end 

                //   Hit function  starts
function getNewHit(){
    getHit = Math.floor(Math.random()*10);
    document.querySelector("#hit").textContent =getHit; 
}
            //Hit function end 

             //Score function starts 
function increaseScore(){
    score +=10;
    document.querySelector('#score').textContent = score;
} 

        //    Score funciton end

        // Clicked Number function starts
document.querySelector("#panelBottom").addEventListener('click',function(dets){
    var clickedNum = parseInt(dets.target.textContent);
    if(clickedNum === getHit){
        increaseScore();
        makeBubble();
        getNewHit();
    }
});
                //Clicked Number function end 
 

                //All Function call 
runTimer();
getNewHit();
makeBubble();