const start_btn = document.querySelector(".start_btn button");
const info_box = document.querySelector(".info_box");
const exit_btn = info_box.querySelector(".buttons .quit");
const continue_btn = info_box.querySelector(".buttons .restart");
const quiz_box = document.querySelector(".quiz_box");
const result_box = document.querySelector(".result_box");
const option_list = document.querySelector(".option_list");
const time_line = document.querySelector("header .time_line");
const timeText = document.querySelector(".timer .time_text");
const timeCount = document.querySelector(".timer .timer_min");
const restart_quiz = result_box.querySelector(".buttons .restart");
const quit_quiz = result_box.querySelector(".buttons .quit");
const next_btn = document.querySelector("footer .next_btn");
const show_result = document.querySelector("footer .show_result");
const bottom_ques_counter = document.querySelector("footer .total_que");


start_btn.onclick = ()=>{
    info_box.classList.add("activeInfo"); 
}

exit_btn.onclick = ()=>{
    info_box.classList.remove("activeInfo"); 
}


continue_btn.onclick = ()=>{
    info_box.classList.remove("activeInfo");    
    quiz_box.classList.add("activeQuiz");       
    showQuestion(0);                            
    queCounter(1);                              
    startTimer(60);                             
    startTimerLine(0);                         
}

let timeValue =  60;
let que_count = 0;
let que_numb = 1;
let userScore = 0;
let counter;
let counterLine;
let widthValue = 0;

// if restartQuiz button clicked
restart_quiz.onclick = ()=>{
    quiz_box.classList.add("activeQuiz");           
    result_box.classList.remove("activeResult");    
    timeValue = 60; 
    que_count = 0;
    que_numb = 1;
    userScore = 0;
    widthValue = 0;
    showQuetions(que_count);                
    queCounter(question_number);                   
    clearInterval(counter);                 
    clearInterval(counterLine);             
    startTimer(timeValue);                  
    startTimerLine(widthValue);             
    next_btn.classList.remove("show");      
}

// if quitQuiz button clicked
quit_quiz.onclick = ()=>{
    window.location.reload(); 
}

// if Next Que button clicked
next_btn.onclick = ()=>
{
    if(que_count < question_list.length - 1){  
        que_count++;                      
        que_numb++;                         
        showQuetions(que_count);            
        queCounter(que_numb);               
        clearInterval(counter);         
        clearInterval(counterLine);         
        startTimer(timeValue);              
        startTimerLine(widthValue);         
        next_btn.classList.remove("show"); 
        show_result.classList.remove("show");
}
else{
    showResult();
}}

show_result.onclick = () =>
{
    if(que_count === question_list.length - 1)
    {
        show_result.classList.add("show");
        result_box.classList.add("activeResult");
        showResult();
    }
}
 // .then(data => {
     //displayQuiz(data.Quiz);

function showQuetions(index){
    const que_text = document.querySelector(".que_text");

    function startExam() {
   
        fetch('/exam/660e4d23b75ea8e9d1e3b998', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            //body: JSON.stringify({ userId, quizId })
        })
        .then(response => response.json())
        .then(Quiz => {                        
            if (Quiz.message === "Quiz opened Successfully") {
                displayQuiz(Quiz);        
            }
             else {
                console.error('Error starting quiz:', message);     
            }
        })
        .catch(error => console.error('Error starting quiz:', error));
    }
    startExam();
//data.message
    let que_tag = '<span>'+ question_list[index].question_number + ". " + question_list[index].question +'</span>';

    let option_tag = 
     '<div class="option"><span>'+ question_list[index].options[0] +'</span></div>' +
     '<div class="option"><span>'+ question_list[index].options[1] +'</span></div>'  +
     '<div class="option"><span>'+ question_list[index].options[2] +'</span></div>'  +
     '<div class="option"><span>'+ question_list[index].options[3] +'</span></div>';

    que_text.innerHTML = que_tag; 
    option_list.innerHTML = option_tag; 

    function submitExam() 
{
    const formData = {
        userId,
        quizId,
        attempted_question
    };

    // Send data to the backend API
    fetch('/exam', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        
        if (data.message === "Quiz submitted Successfully") {
            showResult(data.Total, data.score, data.resultId);
        }
         else {
            console.error('Error submitting quiz:', data.message);
        }
    })
    .catch(error => console.error('Error submitting quiz:', error));
}
    
    const option = option_list.querySelectorAll(".option");

    // set onclick attribute to all available options
    for(i=0; i < option.length; i++){
        option[i].setAttribute("onclick", "optionSelected(this)");
    }
}


