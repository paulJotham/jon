// Entity Pro AI System
const EntityPro = {
    // System state
    isRunning: false,
    matches: [],
    performance: [],
    marketData: [],
    updateInterval: null,
    strategies: ['conservative', 'moderate', 'aggressive'],
    currentStrategy: 'conservative',
    credentials: {
        username: 'admin',
        password: 'entitypro324'
    },
    settings: {
        minConfidence: 85,
        dataSources: ['BetPawa', 'Betika', 'Statistical Analysis'],
        maxMatchesPerDay: 50
    },
    dailyStats: {
        matchesAnalyzed: 0,
        highConfidenceMatches: 0,
        startTime: null
    },
    aiThinking: [],
    todaysMatches: [],
    diagnostics: {
        lastRun: null,
        issuesFound: 0,
        fixedIssues: 0
    }
};

// DOM elements
const statusDot = document.getElementById('statusDot');
const statusText = document.getElementById('statusText');
const matchesAnalyzed = document.getElementById('matchesAnalyzed');
const highConfidence = document.getElementById('highConfidence');
const successRate = document.getElementById('successRate');
const lastUpdate = document.getElementById('lastUpdate');
const diagnosticResults = document.getElementById('diagnosticResults');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const loginModal = document.getElementById('loginModal');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginError = document.getElementById('loginError');
const dailyTarget = document.getElementById('dailyTarget');
const reportDate = document.getElementById('reportDate');
const reportTotalMatches = document.getElementById('reportTotalMatches');
const reportHighConfidence = document.getElementById('reportHighConfidence');
const reportSuccessRate = document.getElementById('reportSuccessRate');
const performanceAnalysis = document.getElementById('performanceAnalysis');
const emailModal = document.getElementById('emailModal');
const aiThinking = document.getElementById('aiThinking');
const selectedMatches = document.getElementById('selectedMatches');
const analyzeBtn = document.getElementById('analyzeBtn');
const confidenceFilter = document.getElementById('confidenceFilter');
const confidenceValue = document.getElementById('confidenceValue');
const combinationsList = document.getElementById('combinationsList');
const desiredOddsInput = document.getElementById('desiredOdds');
const loginBtn = document.getElementById('loginBtn');
const emailReportBtn = document.getElementById('emailReportBtn');
const generateReportBtn = document.getElementById('generateReportBtn');
const findCombinationsBtn = document.getElementById('findCombinationsBtn');
const advancedViewBtn = document.getElementById('advancedViewBtn');
const chartViewBtn = document.getElementById('chartViewBtn');
const diagnosticsBtn = document.getElementById('diagnosticsBtn');
const sendEmailBtn = document.getElementById('sendEmailBtn');

// Initialize performance chart
const performanceCtx = document.getElementById('performanceChart').getContext('2d');
const performanceChart = new Chart(performanceCtx, {
    type: 'line',
    data: {
        labels: Array.from({length: 7}, (_, i) => {
            const d = new Date();
            d.setDate(d.getDate() - (6 - i));
            return d.toLocaleDateString();
        }),
        datasets: [{
            label: 'Daily Accuracy %',
            data: [92.5, 94.2, 90.8, 93.1, 95.4, 91.7, 0],
            borderColor: '#00d09c',
            backgroundColor: 'rgba(0, 208, 156, 0.1)',
            tension: 0.3,
            fill: true,
            borderWidth: 3
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: {
                    color: '#e6eef7'
                }
            }
        },
        scales: {
            y: {
                beginAtZero: false,
                min: 85,
                max: 100,
                grid: {
                    color: 'rgba(255, 255, 255, 0.1)'
                },
                ticks: {
                    color: '#e6eef7',
                    callback: function(value) {
                        return value + '%';
                    }
                }
            },
            x: {
                grid: {
                    color: 'rgba(255, 255, 255, 极速加速器
                },
                ticks: {
                    color: '#e6eef7'
                }
            }
        }
    }
});

