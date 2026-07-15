// ==================== APP STATE MANAGEMENT ====================
const AppState = {
    currentUser: null,
    currentPage: 'dashboard',
    savedCareers: [],
    savedColleges: [],
    deadlines: [],
    notes: [],
    
    save() {
        localStorage.setItem('courseCrateState', JSON.stringify(this));
    },
    
    load() {
        const saved = localStorage.getItem('courseCrateState');
        if (saved) {
            const data = JSON.parse(saved);
            Object.assign(this, data);
        }
    }
};

// ==================== DATA ====================
const careers = [
    {
        id: 1,
        title: 'Software Developer',
        salary: '$95,000 - $150,000',
        growthRate: '22%',
        requiredDegree: 'BCA / BSc Computer Science / Engineering',
        skills: ['JavaScript', 'Python', 'React', 'Node.js', 'SQL'],
        description: 'Design and develop software applications and systems'
    },
    {
        id: 2,
        title: 'Data Scientist',
        salary: '$100,000 - $180,000',
        growthRate: '31%',
        requiredDegree: 'BSc / Engineering',
        skills: ['Python', 'Machine Learning', 'Statistics', 'SQL', 'R'],
        description: 'Analyze complex data to help companies make decisions'
    },
    {
        id: 3,
        title: 'Corporate Lawyer',
        salary: '$80,000 - $200,000',
        growthRate: '9%',
        requiredDegree: 'Law',
        skills: ['Legal Research', 'Contract Law', 'Negotiation', 'Communication'],
        description: 'Advise corporations on legal rights and responsibilities'
    },
    {
        id: 4,
        title: 'Clinical Psychologist',
        salary: '$75,000 - $120,000',
        growthRate: '14%',
        requiredDegree: 'Psychology',
        skills: ['Counseling', 'Assessment', 'Empathy', 'Research'],
        description: 'Diagnose and treat mental, emotional, and behavioral disorders'
    },
    {
        id: 5,
        title: 'Business Analyst',
        salary: '$70,000 - $110,000',
        growthRate: '11%',
        requiredDegree: 'BBA / Commerce',
        skills: ['Data Analysis', 'Excel', 'Communication', 'Problem Solving'],
        description: 'Analyze business processes and recommend improvements'
    },
    {
        id: 6,
        title: 'Chartered Accountant',
        salary: '$65,000 - $130,000',
        growthRate: '7%',
        requiredDegree: 'Commerce',
        skills: ['Accounting', 'Taxation', 'Auditing', 'Financial Analysis'],
        description: 'Manage financial records and provide accounting services'
    }
];

const colleges = [
    {
        id: 1,
        name: 'Indian Institute of Technology Delhi',
        ranking: '#1',
        fees: '$8,000/year',
        courses: ['Engineering', 'BSc'],
        deadline: '2026-05-15',
        location: 'New Delhi, India'
    },
    {
        id: 2,
        name: 'National Law School of India University',
        ranking: '#1',
        fees: '$6,500/year',
        courses: ['Law'],
        deadline: '2026-04-30',
        location: 'Bangalore, India'
    },
    {
        id: 3,
        name: 'Shri Ram College of Commerce',
        ranking: '#1',
        fees: '$2,000/year',
        courses: ['Commerce', 'BBA'],
        deadline: '2026-06-20',
        location: 'New Delhi, India'
    },
    {
        id: 4,
        name: 'Christ University',
        ranking: '#5',
        fees: '$4,500/year',
        courses: ['BCA', 'Commerce', 'Psychology', 'BA'],
        deadline: '2026-05-30',
        location: 'Bangalore, India'
    },
    {
        id: 5,
        name: 'Symbiosis International University',
        ranking: '#8',
        fees: '$5,000/year',
        courses: ['BBA', 'Law', 'Psychology'],
        deadline: '2026-06-10',
        location: 'Pune, India'
    }
];

// ==================== UTILITIES ====================
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    const text = document.getElementById('notificationText');
    
    text.textContent = message;
    notification.className = `notification ${type} active`;
    
    setTimeout(() => {
        notification.classList.remove('active');
    }, 3000);
}

function showModal(content) {
    const overlay = document.getElementById('modalOverlay');
    const modalContent = document.getElementById('modalContent');
    modalContent.innerHTML = content;
    overlay.classList.add('active');
}

function hideModal() {
    document.getElementById('modalOverlay').classList.remove('active');
}

function generateUserId() {
    return 'CC-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase();
}

function navigateTo(pageId) {
    document.querySelectorAll('.page-container, .dashboard-container').forEach(page => {
        page.classList.remove('active');
    });
    
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    if (pageId === 'collegeFromQuiz') {
        loadCollegeFromQuiz();
    }
}

// ==================== OPENING ANIMATION ====================
function initOpeningAnimation() {
    // Create particles
    const particlesContainer = document.getElementById('particles');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 4 + 's';
        particlesContainer.appendChild(particle);
    }
    
    // Animation sequence
    setTimeout(() => {
        const logo = document.getElementById('mainLogo');
        logo.classList.add('split');
        
        setTimeout(() => {
            document.getElementById('openingAnimation').classList.remove('active');
            navigateTo('authPage');
        }, 800);
    }, 3500);
}

// ==================== AUTHENTICATION ====================
function initAuth() {
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(tab + 'Form').classList.add('active');
        });
    });
    
    // Password toggle
    document.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', () => {
            const inputId = btn.dataset.input;
            const input = document.getElementById(inputId);
            const icon = btn.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.replace('fa-eye', 'fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.replace('fa-eye-slash', 'fa-eye');
            }
        });
    });
    
    // Signup form
    document.getElementById('signupForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        if (password !== confirmPassword) {
            showNotification('Passwords do not match!', 'error');
            return;
        }
        
        const user = {
            userId: generateUserId(),
            fullName: document.getElementById('fullName').value,
            username: document.getElementById('username').value,
            email: document.getElementById('email').value,
            age: document.getElementById('age').value,
            phone: document.getElementById('phone').value,
            password: password,
            createdAt: new Date().toISOString()
        };
        
        AppState.currentUser = user;
        AppState.save();
        
        showNotification('Account created successfully!');
        setTimeout(() => {
            navigateTo('educationSelection');
        }, 1000);
    });
    
    // Login form
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        if (AppState.currentUser && AppState.currentUser.email === email) {
            showNotification('Welcome back!');
            setTimeout(() => {
                if (AppState.currentUser.selectedCourse || AppState.currentUser.selectedClass) {
                    loadDashboard();
                    navigateTo('mainDashboard');
                } else {
                    navigateTo('educationSelection');
                }
            }, 1000);
        } else {
            showNotification('Invalid credentials. Please sign up first.', 'error');
        }
    });
}