let tickIconTag = '<div class="icon tick"><i class="fas fa-check"></i></div>';
let crossIconTag = '<div class="icon cross"><i class="fas fa-times"></i></div>';


//if user clicked on option
function optionSelected(answer){
    clearInterval(counter);         
    clearInterval(counterLine);     
    let userAns = answer.textContent;       
    let correcAns = question_list[que_count].answer; 
    const allOptions = option_list.children.length; 
    
    if(userAns == correcAns){ 
        userScore += 1;         
        answer.classList.add("correct");        //adding green color to correct selected option
        answer.insertAdjacentHTML("beforeend", tickIconTag); 
        console.log("Correct Answer");
        console.log("Your correct answers = " + userScore);
    }
    
    else
    {
        answer.classList.add("incorrect"); 
        answer.insertAdjacentHTML("beforeend", crossIconTag); 
        console.log("Wrong Answer");

        for(i=0; i < allOptions; i++)
        {
            if(option_list.children[i].textContent == correcAns)
            {  
                option_list.children[i].setAttribute("class", "option correct"); //adding green color
                option_list.children[i].insertAdjacentHTML("beforeend", tickIconTag); //adding tick icon 
                console.log("Auto selected correct answer.");
            }
        }
    }
    for(i=0; i < allOptions; i++){
        option_list.children[i].classList.add("disabled"); //once user select an option then disabled all options
    }

if (que_count === questions.length - 1)
{
    show_result.classList.add("show");
}

else{
        next_btn.classList.add("show");
    }
}

function showResult(){
    info_box.classList.remove("activeInfo");        
    quiz_box.classList.remove("activeQuiz");        
    result_box.classList.add("activeResult");       
    const scoreText = result_box.querySelector(".score_text");

    if (userScore > 3)
    {             
        let scoreTag = '<span>Congrats! 🎉, You got <p>'+ userScore +'</p> out of <p>'+ question_list.length +'</p></span>';
        scoreText.innerHTML = scoreTag;     
    }
else if(userScore > 1)
    { 
        let scoreTag = '<span>Nice 😎, You got <p>'+ userScore +'</p> out of <p>'+ question_list.length +'</p></span>';
        scoreText.innerHTML = scoreTag;
    }
else
    { 
        let scoreTag = '<span>Sorry 😐, You got only <p>'+ userScore +'</p> out of <p>'+ question_list.length +'</p></span>';
        scoreText.innerHTML = scoreTag;
    }
}

function startTimer(time)
{
    counter = setInterval(timer, 1000);
    function timer(){
        timeCount.textContent = time;     //changing the value of timeCount with time value
        time--;             
        if(time < 9){      
            let addZero = timeCount.textContent; 
            timeCount.textContent = "0" + addZero;      //add a 0 before time value
        }
        if(time < 0)
        {       
            clearInterval(counter); 
            timeText.textContent = "Time Off"; 
            const allOptions = option_list.children.length;         //getting all option items
            let correcAns = question_list[que_count].answer;

            for(i=0; i < allOptions; i++)
            {
                if(option_list.children[i].textContent == correcAns)
                { 
                    option_list.children[i].setAttribute("class", "option correct"); //adding green color to matched option
                    option_list.children[i].insertAdjacentHTML("beforeend", tickIconTag); //adding tick icon to matched option
                    console.log("Time Off: Auto selected correct answer.");
                }
            }
            for(i=0; i < allOptions; i++){
                option_list.children[i].classList.add("disabled"); 
            }
            next_btn.classList.add("show");
        }
    }
}

function startTimerLine(time){
    counterLine = setInterval(timer, 109);
    function timer(){
        time += 1; 
        time_line.style.width = time + "px"; //increasing width of time_line with px by time value
        if(time > 549)
        { 
            clearInterval(counterLine); 
        }
    }
}

function queCounter(index)
{
    let totalQueCounTag = '<span><p>'+ index +'</p> of <p>'+ question_list.length +'</p> Questions</span>';
    bottom_ques_counter.innerHTML = totalQueCounTag;  
}

// quizapp.js

// Function to start the quiz


// Function to submit the quiz

