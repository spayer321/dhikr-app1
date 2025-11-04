// ============================================
// DHIKR TRACKER - STUDENT PROJECT
// ============================================
// Complete all 20 functions below
// Test your work by opening projet-dhikr-tracker.html in your browser

// Test data provided for your functions
const testData = {
    adhkar: ["SubhanAllah", "Alhamdulillah", "Allahu Akbar"],
    counts: [33, 33, 33],
    completed: [true, false, true]
};

// ============================================
// PHASE 1: ARRAY BASICS
// ============================================

// Step 1: Create Morning Adhkar Array
// TODO: Return an array with these 3 adhkar: "SubhanAllah", "Alhamdulillah", "Allahu Akbar"
function createMorningAdhkar() {
    // Your code here
    let adhkar = ["SubhanAllah", "Alhamdulillah", "Allahu Akbar"]
    return adhkar;
}

// Step 2: Count Total Adhkar
// TODO: Return the total number of adhkar in the array using .length
function getTotalAdhkar(adhkar) {

    return adhkar.length;
}

// Step 3: Get First and Last Dhikr
// TODO: Return an array with [first dhikr, last dhikr] using indexing
function getFirstAndLast(adhkar) {
    // Your code here
    return [adhkar[0], adhkar[adhkar.length - 1]];
}

// ============================================
// PHASE 2: CRUD OPERATIONS
// ============================================

// Step 4: Add Evening Dhikr
// TODO: Add "Astaghfirullah" to the END of the array using push()
function addEveningDhikr(adhkar) {
    // Your code here
    adhkar.push("Astaghfirullah");
    return adhkar;
}

// Step 5: Add Urgent Dhikr First
// TODO: Add "La ilaha illa Allah" to the BEGINNING using unshift()
function addUrgentDhikr(adhkar) {
    // Your code here
    adhkar.unshift("La ilaha illa Allah");
    return adhkar;
}

// Step 6: Remove Completed Dhikr
// TODO: Remove and return the first dhikr using shift()
function removeFirstDhikr(adhkar) {
    // Your code here
    return adhkar.shift();
}

// Step 7: Check if Dhikr Exists
// TODO: Check if "SubhanAllah" is in the array using includes()
function checkDhikrExists(adhkar) {
    // Your code here
    return adhkar.includes("SubhanAllah");
}

// ============================================
// PHASE 3: ARRAYS + STRINGS
// ============================================

// Step 8: Create Adhkar List String
// TODO: Join all adhkar with " | " separator using join()
function createAdhkarList(adhkar) {
    // Your code here
    return adhkar.join(" | ");
}

// Step 9: Normalize Dhikr Names
// TODO: Convert the first dhikr to lowercase for database storage
function normalizeDhikr(adhkar) {
    // Your code here
    return adhkar[0].toLowerCase();
}

// Step 10: Extract Priority Adhkar
// TODO: Get the first 3 adhkar using slice(0, 3)
function getPriorityAdhkar(adhkar) {
    // Your code here
    return adhkar.slice(0, 3);
}

// ============================================
// PHASE 4: ARRAYS + NUMBERS (COUNTING)
// ============================================

// Step 11: Create Repetitions Array
// TODO: Create and return an array [33, 33, 33] for Tasbih repetitions
function createRepetitions() {
    // Your code here
    return [33, 33, 33];
}

// Step 12: Calculate Total Recitations
// TODO: Add all counts together (should be 99 for [33, 33, 33])
function calculateTotal(counts) {
    // Your code here
    return counts.reduce((total, num) => total + num, 0);
}

// Step 13: Find Most Recited Dhikr
// TODO: Find and return the index of the dhikr with the highest count
function findMostRecited(counts) {
    // Your code here
    
    return 0;
}

// Step 14: Count High-Frequency Adhkar
// TODO: Count how many adhkar have >= 30 repetitions
function countHighFrequency(counts) {
    // Your code here
    return 0;
}

// ============================================
// PHASE 5: ARRAYS + BOOLEANS (TRACKING)
// ============================================

// Step 15: Create Completion Status
// TODO: Create and return a boolean array [true, false, true]
function createCompletionStatus() {
    // Your code here
    let status = [true, false, true]
    return status;
}

// Step 16: Count Completed Adhkar
// TODO: Count how many adhkar are completed (count the true values)
function countCompleted(completed) {
    // Your code here
    
    return 0;
}

// Step 17: Check All Completed
// TODO: Return true ONLY if ALL adhkar are completed (all true)
function checkAllCompleted(completed) {
    // Your code here
    if(adhkar){
        return true

    }
    else{
    return false;}
}

// ============================================
// PHASE 6: FINAL INTEGRATION
// ============================================

