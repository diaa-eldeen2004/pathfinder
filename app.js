// Path Finder Application Logic
// Handles navigation, data display, and user interactions

// Session storage for selected interests
const STORAGE_KEY = 'pathFinderInterests';
const SELECTED_CAREERS_KEY = 'pathFinderCareers';
const THEME_KEY = 'pathFinderTheme';
const FAVORITES_KEY = 'pathFinderFavorites';

// Initialize dark mode immediately (before DOMContentLoaded for instant theme application)
(function() {
    const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
})();

// Initialize page-specific functionality
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Initialize dark mode toggle functionality
    initializeDarkMode();
    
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
    } else if (currentPage === 'compare.html') {
        initializeComparePage();
    } else if (currentPage === 'favorites.html') {
        initializeFavoritesPage();
    } else if (currentPage === 'quiz.html') {
        initializeQuizPage();
    } else if (currentPage === 'roadmap.html') {
        initializeRoadmapPage();
    } else if (currentPage === 'search.html') {
        initializeSearchPage();
    }
    
    // Update active nav link
    updateActiveNavLink(currentPage);
});

// Dark Mode Functions
function initializeDarkMode() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');
    
    if (!themeToggle) return;
    
    // Load saved theme or default to light
    const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
    setTheme(savedTheme);
    
    // Update toggle button appearance
    updateThemeToggle(savedTheme, themeIcon, themeText);
    
    // Add click event listener
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        updateThemeToggle(newTheme, themeIcon, themeText);
        localStorage.setItem(THEME_KEY, newTheme);
    });
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
}

function updateThemeToggle(theme, iconElement, textElement) {
    if (iconElement && textElement) {
        if (theme === 'dark') {
            iconElement.textContent = '☀️';
            textElement.textContent = 'Light';
        } else {
            iconElement.textContent = '🌙';
            textElement.textContent = 'Dark';
        }
    }
}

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

