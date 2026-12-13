// Create the footer and dynamic copyright

const footer = document.createElement("footer");

document.body.appendChild(footer);

const today = new Date();

const thisYear = today.getFullYear();

const copyright = document.createElement("p");

copyright.innerHTML = `© Anna Baker ${thisYear}`;

footer.appendChild(copyright);


// Display skills from an array

const skills = ["HTML", "CSS", "JavaScript", "GitHub"];

const skillsSection = document.getElementById("Skills");

const skillsList = skillsSection.querySelector("ul");

for (let i = 0; i < skills.length; i++) {

    const skill = document.createElement("li");

    skill.innerText = skills[i];

    skillsList.appendChild(skill);

}


// Handle message form submissions

const messageForm = document.querySelector(
    'form[name="leave_message"]'
);

messageForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const usersName = event.target.usersName.value;
    const usersEmail = event.target.usersEmail.value;
    const usersMessage = event.target.usersMessage.value;

    console.log(usersName, usersEmail, usersMessage);


    // Create and display a new message

    const messageSection = document.getElementById("messages");

    const messageList = messageSection.querySelector("ul");

    const newMessage = document.createElement("li");

    newMessage.innerHTML = "<a></a> <span></span>";

    const nameLink = newMessage.querySelector("a");

    nameLink.href = "mailto:" + usersEmail;

    nameLink.innerText = usersName;

    newMessage.querySelector("span").innerText = usersMessage;


    // Create a button to remove each message

    const removeButton = document.createElement("button");

    removeButton.innerText = "remove";

    removeButton.type = "button";

    removeButton.addEventListener("click", function() {

        const entry = removeButton.parentNode;

        entry.remove();

    });

    newMessage.appendChild(removeButton);

    messageList.appendChild(newMessage);


    // Clear the form after submission

    messageForm.reset();

});


// Fetch GitHub repositories

fetch("https://api.github.com/users/anna-ai-gif/repos")

    .then(function(response) {

        if (!response.ok) {

            throw new Error("Unable to fetch repositories");

        }

        return response.json();

    })

    .then(function(data) {

        const repositories = data;

        console.log(repositories);

        const projectSection = document.getElementById("Projects");

        const projectList = projectSection.querySelector("ul");

        for (let i = 0; i < repositories.length; i++) {

            const project = document.createElement("li");

            project.innerText = repositories[i].name;

            projectList.appendChild(project);

        }

    })

    .catch(function(error) {

        console.log(error);

        document.getElementById("Projects").querySelector("ul").innerText =
            "Unable to load GitHub repositories.";

    });