/// Step 18: Display Dhikr Info
// TODO: Create a formatted string: "SubhanAllah ✅ 33x 🎯 Goal Met"
// Use ✅ if completed, ⏳ if not
// Use "🎯 Goal Met" if count >= 30, "📊 In Progress" otherwise
function displayDhikrInfo(dhikr, count, isCompleted) {
    // Your code here
    return "";
}
// Step 19: Filter By Goal
// TODO: Return array of adhkar that have count >= minCount
function filterByGoal(adhkar, counts, minCount) {
    // Your code here
    
    return [];
}

// Step 20: Calculate Daily Progress
// TODO: Return percentage of adhkar completed (completed count / total * 100)
function calculateProgress(completed) {
    // Your code here
    return 0;
}

// ============================================
// DO NOT MODIFY BELOW THIS LINE
// Testing system (leave as is)
// ============================================

// Student's code will be tested here
let currentStep = 1;
const totalSteps = 20;

// Test a specific step (called by individual step buttons)
function testStep(stepNumber) {
    let success = false;
    let message = "";

    try {
        if (stepNumber === 1) {
            const result = createMorningAdhkar();
            success = Array.isArray(result) &&
                      result.length === 3 &&
                      result[0] === "SubhanAllah" &&
                      result[1] === "Alhamdulillah" &&
                      result[2] === "Allahu Akbar";
            message = success ? "Perfect! Array created correctly." : "Check your array values.";

        } else if (stepNumber === 2) {
            const result = getTotalAdhkar(testData.adhkar);
            success = result === 3;
            message = success ? "Correct! Total is 3." : "Use .length property.";

        } else if (stepNumber === 3) {
            const result = getFirstAndLast(testData.adhkar);
            success = Array.isArray(result) &&
                      result[0] === "SubhanAllah" &&
                      result[1] === "Allahu Akbar";
            message = success ? "Excellent! First and last retrieved." : "Check your indexing.";

        } else if (stepNumber === 4) {
            const testArr = [...testData.adhkar];
            const result = addEveningDhikr(testArr);
            success = result.length === 4 && result[3] === "Astaghfirullah";
            message = success ? "Great! Dhikr added to end." : "Use .push() method.";

        } else if (stepNumber === 5) {
            const testArr = [...testData.adhkar];
            const result = addUrgentDhikr(testArr);
            success = result.length === 4 && result[0] === "La ilaha illa Allah";
            message = success ? "Perfect! Dhikr added to beginning." : "Use .unshift() method.";

        } else if (stepNumber === 6) {
            const testArr = [...testData.adhkar];
            const result = removeFirstDhikr(testArr);
            success = result === "SubhanAllah" && testArr.length === 2;
            message = success ? "Correct! First element removed." : "Use .shift() method.";

        } else if (stepNumber === 7) {
            const result = checkDhikrExists(testData.adhkar);
            success = result === true;
            message = success ? "Excellent! SubhanAllah found." : "Use .includes() method.";

        } else if (stepNumber === 8) {
            const result = createAdhkarList(testData.adhkar);
            success = result === "SubhanAllah | Alhamdulillah | Allahu Akbar";
            message = success ? "Perfect! Adhkar joined correctly." : "Use .join(' | ')";

        } else if (stepNumber === 9) {
            const result = normalizeDhikr(testData.adhkar);
            success = result === "subhanallah";
            message = success ? "Great! Converted to lowercase." : "Use .toLowerCase()";

        } else if (stepNumber === 10) {
            const result = getPriorityAdhkar(testData.adhkar);
            success = Array.isArray(result) && result.length === 3;
            message = success ? "Excellent! First 3 extracted." : "Use .slice(0, 3)";

        } else if (stepNumber === 11) {
            const result = createRepetitions();
            success = Array.isArray(result) &&
                      result.length === 3 &&
                      result[0] === 33 && result[1] === 33 && result[2] === 33;
            message = success ? "Perfect! Repetitions array created." : "Return [33, 33, 33]";

        } else if (stepNumber === 12) {
            const result = calculateTotal(testData.counts);
            success = result === 99;
            message = success ? "Correct! Total is 99." : "Add all counts together.";

        } else if (stepNumber === 13) {
            const result = findMostRecited([50, 33, 40]);
            success = result === 0;
            message = success ? "Great! Found the index." : "Find index of max value.";

        } else if (stepNumber === 14) {
            const result = countHighFrequency(testData.counts);
            success = result === 3;
            message = success ? "Perfect! All 3 are >= 30." : "Count how many >= 30.";

        } else if (stepNumber === 15) {
            const result = createCompletionStatus();
            success = Array.isArray(result) && result.length === 3 &&
                      result[0] === true && result[1] === false && result[2] === true;
            message = success ? "Correct! Status array created." : "Return [true, false, true]";

        } else if (stepNumber === 16) {
            const result = countCompleted(testData.completed);
            success = result === 2;
            message = success ? "Excellent! 2 completed." : "Count the true values.";

        } else if (stepNumber === 17) {
            const result = checkAllCompleted([true, true, true]);
            const result2 = checkAllCompleted([true, false, true]);
            success = result === true && result2 === false;
            message = success ? "Perfect! Logic correct." : "Use && operator.";

        } else if (stepNumber === 18) {
            const result = displayDhikrInfo("SubhanAllah", 33, true);
            success = result.includes("SubhanAllah") &&
                      result.includes("33") &&
                      result.includes("✅") &&
                      result.includes("Goal Met");
            message = success ? "Great! Info formatted correctly." : "Include all required info.";

        } else if (stepNumber === 19) {
            const result = filterByGoal(testData.adhkar, testData.counts, 30);
            success = Array.isArray(result) && result.length === 3;
            message = success ? "Excellent! Filtered correctly." : "Return adhkar with count >= minCount.";

        } else if (stepNumber === 20) {
            const result = calculateProgress(testData.completed);
            success = Math.abs(result - 66.67) < 1;
            message = success ? "Perfect! Progress calculated." : "Divide completed by total * 100.";
        }

        // Update UI
        updateStepStatus(stepNumber, success, message);

        if (success) {
            // Mark this step as completed
            const stepEl = document.getElementById(`step${stepNumber}`);
            if (stepEl) stepEl.classList.add('completed');

            // Update dashboard with latest data
            updateDashboard();

            // Update progress bar
            updateProgress();

            // Check if all steps are complete
            const completedSteps = document.querySelectorAll('.step.completed').length;
            if (completedSteps === totalSteps) {
                showSuccessModal();
            }
        }

    } catch (error) {
        updateStepStatus(stepNumber, false, "Error: " + error.message);
    }
}

