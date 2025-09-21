// SAI TalentRack - Sports Talent Assessment Platform
// Enhanced JavaScript Application with Admin Functionality

// Global State Management
let currentUser = null;
let currentAdmin = null;
let currentSection = 'welcome';
let isTestInProgress = false;
let testTimer = null;
let testStartTime = 0;
let selectedTestId = null;
let performanceChart = null;
let progressChart = null;
let adminPerformanceChart = null;
let geographicChart = null;
let categoryChart = null;

// Application Data with SAI Admin Credentials
const appData = {
  adminCredentials: [
    {
      username: "admin@sai.gov.in",
      password: "SAI2024Admin",
      name: "SAI Administrator",
      role: "Administrator",
      permissions: ["all_access", "user_management", "analytics", "reports"]
    },
    {
      username: "coach@sai.gov.in", 
      password: "SAICoach123",
      name: "Dr. Rajesh Kumar",
      role: "Head Coach",
      permissions: ["candidate_view", "analytics", "test_management"]
    },
    {
      username: "director@sai.gov.in",
      password: "SAIDirector456", 
      name: "Ms. Priya Sharma",
      role: "Regional Director",
      permissions: ["all_access", "strategic_reports", "talent_identification"]
    }
  ],

  users: [
    {
      id: "user_001",
      firstName: "Arjun",
      lastName: "Patel", 
      email: "arjun.patel@email.com",
      password: "candidate123",
      age: 18,
      gender: "Male",
      height: 175,
      weight: 65,
      city: "Mumbai",
      state: "Maharashtra",
      sports: ["Athletics", "Football"],
      experience: "Intermediate",
      totalTests: 12,
      averageScore: 78.5,
      rank: 15,
      joinDate: "2024-08-15",
      personalBests: {
        vertical_jump: 58,
        shuttle_run: 26.8,
        sit_ups: 42,
        push_ups: 38
      },
      testHistory: [
        { testId: "vertical_jump", score: 58, date: "2024-12-01", category: "Good", percentile: 75 },
        { testId: "shuttle_run", score: 26.8, date: "2024-12-02", category: "Very Good", percentile: 82 },
        { testId: "push_ups", score: 38, date: "2024-12-03", category: "Excellent", percentile: 88 }
      ],
      badges: ["first_test", "consistency", "personal_best"]
    },
    {
      id: "user_002",
      firstName: "Priya",
      lastName: "Singh",
      email: "priya.singh@email.com", 
      password: "candidate123",
      age: 19,
      gender: "Female",
      height: 162,
      weight: 55,
      city: "Delhi",
      state: "Delhi",
      sports: ["Badminton", "Tennis"],
      experience: "Advanced",
      totalTests: 15,
      averageScore: 85.2,
      rank: 8,
      joinDate: "2024-09-01",
      personalBests: {
        vertical_jump: 48,
        sit_ups: 35,
        push_ups: 25
      },
      testHistory: [
        { testId: "vertical_jump", score: 48, date: "2024-12-01", category: "Excellent", percentile: 89 },
        { testId: "sit_ups", score: 35, date: "2024-12-02", category: "Good", percentile: 76 }
      ],
      badges: ["first_test", "consistency", "personal_best", "top_performer"]
    }
  ],
  
  tests: {
    vertical_jump: {
      id: "vertical_jump",
      name: "Vertical Jump Test",
      icon: "⬆️",
      category: "Power",
      duration: "2-3 minutes",
      difficulty: "Easy",
      description: "Measures explosive leg power and jumping ability",
      unit: "cm",
      instructions: [
        "Stand beside a wall with arms extended upward",
        "Mark your maximum reach height",
        "Jump as high as possible and mark the peak",
        "Measure the difference between the two marks"
      ],
      equipment: ["Wall", "Measuring tape", "Chalk"],
      benchmarks: {
        elite: { male: "70+", female: "60+" },
        excellent: { male: "60-69", female: "50-59" },
        good: { male: "50-59", female: "40-49" },
        average: { male: "40-49", female: "30-39" },
        poor: { male: "<40", female: "<30" }
      }
    },
    shuttle_run: {
      id: "shuttle_run", 
      name: "20m Shuttle Run",
      icon: "🏃‍♂️",
      category: "Agility",
      duration: "3-4 minutes",
      difficulty: "Medium",
      description: "Tests agility, speed, and directional changes",
      unit: "seconds",
      instructions: [
        "Set up two cones 20 meters apart",
        "Start at one cone, sprint to the other", 
        "Touch the cone and return to start",
        "Complete 5 rounds as fast as possible"
      ],
      equipment: ["2 Cones", "Stopwatch", "Measuring tape"],
      benchmarks: {
        elite: { male: "<25.0", female: "<27.0" },
        excellent: { male: "25.0-26.9", female: "27.0-28.9" },
        good: { male: "27.0-28.9", female: "29.0-30.9" },
        average: { male: "29.0-30.9", female: "31.0-32.9" },
        poor: { male: ">30.9", female: ">32.9" }
      }
    },
    sit_ups: {
      id: "sit_ups",
      name: "1-Minute Sit-ups",
      icon: "💪",
      category: "Strength", 
      duration: "2 minutes",
      difficulty: "Easy",
      description: "Measures core strength and abdominal endurance",
      unit: "reps",
      instructions: [
        "Lie on back with knees bent, feet flat",
        "Hands behind head or crossed on chest",
        "Lift torso up towards knees",
        "Complete maximum reps in 60 seconds"
      ],
      equipment: ["Exercise mat", "Timer"],
      benchmarks: {
        elite: { male: "55+", female: "50+" },
        excellent: { male: "45-54", female: "40-49" },
        good: { male: "35-44", female: "30-39" },
        average: { male: "25-34", female: "20-29" },
        poor: { male: "<25", female: "<20" }
      }
    },
    push_ups: {
      id: "push_ups",
      name: "Maximum Push-ups",
      icon: "🤲", 
      category: "Strength",
      duration: "3-5 minutes",
      difficulty: "Medium",
      description: "Tests upper body strength and muscular endurance",
      unit: "reps",
      instructions: [
        "Start in plank position with arms extended",
        "Lower body until chest nearly touches ground",
        "Push back up to starting position", 
        "Complete maximum reps without stopping"
      ],
      equipment: ["Exercise mat"],
      benchmarks: {
        elite: { male: "50+", female: "35+" },
        excellent: { male: "40-49", female: "25-34" },
        good: { male: "30-39", female: "20-24" },
        average: { male: "20-29", female: "15-19" },
        poor: { male: "<20", female: "<15" }
      }
    }
  },

  badges: [
    { id: "first_test", name: "Getting Started", icon: "🎯", description: "Complete your first fitness test" },
    { id: "consistency", name: "Consistent Performer", icon: "🔥", description: "Complete 3 tests this week" },
    { id: "personal_best", name: "Personal Best", icon: "⭐", description: "Beat your previous best score" },
    { id: "top_performer", name: "Elite Athlete", icon: "🏆", description: "Rank in top 10% globally" },
    { id: "multi_sport", name: "Multi-Sport Athlete", icon: "🎭", description: "Complete tests in 3 different categories" },
    { id: "strength_master", name: "Strength Master", icon: "💪", description: "Excel in all strength tests" }
  ],

  performanceMetrics: {
    totalCandidates: 156,
    activeToday: 23,
    testsCompleted: 1247,
    averageScore: 76.3,
    topPerformers: 15,
    stateDistribution: {
      "Maharashtra": 34,
      "Delhi": 28,
      "Karnataka": 22,
      "Tamil Nadu": 19,
      "Punjab": 16,
      "Others": 37
    }
  }
};

