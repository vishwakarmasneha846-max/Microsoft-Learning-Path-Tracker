let currentDomain = null;

let completedSteps = {};


/* ================================
   START APPLICATION
================================ */

document.addEventListener("DOMContentLoaded", function () {

    console.log("Application started");

    console.log("Learning paths:", learningPaths);

    loadProgress();

    renderDomainPicker();

});


/* ================================
   LOAD PROGRESS
================================ */

function loadProgress() {

    const saved =
        localStorage.getItem("microsoftLearningProgress");

    if (saved) {

        try {

            completedSteps = JSON.parse(saved);

        } catch (error) {

            console.error(
                "Could not load saved progress",
                error
            );

            completedSteps = {};

        }

    }

}


/* ================================
   SAVE PROGRESS
================================ */

function saveProgress() {

    localStorage.setItem(
        "microsoftLearningProgress",
        JSON.stringify(completedSteps)
    );

}


/* ================================
   DOMAIN CARDS
================================ */

function renderDomainPicker() {

    const container =
        document.getElementById("domainContainer");

    container.innerHTML = "";

    Object.values(learningPaths).forEach(function (domain) {

        const card =
            document.createElement("div");

        card.className = "domain-card";

        card.innerHTML = `
            <div class="domain-icon">
                ${domain.icon}
            </div>

            <h3>
                ${domain.name}
            </h3>

            <p>
                ${domain.description}
            </p>
        `;

        card.addEventListener(
            "click",
            function () {

                selectDomain(domain.id);

            }
        );

        container.appendChild(card);

    });

}


/* ================================
   SELECT DOMAIN
================================ */