// ==================== EDUCATION & COURSE SELECTION ====================
function initEducationSelection() {
    document.querySelectorAll('#educationSelection .selection-card').forEach(card => {
        card.addEventListener('click', () => {
            const level = card.dataset.level;
            
            if (level === 'school') {
                navigateTo('schoolSelection');
                // Always start at intro screen
                document.getElementById('quizIntroScreen').style.display = 'flex';
                document.getElementById('quizScreen').style.display = 'none';
                document.getElementById('quizResultScreen').style.display = 'none';
            } else {
                navigateTo('courseSelection');
            }
        });
    });
    
    // Career quiz initialization
    initCareerQuiz();
    
    // College course selection
    document.querySelectorAll('#courseSelection .course-card').forEach(card => {
        card.addEventListener('click', () => {
            const course = card.dataset.course;
            AppState.currentUser.educationLevel = 'college';
            AppState.currentUser.selectedCourse = course;
            AppState.save();
            
            showNotification(`${course} selected!`);
            setTimeout(() => {
                loadDashboard();
                navigateTo('mainDashboard');
            }, 1000);
        });
    });
}

// ==================== COLLEGE FROM QUIZ ====================
function loadCollegeFromQuiz() {
    const profile = AppState.quizTopProfile;
    if (!profile) return;

    const suggestedCourses = profile.courses;
    document.getElementById('cfqTitle').textContent = `Best Colleges for ${profile.label}`;
    document.getElementById('cfqSubtitle').textContent = `Showing colleges that offer: ${suggestedCourses.join(', ')}`;

    const matched = colleges.filter(c => c.courses.some(course => suggestedCourses.includes(course)));
    const grid = document.getElementById('cfqCollegeGrid');

    grid.innerHTML = matched.length ? matched.map(college => `
        <div class="course-card" style="text-align:left; cursor:default;">
            <div class="course-icon"><i class="fas fa-university"></i></div>
            <h3>${college.name}</h3>
            <p>${college.location}</p>
            <div style="font-size:0.85rem; color:var(--text-dim); margin-bottom:8px;">
                <div><i class="fas fa-trophy" style="width:16px"></i> Rank: ${college.ranking}</div>
                <div><i class="fas fa-dollar-sign" style="width:16px"></i> ${college.fees}</div>
                <div><i class="fas fa-calendar" style="width:16px"></i> Deadline: ${new Date(college.deadline).toLocaleDateString()}</div>
                <div style="margin-top:6px;"><strong>Courses:</strong> ${college.courses.join(', ')}</div>
            </div>
            <button class="btn-select" style="width:100%; margin-top:10px;" onclick="selectCollegeFromQuiz(${college.id}, '${college.name}')">
                <i class="fas fa-check"></i> Select This College
            </button>
        </div>
    `).join('') : '<p style="color:var(--text-dim); grid-column:1/-1; text-align:center;">No colleges found for this path. Try exploring all colleges from the dashboard.</p>';
}

function selectCollegeFromQuiz(collegeId, collegeName) {
    if (!AppState.savedColleges.includes(collegeId)) {
        AppState.savedColleges.push(collegeId);
    }
    AppState.currentUser.selectedCollege = collegeName;
    AppState.save();
    showNotification(`${collegeName} selected! Welcome aboard 🎓`);
    setTimeout(() => {
        loadDashboard();
        navigateTo('mainDashboard');
    }, 1200);
}