// Generate Leaderboard Data
function generateLeaderboardData() {
  const leaderboardData = {};
  
  Object.keys(appData.tests).forEach(testId => {
    const test = appData.tests[testId];
    leaderboardData[testId] = [];
    
    // Add current users
    appData.users.forEach(user => {
      if (user.personalBests[testId]) {
        leaderboardData[testId].push({
          name: `${user.firstName} ${user.lastName}`,
          score: user.personalBests[testId],
          location: `${user.city}, ${user.state}`,
          gender: user.gender,
          age: user.age,
          date: new Date(2024, 11, Math.floor(Math.random() * 15) + 1).toLocaleDateString('en-IN')
        });
      }
    });
    
    // Generate additional sample data
    const sampleNames = [
      "Vikram Singh", "Sneha Reddy", "Rohit Gupta", "Kavya Nair", "Amit Sharma",
      "Pooja Patel", "Raj Kumar", "Anita Das", "Suresh Yadav", "Meera Joshi",
      "Kiran Reddy", "Deepak Singh", "Ravi Kumar", "Sonia Gupta", "Manoj Verma"
    ];
    
    const locations = [
      "Chennai, Tamil Nadu", "Hyderabad, Telangana", "Pune, Maharashtra",
      "Kolkata, West Bengal", "Ahmedabad, Gujarat", "Jaipur, Rajasthan",
      "Lucknow, Uttar Pradesh", "Bhopal, Madhya Pradesh", "Indore, Madhya Pradesh"
    ];
    
    for (let i = 0; i < 15; i++) {
      let score;
      
      switch(testId) {
        case 'vertical_jump':
          score = Math.floor(Math.random() * 40 + 30);
          break;
        case 'shuttle_run':
          score = parseFloat((Math.random() * 3 + 25).toFixed(1));
          break;
        case 'sit_ups':
          score = Math.floor(Math.random() * 35 + 25);
          break;
        case 'push_ups':
          score = Math.floor(Math.random() * 30 + 20);
          break;
      }
      
      leaderboardData[testId].push({
        name: sampleNames[i],
        score: parseFloat(score),
        location: locations[Math.floor(Math.random() * locations.length)],
        gender: Math.random() > 0.5 ? 'Male' : 'Female',
        age: Math.floor(Math.random() * 17 + 9),
        date: new Date(2024, 11, Math.floor(Math.random() * 15) + 1).toLocaleDateString('en-IN')
      });
    }
    
    // Sort the data
    leaderboardData[testId].sort((a, b) => {
      if (testId === 'shuttle_run') {
        return a.score - b.score; // Lower is better
      }
      return b.score - a.score; // Higher is better
    });
  });
  
  return leaderboardData;
}

const leaderboardData = generateLeaderboardData();

// Navigation Functions
function showSection(sectionId) {
  console.log('Showing section:', sectionId);
  
  // Access control
  if (sectionId === 'adminDashboard' && !currentAdmin) {
    showNotification('Admin access required', 'error');
    showAdminLogin();
    return;
  }
  
  if (['dashboard', 'tests', 'profile'].includes(sectionId) && !currentUser && !currentAdmin) {
    showNotification('Please sign in to access this section', 'error');
    showSignIn();
    return;
  }
  
  // Hide all sections
  document.querySelectorAll('.section').forEach(section => {
    section.classList.remove('active');
  });
  
  // Show target section
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.add('active');
    currentSection = sectionId;
    
    // Update navigation active state
    updateNavigationState(sectionId);
    
    // Initialize section-specific content
    initializeSection(sectionId);
  }
}

// Authentication Functions
function showSignUp() {
  console.log('Showing sign up modal');
  showModal('signUpModal');
}

function showSignIn() {
  console.log('Showing sign in modal');
  showModal('signInModal');
}

function showAdminLogin() {
  console.log('Showing admin login modal');
  showModal('adminLoginModal');
}

