// Path Finder Application Logic
// Handles navigation, data display, and user interactions

// Session storage for selected interests
const STORAGE_KEY = 'pathFinderInterests';
const SELECTED_CAREERS_KEY = 'pathFinderCareers';

// Initialize page-specific functionality
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    if (currentPage === 'interests.html') {
        initializeInterestsPage();
    } else if (currentPage === 'careers.html') {
        initializeCareersPage();
    } else if (currentPage === 'career-details.html') {
        initializeCareerDetailsPage();
    } else if (currentPage === 'skills.html') {
        initializeSkillsPage();
    } else if (currentPage === 'courses.html') {
        initializeCoursesPage();
    }
    
    // Update active nav link
    updateActiveNavLink(currentPage);
});

// Update active navigation link
function updateActiveNavLink(currentPage) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === 'index.html' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Initialize Interests Page
function initializeInterestsPage() {
    const interestsGrid = document.getElementById('interestsGrid');
    const continueBtn = document.getElementById('continueBtn');
    let selectedInterests = getSelectedInterests();
    
    // Render interest cards
    INTERESTS.forEach(interest => {
        const card = createInterestCard(interest, selectedInterests.includes(interest.id));
        interestsGrid.appendChild(card);
    });
    
    // Handle continue button
    continueBtn.addEventListener('click', function() {
        if (selectedInterests.length > 0) {
            window.location.href = 'careers.html';
        }
    });
    
    // Update continue button state
    updateContinueButton();
}

// Create interest card element
function createInterestCard(interest, isSelected) {
    const card = document.createElement('div');
    card.className = `interest-card ${isSelected ? 'selected' : ''}`;
    card.dataset.interestId = interest.id;
    
    card.innerHTML = `
        <div class="interest-icon">${interest.icon}</div>
        <h3>${interest.name}</h3>
        <p>${interest.description}</p>
    `;
    
    card.addEventListener('click', function() {
        toggleInterestSelection(interest.id);
        card.classList.toggle('selected');
        updateContinueButton();
    });
    
    return card;
}

// Toggle interest selection
function toggleInterestSelection(interestId) {
    let selectedInterests = getSelectedInterests();
    const index = selectedInterests.indexOf(interestId);
    
    if (index > -1) {
        selectedInterests.splice(index, 1);
    } else {
        selectedInterests.push(interestId);
    }
    
    saveSelectedInterests(selectedInterests);
}

// Get selected interests from session storage
function getSelectedInterests() {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
}

// Save selected interests to session storage
function saveSelectedInterests(interests) {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(interests));
}

// Update continue button state
function updateContinueButton() {
    const continueBtn = document.getElementById('continueBtn');
    const selectedInterests = getSelectedInterests();
    continueBtn.disabled = selectedInterests.length === 0;
}

// Initialize Careers Page
function initializeCareersPage() {
    const careersGrid = document.getElementById('careersGrid');
    const selectedInterests = getSelectedInterests();
    
    // Get careers based on selected interests
    const suggestedCareers = getCareersByInterests(selectedInterests);
    
    if (suggestedCareers.length === 0) {
        careersGrid.innerHTML = `
            <div class="empty-state">
                <p>No careers found. Please select some interests first.</p>
                <a href="interests.html" class="btn btn-primary">Select Interests</a>
            </div>
        `;
        return;
    }
    
    // Save selected careers for other pages
    sessionStorage.setItem(SELECTED_CAREERS_KEY, JSON.stringify(suggestedCareers.map(c => c.id)));
    
    // Render career cards
    suggestedCareers.forEach(career => {
        const card = createCareerCard(career);
        careersGrid.appendChild(card);
    });
}

// Get careers based on selected interests
function getCareersByInterests(interestIds) {
    if (interestIds.length === 0) {
        return CAREERS;
    }
    
    const careerIds = new Set();
    interestIds.forEach(interestId => {
        const careers = INTEREST_TO_CAREERS[interestId] || [];
        careers.forEach(careerId => careerIds.add(careerId));
    });
    
    return CAREERS.filter(career => careerIds.has(career.id));
}

// Create career card element
function createCareerCard(career) {
    const card = document.createElement('div');
    card.className = 'career-card';
    
    card.innerHTML = `
        <h3>${career.name}</h3>
        <p>${career.description}</p>
        <div class="career-interests">
            ${career.interests.map(interestId => {
                const interest = INTERESTS.find(i => i.id === interestId);
                return interest ? `<span class="interest-tag">${interest.icon} ${interest.name}</span>` : '';
            }).join('')}
        </div>
        <a href="career-details.html?career=${career.id}" class="btn btn-outline">Learn More</a>
    `;
    
    return card;
}

