document.addEventListener("DOMContentLoaded", function() {
    const startBtn = document.querySelector(".start_btn button");
    const infoBox = document.querySelector(".info_box");
    const exitBtn = infoBox.querySelector(".buttons .quit");
    const continueBtn = infoBox.querySelector(".buttons .restart");
    const quizBox = document.querySelector(".quiz_box");
    const resultBox = document.querySelector(".result_box");
    const optionList = document.querySelector(".option_list");
    const time_line = document.querySelector("header .time_line");
    const timeText = document.querySelector(".timer .time_text");
    const timeCount = document.querySelector(".timer .timer_min");
    const restartQuiz = resultBox.querySelector(".buttons .restart");
    const quitQuiz = resultBox.querySelector(".buttons .quit");
    const next_btn = document.querySelector("footer .next_btn");
    const show_result = document.querySelector("footer .show_result");
    const bottom_ques_counter = document.querySelector("footer .total_que");

    let timeValue = 60;
    let queCount = 0;
    let queNumb = 1;
    let userScore = 0;
    let counter;
    let counterLine;
    let widthValue = 0;

    startBtn.onclick = () => {
        infoBox.classList.add("activeInfo"); 
    }

    exitBtn.onclick = () => {
        infoBox.classList.remove("activeInfo"); 
    }

    continueBtn.onclick = () => {
        infoBox.classList.remove("activeInfo");    
        quizBox.classList.add("activeQuiz");       
        fetchQuizAndStart(); // Fetch quiz from backend and start the quiz
    }

    next_btn.onclick = ()=>
    {
        if(queCount < question_list.length - 1){  
            queCount++;                      
            queNumb++;                         
            displayQuiz(queCount);            
            queCounter(queNumb);               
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
    if(queCount=== question_list.length - 1)
    {
        show_result.classList.add("show");
        result_box.classList.add("activeResult");
        showResult();
    }
}

    // Function to fetch quiz from backend and start the quiz
    function fetchQuizAndStart() {
        fetch('/exam/660e4d23b75ea8e9d1e3b998', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        })
        .then(response => response.json())
        .then(Quiz => {
            if (Quiz.message === "Quiz opened Successfully") {
                displayQuiz(Quiz);        
                startTimer(timeValue); 
                startTimerLine(0);
                queCounter(queNumb); 
            } else {
                console.error('Error starting quiz:', Quiz.message);     
            }
        })
        .catch(error => console.error('Error starting quiz:', error));
    }

    function displayQuiz(Quiz) {
        // Update HTML elements to display quiz information
        const titleElement = document.querySelector(".que_text");
        const question = Quiz.question_list[queCount];
        titleElement.textContent = question.question; // Display the first question

        // Display options
        const optionElements = question.options.map((option, index) => {
            return `<div class="option" data-index="${index}"><span>${option}</span></div>`;
        }).join("");
        optionList.innerHTML = optionElements;

        // Set onclick attribute to all available options
        const options = document.querySelectorAll(".option");
        options.forEach(option => {
            option.onclick = () => {
                const selectedIndex = option.getAttribute("data-index");
                optionSelected(selectedIndex);
            }
        });
    }

    function optionSelected(selectedIndex) {
        clearInterval(counter);         
    clearInterval(counterLine);     
    let userAns = selectedIndex.textContent;       
    let correcAns = question_list[que_count].answer; 
    const allOptions = option_list.children.length; 
    
    if(userAns == correcAns){ 
        userScore += 1;         
        selectedIndex.classList.add("correct");        //adding green color to correct selected option
        selectedIndex.insertAdjacentHTML("beforeend", tickIconTag); 
        console.log("Correct Answer");
        console.log("Your correct answers = " + userScore);
    }
    
    else
    {
        selectedIndex.classList.add("incorrect"); 
        selectedIndex.insertAdjacentHTML("beforeend", crossIconTag); 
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

if (queCount === questions.length - 1)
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
});