// Update continue button state with selection counter
function updateContinueButton() {
    const continueBtn = document.getElementById('continueBtn');
    const selectionCounter = document.getElementById('selectionCounter');
    const selectedInterests = getSelectedInterests();
    const count = selectedInterests.length;
    
    if (continueBtn) {
        continueBtn.disabled = count === 0;
    }
    
    if (selectionCounter) {
        if (count === 0) {
            selectionCounter.textContent = 'Select at least one interest to continue';
            selectionCounter.classList.remove('has-selections');
        } else {
            const interestNames = selectedInterests.map(id => {
                const interest = INTERESTS.find(i => i.id === id);
                return interest ? interest.name : '';
            }).filter(name => name !== '');
            
            if (count === 1) {
                selectionCounter.textContent = `1 interest selected: ${interestNames[0]}`;
            } else {
                selectionCounter.textContent = `${count} interests selected: ${interestNames.slice(0, 2).join(', ')}${count > 2 ? '...' : ''}`;
            }
            selectionCounter.classList.add('has-selections');
        }
    }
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
    
    const isFav = isFavorite(career.id);
    
    card.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: start;">
            <h3 style="flex: 1;">${career.name}</h3>
            <button class="favorite-btn ${isFav ? 'active' : ''}" onclick="toggleCareerFavorite('${career.id}', this)" title="${isFav ? 'Remove from favorites' : 'Add to favorites'}">
                ${isFav ? '❤️' : '🤍'}
            </button>
        </div>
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
    const isFav = isFavorite(career.id);
    container.innerHTML = `
        <div class="career-details-header">
            <div style="display: flex; justify-content: space-between; align-items: start;">
                <div style="flex: 1;">
                    <h1>${career.name}</h1>
                    <p class="career-description">${career.description}</p>
                </div>
                <button class="favorite-btn ${isFav ? 'active' : ''}" onclick="toggleCareerFavorite('${career.id}', this)" title="${isFav ? 'Remove from favorites' : 'Add to favorites'}" style="font-size: 2rem; margin-left: 1rem;">
                    ${isFav ? '❤️' : '🤍'}
                </button>
            </div>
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

// Favorites Functions
function getFavorites() {
    const stored = localStorage.getItem(FAVORITES_KEY);
    return stored ? JSON.parse(stored) : [];
}

function saveFavorites(favorites) {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

function toggleFavorite(careerId) {
    let favorites = getFavorites();
    const index = favorites.indexOf(careerId);
    
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(careerId);
    }
    
    saveFavorites(favorites);
    return favorites.includes(careerId);
}

function isFavorite(careerId) {
    return getFavorites().includes(careerId);
}

// Initialize Compare Page
function initializeComparePage() {
    const career1Select = document.getElementById('career1Select');
    const career2Select = document.getElementById('career2Select');
    const career3Select = document.getElementById('career3Select');
    const compareContainer = document.getElementById('compareContainer');
    
    if (!career1Select) return;
    
    // Populate dropdowns
    CAREERS.forEach(career => {
        const option1 = new Option(career.name, career.id);
        const option2 = new Option(career.name, career.id);
        const option3 = new Option(career.name, career.id);
        career1Select.appendChild(option1);
        career2Select.appendChild(option2);
        career3Select.appendChild(option3);
    });
    
    function updateComparison() {
        const selectedCareers = [];
        [career1Select, career2Select, career3Select].forEach(select => {
            if (select.value) {
                const career = CAREERS.find(c => c.id === select.value);
                if (career) selectedCareers.push(career);
            }
        });
        
        if (selectedCareers.length === 0) {
            compareContainer.innerHTML = '<p class="empty-state">Select at least one career to compare.</p>';
            return;
        }
        
        // Create comparison table
        let tableHTML = '<div class="compare-table"><table>';
        tableHTML += '<thead><tr><th>Attribute</th>';
        selectedCareers.forEach(career => {
            tableHTML += `<th>${career.name}</th>`;
        });
        tableHTML += '</tr></thead><tbody>';
        
        // Compare different attributes
        const attributes = [
            { label: 'Description', getValue: (c) => c.description },
            { label: 'Salary Range', getValue: (c) => c.salary },
            { label: 'Education', getValue: (c) => c.education },
            { label: 'Key Skills', getValue: (c) => c.skills.join(', ') },
            { label: 'Related Interests', getValue: (c) => c.interests.map(id => {
                const interest = INTERESTS.find(i => i.id === id);
                return interest ? interest.name : '';
            }).filter(n => n).join(', ') }
        ];
        
        attributes.forEach(attr => {
            tableHTML += '<tr>';
            tableHTML += `<td class="compare-label">${attr.label}</td>`;
            selectedCareers.forEach(career => {
                tableHTML += `<td>${attr.getValue(career)}</td>`;
            });
            tableHTML += '</tr>';
        });
        
        tableHTML += '</tbody></table></div>';
        compareContainer.innerHTML = tableHTML;
    }
    
    [career1Select, career2Select, career3Select].forEach(select => {
        select.addEventListener('change', updateComparison);
    });
}

// Initialize Favorites Page
function initializeFavoritesPage() {
    const container = document.getElementById('favoritesContainer');
    if (!container) return;
    
    const favorites = getFavorites();
    
    if (favorites.length === 0) {
        container.innerHTML = `
            <div class="empty-favorites">
                <div class="empty-favorites-icon">⭐</div>
                <h2>No Favorites Yet</h2>
                <p>Start exploring careers and add them to your favorites for easy access later.</p>
                <a href="careers.html" class="btn btn-primary" style="margin-top: 1rem;">Explore Careers</a>
            </div>
        `;
        return;
    }
    
    const favoriteCareers = favorites.map(id => CAREERS.find(c => c.id === id)).filter(c => c);
    
    container.innerHTML = favoriteCareers.map(career => `
        <div class="favorite-card">
            <div class="favorite-card-content">
                <h3>${career.name}</h3>
                <p>${career.description}</p>
                <div class="career-interests">
                    ${career.interests.map(interestId => {
                        const interest = INTERESTS.find(i => i.id === interestId);
                        return interest ? `<span class="interest-tag">${interest.icon} ${interest.name}</span>` : '';
                    }).join('')}
                </div>
            </div>
            <div class="favorite-actions">
                <a href="career-details.html?career=${career.id}" class="btn btn-outline">View Details</a>
                <button class="btn btn-remove-favorite" onclick="removeFavorite('${career.id}')">Remove</button>
            </div>
        </div>
    `).join('');
}

window.removeFavorite = function(careerId) {
    toggleFavorite(careerId);
    initializeFavoritesPage();
};

// Quiz Data and Functions
const QUIZ_QUESTIONS = [
    {
        question: "What type of work environment do you prefer?",
        options: [
            { text: "Office setting with structured hours", interests: ["business", "technology"] },
            { text: "Creative and flexible workspace", interests: ["design", "arts"] },
            { text: "Field work or hands-on environment", interests: ["engineering", "healthcare"] },
            { text: "Research lab or academic setting", interests: ["science", "education"] }
        ]
    },
    {
        question: "What activities do you enjoy most?",
        options: [
            { text: "Problem-solving and coding", interests: ["technology", "engineering"] },
            { text: "Creating visual designs", interests: ["design", "arts"] },
            { text: "Helping and caring for others", interests: ["healthcare", "education"] },
            { text: "Analyzing data and research", interests: ["science", "technology"] }
        ]
    },
    {
        question: "What motivates you in your work?",
        options: [
            { text: "Innovation and technology advancement", interests: ["technology", "engineering"] },
            { text: "Creative expression and aesthetics", interests: ["design", "arts"] },
            { text: "Making a positive impact on people", interests: ["healthcare", "education"] },
            { text: "Discovery and knowledge", interests: ["science", "education"] }
        ]
    },
    {
        question: "How do you prefer to work?",
        options: [
            { text: "Independently on technical projects", interests: ["technology", "engineering"] },
            { text: "Collaboratively on creative projects", interests: ["design", "arts"] },
            { text: "In teams helping others", interests: ["healthcare", "education"] },
            { text: "Researching and analyzing", interests: ["science", "education"] }
        ]
    },
    {
        question: "What skills do you want to develop?",
        options: [
            { text: "Programming and technical skills", interests: ["technology", "engineering"] },
            { text: "Design and creative skills", interests: ["design", "arts"] },
            { text: "Communication and empathy", interests: ["healthcare", "education"] },
            { text: "Analytical and research skills", interests: ["science", "technology"] }
        ]
    }
];

// Initialize Quiz Page
function initializeQuizPage() {
    const container = document.getElementById('quizContainer');
    if (!container) return;
    
    let currentQuestion = 0;
    let answers = [];
    
    function renderQuestion() {
        if (currentQuestion >= QUIZ_QUESTIONS.length) {
            showResults();
            return;
        }
        
        const question = QUIZ_QUESTIONS[currentQuestion];
        const progress = ((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100;
        
        container.innerHTML = `
            <div class="quiz-progress">
                <p>Question ${currentQuestion + 1} of ${QUIZ_QUESTIONS.length}</p>
                <div class="progress-bar-quiz">
                    <div class="progress-fill-quiz" style="width: ${progress}%"></div>
                </div>
            </div>
            <div class="quiz-question">
                <h2>${question.question}</h2>
                <div class="quiz-options">
                    ${question.options.map((option, index) => `
                        <button class="quiz-option" onclick="selectOption(${index})">
                            ${option.text}
                        </button>
                    `).join('')}
                </div>
            </div>
            <div class="quiz-navigation">
                <button class="btn btn-secondary" onclick="previousQuestion()" ${currentQuestion === 0 ? 'disabled' : ''}>Previous</button>
                <button class="btn btn-primary" onclick="nextQuestion()" id="nextBtn" style="display: none;">Next</button>
            </div>
        `;
    }
    
    window.selectOption = function(index) {
        const question = QUIZ_QUESTIONS[currentQuestion];
        answers[currentQuestion] = question.options[index].interests;
        
        // Update UI
        document.querySelectorAll('.quiz-option').forEach((btn, i) => {
            btn.classList.toggle('selected', i === index);
        });
        
        document.getElementById('nextBtn').style.display = 'block';
    };
    
    window.nextQuestion = function() {
        if (answers[currentQuestion]) {
            currentQuestion++;
            renderQuestion();
        }
    };
    
    window.previousQuestion = function() {
        if (currentQuestion > 0) {
            currentQuestion--;
            renderQuestion();
        }
    };
    
    function showResults() {
        // Count interest matches
        const interestCounts = {};
        answers.forEach(answerInterests => {
            answerInterests.forEach(interest => {
                interestCounts[interest] = (interestCounts[interest] || 0) + 1;
            });
        });
        
        // Get top interests
        const topInterests = Object.entries(interestCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([interest]) => interest);
        
        // Get suggested careers
        const suggestedCareers = getCareersByInterests(topInterests);
        
        container.innerHTML = `
            <div class="quiz-results">
                <h2>Your Career Match Results</h2>
                <p>Based on your answers, here are careers that might interest you:</p>
                <div class="careers-grid" style="margin-top: 2rem;">
                    ${suggestedCareers.slice(0, 6).map(career => `
                        <div class="career-card">
                            <h3>${career.name}</h3>
                            <p>${career.description}</p>
                            <a href="career-details.html?career=${career.id}" class="btn btn-outline">Learn More</a>
                        </div>
                    `).join('')}
                </div>
                <div class="action-buttons" style="margin-top: 2rem;">
                    <a href="interests.html" class="btn btn-primary">Select Your Interests</a>
                    <button class="btn btn-secondary" onclick="location.reload()">Retake Quiz</button>
                </div>
            </div>
        `;
    }
    
    renderQuestion();
}

// Initialize Roadmap Page
function initializeRoadmapPage() {
    const select = document.getElementById('roadmapCareerSelect');
    const container = document.getElementById('roadmapContainer');
    
    if (!select) return;
    
    // Populate dropdown
    CAREERS.forEach(career => {
        const option = new Option(career.name, career.id);
        select.appendChild(option);
    });
    
    select.addEventListener('change', function() {
        const careerId = this.value;
        if (!careerId) {
            container.innerHTML = '';
            return;
        }
        
        const career = CAREERS.find(c => c.id === careerId);
        if (!career) return;
        
        // Generate roadmap steps
        const roadmapSteps = [
            {
                title: "Foundation (Months 1-3)",
                description: "Build fundamental knowledge and skills",
                tasks: [
                    "Research the field and understand requirements",
                    "Take introductory courses",
                    "Join relevant communities or forums",
                    "Set up learning environment"
                ]
            },
            {
                title: "Skill Development (Months 4-9)",
                description: "Develop core skills through practice",
                tasks: career.skills.slice(0, 3).map(skill => `Learn and practice ${skill}`)
            },
            {
                title: "Practical Experience (Months 10-18)",
                description: "Apply skills through projects and practice",
                tasks: [
                    "Complete personal projects",
                    "Build a portfolio",
                    "Seek internships or volunteer opportunities",
                    "Network with professionals in the field"
                ]
            },
            {
                title: "Specialization (Months 19-24)",
                description: "Focus on specific areas of interest",
                tasks: [
                    "Choose a specialization area",
                    "Take advanced courses",
                    "Contribute to open-source or community projects",
                    "Attend industry events and conferences"
                ]
            },
            {
                title: "Career Preparation (Months 25-30)",
                description: "Prepare for job applications and interviews",
                tasks: [
                    "Polish your resume and portfolio",
                    "Practice interview skills",
                    "Apply for entry-level positions",
                    "Continue learning and staying updated"
                ]
            }
        ];
        
        container.innerHTML = `
            <div class="roadmap-timeline">
                ${roadmapSteps.map((step, index) => `
                    <div class="roadmap-step">
                        <div class="roadmap-step-content">
                            <h3>${step.title}</h3>
                            <p>${step.description}</p>
                            <ul>
                                ${step.tasks.map(task => `<li>${task}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    });
}