// ==================== CAREER QUIZ ====================
const quizQuestions = [
    { q: "When you're free on a weekend, what do you naturally gravitate towards?", options: ["Building or fixing something", "Reading, writing, or researching", "Helping or advising friends", "Analysing numbers or patterns"], weights: [{tech:2,eng:2},{arts:2,law:1},{psych:2,med:1},{biz:2,sci:2}] },
    { q: "A friend needs urgent advice. What kind of advice do you give best?", options: ["Technical or how-to guidance", "Emotional or personal support", "Legal or ethical perspective", "Financial or strategic planning"], weights: [{tech:2,eng:1},{psych:2,med:1},{law:2},{biz:2,comm:1}] },
    { q: "Which school subject felt most effortless?", options: ["Mathematics or Physics", "Biology or Chemistry", "History, Literature or Languages", "Economics or Business Studies"], weights: [{tech:2,eng:2,sci:1},{sci:2,med:2},{arts:2,law:1},{biz:2,comm:2}] },
    { q: "If you could only watch one type of content, what would it be?", options: ["Tech reviews, coding tutorials", "Documentaries about nature or medicine", "True crime, debates or news analysis", "Business success stories or investing"], weights: [{tech:2},{sci:2,med:2},{law:2,psych:1},{biz:2,comm:1}] },
    { q: "How do you prefer to make decisions?", options: ["Through logical analysis and data", "Based on gut feeling and empathy", "After thorough research of rules/ethics", "By calculating risks and rewards"], weights: [{tech:2,sci:2},{psych:2,med:1},{law:2},{biz:2,comm:1}] },
    { q: "What role do you usually take in a group project?", options: ["The builder – coding, designing, making", "The researcher – gathering information", "The mediator – resolving disagreements", "The planner – budgets and timelines"], weights: [{tech:2,eng:2},{sci:2,arts:1},{law:1,psych:2},{biz:2,comm:2}] },
    { q: "Which of these problems excites you most to solve?", options: ["Making a machine or app work better", "Understanding how the human body works", "Proving or disproving someone's argument", "Growing a business from scratch"], weights: [{tech:2,eng:2},{sci:2,med:2},{law:2,psych:1},{biz:2,comm:2}] },
    { q: "How comfortable are you with long periods of deep reading?", options: ["I love it – give me technical docs", "Only if it's about science or research", "Very comfortable – I enjoy law/history texts", "I prefer charts, summaries, and reports"], weights: [{tech:1,eng:1},{sci:2,med:2},{law:2,arts:1},{biz:2,comm:1}] },
    { q: "Which of these future job titles sounds most appealing?", options: ["Software Architect", "Research Scientist", "Senior Advocate / Judge", "Chief Financial Officer"], weights: [{tech:3},{sci:3,med:2},{law:3},{biz:3,comm:2}] },
    { q: "When something goes wrong, you tend to:", options: ["Debug it systematically step by step", "Look up studies or research on causes", "Think about who's responsible and why", "Calculate damage and plan recovery"], weights: [{tech:2,eng:2},{sci:2,med:1},{law:2,psych:1},{biz:2,comm:1}] },
    { q: "Which environment would you thrive in most?", options: ["A modern tech office or startup", "A lab, hospital, or research facility", "A courtroom, firm, or government office", "A trading floor, boardroom, or agency"], weights: [{tech:2,eng:2},{sci:2,med:3},{law:3},{biz:3,comm:2}] },
    { q: "How do you feel about presenting or public speaking?", options: ["I'd rather let the code speak for itself", "I'm okay if it's about my research", "I love arguing and persuading people", "I'm confident pitching ideas or data"], weights: [{tech:1,eng:1},{sci:1,med:1},{law:3,psych:1},{biz:2,comm:2}] },
    { q: "What motivates you most in a career?", options: ["Creating innovative solutions", "Making scientific breakthroughs", "Upholding justice and rights", "Building wealth and business growth"], weights: [{tech:2,eng:2},{sci:3,med:2},{law:3,psych:2},{biz:3,comm:2}] },
    { q: "Which skill do you want to develop the most?", options: ["Programming or engineering design", "Research methodology and analysis", "Legal reasoning and argumentation", "Leadership and financial acumen"], weights: [{tech:3,eng:2},{sci:2,med:2},{law:3},{biz:3,comm:2}] },
    { q: "How important is job security to you?", options: ["Very – I want stable, in-demand skills", "High – research roles are niche but stable", "Extremely – law is a respected profession", "Moderate – I'm okay with entrepreneurial risk"], weights: [{tech:2,eng:2},{sci:2,med:3},{law:3},{biz:2,comm:1}] },
    { q: "Do you enjoy working with people's emotions and mental states?", options: ["Not really – I prefer systems and logic", "Somewhat – in patient or client care", "Yes, understanding people helps my work", "Only in leadership or negotiation contexts"], weights: [{tech:1,eng:1},{med:2,sci:1},{psych:3,law:1},{biz:1,comm:2}] },
    { q: "What kind of impact do you want your work to have?", options: ["Automate and digitise the world", "Cure diseases or advance knowledge", "Protect people's rights and liberties", "Drive economic growth and prosperity"], weights: [{tech:3,eng:2},{sci:2,med:3},{law:3,psych:2},{biz:3,comm:2}] },
    { q: "Which of these books would you read for fun?", options: ["'Clean Code' or 'The Art of Electronics'", "'A Brief History of Time' or 'Being Mortal'", "'To Kill a Mockingbird' or 'The Anatomy of Evil'", "'Think and Grow Rich' or 'Zero to One'"], weights: [{tech:2,eng:2},{sci:2,med:2},{law:2,psych:2},{biz:3,comm:2}] },
    { q: "How do you handle numbers and statistics?", options: ["Love them – algorithms and data structures", "Use them for experiments and findings", "Use them only when needed in cases", "Live by them – finance and forecasting"], weights: [{tech:2,sci:1},{sci:2,med:1},{law:1},{biz:3,comm:2}] },
    { q: "Where do you see yourself in 15 years?", options: ["Leading an engineering or tech team", "Running a research lab or clinic", "Being a partner at a top law firm", "Owning a business or heading a corporation"], weights: [{tech:3,eng:3},{sci:2,med:3},{law:3,psych:2},{biz:3,comm:2}] }
];

const careerProfiles = {
    tech:  { label: 'Software & Technology',  icon: 'fa-laptop-code',   color: '#6366f1', careers: [1, 2],    courses: ['BCA', 'Engineering'], desc: 'You love building, problem-solving, and working with systems. A future in software, data, or engineering awaits.' },
    eng:   { label: 'Engineering',             icon: 'fa-cogs',          color: '#8b5cf6', careers: [1],       courses: ['Engineering'],        desc: 'You are methodical, precise, and love applied sciences. Engineering suits your analytical and creative mindset.' },
    sci:   { label: 'Science & Research',      icon: 'fa-flask',         color: '#10b981', careers: [2],       courses: ['BSc'],                 desc: 'Curiosity drives you. You love investigating the unknown and turning research into real-world breakthroughs.' },
    med:   { label: 'Healthcare & Medicine',   icon: 'fa-heartbeat',     color: '#ef4444', careers: [4],       courses: ['BSc'],                 desc: 'Compassion and science combined. You want to understand the human body and make people\'s lives better.' },
    law:   { label: 'Law & Justice',           icon: 'fa-balance-scale', color: '#f59e0b', careers: [3],       courses: ['Law'],                 desc: 'You think critically, argue logically, and care deeply about rights and justice. Law is your calling.' },
    psych: { label: 'Psychology & Counselling',icon: 'fa-brain',         color: '#ec4899', careers: [4],       courses: ['Psychology', 'BA'],    desc: 'You understand people deeply and want to help them navigate life\'s challenges through therapy or counselling.' },
    biz:   { label: 'Business & Finance',      icon: 'fa-chart-line',    color: '#0ea5e9', careers: [5, 6],    courses: ['BBA', 'Commerce'],    desc: 'You\'re driven by strategy, growth, and numbers. A dynamic business or finance career is your path.' },
    comm:  { label: 'Commerce & Management',   icon: 'fa-briefcase',     color: '#14b8a6', careers: [5, 6],    courses: ['Commerce', 'BBA'],    desc: 'Organised, people-oriented, and commercially savvy — you\'ll excel in management, accounting, or trade.' },
    arts:  { label: 'Arts & Humanities',       icon: 'fa-feather-alt',   color: '#a78bfa', careers: [3],       courses: ['BA'],                 desc: 'Creative, empathetic, and a deep thinker. You express ideas powerfully through words, culture, and social inquiry.' }
};