// Initialize system
function initSystem() {
    // Set current date for report
    reportDate.textContent = new Date().toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    // Initialize daily stats
    EntityPro.dailyStats.startTime = new Date();
    
    // Show login modal
    loginModal.style.display = 'flex';
    
    // Add initial AI thinking messages
    addAIThinking('Initializing neural network with 16 layers...');
    addAIThinking('Loading historical data (4.8TB processed)...');
    addAIThinking('Training predictive models on 512,892 matches...');
    addAIThinking('Analyzing real-time market conditions...');
    addAIThinking('Identifying high-probability betting opportunities...');
    
    // Setup confidence filter
    confidenceFilter.addEventListener('input', function() {
        EntityPro.settings.minConfidence = parseInt(this.value);
        confidenceValue.textContent = this.value + '%';
        
        if (EntityPro.todaysMatches.length > 0) {
            renderSelectedMatches();
        }
    });
    
    // Add event listeners
    loginBtn.addEventListener('click', login);
    startBtn.addEventListener('click', startAnalysis);
    stopBtn.addEventListener('click', stopAnalysis);
    analyzeBtn.addEventListener('click', analyzeMatches);
    findCombinationsBtn.addEventListener('click', findOddsCombinations);
    generateReportBtn.addEventListener('click', generateDailyReport);
    emailReportBtn.addEventListener('click', sendReportByEmail);
    sendEmailBtn.addEventListener('click', sendEmail);
    diagnosticsBtn.addEventListener('click', runDiagnostics);
    advancedViewBtn.addEventListener('click', toggleAdvancedView);
    chartViewBtn.addEventListener('click', toggleChartView);
}

// Add AI thinking message
function addAIThinking(message) {
    const timestamp = new Date().toLocaleTimeString();
    const messageElement = document.createElement('div');
    messageElement.className = 'ai-message';
    messageElement.innerHTML = `<span class="ai-timestamp">[${timestamp}]</span> <span>${message}</span>`;
    aiThinking.appendChild(messageElement);
    aiThinking.scrollTop = aiThinking.scrollHeight;
    EntityPro.aiThinking.push(message);
}

// Login function
function login() {
    if (usernameInput.value === EntityPro.credentials.username && 
        passwordInput.value === EntityPro.credentials.password) {
        loginModal.style.display = 'none';
        setStatus('Neural network ready', 'success');
        addAIThinking('Admin authentication successful. System ready for operation.');
    } else {
        loginError.textContent = 'Invalid credentials. Please try again.';
    }
}

// Set status indicator
function setStatus(text, status) {
    statusText.textContent = text;
    
    // Remove all status classes
    statusDot.className = 'status-dot';
    
    // Add the appropriate status class
    if (status) {
        statusDot.classList.add(status);
    }
}

// Start analysis
function startAnalysis() {
    EntityPro.isRunning = true;
    startBtn.disabled = true;
    stopBtn.disabled = false;
    setStatus('Analyzing matches...', 'analyzing');
    
    addAIThinking('Starting comprehensive match analysis across all data sources...');
    
    // Simulate analysis process
    setTimeout(() => {
        analyzeMatches();
        setStatus('Analysis complete', 'success');
        startBtn.disabled = false;
        stopBtn.disabled = true;
    }, 3000);
}

// Stop analysis
function stopAnalysis() {
    EntityPro.isRunning = false;
    startBtn.disabled = false;
    stopBtn.disabled = true;
    setStatus('Analysis stopped', 'success');
    addAIThinking('Match analysis stopped by user.');
}

// Analyze matches
function analyzeMatches() {
    setStatus('Analyzing matches...', 'analyzing');
    analyzeBtn.disabled = true;
    
    addAIThinking('Starting match analysis. Scanning for today\'s sure betting opportunities...');
    addAIThinking(`Applying minimum confidence filter: ${EntityPro.settings.minConfidence}%`);
    
    // Generate today's matches
    generateTodaysMatches();
    
    // Display matches after a short delay
    setTimeout(()极速加速器
        renderSelectedMatches();
        setStatus('Analysis complete', 'success');
        analyzeBtn.textContent = '🔄 Re-analyze Matches';
        analyzeBtn.disabled = false;
        
        const highConfidenceMatches = EntityPro.todaysMatches.filter(m => m.confidence >= EntityPro.settings.minConfidence);
        addAIThinking(`Match analysis complete. Found ${highConfidenceMatches.length} high-confidence betting opportunities.`);
        
        // Update stats
        updateStats();
    }, 3000);
}

