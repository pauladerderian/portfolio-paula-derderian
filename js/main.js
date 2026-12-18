// ===== PROJECTS =====
// The project cards are created from this list.
// To add a new project, add one more object to the list.

const projects = [
    {
        title: "Rainy Days",
        course: "Cross Course Project",
        teaser: "Responsive e-commerce site for an outdoor jacket brand, designed in Figma and built with semantic HTML and CSS.",
        image: "images/rainy-days.webp",
        imageAlt: "Rainy Days homepage with outdoor jackets",
        tags: ["HTML", "CSS", "Figma"],
        github: "https://github.com/pauladerderian/rainy-days-paula-derderian",
        live: "https://pauladerderian.github.io/rainy-days-paula-derderian/",
    },
    {
        title: "Rainy Days with JavaScript",
        course: "JavaScript 1",
        teaser: "The Rainy Days store brought to life with JavaScript: live products from an API, a shopping cart and checkout.",
        image: "images/javascript-1.webp",
        imageAlt: "Rainy Days product list loaded from the API",
        tags: ["JavaScript", "API", "HTML", "CSS"],
        github: "https://github.com/pauladerderian/rainy-days-paula-derderian",
        live: "https://pauladerderian.github.io/rainy-days-paula-derderian/checkout/index.html",
    },
    {
        title: "Community Science Museum",
        course: "Semester Project 1",
        teaser: "A child-friendly, accessible website for a science museum, built with HTML and CSS from my own design.",
        image: "images/community-science-museum.webp",
        imageAlt: "Community Science Museum homepage",
        tags: ["HTML", "CSS", "Accessibility", "Figma"],
        github: "https://github.com/pauladerderian/sm1-p.derderian",
        live: "https://pauladerderian.github.io/sm1-p.derderian/",
    },
];

// Creates one project card (an <li>) from one project object.
function createProjectCard(project) {
    const li = document.createElement("li");
    li.className = "project-card";

    // Turn the list of tags into <li> elements: ["HTML", "CSS"] -> "<li>HTML</li><li>CSS</li>"
    const tags = project.tags.map((tag) => `<li>${tag}</li>`).join("");

    li.innerHTML = `
        <img src="${project.image}" alt="${project.imageAlt}" loading="lazy">
        <div class="project-content">
            <p class="project-course">${project.course}</p>
            <h3>${project.title}</h3>
            <p class="project-teaser">${project.teaser}</p>
            <ul class="project-tags" aria-label="Built with">${tags}</ul>
            <div class="project-links">
                <a href="${project.github}" class="btn" target="_blank" rel="noopener">
                    GitHub<span class="visually-hidden"> repository for ${project.title}</span>
                </a>
                <a href="${project.live}" class="btn btn-outline" target="_blank" rel="noopener">
                    Live site<span class="visually-hidden"> of ${project.title}</span>
                </a>
            </div>
        </div>
    `;

    return li;
}

// Puts all the project cards on the page.
function renderProjects() {
    const projectList = document.getElementById("project-list");

    if (!projectList) {
        return;
    }

    if (projects.length === 0) {
        projectList.innerHTML = `<li class="project-error">No projects to show yet.</li>`;
        return;
    }

    projects.forEach((project) => {
        projectList.appendChild(createProjectCard(project));
    });
}

renderProjects();
