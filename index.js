// Check login status
window.onload = function() {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }
    document.getElementById('userInfo').textContent = `Hunter: ${currentUser}`;
    checkDailyReset();
};

// Game state
let state = JSON.parse(localStorage.getItem('soloSystem')) || {
    level: 1,
    xp: 0,
    xpToNext: 100,
    strength: 10, agility: 10, vitality: 10, intelligence: 10,
    statPoints: 0,
    customQuests: [],
    dailyQuests: [],
    completedQuests: [],
    lastReset: new Date().toDateString(),
    dailyQuestCount: 0,
    lastQuestGenerated: 0
};

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

// Generate daily quests with level-based scaling and difficulty
function generateDailyQuests() {
    const difficultyMultiplier = 1 + (state.level - 1) * 0.3;
    const baseQuests = [
        { 
            key: 'pushups', 
            name: `Push-ups x${Math.floor((50 + state.level * 3) * difficultyMultiplier)}`, 
            xp: Math.floor((20 + state.level * 5) * difficultyMultiplier), 
            camera: true 
        },
        { 
            key: 'situps', 
            name: `Sit-ups x${Math.floor((40 + state.level * 2) * difficultyMultiplier)}`, 
            xp: Math.floor((20 + state.level * 5) * difficultyMultiplier), 
            camera: true 
        },
        { 
            key: 'run', 
            name: `Run ${((10 + state.level * 0.2) * difficultyMultiplier).toFixed(1)}km`, 
            xp: Math.floor((30 + state.level * 10) * difficultyMultiplier), 
            gps: true 
        }
    ];
    // Add custom quests with scaling
    const scaledCustomQuests = state.customQuests.map(q => ({
        ...q,
        name: q.name.replace(/Lv\d+/, `Lv${state.level}`),
        xp: Math.floor((q.baseXp + state.level * 5) * difficultyMultiplier)
    }));
    state.dailyQuests = [...baseQuests, ...scaledCustomQuests];
    state.completedQuests = [];
    state.dailyQuestCount = 0;
    saveState();
}

// Generate a single new daily quest
function generateNewDailyQuest() {
    const now = Date.now();
    const timeSinceLastQuest = now - state.lastQuestGenerated;
    const hoursLeft = Math.ceil((86400000 - timeSinceLastQuest) / 3600000);
    
    if (timeSinceLastQuest < 86400000) { // 24 hours in milliseconds
        alert(`You must wait ${hoursLeft} more hour(s) before generating a new daily quest!`);
        return;
    }
    
    if (state.dailyQuestCount >= 3) {
        alert('Maximum daily quests reached! Complete existing quests or wait for tomorrow.');
        return;
    }
    
    const difficultyMultiplier = 1 + (state.level - 1) * 0.2;
    const questTypes = [
        { type: 'pushups', base: 30, camera: true },
        { type: 'situps', base: 25, camera: true },
        { type: 'squats', base: 35, camera: true },
        { type: 'plank', base: 60, camera: true },
        { type: 'walk', base: 5, gps: true }
    ];
    
    const randomQuest = questTypes[Math.floor(Math.random() * questTypes.length)];
    const amount = Math.floor(randomQuest.base * difficultyMultiplier * (1 + state.level * 0.1));
    const xpReward = Math.floor(15 * difficultyMultiplier * (1 + state.level * 0.2));
    
    const newQuest = {
        key: `daily_${Date.now()}`,
        name: randomQuest.type === 'walk' ? `Walk ${amount}km` : `${randomQuest.type.charAt(0).toUpperCase() + randomQuest.type.slice(1)} x${amount}`,
        xp: xpReward,
        camera: randomQuest.camera,
        gps: randomQuest.gps
    };
    
    state.dailyQuests.push(newQuest);
    state.dailyQuestCount++;
    state.lastQuestGenerated = now;
    saveState();
    updateDisplay();
    alert(`New quest generated: ${newQuest.name} (${newQuest.xp} XP)`);
}

function saveState() {
    localStorage.setItem('soloSystem', JSON.stringify(state));
}