function handleSignUp(e) {
  e.preventDefault();
  console.log('Handling sign up');
  
  const formData = {
    firstName: document.getElementById('firstName').value.trim(),
    lastName: document.getElementById('lastName').value.trim(),
    email: document.getElementById('email').value.trim(),
    age: parseInt(document.getElementById('age').value),
    gender: document.getElementById('gender').value,
    height: parseInt(document.getElementById('height').value),
    weight: parseInt(document.getElementById('weight').value),
    state: document.getElementById('state').value,
    city: document.getElementById('city').value.trim(),
    experience: document.getElementById('experience').value
  };
  
  // Validate form data
  if (Object.values(formData).some(value => !value)) {
    showNotification('Please fill in all required fields', 'error');
    return;
  }
  
  // Check if email already exists
  const existingUser = appData.users.find(u => u.email === formData.email);
  if (existingUser) {
    showNotification('Email already registered. Please sign in instead.', 'error');
    return;
  }
  
  // Create new user - Profile name exactly matches first + last name
  const newUser = {
    id: `user_${Date.now()}`,
    ...formData,
    password: 'candidate123',
    sports: [],
    totalTests: 0,
    averageScore: 0,
    rank: 999,
    joinDate: new Date().toISOString().split('T')[0],
    personalBests: {},
    testHistory: [],
    badges: []
  };
  
  // Add to users array
  appData.users.push(newUser);
  currentUser = newUser;
  
  // Save to storage
  saveUserSession();
  
  closeModal('signUpModal');
  updateAuthState();
  showSection('dashboard');
  showNotification(`Welcome to SAI TalentRack, ${newUser.firstName} ${newUser.lastName}!`, 'success');
  
  // Reset form
  document.getElementById('signUpForm').reset();
}

function handleSignIn(e) {
  e.preventDefault();
  console.log('Handling sign in');
  
  const email = document.getElementById('signInEmail').value.trim();
  const password = document.getElementById('signInPassword').value.trim();
  
  // Find user
  const user = appData.users.find(u => u.email === email && u.password === password);
  
  if (user) {
    currentUser = user;
    saveUserSession();
    
    closeModal('signInModal');
    updateAuthState();
    showSection('dashboard');
    // Profile name exactly matches user's first + last name
    showNotification(`Welcome back, ${user.firstName} ${user.lastName}!`, 'success');
    
    // Reset form
    document.getElementById('signInForm').reset();
  } else {
    showNotification('Invalid email or password. Try the demo accounts provided.', 'error');
  }
}

function handleAdminLogin(e) {
  e.preventDefault();
  console.log('Handling admin login');
  
  const username = document.getElementById('adminEmail').value.trim();
  const password = document.getElementById('adminPassword').value.trim();
  
  // Find admin
  const admin = appData.adminCredentials.find(a => a.username === username && a.password === password);
  
  if (admin) {
    currentAdmin = admin;
    currentUser = null;
    
    // Save admin session
    localStorage.setItem('saiTalentRackAdmin', JSON.stringify(currentAdmin));
    
    closeModal('adminLoginModal');
    updateAuthState();
    showSection('adminDashboard');
    showNotification(`Welcome, ${admin.name} (${admin.role})`, 'success');
    
    // Reset form
    document.getElementById('adminLoginForm').reset();
  } else {
    showNotification('Invalid admin credentials. Please check your username and password.', 'error');
  }
}

function logout() {
  console.log('Logging out');
  currentUser = null;
  currentAdmin = null;
  localStorage.removeItem('saiTalentRackUser');
  localStorage.removeItem('saiTalentRackAdmin');
  updateAuthState();
  showSection('welcome');
  showNotification('Logged out successfully', 'info');
}

function checkUserSession() {
  // Check for user session
  const savedUser = localStorage.getItem('saiTalentRackUser');
  if (savedUser) {
    try {
      const userData = JSON.parse(savedUser);
      currentUser = appData.users.find(u => u.id === userData.id) || userData;
    } catch (e) {
      localStorage.removeItem('saiTalentRackUser');
    }
  }

  // Check for admin session
  const savedAdmin = localStorage.getItem('saiTalentRackAdmin');
  if (savedAdmin) {
    try {
      const adminData = JSON.parse(savedAdmin);
      currentAdmin = appData.adminCredentials.find(a => a.username === adminData.username) || adminData;
    } catch (e) {
      localStorage.removeItem('saiTalentRackAdmin');
    }
  }
}

function saveUserSession() {
  if (currentUser) {
    localStorage.setItem('saiTalentRackUser', JSON.stringify(currentUser));
  }
}

function updateAuthState() {
  const authButtons = document.getElementById('authButtons');
  const userMenu = document.getElementById('userMenu');
  const userGreeting = document.getElementById('userGreeting');
  
  // Update navigation visibility
  const candidateNavItems = ['dashboardNavLink', 'testsNavLink', 'profileNavLink'];
  const adminNavItems = ['adminNavLink'];
  const candidateBottomItems = ['bottomDashboard', 'bottomTests', 'bottomProfile'];
  const adminBottomItems = ['bottomAdmin'];
  
  if (currentAdmin) {
    // Admin logged in - hide auth buttons, show user menu
    authButtons.classList.add('hidden');
    userMenu.classList.remove('hidden');
    if (userGreeting) {
      userGreeting.textContent = `Welcome, ${currentAdmin.name}!`;
    }
    
    // Show admin nav items
    adminNavItems.forEach(id => {
      const element = document.getElementById(id);
      if (element) element.classList.remove('hidden');
    });
    adminBottomItems.forEach(id => {
      const element = document.getElementById(id);
      if (element) element.classList.remove('hidden');
    });
    
    // Hide candidate nav items
    candidateNavItems.forEach(id => {
      const element = document.getElementById(id);
      if (element) element.classList.add('hidden');
    });
    candidateBottomItems.forEach(id => {
      const element = document.getElementById(id);
      if (element) element.classList.add('hidden');
    });
    
  } else if (currentUser) {
    // Candidate logged in - hide auth buttons, show user menu
    authButtons.classList.add('hidden'); // Changed from remove to add
    userMenu.classList.remove('hidden');
    if (userGreeting) {
      userGreeting.textContent = `Welcome, ${currentUser.firstName} ${currentUser.lastName}!`;
    }
    
    // Show candidate nav items
    candidateNavItems.forEach(id => {
      const element = document.getElementById(id);
      if (element) element.classList.remove('hidden');
    });
    candidateBottomItems.forEach(id => {
      const element = document.getElementById(id);
      if (element) element.classList.remove('hidden');
    });
    
    // Hide admin nav items
    adminNavItems.forEach(id => {
      const element = document.getElementById(id);
      if (element) element.classList.add('hidden');
    });
    adminBottomItems.forEach(id => {
      const element = document.getElementById(id);
      if (element) element.classList.add('hidden');
    });
    
  } else {
    // Nobody logged in - show auth buttons, hide user menu
    authButtons.classList.remove('hidden');
    userMenu.classList.add('hidden');
    
    // Hide all protected nav items
    [...candidateNavItems, ...adminNavItems].forEach(id => {
      const element = document.getElementById(id);
      if (element) element.classList.add('hidden');
    });
    [...candidateBottomItems, ...adminBottomItems].forEach(id => {
      const element = document.getElementById(id);
      if (element) element.classList.add('hidden');
    });
  }
}


