let y = 50
let points = 100 
start = true
let playermove = true
let couldbe = null
let map = []
let action = null
let ly = []
let lz = []
for (let j = 0; j <= 2; j++) {
    let x = 70;
    for (let i = 0; i <= 2; i++) {
        const sector = document.createElement("button");
        sector.classList.add("empty")
        sector.style.left = x + "px"
        sector.style.top = y + "px"
        map.push(sector)
        game.appendChild(sector)

    x += 230
        
    }
    y += 230
}

const info = document.getElementById("score")
info.classList.add("score")
game.appendChild(info)



let board = 
    [null, null, null,
    null, null, null,
    null, null, null]

player = true

function win(p) {
    const wins = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [6,4,2]
    ]

    for (line of wins) {
        const [a, b, c] = line
        if (p[a] === p[b] && p[a] === p[c] && p[a] !== null && p[b] !== null && p[c] !== null) {
            let winning = {won: p[a], where: line}
            return winning
        } 
        
    }
    if (!p.includes(null)) {
        return "draw"
    }

}

function AI(board, player) {
    
    let status = win(board)
    let moves = []
    
    if (typeof status === 'object' && status !== null) {
      if (status.won == true) {return 10} 
      else if (status.won == false) {return -10}
      else if (status.won == "draw") {return 0}
    }
    for (let i = 0; i < board.length; i++) {
        if (board[i] === null) {
            
            board[i] = player
            let result = AI(board, !player)

            let score = (typeof result === 'object') ? result.score : result

            moves.push({score: score, move: i})
            board[i] = null
        }
    }

    let bestscore = player ? -Infinity : Infinity
    let Bestmove = -1

    if (player) {
        for (let m of moves) {
            if (m.score > bestscore) {
                bestscore = m.score
                Bestmove = m
            }
        }
    }   
    else {
        for (let m of moves) {
            if (m.score < bestscore) {
                bestscore = m.score
                Bestmove = m
            }
        }
    }

    
    return Bestmove
}
btns = document.querySelectorAll(".empty")
if (Math.random() > 0.5) {
    let ai = AI(board, player)
    board[ai.move] = true
    btns[ai.move].classList.add("x")
    btns[ai.move].classList.remove("empty")
    
}

const lin = document.getElementById("line");
game.appendChild(lin)

function wincheck() {
    let output = win(board)
    if (output !== undefined) {
        console.log("ok")
        info.classList.add("score_bad")
        if (output.won == true) {
        info.textContent = "You lost"
        let firsti = output.where[0]
        let secondi = output.where[2]


         const rect1 = btns[firsti].getBoundingClientRect();
         const rect2 = btns[secondi].getBoundingClientRect();

         const gameRect = game.getBoundingClientRect(); 
         const x1 = rect1.left + rect1.width / 2 - gameRect.left;
         const y1 = rect1.top + rect1.height / 2 - gameRect.top;
         const x2 = rect2.left + rect2.width / 2 - gameRect.left;
         const y2 = rect2.top + rect2.height / 2 - gameRect.top;

         const len = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));


         const angleDeg = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);

         
         

         
         lin.style.width = len + "px";
         lin.style.left = x1 + "px"; 
         lin.style.top = y1 + "px";
         lin.style.opacity = 1
         lin.style.transform = `rotate(${angleDeg}deg)`;
         lin.style.transformOrigin = "0 50%"; 
         
        } else {
            info.textContent = "Draw"
        }
    }

}
function Click(id) {
        btns[id].classList.add("circle")
        btns[id].classList.remove("empty")
        console.log("click!")
        map[id] = "Current"
        board[id] = false
        

        

        let ai = AI(board, player)

        

        board[ai.move] = true
        wincheck()
        btns[ai.move].classList.add("x")
        btns[ai.move].classList.remove("empty")
        
        
        

}

for (let i = 0; i < 9; i++) {
    btns[i].addEventListener("click", () => Click(i), {once: true})
}










    































// function AI() {
//     if (start) {
//        current = Math.round(5)//Math.random() * 8)
//        map[current].classList.remove("empty")
//        map[current].classList.add("x")
//        start = false
//        playermove = false
        
//     }

//     if (playermove) {
//         console.log(current)
//         if (couldbe) {
//             if (!couldbe.classList.contains("circle")) {
//                 couldbe.classList.remove("empty")
//                 couldbe.classList.add("x")
//             } else {
//                 action = Math.random
                
//                 offset = action > 0.5 ? 1 : -1;
//                 finalIndex = transfrom(finalIndex) += offset

//                 if 
                
//             }
//         }
//         if (current === 1 || current === 3 || current === 5 || current === 7) {
//            action = Math.random();
//            // 1. Спочатку рахуємо базовий індекс через функцію
//             let baseIndex = transform(current); 
    
//              // 2. Додаємо або віднімаємо одиницю
//              let offset = action > 0.5 ? 1 : -1;
//              let finalIndex = baseIndex + offset;

//              // 3. Тепер використовуємо finalIndex для перевірки та дій
//              if (ly[finalIndex] && !ly[finalIndex].classList.contains("circle")) {
//              ly[finalIndex].classList.remove("empty");
//              ly[finalIndex].classList.add("x");
//              couldbe = ly[finalIndex];
//              playermove = false;
             
//     }
// }

//     }}

// setInterval(() => {
//     AI()
// }, 20);


// console.log(transform(6))
// nums = [0,1,2,3,4,5,6,7,8]

// for (let i = 0; i <= 2; i++) {
//     for (let j = 0; j <= 2; j++) {
        
//         ly.push(map[i + (3 * j)])
//     }


// }
//     // if (playermove) {
//     // playermove = false
//     // current = Math.round(Math.random() * 8)
//     // if (save[current] !== "Current") {
//     //     save[current].classList.remove("empty")
//     //     save[current].classList.add("x")
//     // } else {current = Math.round(Math.random() * 8)}}}


// function move_x() {

// }

// function move_y() {
    
// }



// function transform(u) {
//     if (u === 0) {
//         return 0
//     }
//     if (u === 1) {
//         return 3
//     }
//     if (u === 2) {
//         return 6
//     }
//     if (u === 3) {
//         return 1
//     }
//     if (u === 4) {
//         return 4
//     }
//     if (u === 5) {
//         return 7
//     }
//     if (u === 6) {
//         return 2
//     }
//     if (u === 7) {
//         return 5
//     }
//     if (u === 8) {
//         return 8
//     }
// }


// function randabs(input) {
//     if (Math.random() > 0.5) {
//         return Math.abs(input)
//     }
// }