// Wrapper function for the global "Test Current Step" button (for backward compatibility)
function testCurrentStep() {
    testStep(currentStep);
}

function updateStepStatus(step, success, message) {
    const statusEl = document.getElementById(`status${step}`);
    if (statusEl) {
        statusEl.className = `step-status ${success ? 'success' : 'error'}`;
        statusEl.textContent = message;
    }
}

function updateProgress() {
    const completedSteps = document.querySelectorAll('.step.completed').length;
    const percent = (completedSteps / totalSteps) * 100;
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');
    if (progressBar) progressBar.style.width = percent + '%';
    if (progressText) progressText.textContent = `${completedSteps} / ${totalSteps}`;
}

function updateActiveStep() {
    document.querySelectorAll('.step').forEach((step, index) => {
        const stepNum = index + 1;
        if (stepNum < currentStep) {
            step.classList.add('completed');
            step.classList.remove('active');
        } else if (stepNum === currentStep) {
            step.classList.add('active');
            step.classList.remove('completed');
        } else {
            step.classList.remove('active', 'completed');
        }
    });

    // Scroll to active step
    const activeStep = document.getElementById(`step${currentStep}`);
    if (activeStep) {
        activeStep.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

function updateDashboard() {
    const adhkar = createMorningAdhkar();
    const counts = createRepetitions();
    const completed = createCompletionStatus();

    const totalAdhkar = document.getElementById('totalAdhkar');
    const totalRecitations = document.getElementById('totalRecitations');
    const completedCount = document.getElementById('completedCount');
    const progressPercent = document.getElementById('progressPercent');

    if (totalAdhkar) totalAdhkar.textContent = adhkar.length;
    if (totalRecitations) totalRecitations.textContent = calculateTotal(counts);
    if (completedCount) completedCount.textContent = countCompleted(completed);
    if (progressPercent) progressPercent.textContent = Math.round(calculateProgress(completed)) + '%';

    // Display adhkar
    const displayEl = document.getElementById('dhikrDisplay');
    if (displayEl) {
        displayEl.innerHTML = '<h3 style="color: #065f46; margin-bottom: 15px;">Your Adhkar</h3>';

        adhkar.forEach((dhikr, i) => {
            const item = document.createElement('div');
            item.className = 'dhikr-item';
            item.innerHTML = `
                <span class="dhikr-name">${dhikr} ${completed[i] ? '✅' : '⏳'}</span>
                <span class="dhikr-count">${counts[i]}x</span>
            `;
            displayEl.appendChild(item);
        });
    }
}

function showSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) modal.classList.add('show');
}

// Initialize on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateProgress);
} else {
    updateProgress();
}
    updateProgress();
