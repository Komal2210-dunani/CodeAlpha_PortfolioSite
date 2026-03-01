let step = 0;

const h1 = document.getElementById("heading1");
const h2 = document.getElementById("heading2");
const h3 = document.getElementById("heading3");
const sub3 = document.getElementById("sub3");
const sub4 = document.getElementById("sub4");
const button = document.getElementById("B1"); // MATCHED ID

button.addEventListener("click", () => {

    step++;

    // Hide ALL first
    sub3.style.display = "none";
    sub4.style.display = "none";
    sub5.style.display = "none";

    if(step === 1){
        h1.textContent = "I Am a Fresher";
        h2.textContent = "Aspiring Web Developer";
        h3.textContent = "Passionate About Coding";

        sub4.style.display = "block";
    }

    else if(step === 2){
        h1.textContent = "Projects";
        h2.textContent = "To-Do App | Weather App";
        h3.textContent = "Notes App | Portfolio Website";

        sub5.style.display = "block";
    }

    else {
        // Back to original
        h1.textContent = "Komal Dunani";
        h2.innerHTML = 'Intern in <span style="color:black">CodeAlpha</span>';
        h3.textContent = "Pursuing BCA 3rd year";

        sub3.style.display = "block";

        step = 0;
    }

});