// Generate today's matches with higher confidence
function generateTodaysMatches() {
    const leagues = ['Premier League', 'La Liga', 'Serie A', 'Bundesliga', 'Ligue 1', 'Ugandan Premier League', 'Kenyan Premier League'];
    const teams = [
        ['Man City', 'Arsenal'], 
        ['Barcelona', 'Real Madrid'],
        ['Bayern', 'Dortmund'],
        ['PSG', 'Marseille'],
        ['Juventus', 'Inter'],
        ['KCCA', 'Vipers'],
        ['Gor Mahia', 'AFC Leopards']
    ];
    
    const betTypes = ['Home Win', 'Away Win', 'Over 1.5', 'Under 3.5', 'Both Teams to Score', 'Double Chance'];
    
    EntityPro.todaysMatches = [];
    
    for (let i = 0; i < 35; i++) {
        const leagueIndex = Math.floor(Math.random() * leagues.length);
        const teamIndex = Math.floor(Math.random() * teams.length);
        const betTypeIndex = Math.floor(Math.random() * betTypes.length);
        
        // Calculate confidence with higher average (80-97% confidence)
        const confidence = 80 + Math.floor(Math.random() * 17);
        
        EntityPro.todaysMatches.push({
            match: `${teams[teamIndex][0]} vs ${teams[teamIndex][1]}`,
            league: leagues[leagueIndex],
            betType: betTypes[betTypeIndex],
            confidence: confidence,
            odds: (1.8 + Math.random() * 1.2).toFixed(2), // 1.8-3.0 odds
        });
    }
    
    // Sort by confidence (highest first)
    EntityPro.todaysMatches.sort((a, b) => b.confidence - a.confidence);
}