function selectDomain(domainId) {

    currentDomain =
        learningPaths[domainId];

    document
        .getElementById("learningSection")
        .classList.remove("hidden");

    document
        .getElementById("aiSection")
        .classList.remove("hidden");

    document
        .getElementById("pathTitle")
        .textContent =
        `${currentDomain.icon} ${currentDomain.name} Learning Path`;

    document
        .getElementById("pathDescription")
        .textContent =
        currentDomain.description;

    const goalIndicator =
    document.getElementById("goalIndicator");

    const goalText =
        document.getElementById("goalText");

    if (goalIndicator && goalText) {

        goalText.textContent =
            `Build skills in ${currentDomain.name}`;

        goalIndicator.classList.remove("hidden");

}

    renderPath();

    updateProgress();

    document
        .getElementById("learningSection")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* ================================
   STEP STATUS
================================ */

function getStepStatus(step) {

    const domainProgress =
        completedSteps[currentDomain.id] || [];

    if (
        domainProgress.includes(step.id)
    ) {

        return "completed";

    }

    if (!step.prerequisite) {

        return "available";

    }

    if (
        domainProgress.includes(
            step.prerequisite
        )
    ) {

        return "available";

    }

    return "locked";

}


/* ================================
   RENDER LEARNING PATH
================================ */

function renderPath() {

    const container =
        document.getElementById("pathContainer");

    container.innerHTML = "";

    currentDomain.steps.forEach(
        function (step, index) {

            const status =
                getStepStatus(step);

            const element =
                document.createElement("div");

            element.className =
                `path-step ${status}`;

            let statusText;

            if (status === "completed") {

                statusText = "✓ Completed";

            } else if (status === "available") {

                statusText = "Available";

            } else {

                statusText = "🔒 Locked";

            }

            let button = "";

            if (status === "available") {

                button = `
                    <button
                        class="complete-button"
                        onclick="completeStep('${step.id}')"
                    >
                        Mark as Completed
                    </button>
                `;

            }

            if (status === "completed") {

                button = `
                    <button
                        class="complete-button"
                        disabled
                    >
                        ✓ Completed
                    </button>
                `;

            }

            element.innerHTML = `

                <div class="step-number">
                    ${index + 1}
                </div>

                <div class="step-card">

                    <div class="step-top">

                        <div>

                            <h3>
                                ${step.title}
                            </h3>

                            <p class="step-type">
                                ${step.type}
                                •
                                ${step.duration}
                            </p>

                        </div>

                        <span
                            class="status ${status}"
                        >
                            ${statusText}
                        </span>

                    </div>

                    <div class="step-actions">

                        ${button}

                        <a
                            class="learn-link"
                            href="${step.url}"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            View on Microsoft Learn →
                        </a>

                    </div>

                </div>
            `;

            container.appendChild(element);

        }
    );

}


/* ================================
   COMPLETE STEP
================================ */

function completeStep(stepId) {

    if (!currentDomain) {
        return;
    }

    const step =
        currentDomain.steps.find(
            function (item) {
                return item.id === stepId;
            }
        );

    if (!step) {
        return;
    }

    if (
        getStepStatus(step) !== "available"
    ) {

        return;

    }

    if (
        !completedSteps[currentDomain.id]
    ) {

        completedSteps[currentDomain.id] = [];

    }

    if (
        !completedSteps[currentDomain.id]
            .includes(stepId)
    ) {

        completedSteps[currentDomain.id]
            .push(stepId);

    }

    saveProgress();

    renderPath();

    updateProgress();

    showAIExplanation(step);

}


/* ================================
   PROGRESS
================================ */

function updateProgress() {

    if (!currentDomain) {
        return;
    }

    const completed =
        completedSteps[currentDomain.id]?.length || 0;

    const total =
        currentDomain.steps.length;

    const percentage =
        Math.round(
            (completed / total) * 100
        );

    document
        .getElementById("progressPercentage")
        .textContent =
        `${percentage}%`;

    document
        .getElementById("progressBar")
        .style.width =
        `${percentage}%`;

    document
        .getElementById("progressDetails")
        .textContent =
        `${completed} of ${total} completed`;

    document
        .getElementById("headerProgress")

    .textContent =
    `Progress: ${percentage}% completed`;

}


/* ================================
   AI EXPLANATION
================================ */

async function showAIExplanation(completedStep) {

    const explanation =
        document.getElementById("aiExplanation");

    const loading =
        document.getElementById("aiLoading");

    // JavaScript decides the next step.
    // AI only explains why it comes next.
    const nextStep =
        currentDomain.steps.find(function (step) {

            return getStepStatus(step) === "available";

        });


    // No next step means the path is finished.
    if (!nextStep) {

        explanation.textContent =
            "Excellent work! You have completed every step in this learning path.";

        return;
    }


    // Show loading message
    loading.classList.remove("hidden");

    explanation.textContent =
        "Generating your learning guidance...";


    try {

        const response = await fetch("/api/explain", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                 goal: currentDomain.name,

                completedStep: {
                    title: completedStep.title
                },

                nextStep: {
                    title: nextStep.title
                }

            })

        });


        // If the server returns an error,
        // go to the fallback message.
        if (!response.ok) {

            throw new Error("AI request failed");

        }


        const data = await response.json();


        explanation.textContent =
            data.explanation ||
            getFallbackExplanation(
                completedStep,
                nextStep
            );


    } catch (error) {

        console.error(
            "AI explanation error:",
            error
        );

        // The application still works
        // even when AI is unavailable.
        explanation.textContent =
            getFallbackExplanation(
                completedStep,
                nextStep
            );


    } finally {

        loading.classList.add("hidden");

    }
    function getFallbackExplanation(
    completedStep,
    nextStep
) {

    return `Great work completing "${completedStep.title}"! "${nextStep.title}" comes next because it builds on the knowledge you have just completed.`;

}

}
/* ================================
   RESET PROGRESS
================================ */

function resetProgress() {

    const confirmed =
        confirm(
            "Are you sure you want to reset all learning progress?"
        );

    if (!confirmed) {
        return;
    }

    completedSteps = {};

    localStorage.removeItem(
        "microsoftLearningProgress"
    );

    if (currentDomain) {
        renderPath();
        updateProgress();
    }

    const explanation =
        document.getElementById("aiExplanation");

    if (explanation) {
        explanation.textContent =
            "Complete a learning step to receive a personalized explanation.";
    }

}