// Initialize Search Page
function initializeSearchPage() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const resultsContainer = document.getElementById('searchResults');
    const filterCareers = document.getElementById('filterCareers');
    const filterSkills = document.getElementById('filterSkills');
    const filterCourses = document.getElementById('filterCourses');
    
    if (!searchInput) return;
    
    function performSearch() {
        const query = searchInput.value.toLowerCase().trim();
        if (!query) {
            resultsContainer.innerHTML = '<p class="empty-state">Enter a search term to find careers, skills, or courses.</p>';
            return;
        }
        
        const results = [];
        
        // Search careers
        if (filterCareers.checked) {
            CAREERS.forEach(career => {
                if (career.name.toLowerCase().includes(query) ||
                    career.description.toLowerCase().includes(query) ||
                    career.skills.some(s => s.toLowerCase().includes(query))) {
                    results.push({
                        type: 'Career',
                        title: career.name,
                        description: career.description,
                        link: `career-details.html?career=${career.id}`
                    });
                }
            });
        }
        
        // Search skills
        if (filterSkills.checked) {
            SKILLS.forEach(skill => {
                if (skill.name.toLowerCase().includes(query) ||
                    skill.description.toLowerCase().includes(query)) {
                    results.push({
                        type: 'Skill',
                        title: skill.name,
                        description: skill.description,
                        link: 'skills.html'
                    });
                }
            });
        }
        
        // Search courses
        if (filterCourses.checked) {
            COURSES.forEach(course => {
                if (course.title.toLowerCase().includes(query) ||
                    course.description.toLowerCase().includes(query)) {
                    results.push({
                        type: 'Course',
                        title: course.title,
                        description: course.description,
                        link: 'courses.html'
                    });
                }
            });
        }
        
        if (results.length === 0) {
            resultsContainer.innerHTML = `
                <div class="no-results">
                    <h3>No results found</h3>
                    <p>Try different keywords or adjust your filters.</p>
                </div>
            `;
            return;
        }
        
        resultsContainer.innerHTML = results.map(result => `
            <div class="search-result-item">
                <span class="search-result-type">${result.type}</span>
                <h3>${result.title}</h3>
                <p>${result.description}</p>
                ${result.link ? `<a href="${result.link}" class="btn btn-outline" style="margin-top: 0.5rem;">View Details</a>` : ''}
            </div>
        `).join('');
    }
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    [filterCareers, filterSkills, filterCourses].forEach(filter => {
        filter.addEventListener('change', function() {
            if (searchInput.value.trim()) {
                performSearch();
            }
        });
    });
}

window.toggleCareerFavorite = function(careerId, buttonElement) {
    const isFav = toggleFavorite(careerId);
    buttonElement.classList.toggle('active', isFav);
    buttonElement.textContent = isFav ? '❤️' : '🤍';
    buttonElement.title = isFav ? 'Remove from favorites' : 'Add to favorites';
};