function updateNavigationState(sectionId) {
  // Update main navigation
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });
  
  // Update bottom navigation
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
  });
  
  // Set active state based on section
  const activeSelectors = {
    'welcome': '[onclick*="welcome"]',
    'dashboard': '[onclick*="dashboard"]', 
    'adminDashboard': '[onclick*="adminDashboard"]',
    'tests': '[onclick*="tests"]',
    'leaderboard': '[onclick*="leaderboard"]',
    'profile': '[onclick*="profile"]'
  };
  
  const selector = activeSelectors[sectionId];
  if (selector) {
    document.querySelectorAll(selector).forEach(element => {
      element.classList.add('active');
    });
  }
}

function initializeSection(sectionId) {
  switch(sectionId) {
    case 'dashboard':
      updateDashboard();
      break;
    case 'adminDashboard':
      updateAdminDashboard();
      break;
    case 'leaderboard':
      updateLeaderboard();
      break;
    case 'profile':
      updateProfile();
      break;
  }
}

// Add to app.js

        // Mode selection in registration form
        function selectMode(element, mode) {
          // Deselect all mode cards
          document.querySelectorAll('.mode-card').forEach(card => {
              card.classList.remove('selected');
          });
          
          // Select clicked card
          element.classList.add('selected');
          
          // Update the hidden radio input
          document.querySelectorAll('input[name="assessmentMode"]').forEach(input => {
              input.checked = (input.value === mode);
          });
      }

      // Set assessment mode on dashboard
      function setAssessmentMode(mode) {
          // Update UI
          document.getElementById('athleteModeCard').classList.toggle('selected', mode === 'athlete');
          document.getElementById('casualModeCard').classList.toggle('selected', mode === 'casual');
          
          // Save to user preferences
          if (currentUser) {
              currentUser.assessmentMode = mode;
              saveUserSession();
              
              // Show notification
              const modeName = mode === 'athlete' ? 'Athlete Mode' : 'Casual Mode';
              showNotification(`Assessment mode set to ${modeName}`, 'success');
          }
      }

      // Update user object to include assessment mode
      // In handleSignUp function, add:
      // assessmentMode: formData.assessmentMode,

      // Update test processing to check mode
      function processTestResults() {
          // Check if in casual mode
          if (currentUser.assessmentMode === 'casual') {
              // Don't update leaderboard or personal bests
              showNotification("Practice test completed! Results not saved to leaderboard.", "info");
              // Show results but don't save to history
              showTestResults(score, performance, category, percentile, test, true);
              return;
          }
          
          // Original logic for athlete mode
          // ... rest of the function
      }

      // Initialize mode selection on dashboard
      function updateDashboard() {
          // ... existing code ...
          
          // Set the current mode selection
          if (currentUser) {
              setAssessmentMode(currentUser.assessmentMode || 'athlete');
          }
          
          // ... rest of the function
      }

// Test Functions
function startTest(testId) {
  if (!currentUser) {
    showNotification('Please sign in to take tests', 'error');
    showSignIn();
    return;
  }
  
  selectedTestId = testId;
  const test = appData.tests[testId];
  
  // Update modal content
  document.getElementById('testModalTitle').textContent = test.name;
  
  // Update instructions
  const instructionsEl = document.getElementById('testInstructions');
  instructionsEl.innerHTML = `
    <h3>${test.name} Instructions</h3>
    <ol>
      ${test.instructions.map(instruction => `<li>${instruction}</li>`).join('')}
    </ol>
    <p><strong>Duration:</strong> ${test.duration}</p>
    <p><strong>Category:</strong> ${test.category}</p>
    <p><strong>Difficulty:</strong> ${test.difficulty}</p>
  `;
  
  // Update benchmarks
  const benchmarksEl = document.getElementById('benchmarkPanel');
  const userGender = currentUser.gender.toLowerCase();
  benchmarksEl.innerHTML = `
    <h4>Performance Benchmarks (${test.unit}):</h4>
    <div class="benchmark-item">
      <span>Elite:</span>
      <span>${test.benchmarks.elite[userGender] || 'N/A'}</span>
    </div>
    <div class="benchmark-item">
      <span>Excellent:</span>
      <span>${test.benchmarks.excellent[userGender] || 'N/A'}</span>
    </div>
    <div class="benchmark-item">
      <span>Good:</span>
      <span>${test.benchmarks.good[userGender] || 'N/A'}</span>
    </div>
    <div class="benchmark-item">
      <span>Average:</span>
      <span>${test.benchmarks.average[userGender] || 'N/A'}</span>
    </div>
  `;
  
  resetTestState();
  showModal('testModal');
}

function startRecording() {
  if (isTestInProgress) return;
  
  // Start countdown
  showCountdown();
}

function showCountdown() {
  const countdownOverlay = document.getElementById('countdownOverlay');
  const countdownNumber = document.getElementById('countdownNumber');
  const cameraPreview = document.getElementById('cameraPreview');
  
  countdownOverlay.classList.remove('hidden');
  cameraPreview.style.background = 'linear-gradient(135deg, #1E88E5, #32b8c6)';
  
  let count = 3;
  countdownNumber.textContent = count;
  
  const countdownInterval = setInterval(() => {
    count--;
    if (count > 0) {
      countdownNumber.textContent = count;
    } else if (count === 0) {
      countdownNumber.textContent = 'GO!';
      countdownNumber.style.color = '#4CAF50';
    } else {
      clearInterval(countdownInterval);
      countdownOverlay.classList.add('hidden');
      cameraPreview.style.background = 'linear-gradient(135deg, #f0f9ff, #e0f2fe)';
      startActualTest();
    }
  }, 1000);
}