function updateDisplay() {
    document.getElementById('levelDisplay').textContent = `Level: ${state.level}`;
    document.getElementById('xpText').textContent = `XP: ${state.xp} / ${state.xpToNext}`;
    document.getElementById('xpFill').style.width = `${(state.xp / state.xpToNext) * 100}%`;
    document.getElementById('strength').textContent = state.strength;
    document.getElementById('agility').textContent = state.agility;
    document.getElementById('vitality').textContent = state.vitality;
    document.getElementById('intelligence').textContent = state.intelligence;
    document.getElementById('statPoints').textContent = `Stat Points: ${state.statPoints}`;

    const questList = document.getElementById('questList');
    questList.innerHTML = state.dailyQuests.map(q => `
        <div class="quest-item">
            <span>${q.name}</span>
            ${state.completedQuests.includes(q.key) ? 
                '<span style="color: #00ff00; font-weight: bold;">Completed</span>' : 
                `<button onclick="startQuest('${q.key}', ${q.camera || false}, ${q.gps || false})">
                    ${q.camera ? 'Start Camera' : q.gps ? 'Start GPS' : 'Complete'}
                </button>`
            }
        </div>
    `).join('');
}

async function startQuest(key, useCamera, useGps) {
    if (state.completedQuests.includes(key)) {
        alert('Quest already completed today! Reset tomorrow.');
        return;
    }

    const quest = state.dailyQuests.find(q => q.key === key);
    if (useCamera) {
        await startWebcam();
        alert(`Perform ${quest.name} in front of the camera! (Click OK to simulate completion.)`);
        stopWebcam();
    } else if (useGps) {
        alert(`Start running ${quest.name}! (Click OK to simulate GPS tracking completion.)`);
        // Stub for real GPS: navigator.geolocation.watchPosition()
    }

    state.xp += quest.xp;
    state.completedQuests.push(key);
    saveState();
    updateDisplay();
    checkLevelUp();
    alert(`Quest Complete! Gained ${quest.xp} XP!`);
}

async function startWebcam() {
    const video = document.getElementById('webcam');
    video.style.display = 'block';
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        video.srcObject = stream;
    } catch (err) {
        alert('Camera access denied. Please allow webcam access.');
    }
}

function stopWebcam() {
    const video = document.getElementById('webcam');
    video.style.display = 'none';
    const stream = video.srcObject;
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
        video.srcObject = null;
    }
}

function checkLevelUp() {
    while (state.xp >= state.xpToNext) {
        state.xp -= state.xpToNext;
        state.level++;
        state.statPoints += 3;
        state.xpToNext = Math.floor(state.xpToNext * 1.5);
        alert(`Level Up! You reached Level ${state.level}. +5 Stat Points. New quests generated!`);
        generateDailyQuests(); // Regenerate quests on level-up
    }
    updateDisplay();
    saveState();
}

function allocateStat(stat) {
    if (state.statPoints <= 0) {
        alert('No stat points available!');
        return;
    }
    state[stat]++;
    state.statPoints--;
    saveState();
    updateDisplay();
}

function addCustomQuest() {
    const name = document.getElementById('questName').value;
    const xp = parseInt(document.getElementById('questXp').value);
    if (!name || isNaN(xp)) {
        alert('Please fill all fields!');
        return;
    }
    state.customQuests.push({
        key: `custom_${Date.now()}`,
        name: `${name} (Lv${state.level})`,
        baseXp: xp,
        xp: xp + state.level * 5,
        camera: name.toLowerCase().includes('push') || name.toLowerCase().includes('sit')
    });
    document.getElementById('questName').value = '';
    document.getElementById('questXp').value = '';
    generateDailyQuests(); // Regenerate to include new custom quest
    saveState();
    updateDisplay();
}

// Daily reset check
function checkDailyReset() {
    const now = new Date().toDateString();
    if (state.lastReset !== now) {
        state.lastReset = now;
        state.dailyQuestCount = 0;
        state.lastQuestGenerated = 0;
        generateDailyQuests();
        alert('New daily quests available!');
    }
    updateDisplay();
    saveState();
}

// Check reset every minute
setInterval(checkDailyReset, 60000);