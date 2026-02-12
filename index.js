const containerEl= document.querySelector(".container");

const careers= ["Programmer", "Student IT", "Tech explorer", "AI & Data enthusiast", "Code with purpose"]

let careerIndex = 0;

let characterIndex = 0;

let isDeleting = false;

updateText();

function updateText(){
    const currentCareer = careers[careerIndex];
    let displayedText = currentCareer.slice(0, characterIndex);
    containerEl.innerHTML= `
        <h1>I am ${careers[careerIndex].slice(0,1) === "A" ? "an" : "a"} ${displayedText}</h1>
    `;

    if(!isDeleting && characterIndex < currentCareer.length){
        characterIndex++;
    }else if(isDeleting && characterIndex > 0){
        characterIndex--;
    }

    if(characterIndex === currentCareer.length && !isDeleting){
        isDeleting= true;
        setTimeout(updateText, 1000);
        return;
    }

    if(isDeleting && characterIndex === 0){
        isDeleting= false;
        careerIndex++;
        if(careerIndex === careers.length){
            careerIndex = 0;
        }
    }
    const speed = isDeleting ? 100 : 200;
    setTimeout(updateText, speed);
}
updateText();