function startActualTest() {
  isTestInProgress = true;
  testStartTime = Date.now();
  
  const startBtn = document.getElementById('startBtn');
  const stopBtn = document.getElementById('stopBtn');
  const poseStatus = document.getElementById('poseStatus');
  
  if (startBtn) startBtn.disabled = true;
  if (stopBtn) stopBtn.disabled = false;
  if (poseStatus) poseStatus.textContent = 'Test in progress... Give your best effort!';
  
  // Start timer display
  testTimer = setInterval(updateTestTimer, 100);
  
  showNotification('Test started! Give your best performance', 'success');
  
  // Auto-complete test after reasonable duration
  const testDuration = selectedTestId === 'sit_ups' ? 60000 : 
                      selectedTestId === 'push_ups' ? 180000 : 
                      selectedTestId === 'shuttle_run' ? 40000 : 30000;
  
  setTimeout(() => {
    if (isTestInProgress) {
      stopTest();
    }
  }, testDuration);
}

function stopTest() {
  if (!isTestInProgress) return;
  
  isTestInProgress = false;
  clearInterval(testTimer);
  
  const startBtn = document.getElementById('startBtn');
  const stopBtn = document.getElementById('stopBtn');
  const poseStatus = document.getElementById('poseStatus');
  
  if (startBtn) startBtn.disabled = false;
  if (stopBtn) stopBtn.disabled = true;
  if (poseStatus) poseStatus.textContent = 'Processing results...';
  
  showNotification('Test completed! Processing your results...', 'success');
  
  // Process results after delay
  setTimeout(() => {
    processTestResults();
  }, 2000);
}

function updateTestTimer() {
  const elapsed = (Date.now() - testStartTime) / 1000;
  const minutes = Math.floor(elapsed / 60);
  const seconds = (elapsed % 60).toFixed(1);
  
  const timerDisplay = document.getElementById('testTimer');
  if (timerDisplay) {
    timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(4, '0')}`;
  }
}

function resetTestState() {
  isTestInProgress = false;
  testStartTime = 0;
  
  if (testTimer) {
    clearInterval(testTimer);
  }
  
  const startBtn = document.getElementById('startBtn');
  const stopBtn = document.getElementById('stopBtn');
  const timerDisplay = document.getElementById('testTimer');
  const poseStatus = document.getElementById('poseStatus');
  const countdownOverlay = document.getElementById('countdownOverlay');
  
  if (startBtn) {
    startBtn.disabled = false;
  }
  if (stopBtn) stopBtn.disabled = true;
  if (timerDisplay) timerDisplay.textContent = '00:00.0';
  if (poseStatus) poseStatus.textContent = 'Ready to begin';
  if (countdownOverlay) countdownOverlay.classList.add('hidden');
}

function processTestResults() {
  const test = appData.tests[selectedTestId];
  let score, performance, category, percentile;
  
  // Generate realistic scores based on test type and user profile
  const userLevel = currentUser.experience;
  const levelMultiplier = userLevel === 'Advanced' ? 1.2 : userLevel === 'Intermediate' ? 1.0 : 0.8;
  
  switch(selectedTestId) {
    case 'vertical_jump':
      score = Math.floor((Math.random() * 20 + 35) * levelMultiplier);
      performance = `${score} cm`;
      percentile = Math.floor(Math.random() * 30 + 60);
      break;
    case 'shuttle_run':
      score = parseFloat(((Math.random() * 2 + 25) / levelMultiplier).toFixed(1));
      performance = `${score} seconds`;
      percentile = Math.floor(Math.random() * 30 + 60);
      break;
    case 'sit_ups':
      score = Math.floor((Math.random() * 25 + 25) * levelMultiplier);
      performance = `${score} reps`;
      percentile = Math.floor(Math.random() * 30 + 60);
      break;
    case 'push_ups':
      score = Math.floor((Math.random() * 20 + 20) * levelMultiplier);
      performance = `${score} reps`;
      percentile = Math.floor(Math.random() * 30 + 60);
      break;
  }
  
  // Determine performance category
  category = getPerformanceCategory(selectedTestId, score, currentUser.gender);
  
  // Update user data
  const isNewBest = !currentUser.personalBests[selectedTestId] || 
    (isScoreBetter(selectedTestId, score, currentUser.personalBests[selectedTestId]));
  
  if (isNewBest) {
    currentUser.personalBests[selectedTestId] = score;
    if (!currentUser.badges.includes('personal_best')) {
      currentUser.badges.push('personal_best');
    }
  }
  
  // Add to test history
  if (!currentUser.testHistory) {
    currentUser.testHistory = [];
  }
  
  currentUser.testHistory.push({
    testId: selectedTestId,
    score: score,
    date: new Date().toISOString().split('T')[0],
    category: category,
    percentile: percentile
  });
  
  // Update test count and average
  currentUser.totalTests = (currentUser.totalTests || 0) + 1;
  
  // Recalculate average score
  const totalScore = currentUser.testHistory.reduce((sum, test) => sum + (test.percentile || 75), 0);
  currentUser.averageScore = totalScore / currentUser.testHistory.length;
  
  // Award badges
  if (!currentUser.badges.includes('first_test')) {
    currentUser.badges.push('first_test');
  }
  
  if (currentUser.totalTests >= 3 && !currentUser.badges.includes('consistency')) {
    currentUser.badges.push('consistency');
  }
  
  if (category === 'Elite' && !currentUser.badges.includes('top_performer')) {
    currentUser.badges.push('top_performer');
  }
  
  // Save user data
  saveUserSession();
  
  // Show results
  showTestResults(score, performance, category, percentile, test);
}

function isScoreBetter(testId, newScore, oldScore) {
  if (testId === 'shuttle_run') {
    return newScore < oldScore; // Lower is better for time-based tests
  }
  return newScore > oldScore; // Higher is better for others
}

function getPerformanceCategory(testId, score, gender) {
  const test = appData.tests[testId];
  const benchmarks = test.benchmarks;
  const genderKey = gender.toLowerCase();
  
  // Convert benchmark strings to numbers for comparison
  const elite = parseFloat(benchmarks.elite[genderKey].replace(/[<>+]/g, ''));
  const excellent = parseFloat(benchmarks.excellent[genderKey].split('-')[0]);
  const good = parseFloat(benchmarks.good[genderKey].split('-')[0]);
  const average = parseFloat(benchmarks.average[genderKey].split('-')[0]);
  
  if (testId === 'shuttle_run') {
    // Lower is better for time-based tests
    if (score <= elite) return 'Elite';
    if (score <= excellent) return 'Excellent';
    if (score <= good) return 'Good';
    if (score <= average) return 'Average';
    return 'Poor';
  } else {
    // Higher is better for other tests
    if (score >= elite) return 'Elite';
    if (score >= excellent) return 'Excellent';
    if (score >= good) return 'Good';
    if (score >= average) return 'Average';
    return 'Poor';
  }
}

function showTestResults(score, performance, category, percentile, test) {
  // Update results modal
  document.getElementById('testScore').textContent = Math.floor(score);
  document.getElementById('testUnit').textContent = test.unit;
  document.getElementById('resultTestName').textContent = test.name;
  document.getElementById('resultPerformance').textContent = performance;
  document.getElementById('resultCategory').textContent = category;
  document.getElementById('resultPercentile').textContent = `${percentile}th percentile`;
  
  // Show new achievements
  const newAchievements = document.getElementById('newAchievements');
  if (currentUser.badges && currentUser.badges.length > 0) {
    const recentBadges = currentUser.badges.slice(-2);
    newAchievements.innerHTML = recentBadges.map(badgeId => {
      const badge = appData.badges.find(b => b.id === badgeId);
      return badge ? `<div class="new-achievement">${badge.icon} ${badge.name}</div>` : '';
    }).join('');
  }
  
  closeModal('testModal');
  showModal('resultsModal');
}

function retakeTest() {
  closeModal('resultsModal');
  if (selectedTestId) {
    startTest(selectedTestId);
  }
}

function exportResults() {
  if (!currentUser || !currentUser.testHistory) {
    showNotification('No test results to export', 'info');
    return;
  }
  
  const data = {
    candidate: `${currentUser.firstName} ${currentUser.lastName}`,
    email: currentUser.email,
    testHistory: currentUser.testHistory,
    personalBests: currentUser.personalBests,
    averageScore: currentUser.averageScore,
    totalTests: currentUser.totalTests,
    exportDate: new Date().toISOString()
  };
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `SAI_TalentRack_Results_${currentUser.firstName}_${currentUser.lastName}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  showNotification('Results exported successfully!', 'success');
}

