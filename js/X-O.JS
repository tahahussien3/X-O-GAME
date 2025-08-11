let input=document.getElementById("input");
let currentPlayer="X";
let gameCalls=document.querySelectorAll("tr td");
let result=document.getElementById("result");
        let gameState=false;
        function win(){
            let squares=[];
            for(let i=0;i<gameCalls.length;i++){
                squares.push(gameCalls[i].innerHTML);
            }
            let winPatterns = [
            [0,1,2], [3,4,5], [6,7,8],
            [0,3,6], [1,4,7], [2,5,8],
            [0,4,8], [2,4,6]
        ];
            for (let pattern of winPatterns) {
        let [a, b, c] = pattern;
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            result.innerHTML = squares[a] + " You win";
            result.style.display = "flex";
            result.style.height = "200px";
            gameState = true;
            return;
        }
    }
            let fill=0;
            for (let m=0;m<squares.length;m++){
                if(squares[m] !=""){
                    fill++;
                }
            }
            if(fill===9){
                result.innerHTML="تعادل العب مرة اخري"
                result.style.display = "flex";
                result.style.height = "200px";
                gameState = true;
            }
        }
                gameCalls.forEach(function(e){
                    e.addEventListener("click",function(){
                       if (e.innerHTML ==="" && !gameState){
                        e.innerHTML=currentPlayer;
                        if (currentPlayer=="X"){
                            currentPlayer="O";
                        }
                        else {
                            currentPlayer="X";
                        }
                        setTimeout(win,100 );
                       }
                    })
            })

        input.addEventListener("click",function(){
            gameCalls.forEach(function(e){
                e.innerHTML="";
                currentPlayer="X";
                result.style.display="none";
                gameState=false;
            })
        })