let score = JSON.parse(localStorage.getItem('score')) || {
                wins: 0,
                losses: 0,
                ties: 0
            }

            u();
            function play(playerM){
                const cm = pcm();
                let rs = '';

                if(playerM === 'Scissor'){
                    if(cm === 'rock'){
                        rs ='You lose';
                    }else if(cm === 'Paper'){
                        rs = 'You win';
                    }else if(cm === 'Scissor'){
                        rs = 'Tie';
                    }

                }
                else if(playerM === 'Paper'){
                    if(cm === 'rock'){
                        rs ='You win';
                    }else if(cm === 'Paper'){
                        rs = 'Tie';
                    }else if(cm === 'Scissor'){
                        rs = 'You lose';
                    }
                }
                else if(playerM === 'rock'){
                    if(cm === 'rock'){
                        rs ='Tie';
                    }else if(cm === 'Paper'){
                        rs = 'You lose';
                    }else if(cm === 'Scissor'){
                        rs = 'You win';
                    }
                }

                if(rs === 'You win'){
                    score.wins += 1;
                }else if(rs === 'You lose'){
                    score.losses += 1;
                }else if(rs === 'Tie'){
                    score.ties += 1;
                }
                localStorage.setItem('score', JSON.stringify(score));
                u();

                document.querySelector('.js-result').innerHTML = rs;

                document.querySelector('.js-moves').innerHTML = `You
                <img src="images/${playerM}-emoji.png" class="move-icon">
                <img src="images/${cm}-emoji.png" class="move-icon">
                Computer`;
                
            }
            function u(){
                document.querySelector('.js-score')
                .innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
            }

            function pcm(){
                
                const rn = Math.random();
                let cm = '';
                if(rn >= 0 && rn < 1/3){
                    cm = 'rock';
                }
                else if(rn >= 1/3 && rn < 2/3){
                    cm = 'Paper';
                }
                else if(rn >= 2/3 && rn < 1){
                    cm = 'Scissor';
                }
                return cm;
            }