function closeTestModal() {
  if (isTestInProgress) {
    stopTest();
  }
  resetTestState();
  closeModal('testModal');
}

// Dashboard Functions
function updateDashboard() {
  updateGreeting();
  updateQuickStats();
  updateActivityFeed();
  setTimeout(() => initializeDashboardChart(), 100);
}

function updateGreeting() {
  const greetingEl = document.getElementById('dashboardGreeting');
  if (greetingEl && currentUser) {
    const hour = new Date().getHours();
    let greeting = 'Good morning';
    if (hour >= 12 && hour < 17) greeting = 'Good afternoon';
    else if (hour >= 17) greeting = 'Good evening';
    
    // Profile name exactly matches user's actual name
    greetingEl.textContent = `${greeting}, ${currentUser.firstName} ${currentUser.lastName}!`;
  }
}

function updateQuickStats() {
  if (!currentUser) return;
  
  const totalTestsEl = document.getElementById('totalTestsCompleted');
  const averageScoreEl = document.getElementById('averageScoreDisplay');
  const currentRankEl = document.getElementById('currentRank');
  
  if (totalTestsEl) totalTestsEl.textContent = currentUser.totalTests || 0;
  if (averageScoreEl) averageScoreEl.textContent = (currentUser.averageScore || 0).toFixed(1);
  if (currentRankEl) currentRankEl.textContent = `#${currentUser.rank || '--'}`;
}

function updateActivityFeed() {
  const activityFeed = document.getElementById('activityFeed');
  if (!activityFeed || !currentUser) return;
  
  let activities = [];
  
  if (currentUser.testHistory && currentUser.testHistory.length > 0) {
    activities = currentUser.testHistory.slice(-3).map(test => ({
      icon: appData.tests[test.testId]?.icon || '🎯',
      text: `Completed ${appData.tests[test.testId]?.name || 'fitness test'}`,
      subtext: `Score: ${test.score} ${appData.tests[test.testId]?.unit || 'pts'} (${test.category})`,
      time: formatDate(test.date)
    }));
  }
  
  if (activities.length === 0) {
    activities = [{
      icon: '🎯',
      text: 'Welcome to SAI TalentRack!',
      subtext: 'Complete your first fitness test to get started',
      time: 'Today'
    }];
  }
  
  activityFeed.innerHTML = activities.map(activity => `
    <div class="activity-item">
      <div class="activity-icon">${activity.icon}</div>
      <div class="activity-text">
        <strong>${activity.text}</strong>
        <span>${activity.subtext}</span>
      </div>
      <div class="activity-time">${activity.time}</div>
    </div>
  `).join('');
}

function initializeDashboardChart() {
  const ctx = document.getElementById('dashboardChart');
  if (!ctx) return;
  
  if (performanceChart) {
    performanceChart.destroy();
  }
  
  // Generate sample performance data
  const labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'];
  const baseScore = currentUser ? currentUser.averageScore : 60;
  const data = labels.map((_, index) => {
    const variation = Math.random() * 20 - 10;
    return Math.max(0, Math.min(100, baseScore + variation + (index * 2)));
  });
  
  performanceChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Performance Score',
        data: data,
        borderColor: '#1FB8CD',
        backgroundColor: 'rgba(31, 184, 205, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#1FB8CD',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom'
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100
        }
      }
    }
  });
}