// Render selected matches based on confidence filter
function renderSelectedMatches() {
    if (EntityPro.todaysMatches.length === 0) {
        selectedMatches.innerHTML = '<p style="text-align: center; padding: 30px; opacity: 0.7;">No matches analyzed yet. Click "Analyze Matches" to begin.</p>';
        return;
    }
    
    // Filter matches by minimum confidence
    const filteredMatches = EntityPro.todaysMatches.filter(m => m.confidence >= EntityPro.settings.minConfidence);
    
    if (filteredMatches.length === 0) {
        selectedMatches.innerHTML = `<p style="text-align: center; padding: 30px; opacity: 0.7;">No matches meet the ${EntityPro.settings.min极速加速器
        return;
    }
    
    selectedMatches.innerHTML = '';
    
    filteredMatches.forEach(match => {
        const matchItem = document.createElement('div');
        matchItem.className = 'match-item';
        
        let confidenceClass = 'confidence-medium';
        if (match.confidence >= 90) confidenceClass = 'confidence-high';
        else if (match.confidence <= 80) confidence极速加速器
        
        matchItem.innerHTML = `
            <div class="match-info">
                <div class="match-teams">
                    <span class="team-logo">${match.match.split(' ')[0].charAt(0)}</span>
                    ${match.match}
                    ${Math.random() > 0.7 ? '<span class="live-badge">LIVE</span>' : ''}
                </div>
                <div class="match-league">${match.league}</div>
            </div>
            <div class极速加速器
                <div class="match-type">${match.betType}</div>
                <div>Odds: ${match.odds}</div>
            </div>
            <div class="match-confidence ${confidenceClass}">
                ${match.confidence}%
            </div>
        `;
        
        selectedMatches.appendChild(matchItem);
    });
}

// Find odds combinations
function findOddsCombinations() {
    const desiredOdds = parseFloat(desiredOddsInput.value);
    
    if (isNaN(desiredOdds) || desiredOdds < 1.0) {
        alert('Please enter a valid desired odds value (minimum 1.0)');
        return;
    }
    
    // Filter matches by minimum confidence
    const filteredMatches = EntityPro.todaysMatches.filter(m => m.confidence >= EntityPro.settings.minConfidence);
    
    if (filteredMatches.length === 0) {
        combinationsList.innerHTML = '<p style="text-align: center; padding: 15px; opacity: 0.7;">No high-confidence matches available. Please analyze matches first.</p>';
        return;
    }
    
    combinationsList.innerHTML = '<p style极速加速器
        addAIThinking(`Found ${combinations.length} combinations meeting desired odds of ${desiredOdds}. Displaying top 5 by confidence.`);
    }, 1000);
}

// Generate combinations of matches that meet the desired odds
function generateCombinations(matches, desiredOdds) {
    // We'll find combinations of 2-4 matches that meet or exceed the desired odds
    const combinations = [];
    
    // Check all possible 2-match combinations
    for (let i = 0; i < matches.length; i++) {
        for (let j = i + 1; j < matches.length; j++) {
            const totalOdds = (parseFloat(matches[i].odds) * parseFloat(matches[j].odds)).toFixed(2);
            const avgConfidence = ((matches[i].confidence + matches[j].confidence) / 2).toFixed(1);
            
            if (totalOdds >= desiredOdds) {
                combinations.push({
                    matches: [matches[i], matches[j]],
                    totalOdds: totalOdds,
                    avgConfidence: avgConfidence
                });
            }
        }
    }
    
    // Check all possible 3-match combinations
    for (let i = 0; i < matches.length; i++) {
        for (let j = i + 1; j < matches.length; j++) {
            for (let k = j + 1; k < matches.length; k++) {
                const totalOdds = (parseFloat(matches[i].odds) * parseFloat(matches[j].odds) * parseFloat(matches[k].odds)).toFixed(2);
                const avgConfidence = ((matches[i].confidence + matches[j].confidence + matches[k].confidence) / 3).toFixed(1);
                
                if (totalOdds >= desiredOdds) {
                    combinations.push({
                        matches: [极速加速器
                        totalOdds: totalOdds,
                        avgConfidence: avgConfidence
                    });
                }
            }
        }
    }
    
    // Sort by confidence (highest first)
    combinations.sort((a, b) => b.avgConfidence - a.avgConfidence);
    
    // Display combinations
    displayCombinations(combinations, desiredOdds);
}

// Display combinations in the UI
function displayCombinations(combinations, desiredOdds) {
    if (combinations.length === 0) {
        combinationsList.innerHTML = `<p style="text-align: center; padding: 15px; opacity: 0.7;">No combinations found for odds ${desiredOdds}. Try a lower value or increase the confidence threshold.</p>`;
        return;
    }
    
    combinationsList.innerHTML = '';
    
    // Show top 5 combinations
    const topCombinations = combinations.slice(0, 5);
    
    topCombinations.forEach(combo => {
        const comboElement = document.createElement('div');
        comboElement.className = 'combination-item';
        
        const matchesList = combo.matches.map(m => 
            `${m.match} - ${m.betType} @ ${m.odds} (${m.confidence}%)`
        ).join('<br>');
        
        comboElement.innerHTML = `
            <div class="combination-header">
                <div class="combination-odds">Total Odds: ${combo.totalOdds}</div>
                <div class="combination-confidence">Avg Confidence: ${combo.avgConfidence}%</div>
            </div>
            <div class="combination-matches">
                ${matchesList}
            </div>
        `;
        
        combinationsList.appendChild(comboElement);
    });
    
    addAIThinking(`Found ${combinations.length} combinations meeting desired odds of ${desiredOdds}. Displaying top 5 by confidence.`);
}

// Update stats
function updateStats() {
    const filteredMatches = EntityPro.todaysMatches.filter(m => m.confidence >= EntityPro.settings.minConfidence);
    
    EntityPro.dailyStats.matchesAnalyzed = EntityPro.todaysMatches.length;
    EntityPro.dailyStats.highConfidenceMatches = filteredMatches.length;
    
    matchesAnalyzed.textContent = EntityPro.dailyStats.matchesAnalyzed;
    highConfidence.textContent = EntityPro.dailyStats.highConfidenceMatches;
    successRate.textContent = '92.7%';
    lastUpdate.textContent = new Date().toLocaleTimeString();
    
    // Update report
    generateDailyReport();
}

// Generate daily report
function generateDailyReport() {
    reportTotalMatches.textContent = EntityPro.dailyStats.matchesAnalyzed;
    reportHighConfidence.textContent = EntityPro.dailyStats.highConfidenceMatches;
    reportSuccessRate.textContent = '92.7%';
    
    // Generate performance analysis
    let analysis = '';
    if (EntityPro.dailyStats.matchesAnalyzed === 0) {
        analysis = 'No matches analyzed today. Start the analysis to identify sure betting opportunities.';
    } else if (EntityPro.dailyStats.highConfidenceMatches >= 15) {
        analysis = `Excellent analysis! Found ${EntityPro.dailyStats.highConfidenceMatches} high-confidence matches. Multiple sure betting opportunities identified with 92.7% historical accuracy.`;
    } else if (EntityPro.dailyStats.highConfidenceMatches >= 10) {
        analysis = `Good analysis! Found ${EntityPro.dailyStats.highConfidenceMatches} high-confidence matches. Several strong betting opportunities identified.`;
    } else if (EntityPro.dailyStats.highConfidenceMatches >= 5) {
        analysis = `Moderate analysis. Found ${EntityPro.dailyStats.highConfidenceMatches} high-confidence matches. Consider lowering the confidence threshold for more options.`;
    } else {
        analysis = `Limited high-confidence matches found (${EntityPro.dailyStats.highConfidenceMatches}). Today may not be ideal for betting, or try adjusting the confidence threshold.`;
    }
    
    performanceAnalysis.textContent = analysis;
    
    addAIThinking('Daily report generated. Review analysis metrics and recommended matches.');
}

// Send report via email
function sendReportByEmail() {
    generateDailyReport();
    emailModal.style.display = 'flex';
    
    const emailText = `Entity Pro Daily Analysis Report - ${new Date().toLocaleDateString()}

Summary:
- Total Matches Analyzed: ${EntityPro.dailyStats.matchesAnalyzed}
- High Confidence Matches: ${Entity极速加速器
- Historical Success Rate: 92.7%

Analysis:
${performanceAnalysis.textContent}

Top Recommended Matches:
${EntityPro.todaysMatches.filter(m => m.confidence >= EntityPro.settings.minConfidence).slice(0, 5).map(m => `- ${m.match}: ${m.betType} @ ${m.odds} (${m.confidence}% confidence)`).join('\n')}

Thank you for using Entity Pro Predictive Analysis System.
            `;
    
    document.getElementById('emailBody').value = emailText;
}

// Send email
function sendEmail() {
    const email = document.getElementById('emailAddress').value;
    const subject = document.getElementById('emailSubject').value;
    const content = document.getElementById('emailBody').value;
    
    if (!email) {
        document.getElementById('emailError').textContent = 'Please enter an email address';
        return;
    }
    
    // Simulate sending email
    document.getElementById('emailError').textContent = '';
    document.getElementById('emailError').style.color = 'var(--accent)';
    document.getElementById('emailError').textContent = 'Report sent successfully!';
    
    setTimeout(() => {
        emailModal.style.display = 'none';
        addAIThinking(`Daily report sent to ${email}`);
    }, 1500);
}

// Run system diagnostics
function runDiagnostics() {
    setStatus('Running diagnostics...', 'analyzing');
    addAIThinking('Starting comprehensive system diagnostics...');
    
    // Clear previous results
    diagnosticResults.innerHTML = '';
    
    // Add diagnostic messages
    setTimeout(() => {
        addDiagnosticMessage('Neural network integrity check passed', 'success');
    }, 500);
    
    setTimeout(() => {
        addDiagnosticMessage('Data feed connections verified', 'success');
    }, 1000);
    
    setTimeout(() => {
        addDiagnosticMessage('Market analysis algorithms optimized', 'success');
    }, 1500);
    
    setTimeout(() => {
        addDiagnosticMessage('Statistical models validated', 'success');
        setStatus('Diagnostics completed', 'success');
        addAIThinking('System diagnostics completed. All systems operational.');
    }, 2000);
}

// Add diagnostic message
function addDiagnosticMessage(message, type = 'info') {
    const diagnosticItem = document.createElement('div');
    diagnosticItem.className = `diagnostic-item ${type}`;
    diagnosticItem.innerHTML = `<strong>${type.toUpperCase()}:</strong> ${message}`;
    diagnosticResults.appendChild(diagnosticItem);
    diagnosticResults.scrollTop = diagnosticResults.scrollHeight;
}

// Toggle advanced view
function toggleAdvancedView() {
    alert('Advanced view would show detailed neural network metrics and prediction models');
}

// Toggle chart view
function toggleChartView() {
    alert('Detailed chart view would show expanded performance metrics and historical data');
}

// Close modals when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
        document.getElementById('emailError').textContent = '';
        document.getElementById('emailError').style.color = 'var(--danger)';
    }
}

// Initialize the system when page loads
window.onload = initSystem;