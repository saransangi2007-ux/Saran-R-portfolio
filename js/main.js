// Project Data Management

// Default projects if none exist
const defaultProjects = [
    {
        id: 1,
        title: "Portfolio Website",
        image: "https://i.postimg.cc/mgCqRw2c/Screenshot-2025-12-22-161846.pngand", // Using the screenshot user provided as placeholder
        description: "A personal portfolio website built with HTML, CSS, and JavaScript.",
        link: "#"
    },
    {
        id: 2,
        title: "Billing System",
        image: "https://via.placeholder.com/300x200?text=Billing+System", 
        description: "A billing management system for small businesses.",
        link: "#"
    }
];

function getProjects() {
    const stored = localStorage.getItem('saran_projects');
    if (!stored) {
        // Initialize with defaults if empty
        localStorage.setItem('saran_projects', JSON.stringify(defaultProjects));
        return defaultProjects;
    }
    return JSON.parse(stored);
}

function addProject(project) {
    const projects = getProjects();
    projects.push(project);
    localStorage.setItem('saran_projects', JSON.stringify(projects));
}

function removeProject(id) {
    let projects = getProjects();
    projects = projects.filter(p => p.id !== id);
    localStorage.setItem('saran_projects', JSON.stringify(projects));
}

function renderProjects() {
    const container = document.getElementById('portfolio-container');
    if (!container) return;

    const projects = getProjects();
    container.innerHTML = '';

    projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = `
            <img src="${project.image}" alt="${project.title}" class="project-img" onerror="this.src='https://via.placeholder.com/300x200?text=Project'">
            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <br>
                ${project.link ? `<a href="${project.link}" class="btn" target="_blank">View Project</a>` : ''}
            </div>
        `;
        container.appendChild(card);
    });
}

// Active Link handling
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav ul li a');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Render projects if on portfolio page
    if (document.getElementById('portfolio-container')) {
        renderProjects();
    }
});
