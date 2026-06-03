function checkPassword(){

    let password = document.getElementById("password").value;

    let result = document.getElementById("result");
    let progress = document.getElementById("progress");
    let suggestions = document.getElementById("suggestions");

    let score = 0;
    let advice = [];

    if(password.length >= 8){
        score++;
    }else{
        advice.push("Password must contain at least 8 characters");
    }

    if(/[A-Z]/.test(password)){
        score++;
    }else{
        advice.push("Add an uppercase letter");
    }

    if(/[a-z]/.test(password)){
        score++;
    }else{
        advice.push("Add a lowercase letter");
    }

    if(/[0-9]/.test(password)){
        score++;
    }else{
        advice.push("Add a number");
    }

    if(/[!@#$%^&*(),.?":{}|<>]/.test(password)){
        score++;
    }else{
        advice.push("Add a special character");
    }

    suggestions.innerHTML = "";

    advice.forEach(item=>{
        let li = document.createElement("li");
        li.textContent = item;
        suggestions.appendChild(li);
    });

    if(score <= 2){
        result.innerHTML = "Weak Password";
        result.style.color = "red";
        progress.style.width = "33%";
        progress.style.background = "red";
    }
    else if(score <= 4){
        result.innerHTML = "Medium Password";
        result.style.color = "orange";
        progress.style.width = "66%";
        progress.style.background = "orange";
    }
    else{
        result.innerHTML = "Strong Password";
        result.style.color = "green";
        progress.style.width = "100%";
        progress.style.background = "green";
    }
}