// Admin Dashboard Functions
function updateAdminDashboard() {
  updateAdminStats();
  updateCandidatesTable();
  setTimeout(() => {
    initializeAdminCharts();
  }, 100);
}

function updateAdminStats() {
  const metrics = appData.performanceMetrics;
  
  document.getElementById('totalCandidates').textContent = metrics.totalCandidates;
  document.getElementById('activeToday').textContent = metrics.activeToday;
  document.getElementById('testsCompletedAdmin').textContent = metrics.testsCompleted.toLocaleString();
  document.getElementById('averageScoreAdmin').textContent = metrics.averageScore;
}

function updateCandidatesTable() {
  const tableContainer = document.getElementById('candidatesTable');
  if (!tableContainer) return;
  
  // Combine actual users with sample data for demo
  const allCandidates = [...appData.users];
  
  const tableHTML = `
    <div class="candidate-header">
      <span>Name & Email</span>
      <span>Location</span>
      <span>Tests</span>
      <span>Avg Score</span>
      <span>Rank</span>
      <span>Action</span>
    </div>
    ${allCandidates.map(candidate => `
      <div class="candidate-row" data-state="${candidate.state}" data-performance="${getPerformanceLevel(candidate.averageScore)}">
        <div>
          <div class="candidate-name">${candidate.firstName} ${candidate.lastName}</div>
          <div style="font-size: 12px; color: var(--color-text-secondary);">${candidate.email}</div>
        </div>
        <div>${candidate.city}, ${candidate.state}</div>
        <div>${candidate.totalTests}</div>
        <div class="candidate-score">${candidate.averageScore.toFixed(1)}</div>
        <div>#${candidate.rank}</div>
        <div>
          <span class="performance-badge ${getPerformanceLevel(candidate.averageScore).toLowerCase()}">${getPerformanceLevel(candidate.averageScore)}</span>
        </div>
      </div>
    `).join('')}
  `;
  
  tableContainer.innerHTML = tableHTML;
}

function getPerformanceLevel(score) {
  if (score >= 90) return 'Elite';
  if (score >= 80) return 'Excellent';
  if (score >= 70) return 'Good';
  return 'Average';
}

function filterCandidates() {
  const searchTerm = document.getElementById('candidateSearch')?.value.toLowerCase() || '';
  const stateFilter = document.getElementById('stateFilter')?.value || 'all';
  const performanceFilter = document.getElementById('performanceFilter')?.value || 'all';
  
  const candidateRows = document.querySelectorAll('.candidate-row');
  
  candidateRows.forEach(row => {
    const candidateName = row.querySelector('.candidate-name').textContent.toLowerCase();
    const candidateState = row.dataset.state;
    const candidatePerformance = row.dataset.performance;
    
    const matchesSearch = candidateName.includes(searchTerm);
    const matchesState = stateFilter === 'all' || candidateState === stateFilter;
    const matchesPerformance = performanceFilter === 'all' || candidatePerformance.toLowerCase() === performanceFilter;
    
    if (matchesSearch && matchesState && matchesPerformance) {
      row.style.display = 'grid';
    } else {
      row.style.display = 'none';
    }
  });
}

function initializeAdminCharts() {
  initializeAdminPerformanceChart();
  initializeGeographicChart();
  initializeCategoryChart();
}

function initializeAdminPerformanceChart() {
  const ctx = document.getElementById('adminPerformanceChart');
  if (!ctx) return;
  
  if (adminPerformanceChart) {
    adminPerformanceChart.destroy();
  }
  
  const data = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [{
      label: 'Average Performance Score',
      data: [72, 74, 76, 75, 78, 80, 79, 81, 83, 82, 85, 84],
      borderColor: '#1FB8CD',
      backgroundColor: 'rgba(31, 184, 205, 0.1)',
      tension: 0.4,
      fill: true
    }]
  };
  
  adminPerformanceChart = new Chart(ctx, {
    type: 'line',
    data: data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom'
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100
        }
      }
    }
  });
}

function initializeGeographicChart() {
  const ctx = document.getElementById('geographicChart');
  if (!ctx) return;
  
  if (geographicChart) {
    geographicChart.destroy();
  }
  
  const stateData = appData.performanceMetrics.stateDistribution;
  
  geographicChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: Object.keys(stateData),
      datasets: [{
        data: Object.values(stateData),
        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    }
  });
}

function initializeCategoryChart() {
  const ctx = document.getElementById('categoryChart');
  if (!ctx) return;
  
  if (categoryChart) {
    categoryChart.destroy();
  }
  
  categoryChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Power', 'Agility', 'Strength', 'Endurance'],
      datasets: [{
        label: 'Average Scores',
        data: [75, 78, 82, 71],
        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom'
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100
        }
      }
    }
  });
}

// Leaderboard Functions
function updateLeaderboard() {
  filterLeaderboard();
}

function filterLeaderboard() {
  const testType = document.getElementById('testFilter')?.value || 'vertical_jump';
  const gender = document.getElementById('genderFilter')?.value || 'all';
  const ageGroup = document.getElementById('ageFilter')?.value || 'all';
  
  let data = [...leaderboardData[testType]];
  
  // Apply filters
  if (gender !== 'all') {
    data = data.filter(entry => entry.gender === gender);
  }
  
  if (ageGroup !== 'all') {
    const [minAge, maxAge] = ageGroup.split('-').map(Number);
    data = data.filter(entry => entry.age >= minAge && entry.age <= maxAge);
  }
  
  // Update podium
  updatePodium(data.slice(0, 3));
  
  // Update leaderboard table
  const entriesContainer = document.getElementById('leaderboardEntries');
  if (entriesContainer) {
    entriesContainer.innerHTML = data.map((entry, index) => `
      <div class="leaderboard-entry">
        <div class="entry-rank">#${index + 1}</div>
        <div class="entry-athlete">${entry.name}</div>
        <div class="entry-score">${entry.score} ${appData.tests[testType].unit}</div>
        <div class="entry-location">${entry.location}</div>
        <div class="entry-date">${entry.date}</div>
      </div>
    `).join('');
  }
}