let quizState = { current: 0, answers: [], scores: {} };

function initCareerQuiz() {
    document.getElementById('startQuizBtn').addEventListener('click', startQuiz);
    document.getElementById('quizBackBtn').addEventListener('click', quizBack);
}

function startQuiz() {
    quizState = { current: 0, answers: [], scores: { tech:0, eng:0, sci:0, med:0, law:0, psych:0, biz:0, comm:0, arts:0 } };
    document.getElementById('quizIntroScreen').style.display = 'none';
    document.getElementById('quizResultScreen').style.display = 'none';
    document.getElementById('quizScreen').style.display = 'block';
    renderQuizQuestion();
}

function renderQuizQuestion() {
    const q = quizQuestions[quizState.current];
    const total = quizQuestions.length;
    const pct = Math.round((quizState.current / total) * 100);

    document.getElementById('quizQuestionCounter').textContent = `Question ${quizState.current + 1} / ${total}`;
    document.getElementById('quizProgressPct').textContent = `${pct}%`;
    document.getElementById('quizProgressFill').style.width = `${pct}%`;
    document.getElementById('quizQNumber').textContent = `Q${quizState.current + 1}`;
    document.getElementById('quizQuestionText').textContent = q.q;
    document.getElementById('quizBackBtn').style.display = quizState.current > 0 ? 'flex' : 'none';

    const optionsEl = document.getElementById('quizOptions');
    optionsEl.innerHTML = '';
    q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option-btn' + (quizState.answers[quizState.current] === idx ? ' selected' : '');
        btn.innerHTML = `<span class="quiz-opt-letter">${String.fromCharCode(65+idx)}</span><span>${opt}</span>`;
        btn.addEventListener('click', () => selectQuizOption(idx));
        optionsEl.appendChild(btn);
    });

    // Animate card
    const card = document.getElementById('quizCard');
    card.classList.remove('quiz-slide-in');
    void card.offsetWidth;
    card.classList.add('quiz-slide-in');
}

function selectQuizOption(idx) {
    const q = quizQuestions[quizState.current];
    quizState.answers[quizState.current] = idx;

    // Highlight selected
    document.querySelectorAll('.quiz-option-btn').forEach((b, i) => {
        b.classList.toggle('selected', i === idx);
    });

    setTimeout(() => {
        if (quizState.current < quizQuestions.length - 1) {
            quizState.current++;
            renderQuizQuestion();
        } else {
            computeQuizResults();
        }
    }, 380);
}

function quizBack() {
    if (quizState.current > 0) {
        quizState.current--;
        renderQuizQuestion();
    }
}

function computeQuizResults() {
    // Reset scores
    Object.keys(quizState.scores).forEach(k => quizState.scores[k] = 0);

    quizQuestions.forEach((q, qi) => {
        const answer = quizState.answers[qi];
        if (answer !== undefined && q.weights[answer]) {
            Object.entries(q.weights[answer]).forEach(([key, val]) => {
                if (quizState.scores[key] !== undefined) quizState.scores[key] += val;
            });
        }
    });

    // Sort profiles by score
    const sorted = Object.entries(quizState.scores)
        .sort((a, b) => b[1] - a[1])
        .filter(([k]) => careerProfiles[k]);

    const topKey = sorted[0][0];
    const topProfile = careerProfiles[topKey];
    AppState.quizTopCareerKey = topKey;
    AppState.quizTopProfile = topProfile;
    AppState.save();

    showQuizResults(sorted.slice(0, 3));
}

function showQuizResults(topThree) {
    document.getElementById('quizScreen').style.display = 'none';
    document.getElementById('quizResultScreen').style.display = 'block';

    const topProfile = careerProfiles[topThree[0][0]];
    document.getElementById('quizResultIcon').innerHTML = `<i class="fas ${topProfile.icon}" style="color:${topProfile.color}"></i>`;
    document.getElementById('quizResultSub').textContent = topProfile.desc;

    const matchesHTML = topThree.map(([key, score], rank) => {
        const p = careerProfiles[key];
        const maxScore = 60;
        const pct = Math.min(Math.round((score / maxScore) * 100), 100);
        return `
            <div class="quiz-match-row ${rank === 0 ? 'top-match' : ''}">
                <div class="quiz-match-icon" style="background:${p.color}22; color:${p.color}">
                    <i class="fas ${p.icon}"></i>
                </div>
                <div class="quiz-match-info">
                    <div class="quiz-match-label">${rank === 0 ? '🏆 Best Match: ' : ''}${p.label}</div>
                    <div class="quiz-match-bar-wrap">
                        <div class="quiz-match-bar" style="width:${pct}%; background:${p.color}"></div>
                    </div>
                    <div class="quiz-match-courses">Suggested: ${p.courses.join(', ')}</div>
                </div>
                <div class="quiz-match-pct" style="color:${p.color}">${pct}%</div>
            </div>`;
    }).join('');

    document.getElementById('quizTopMatches').innerHTML = matchesHTML;

    document.getElementById('exploreMoreBtn').onclick = () => {
        AppState.currentUser.educationLevel = 'school';
        AppState.currentUser.selectedClass = 'Career Explorer';
        AppState.save();
        loadDashboard();
        navigateTo('mainDashboard');
        setTimeout(() => {
            document.querySelector('[data-page="career"]').click();
        }, 200);
    };

    document.getElementById('selectCareerBtn').onclick = () => {
        AppState.currentUser.educationLevel = 'school';
        AppState.currentUser.selectedClass = topProfile.label;
        AppState.save();
        showNotification(`Career path set: ${topProfile.label}!`);
        setTimeout(() => navigateTo('collegeFromQuiz'), 600);
    };

    document.getElementById('retakeQuizBtn').onclick = () => {
        document.getElementById('quizResultScreen').style.display = 'none';
        document.getElementById('quizIntroScreen').style.display = 'flex';
    };
}

// ==================== DASHBOARD ====================
function loadDashboard() {
    document.getElementById('mainDashboard').classList.add('active');
    
    if (AppState.currentUser) {
        document.getElementById('userNameDisplay').textContent = AppState.currentUser.fullName;
    }
    
    initDashboardNavigation();
    loadDashboardContent();
}

