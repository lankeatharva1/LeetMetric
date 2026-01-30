document.addEventListener("DOMContentLoaded",function(){
    const searchBtn=document.getElementById("search-button");
    const userNameInput=document.getElementById("user-input");
    const statsContainer=document.querySelector(".stats-container");
    const easyProgress=document.querySelector(".easy-progress");
    const mediumProgress=document.querySelector(".medium-progress");
    const hardProgress=document.querySelector(".Hard-progress");
    const easyLabel=document.getElementById("easy-label");
    const mediumLabel=document.getElementById("medium-label");
    const hardLabel=document.getElementById("Hard-label");
    const cardStatsContainer=document.querySelector(".stats-card");

    const tSolved=document.getElementById("total-label");
    const acceptanceR=document.getElementById("acceptance-label");
    const ranked=document.getElementById("rank-label");
    //const overall=document.getElementById("overallProgress-label");


    function validateUserName(userName){
        if(userName.trim()===""){
            alert("Username should not be Empty!")
            return false;
        }
        const regex=/^[a-zA-Z0-9_-]{1,15}$/;
        const isMatching=regex.test(userName);
        if(!isMatching){
            alert("Invalide username");
        }
        return isMatching;
    }


    async function fetchUserDetails(userName) {
        const url=`https://leetcode-api-faisalshohag.vercel.app/${userName}`;
        try{
            searchBtn.textContent="Searching....";
            searchBtn.disabled=true;


            const response=await fetch(url);
            if(!response.ok){
                throw new Error("Username and Details not found");
            }
            let pdata =await response.json();
            console.log("Logging Data",pdata);
            displayUserData(pdata);

        }catch(error){
            statsContainer.innerHTML=`<p>NO data found</p>`
        }finally{
            searchBtn.textContent="Search";
            searchBtn.disabled=false;
        }

    }

    function updateProgress(solved,total,label,circle){
        const progressDegree=(solved/total)*360;
        circle.style.setProperty("--progress-degree",`${progressDegree}deg`);
        label.textContent=`${solved}/${total}`;
    }
    function updateCard(value,label){
        label.textContent=value;
    }

    function displayUserData(pdata){
        const totalEasyquestion=pdata.totalEasy;
        const totalMediumquestion=pdata.totalMedium;
        const totalHardquestion=pdata.totalHard;
        const totalQuestion=pdata.totalQuestions;
        const totalSolvedQuestion=pdata.totalSolved;
        
        const rank=pdata.ranking;


        const easyS=pdata.easySolved;
        const mediumS=pdata.mediumSolved;
        const hardS=pdata.hardSolved;

        updateProgress(easyS,totalEasyquestion,easyLabel,easyProgress)
        updateProgress(mediumS,totalMediumquestion,mediumLabel,mediumProgress)
        updateProgress(hardS,totalHardquestion,hardLabel,hardProgress)
        
        updateCard(totalSolvedQuestion,tSolved);
        
        updateCard(rank,ranked);
        //updateCard(totalSolvedQuestion,tSolved);
    }

    searchBtn.addEventListener('click',function(){
        const userName=userNameInput.value;
        console.log("Loging Username:",userName);
        if(validateUserName(userName)){
            fetchUserDetails(userName);
        }

        
    });




})