window.onload = function(){

    let score = 0;

    const sfx_pop = new Audio('audio/pop.mp3');
    const sfx_yeay = new Audio('audio/yeay-childrens.mp3');
    const sfx_fireworks = new Audio('audio/fireworkseffect.mp3');
    const sfx_reset = new Audio('audio/cronus-reset.mp3');
    const sfx_fahhh = new Audio('audio/fahhh.mp3');
    const sfx_catrap = new Audio('audio/cat-rap.mp3');
    const img = document.getElementById('cat_img');
    const resetbtn = document.getElementById("resetbtn");
    const cat_img = document.getElementById("cat_img");
    const count = document.getElementById('score');
    const body =  document.body;
    
    
    confettisikit();
    reset_button();
    popcat();

   

    //when click on cat image...
    function popcat(){
        img.addEventListener('mousedown', function(){
            increaseScore();
            img.src = 'img/cat2.png';
            sfx_pop.play();
        })
        img.addEventListener('mouseup', function(){
            img.src = 'img/cat1.png';
        })
    }

    //when click on reset button...
    function reset_button(){
            resetbtn.addEventListener("click", function() {
                score = 0;
                count.innerHTML = score;
                sfx_fahhh.play();
                catpaw();
                purpleConfetti();
        });
    }

    function increaseScore(){        
        while (score < 20) {
            score++;
            count.innerHTML = score;        

                if (score == 20) {
                    
                    fireworksConfetti();                                        
                    setTimeout(resetpopcat, 13000); //selepas 13 saat barulah fire resetpopcat  
                                        
                    //play sound effects
                    sfx_yeay.play();
                    sfx_fireworks.play();
                    sfx_catrap.play();
                    sfx_catrap.volume = (0.8);
                    sfx_reset.play();
                    
                    //add classes to make body shake, and rotate cat 360deg
                    body.classList.add("shake");
                    cat_img.classList.add("rotate");

                    //reset score to 0, remove class shake dan rotate
                    function resetpopcat(){  
                            score = 0;
                            count.innerHTML = score;                                         
                            body.classList.remove('shake');                        
                            cat_img.classList.remove('rotate');            
                    }
                }

               
            return;
        }

    }



    // cat paw effect 
    function catpaw(){
            // Create a new div element
            const paw = document.createElement('div');
            paw.classList.add('paw-print');

            // Position the element at the click coordinates
            paw.style.left = `${event.clientX}px`;
            paw.style.top = `${event.clientY}px`;
            
            // Append the element to the body
            document.body.appendChild(paw);

            // Remove the element after the animation finishes
            // The duration must match the CSS animation-duration (0.5s)
            paw.addEventListener('animationend', () => {
                paw.remove();
            });
    }


    //small ammount of confetti appear when click on cat img
    function confettisikit(){
        document.getElementById("cat_img").addEventListener("click", () => {
            confetti({
                particleCount: 3,
                spread: 70,
                origin: { y: 0.6 }
            });
        });
    }     


    function fireworksConfetti() {
        var duration = 15 * 1000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        var interval = setInterval(function() {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 500 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);                          
    }    


    function purpleConfetti(){
        var scalar = 2;
        var unicorn = confetti.shapeFromText({ text: '🦄', scalar });

        var defaults = {
            spread: 360,
            ticks: 60,
            gravity: 0,
            decay: 0.96,
            startVelocity: 20,
            shapes: [unicorn],
            scalar
        };
    
        function shoot() {
            confetti({
                ...defaults,
                particleCount: 30
            });

            confetti({
                ...defaults,
                particleCount: 5,
                flat: true
            });

            confetti({
                ...defaults,
                particleCount: 15,
                scalar: scalar / 2,
                shapes: ['circle']
            });
            }

            setTimeout(shoot, 0);
            setTimeout(shoot, 100);
            setTimeout(shoot, 200);
    }


}