function updatePodium(winners) {
  const podiumEl = document.getElementById('podiumWinners');
  if (!podiumEl || winners.length < 3) return;
  
  podiumEl.innerHTML = winners.map((winner, index) => {
    const position = index + 1;
    const positionClass = ['first', 'second', 'third'][index];
    return `
      <div class="podium-winner ${positionClass}">
        <div class="winner-avatar">👤</div>
        <div class="winner-name">${winner.name}</div>
        <div class="winner-score">${winner.score} ${appData.tests[document.getElementById('testFilter')?.value || 'vertical_jump'].unit}</div>
        <div class="podium-rank ${positionClass}">${position}</div>
      </div>
    `;
  }).join('');
}

// Profile Functions
function updateProfile() {
  if (!currentUser) return;
  
  // Update basic info - Profile name exactly matches user's actual name
  document.getElementById('profileName').textContent = `${currentUser.firstName} ${currentUser.lastName}`;
  document.getElementById('profileEmail').textContent = currentUser.email;
  document.getElementById('profileAge').textContent = currentUser.age;
  document.getElementById('profileHeight').textContent = `${currentUser.height} cm`;
  document.getElementById('profileWeight').textContent = `${currentUser.weight} kg`;
  document.getElementById('profileLocation').textContent = `${currentUser.city}, ${currentUser.state}`;
  document.getElementById('profileExperience').textContent = currentUser.experience;
  
  // Update badges
  updateProfileBadges();
  
  // Update personal records
  updatePersonalRecords();
  
  // Update progress chart
  setTimeout(() => initializeProgressChart(), 100);
}

function updateProfileBadges() {
  const badgesContainer = document.getElementById('profileBadges');
  if (!badgesContainer) return;
  
  badgesContainer.innerHTML = appData.badges.map(badge => {
    const earned = currentUser.badges && currentUser.badges.includes(badge.id);
    return `
      <div class="achievement-badge ${earned ? 'badge-earned' : ''}" title="${badge.description}">
        <div class="badge-icon">${badge.icon}</div>
        <div class="badge-name">${badge.name}</div>
      </div>
    `;
  }).join('');
}

function updatePersonalRecords() {
  const recordsList = document.getElementById('personalRecordsList');
  if (!recordsList) return;
  
  recordsList.innerHTML = Object.keys(appData.tests).map(testKey => {
    const test = appData.tests[testKey];
    const userBest = currentUser.personalBests[testKey];
    
    return `
      <div class="record-card">
        <div class="record-test">${test.name}</div>
        <div class="record-value">
          ${userBest ? `${userBest} ${test.unit}` : 'Not attempted'}
        </div>
      </div>
    `;
  }).join('');
}

function initializeProgressChart() {
  const ctx = document.getElementById('progressChart');
  if (!ctx) return;
  
  if (progressChart) {
    progressChart.destroy();
  }
  
  // Generate progress data from test history
  const testHistory = currentUser.testHistory || [];
  const labels = testHistory.slice(-6).map(test => formatDate(test.date));
  const data = testHistory.slice(-6).map(test => test.percentile || 50);
  
  if (labels.length === 0) {
    labels.push('No data yet');
    data.push(0);
  }
  
  progressChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Performance Percentile',
        data: data,
        borderColor: '#1FB8CD',
        backgroundColor: 'rgba(31, 184, 205, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#1FB8CD',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom'
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          ticks: {
            callback: function(value) {
              return value + '%';
            }
          }
        }
      }
    }
  });
}

function editProfile() {
  showNotification('Profile editing feature coming soon!', 'info');
}

// Utility Functions
function showModal(modalId) {
  console.log('Showing modal:', modalId);
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  console.log('Closing modal:', modalId);
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

function closeAllModals() {
  document.querySelectorAll('.modal').forEach(modal => {
    modal.classList.add('hidden');
  });
  document.body.style.overflow = '';
  
  if (isTestInProgress) {
    stopTest();
  }
}

function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  
  const colors = {
    success: '#059669',
    error: '#dc2626',
    warning: '#d97706',
    info: '#1E88E5'
  };
  
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: white;
    color: ${colors[type]};
    border: 2px solid ${colors[type]};
    border-radius: 8px;
    padding: 16px 20px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.1);
    z-index: 10001;
    max-width: 350px;
    font-weight: 600;
    animation: slideInRight 0.3s ease-out;
  `;
  
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease-out';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 4000);
}

function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  
  return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
}

// Event Handlers Setup
function setupEventHandlers() {
  // Form submission handlers
  const signUpForm = document.getElementById('signUpForm');
  if (signUpForm) {
    signUpForm.addEventListener('submit', handleSignUp);
  }
  
  const signInForm = document.getElementById('signInForm');
  if (signInForm) {
    signInForm.addEventListener('submit', handleSignIn);
  }

  const adminLoginForm = document.getElementById('adminLoginForm');
  if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', handleAdminLogin);
  }
  
  // Modal close on background click
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
      closeModal(e.target.id);
    }
  });
  
  // Keyboard shortcuts
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });
}

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  console.log('SAI TalentRack Application Initializing...');
  
  setupEventHandlers();
  checkUserSession();
  updateAuthState();
  showSection('welcome');
  
  console.log('Application initialized successfully');
});

// Make all functions globally accessible
window.showSection = showSection;
window.showSignUp = showSignUp;
window.showSignIn = showSignIn;
window.showAdminLogin = showAdminLogin;
window.closeModal = closeModal;
window.logout = logout;
window.startTest = startTest;
window.startRecording = startRecording;
window.closeTestModal = closeTestModal;
window.stopTest = stopTest;
window.retakeTest = retakeTest;
window.exportResults = exportResults;
window.filterLeaderboard = filterLeaderboard;
window.filterCandidates = filterCandidates;
window.editProfile = editProfile;

console.log('SAI TalentRack Application Loaded Successfully!');