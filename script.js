const homeSection = document.getElementById("homeSection");
const aboutSection = document.getElementById("aboutSection");
const coursesSection = document.getElementById("coursesSection");
const roadmapSection = document.getElementById("roadmapSection") || document.getElementById("roadmap");
const feedbackSection = document.getElementById("feedbackSection");
const contactSection = document.getElementById("contactSection");
const loginSection = document.getElementById("loginSection");
const registerSection = document.getElementById("registerSection");


function hideAllSections() {
    [
        homeSection, 
        aboutSection, 
        coursesSection, 
        roadmapSection, 
        feedbackSection, 
        contactSection, 
        loginSection, 
        registerSection
    ].forEach(section => {
        if (section) section.style.display = "none";
    });
}


function showHome() { 
    hideAllSections(); 
    if (homeSection) homeSection.style.display = "flex"; 
    window.scrollTo(0, 0); 
}

function showAbout() { 
    hideAllSections(); 
    if (aboutSection) aboutSection.style.display = "flex"; 
    window.scrollTo(0, 0); 
}

function showCourses() { 
    hideAllSections(); 
    if (coursesSection) coursesSection.style.display = "block"; 
    window.scrollTo(0, 0); 
}

function showRoadmap() { 
    hideAllSections(); 
    if (roadmapSection) roadmapSection.style.display = "block"; 
    window.scrollTo(0, 0); 
}

function showFeedback() { 
    hideAllSections(); 
    if (feedbackSection) feedbackSection.style.display = "flex"; 
    window.scrollTo(0, 0); 
}

function showContact() { 
    hideAllSections(); 
    if (contactSection) contactSection.style.display = "flex"; 
    window.scrollTo(0, 0); 
}

function openLogin() { 
    hideAllSections(); 
    if (loginSection) loginSection.style.display = "flex"; 
    window.scrollTo(0, 0); 
}

function openRegister() { 
    hideAllSections(); 
    if (registerSection) registerSection.style.display = "flex"; 
    window.scrollTo(0, 0); 
}


function filterCourses() {
    const input = document.getElementById('courseSearch').value.toLowerCase();
    const cards = document.getElementsByClassName('course-card');

    for (let i = 0; i < cards.length; i++) {
        const title = cards[i].getAttribute('data-title') || cards[i].querySelector('h3')?.textContent || '';
        if (title.toLowerCase().includes(input)) {
            cards[i].style.display = "flex";
        } else {
            cards[i].style.display = "none";
        }
    }
}

function toggleTheme() {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';

    if (isDark) {
        html.removeAttribute('data-theme');
        try { localStorage.setItem('theme', 'light'); } catch (e) {}
    } else {
        html.setAttribute('data-theme', 'dark');
        try { localStorage.setItem('theme', 'dark'); } catch (e) {}
    }
}

function filterRoadmaps() {
    const input = document.getElementById('roadmapSearch').value.toLowerCase();
    const cards = document.getElementsByClassName('roadmap-card');

    for (let i = 0; i < cards.length; i++) {
        const title = cards[i].querySelector('h3')?.textContent || '';
        const desc = cards[i].querySelector('p')?.textContent || '';

        if (title.toLowerCase().includes(input) || desc.toLowerCase().includes(input)) {
            cards[i].style.display = "flex";
        } else {
            cards[i].style.display = "none";
        }
    }
}