// Initialize Career Details Page
function initializeCareerDetailsPage() {
    const container = document.getElementById('careerDetailsContainer');
    const urlParams = new URLSearchParams(window.location.search);
    const careerId = urlParams.get('career');
    
    if (!careerId) {
        container.innerHTML = `
            <div class="empty-state">
                <p>Career not found. Please select a career from the careers page.</p>
                <a href="careers.html" class="btn btn-primary">View Careers</a>
            </div>
        `;
        return;
    }
    
    const career = CAREERS.find(c => c.id === careerId);
    
    if (!career) {
        container.innerHTML = `
            <div class="empty-state">
                <p>Career not found.</p>
                <a href="careers.html" class="btn btn-primary">View Careers</a>
            </div>
        `;
        return;
    }
    
    // Render career details
    container.innerHTML = `
        <div class="career-details-header">
            <h1>${career.name}</h1>
            <p class="career-description">${career.description}</p>
        </div>
        
        <div class="career-details-content">
            <div class="detail-section">
                <h2>Overview</h2>
                <p>${career.detailedDescription}</p>
            </div>
            
            <div class="detail-section">
                <h2>Key Skills</h2>
                <div class="skills-list">
                    ${career.skills.map(skill => `<span class="skill-badge">${skill}</span>`).join('')}
                </div>
            </div>
            
            <div class="detail-section">
                <h2>Education Requirements</h2>
                <p>${career.education}</p>
            </div>
            
            <div class="detail-section">
                <h2>Salary Range</h2>
                <p class="salary-info">${career.salary}</p>
            </div>
            
            <div class="detail-section">
                <h2>Related Interests</h2>
                <div class="interests-list">
                    ${career.interests.map(interestId => {
                        const interest = INTERESTS.find(i => i.id === interestId);
                        return interest ? `<span class="interest-tag">${interest.icon} ${interest.name}</span>` : '';
                    }).join('')}
                </div>
            </div>
        </div>
    `;
}

// Initialize Skills Page
function initializeSkillsPage() {
    const container = document.getElementById('skillsContainer');
    const selectedCareers = getSelectedCareers();
    
    if (selectedCareers.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <p>No careers selected. Please select interests and view careers first.</p>
                <a href="interests.html" class="btn btn-primary">Select Interests</a>
            </div>
        `;
        return;
    }
    
    // Get unique skills from selected careers
    const allSkills = new Set();
    selectedCareers.forEach(careerId => {
        const career = CAREERS.find(c => c.id === careerId);
        if (career) {
            career.skills.forEach(skill => allSkills.add(skill));
        }
    });
    
    // Render skills
    const skillsArray = Array.from(allSkills);
    if (skillsArray.length === 0) {
        container.innerHTML = '<p>No skills found for selected careers.</p>';
        return;
    }
    
    container.innerHTML = `
        <div class="skills-grid">
            ${skillsArray.map(skillName => {
                const skill = SKILLS.find(s => s.name === skillName);
                if (skill) {
                    return `
                        <div class="skill-card">
                            <div class="skill-icon">${skill.icon}</div>
                            <h3>${skill.name}</h3>
                            <p>${skill.description}</p>
                            <div class="skill-progress">
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: ${Math.floor(Math.random() * 40 + 40)}%"></div>
                                </div>
                                <span class="progress-text">Important for your career path</span>
                            </div>
                        </div>
                    `;
                } else {
                    return `
                        <div class="skill-card">
                            <div class="skill-icon">💡</div>
                            <h3>${skillName}</h3>
                            <p>An important skill for your selected career paths</p>
                            <div class="skill-progress">
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: ${Math.floor(Math.random() * 40 + 40)}%"></div>
                                </div>
                                <span class="progress-text">Important for your career path</span>
                            </div>
                        </div>
                    `;
                }
            }).join('')}
        </div>
    `;
}

// Initialize Courses Page
function initializeCoursesPage() {
    const container = document.getElementById('coursesContainer');
    const selectedCareers = getSelectedCareers();
    
    if (selectedCareers.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <p>No careers selected. Please select interests and view careers first.</p>
                <a href="interests.html" class="btn btn-primary">Select Interests</a>
            </div>
        `;
        return;
    }
    
    // Get relevant courses
    const relevantCourses = COURSES.filter(course => 
        course.careers.some(careerId => selectedCareers.includes(careerId))
    );
    
    if (relevantCourses.length === 0) {
        container.innerHTML = '<p>No courses found for selected careers.</p>';
        return;
    }
    
    // Render courses
    container.innerHTML = `
        <div class="courses-grid">
            ${relevantCourses.map(course => `
                <div class="course-card">
                    <div class="course-header">
                        <h3>${course.title}</h3>
                        <span class="course-level ${course.level.toLowerCase()}">${course.level}</span>
                    </div>
                    <p class="course-description">${course.description}</p>
                    <div class="course-details">
                        <div class="course-detail-item">
                            <strong>Provider:</strong> ${course.provider}
                        </div>
                        <div class="course-detail-item">
                            <strong>Duration:</strong> ${course.duration}
                        </div>
                    </div>
                    <div class="course-skills">
                        <strong>Skills Covered:</strong>
                        ${course.skills.map(skillId => {
                            const skill = SKILLS.find(s => s.id === skillId);
                            return skill ? `<span class="skill-tag">${skill.name}</span>` : '';
                        }).join('')}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Get selected careers from session storage
function getSelectedCareers() {
    const stored = sessionStorage.getItem(SELECTED_CAREERS_KEY);
    return stored ? JSON.parse(stored) : [];
}