function initDashboardNavigation() {
    document.querySelectorAll('.nav-item:not(.logout)').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const page = item.dataset.page;
            
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            document.getElementById('pageTitle').textContent = item.querySelector('span').textContent;
            
            loadPageContent(page);
        });
    });
    
    document.getElementById('logoutBtn').addEventListener('click', () => {
        if (confirm('Are you sure you want to logout?')) {
            navigateTo('authPage');
            showNotification('Logged out successfully');
        }
    });
    
    document.getElementById('themeToggle').addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const icon = document.querySelector('#themeToggle i');
        icon.classList.toggle('fa-moon');
        icon.classList.toggle('fa-sun');
    });
    
    document.getElementById('mobileMenuToggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('active');
    });
}

function loadPageContent(page) {
    AppState.currentPage = page;
    
    switch(page) {
        case 'dashboard':
            loadDashboardContent();
            break;
        case 'career':
            loadCareerExplorer();
            break;
        case 'college':
            loadCollegeExplorer();
            break;
        case 'deadlines':
            loadDeadlineTracker();
            break;
        case 'learning':
            loadLearningHub();
            break;
        case 'profile':
            loadProfile();
            break;
        case 'switch':
            loadSwitchCourse();
            break;
    }
}

function loadDashboardContent() {
    const user = AppState.currentUser;
    const selectedCourse = user.selectedCourse || user.selectedClass || 'Not Selected';
    
    const content = `
        <div class="dashboard-grid">
            <div class="widget">
                <div class="widget-header">
                    <div>
                        <h3 class="widget-title">Welcome Back!</h3>
                        <p class="stat-label">User ID: ${user.userId}</p>
                    </div>
                    <div class="widget-icon">
                        <i class="fas fa-user"></i>
                    </div>
                </div>
                <div class="stat-number">${user.fullName}</div>
                <p class="stat-label">Currently studying: ${selectedCourse}</p>
            </div>
            
            <div class="widget">
                <div class="widget-header">
                    <h3 class="widget-title">Progress</h3>
                    <div class="widget-icon">
                        <i class="fas fa-chart-line"></i>
                    </div>
                </div>
                <div class="stat-number">75%</div>
                <p class="stat-label">Course Completion</p>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: 75%"></div>
                </div>
            </div>
            
            <div class="widget">
                <div class="widget-header">
                    <h3 class="widget-title">Saved Careers</h3>
                    <div class="widget-icon">
                        <i class="fas fa-briefcase"></i>
                    </div>
                </div>
                <div class="stat-number">${AppState.savedCareers.length}</div>
                <p class="stat-label">Career paths saved</p>
            </div>
            
            <div class="widget">
                <div class="widget-header">
                    <h3 class="widget-title">Saved Colleges</h3>
                    <div class="widget-icon">
                        <i class="fas fa-university"></i>
                    </div>
                </div>
                <div class="stat-number">${AppState.savedColleges.length}</div>
                <p class="stat-label">Colleges bookmarked</p>
            </div>
            
            <div class="widget">
                <div class="widget-header">
                    <h3 class="widget-title">Upcoming Deadlines</h3>
                    <div class="widget-icon">
                        <i class="fas fa-calendar-alt"></i>
                    </div>
                </div>
                <div class="stat-number">${AppState.deadlines.length}</div>
                <p class="stat-label">Important dates</p>
            </div>
            
            <div class="widget">
                <div class="widget-header">
                    <h3 class="widget-title">Learning Resources</h3>
                    <div class="widget-icon">
                        <i class="fas fa-book-open"></i>
                    </div>
                </div>
                <div class="stat-number">${AppState.notes.length}</div>
                <p class="stat-label">Study materials</p>
            </div>
        </div>
        
        <div style="margin-top: 30px;">
            <h2 style="margin-bottom: 20px;">Quick Actions</h2>
            <div class="dashboard-grid">
                <div class="widget" style="cursor: pointer;" onclick="document.querySelector('[data-page=\\"career\\"]').click()">
                    <div style="text-align: center;">
                        <i class="fas fa-search" style="font-size: 2.5rem; color: var(--primary); margin-bottom: 15px;"></i>
                        <h3>Explore Careers</h3>
                        <p class="stat-label">Discover career opportunities</p>
                    </div>
                </div>
                <div class="widget" style="cursor: pointer;" onclick="document.querySelector('[data-page=\\"college\\"]').click()">
                    <div style="text-align: center;">
                        <i class="fas fa-building" style="font-size: 2.5rem; color: var(--secondary); margin-bottom: 15px;"></i>
                        <h3>Find Colleges</h3>
                        <p class="stat-label">Compare and save colleges</p>
                    </div>
                </div>
                <div class="widget" style="cursor: pointer;" onclick="document.querySelector('[data-page=\\"deadlines\\"]').click()">
                    <div style="text-align: center;">
                        <i class="fas fa-clock" style="font-size: 2.5rem; color: var(--accent); margin-bottom: 15px;"></i>
                        <h3>Track Deadlines</h3>
                        <p class="stat-label">Never miss important dates</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('contentArea').innerHTML = content;
}

// ==================== CAREER EXPLORER ====================
function loadCareerExplorer() {
    let filteredCareers = [...careers];
    
    const renderCareers = () => {
        const careersHTML = filteredCareers.map(career => `
            <div class="career-card" onclick="showCareerDetails(${career.id})">
                <div class="career-header">
                    <h3 class="career-title">${career.title}</h3>
                    <button class="save-btn ${AppState.savedCareers.includes(career.id) ? 'saved' : ''}" 
                            onclick="event.stopPropagation(); toggleSaveCareer(${career.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
                <div class="career-info">
                    <div class="info-row">
                        <i class="fas fa-dollar-sign"></i>
                        <span>${career.salary}</span>
                    </div>
                    <div class="info-row">
                        <i class="fas fa-chart-line"></i>
                        <span>Growth: ${career.growthRate}</span>
                    </div>
                    <div class="info-row">
                        <i class="fas fa-graduation-cap"></i>
                        <span>${career.requiredDegree}</span>
                    </div>
                    <div style="margin-top: 10px; display: flex; gap: 5px; flex-wrap: wrap;">
                        ${career.skills.slice(0, 3).map(skill => `
                            <span class="badge badge-primary">${skill}</span>
                        `).join('')}
                    </div>
                </div>
            </div>
        `).join('');
        
        document.getElementById('contentArea').innerHTML = `
            <div class="search-filter-bar">
                <input type="text" class="search-input" placeholder="Search careers..." id="careerSearch">
                <select class="filter-select" id="salaryFilter">
                    <option value="">All Salaries</option>
                    <option value="high">High ($100k+)</option>
                    <option value="medium">Medium ($70k-$100k)</option>
                </select>
            </div>
            <div class="career-grid">${careersHTML}</div>
        `;
        
        document.getElementById('careerSearch').addEventListener('input', (e) => {
            const search = e.target.value.toLowerCase();
            filteredCareers = careers.filter(c => 
                c.title.toLowerCase().includes(search) ||
                c.description.toLowerCase().includes(search)
            );
            renderCareers();
        });
    };
    
    renderCareers();
}

function toggleSaveCareer(careerId) {
    const index = AppState.savedCareers.indexOf(careerId);
    if (index > -1) {
        AppState.savedCareers.splice(index, 1);
        showNotification('Career removed from saved', 'error');
    } else {
        AppState.savedCareers.push(careerId);
        showNotification('Career saved successfully!');
    }
    AppState.save();
    loadCareerExplorer();
}

function showCareerDetails(careerId) {
    const career = careers.find(c => c.id === careerId);
    if (!career) return;
    
    const modalContent = `
        <div class="modal-header">
            <h2>${career.title}</h2>
            <button class="modal-close" onclick="hideModal()">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <div style="margin-top: 20px;">
            <h3 style="margin-bottom: 10px;">Description</h3>
            <p style="color: var(--text-dim); line-height: 1.6;">${career.description}</p>
            
            <h3 style="margin-top: 25px; margin-bottom: 10px;">Salary Range</h3>
            <p style="font-size: 1.5rem; color: var(--primary); font-weight: 600;">${career.salary}</p>
            
            <h3 style="margin-top: 25px; margin-bottom: 10px;">Growth Rate</h3>
            <p style="font-size: 1.5rem; color: var(--success); font-weight: 600;">${career.growthRate}</p>
            
            <h3 style="margin-top: 25px; margin-bottom: 10px;">Required Education</h3>
            <p style="color: var(--text-dim);">${career.requiredDegree}</p>
            
            <h3 style="margin-top: 25px; margin-bottom: 10px;">Required Skills</h3>
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                ${career.skills.map(skill => `
                    <span class="badge badge-primary">${skill}</span>
                `).join('')}
            </div>
            
            <button class="btn-primary" style="margin-top: 30px;" onclick="toggleSaveCareer(${career.id}); hideModal();">
                <i class="fas fa-heart"></i>
                <span>${AppState.savedCareers.includes(career.id) ? 'Remove from Saved' : 'Save Career'}</span>
            </button>
        </div>
    `;
    
    showModal(modalContent);
}

// ==================== COLLEGE EXPLORER ====================
function loadCollegeExplorer() {
    const collegesHTML = colleges.map(college => `
        <div class="college-card">
            <div class="career-header">
                <div>
                    <h3 class="career-title">${college.name}</h3>
                    <p class="stat-label">${college.location}</p>
                </div>
                <button class="save-btn ${AppState.savedColleges.includes(college.id) ? 'saved' : ''}" 
                        onclick="toggleSaveCollege(${college.id})">
                    <i class="fas fa-bookmark"></i>
                </button>
            </div>
            <div class="career-info" style="margin-top: 15px;">
                <div class="info-row">
                    <i class="fas fa-trophy"></i>
                    <span>Ranking: ${college.ranking}</span>
                </div>
                <div class="info-row">
                    <i class="fas fa-dollar-sign"></i>
                    <span>Fees: ${college.fees}</span>
                </div>
                <div class="info-row">
                    <i class="fas fa-calendar"></i>
                    <span>Deadline: ${new Date(college.deadline).toLocaleDateString()}</span>
                </div>
                <div style="margin-top: 10px;">
                    <strong>Courses:</strong> ${college.courses.join(', ')}
                </div>
            </div>
        </div>
    `).join('');
    
    document.getElementById('contentArea').innerHTML = `
        <div class="search-filter-bar">
            <input type="text" class="search-input" placeholder="Search colleges..." id="collegeSearch">
            <button class="btn-primary" style="width: auto; margin: 0;" onclick="showCompareColleges()">
                <i class="fas fa-balance-scale"></i>
                <span>Compare Colleges</span>
            </button>
        </div>
        <div class="college-grid">${collegesHTML}</div>
    `;
}

function toggleSaveCollege(collegeId) {
    const index = AppState.savedColleges.indexOf(collegeId);
    if (index > -1) {
        AppState.savedColleges.splice(index, 1);
        showNotification('College removed from saved', 'error');
    } else {
        AppState.savedColleges.push(collegeId);
        showNotification('College saved successfully!');
    }
    AppState.save();
    loadCollegeExplorer();
}

function showCompareColleges() {
    const options = colleges.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    
    const modalContent = `
        <div class="modal-header">
            <h2>Compare Colleges</h2>
            <button class="modal-close" onclick="hideModal()">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <div style="margin-top: 20px;">
            <div class="form-group">
                <label>College 1</label>
                <select id="compare1" class="filter-select" style="width: 100%;">
                    <option value="">Select college...</option>
                    ${options}
                </select>
            </div>
            <div class="form-group">
                <label>College 2</label>
                <select id="compare2" class="filter-select" style="width: 100%;">
                    <option value="">Select college...</option>
                    ${options}
                </select>
            </div>
            <button class="btn-primary" onclick="performComparison()">
                <span>Compare</span>
                <i class="fas fa-arrow-right"></i>
            </button>
        </div>
        <div id="comparisonResult"></div>
    `;
    
    showModal(modalContent);
}

function performComparison() {
    const id1 = parseInt(document.getElementById('compare1').value);
    const id2 = parseInt(document.getElementById('compare2').value);
    
    if (!id1 || !id2) {
        showNotification('Please select both colleges', 'error');
        return;
    }
    
    const college1 = colleges.find(c => c.id === id1);
    const college2 = colleges.find(c => c.id === id2);
    
    const comparisonHTML = `
        <div class="compare-container" style="margin-top: 30px;">
            <div class="college-card">
                <h3>${college1.name}</h3>
                <div class="career-info" style="margin-top: 15px;">
                    <div class="info-row"><strong>Ranking:</strong> ${college1.ranking}</div>
                    <div class="info-row"><strong>Fees:</strong> ${college1.fees}</div>
                    <div class="info-row"><strong>Deadline:</strong> ${new Date(college1.deadline).toLocaleDateString()}</div>
                    <div class="info-row"><strong>Courses:</strong> ${college1.courses.join(', ')}</div>
                </div>
            </div>
            <div class="college-card">
                <h3>${college2.name}</h3>
                <div class="career-info" style="margin-top: 15px;">
                    <div class="info-row"><strong>Ranking:</strong> ${college2.ranking}</div>
                    <div class="info-row"><strong>Fees:</strong> ${college2.fees}</div>
                    <div class="info-row"><strong>Deadline:</strong> ${new Date(college2.deadline).toLocaleDateString()}</div>
                    <div class="info-row"><strong>Courses:</strong> ${college2.courses.join(', ')}</div>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('comparisonResult').innerHTML = comparisonHTML;
}

// ==================== DEADLINE TRACKER ====================
function loadDeadlineTracker() {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();
    
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                        'July', 'August', 'September', 'October', 'November', 'December'];
    
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    
    let calendarHTML = '';
    const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    dayHeaders.forEach(day => {
        calendarHTML += `<div class="calendar-day-header">${day}</div>`;
    });
    
    for (let i = 0; i < firstDay; i++) {
        calendarHTML += `<div class="calendar-day"></div>`;
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
        const isToday = day === currentDate.getDate() ? 'today' : '';
        const hasDeadline = AppState.deadlines.some(d => {
            const deadlineDate = new Date(d.date);
            return deadlineDate.getDate() === day && 
                   deadlineDate.getMonth() === currentMonth &&
                   deadlineDate.getFullYear() === currentYear;
        }) ? 'has-deadline' : '';
        
        calendarHTML += `<div class="calendar-day ${isToday} ${hasDeadline}">${day}</div>`;
    }
    
    const deadlinesList = AppState.deadlines.map(deadline => `
        <div class="widget" style="margin-bottom: 15px;">
            <div style="display: flex; justify-content: space-between; align-items: start;">
                <div>
                    <h4>${deadline.title}</h4>
                    <p class="stat-label">${deadline.type}</p>
                    <p class="stat-label">${new Date(deadline.date).toLocaleDateString()}</p>
                </div>
                <button class="icon-btn" onclick="deleteDeadline('${deadline.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    document.getElementById('contentArea').innerHTML = `
        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 30px;">
            <div class="calendar-container">
                <div class="calendar-header">
                    <h2>${monthNames[currentMonth]} ${currentYear}</h2>
                    <button class="btn-primary" style="width: auto; margin: 0;" onclick="showAddDeadline()">
                        <i class="fas fa-plus"></i>
                        <span>Add Deadline</span>
                    </button>
                </div>
                <div class="calendar-grid">
                    ${calendarHTML}
                </div>
            </div>
            <div>
                <h3 style="margin-bottom: 20px;">Upcoming Deadlines</h3>
                ${deadlinesList || '<p class="stat-label">No deadlines yet</p>'}
            </div>
        </div>
    `;
}

function showAddDeadline() {
    const modalContent = `
        <div class="modal-header">
            <h2>Add Deadline</h2>
            <button class="modal-close" onclick="hideModal()">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <form id="deadlineForm" style="margin-top: 20px;">
            <div class="form-group">
                <label>Title</label>
                <input type="text" id="deadlineTitle" required placeholder="e.g., College Application">
            </div>
            <div class="form-group">
                <label>Type</label>
                <select id="deadlineType" class="filter-select" style="width: 100%;">
                    <option value="Application">Application</option>
                    <option value="Scholarship">Scholarship</option>
                    <option value="Exam">Exam</option>
                    <option value="Assignment">Assignment</option>
                </select>
            </div>
            <div class="form-group">
                <label>Date</label>
                <input type="date" id="deadlineDate" required>
            </div>
            <button type="submit" class="btn-primary">
                <span>Add Deadline</span>
                <i class="fas fa-check"></i>
            </button>
        </form>
    `;
    
    showModal(modalContent);
    
    document.getElementById('deadlineForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const deadline = {
            id: Date.now().toString(),
            title: document.getElementById('deadlineTitle').value,
            type: document.getElementById('deadlineType').value,
            date: document.getElementById('deadlineDate').value
        };
        
        AppState.deadlines.push(deadline);
        AppState.save();
        
        hideModal();
        showNotification('Deadline added successfully!');
        loadDeadlineTracker();
    });
}

function deleteDeadline(deadlineId) {
    if (confirm('Delete this deadline?')) {
        AppState.deadlines = AppState.deadlines.filter(d => d.id !== deadlineId);
        AppState.save();
        showNotification('Deadline deleted', 'error');
        loadDeadlineTracker();
    }
}

// ==================== LEARNING HUB ====================
function loadLearningHub() {
    const notesHTML = AppState.notes.map(note => `
        <div class="note-card">
            <div class="note-header">
                <div>
                    <h4>${note.title}</h4>
                    <p class="stat-label">${note.subject}</p>
                </div>
                <div class="note-actions">
                    <button class="icon-btn" onclick="toggleBookmark('${note.id}')">
                        <i class="fas fa-bookmark ${note.bookmarked ? 'saved' : ''}"></i>
                    </button>
                    <button class="icon-btn" onclick="deleteNote('${note.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <div style="display: flex; gap: 8px; margin-top: 10px;">
                <span class="badge badge-primary">${note.type}</span>
                ${note.free ? '<span class="badge" style="background: var(--success); color: white;">Free</span>' : 
                              '<span class="badge" style="background: var(--warning); color: white;">Paid</span>'}
            </div>
        </div>
    `).join('');
    
    document.getElementById('contentArea').innerHTML = `
        <div class="search-filter-bar">
            <input type="text" class="search-input" placeholder="Search notes..." id="notesSearch">
            <select class="filter-select" id="subjectFilter">
                <option value="">All Subjects</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Science">Science</option>
                <option value="English">English</option>
                <option value="History">History</option>
            </select>
            <button class="btn-primary" style="width: auto; margin: 0;" onclick="showAddNote()">
                <i class="fas fa-plus"></i>
                <span>Add Note</span>
            </button>
        </div>
        <div class="notes-grid">
            ${notesHTML || '<p class="stat-label">No notes yet. Add your first study material!</p>'}
        </div>
    `;
}

function showAddNote() {
    const modalContent = `
        <div class="modal-header">
            <h2>Add Study Material</h2>
            <button class="modal-close" onclick="hideModal()">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <form id="noteForm" style="margin-top: 20px;">
            <div class="form-group">
                <label>Title</label>
                <input type="text" id="noteTitle" required placeholder="e.g., Calculus Notes Chapter 1">
            </div>
            <div class="form-group">
                <label>Subject</label>
                <select id="noteSubject" class="filter-select" style="width: 100%;">
                    <option value="Mathematics">Mathematics</option>
                    <option value="Science">Science</option>
                    <option value="English">English</option>
                    <option value="History">History</option>
                    <option value="Programming">Programming</option>
                </select>
            </div>
            <div class="form-group">
                <label>Type</label>
                <select id="noteType" class="filter-select" style="width: 100%;">
                    <option value="PDF">PDF</option>
                    <option value="Video">Video</option>
                    <option value="Article">Article</option>
                </select>
            </div>
            <div class="form-group">
                <label>
                    <input type="checkbox" id="noteFree" checked>
                    Free Resource
                </label>
            </div>
            <button type="submit" class="btn-primary">
                <span>Add Material</span>
                <i class="fas fa-check"></i>
            </button>
        </form>
    `;
    
    showModal(modalContent);
    
    document.getElementById('noteForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const note = {
            id: Date.now().toString(),
            title: document.getElementById('noteTitle').value,
            subject: document.getElementById('noteSubject').value,
            type: document.getElementById('noteType').value,
            free: document.getElementById('noteFree').checked,
            bookmarked: false
        };
        
        AppState.notes.push(note);
        AppState.save();
        
        hideModal();
        showNotification('Study material added!');
        loadLearningHub();
    });
}

function toggleBookmark(noteId) {
    const note = AppState.notes.find(n => n.id === noteId);
    if (note) {
        note.bookmarked = !note.bookmarked;
        AppState.save();
        loadLearningHub();
    }
}

function deleteNote(noteId) {
    if (confirm('Delete this note?')) {
        AppState.notes = AppState.notes.filter(n => n.id !== noteId);
        AppState.save();
        showNotification('Note deleted', 'error');
        loadLearningHub();
    }
}

// ==================== PROFILE ====================
function loadProfile() {
    const user = AppState.currentUser;
    
    document.getElementById('contentArea').innerHTML = `
        <div class="glass-card" style="max-width: 600px; margin: 0 auto;">
            <h2 style="margin-bottom: 30px;">Profile Information</h2>
            <div style="display: grid; gap: 20px;">
                <div>
                    <label class="stat-label">User ID</label>
                    <p style="font-size: 1.2rem; font-weight: 600;">${user.userId}</p>
                </div>
                <div>
                    <label class="stat-label">Full Name</label>
                    <p style="font-size: 1.2rem;">${user.fullName}</p>
                </div>
                <div>
                    <label class="stat-label">Username</label>
                    <p style="font-size: 1.2rem;">${user.username}</p>
                </div>
                <div>
                    <label class="stat-label">Email</label>
                    <p style="font-size: 1.2rem;">${user.email}</p>
                </div>
                <div>
                    <label class="stat-label">Phone</label>
                    <p style="font-size: 1.2rem;">${user.phone}</p>
                </div>
                <div>
                    <label class="stat-label">Age</label>
                    <p style="font-size: 1.2rem;">${user.age} years</p>
                </div>
                <div>
                    <label class="stat-label">Education Level</label>
                    <p style="font-size: 1.2rem;">${user.educationLevel === 'school' ? 'School' : 'College'}</p>
                </div>
                <div>
                    <label class="stat-label">Selected Course/Class</label>
                    <p style="font-size: 1.2rem;">${user.selectedCourse || user.selectedClass}</p>
                </div>
                <div>
                    <label class="stat-label">Member Since</label>
                    <p style="font-size: 1.2rem;">${new Date(user.createdAt).toLocaleDateString()}</p>
                </div>
            </div>
        </div>
    `;
}

// ==================== SWITCH COURSE ====================
function loadSwitchCourse() {
    document.getElementById('contentArea').innerHTML = `
        <div style="max-width: 1000px; margin: 0 auto;">
            <h2 style="margin-bottom: 30px;">Switch Your Course or Class</h2>
            <p style="color: var(--text-dim); margin-bottom: 40px;">
                Change your current course selection. Your saved data will be preserved.
            </p>
            
            <div class="selection-grid">
                <div class="selection-card" onclick="navigateTo('schoolSelection'); document.getElementById('quizIntroScreen').style.display='flex'; document.getElementById('quizScreen').style.display='none'; document.getElementById('quizResultScreen').style.display='none';">
                    <div class="card-icon">
                        <i class="fas fa-compass"></i>
                    </div>
                    <h2>Career Discovery Quiz</h2>
                    <p>Retake the 20-question quiz to find your ideal career</p>
                    <button class="btn-select">Take Quiz</button>
                </div>
                <div class="selection-card" onclick="navigateTo('courseSelection')">
                    <div class="card-icon">
                        <i class="fas fa-university"></i>
                    </div>
                    <h2>Switch to College</h2>
                    <p>Choose from BCA, BSc, Law, etc.</p>
                    <button class="btn-select">Switch</button>
                </div>
            </div>
        </div>
    `;
}

// ==================== INITIALIZATION ====================
function init() {
    AppState.load();
    initOpeningAnimation();
    initAuth();
    initEducationSelection();
    
    document.getElementById('modalOverlay').addEventListener('click', (e) => {
        if (e.target.id === 'modalOverlay') {
            hideModal();
        }
    });
}

document.addEventListener('DOMContentLoaded', init);
