
let profiles = [];
let activeProfile = null;
let language = "English";

const translations = {

    English: {
        select_profile: "Select Entrepreneur",
        journey: "YOUR ENTREPRENEURIAL JOURNEY",
        welcome: "Welcome",
        budget: "Available Budget",
        stage: "Business Stage",
        experience: "Experience",
        challenge: "Your Main Challenge",
        toolkit: "Your Business Toolkit",
        toolkit_description:
            "Everything you need to plan your business.",
        connected: "Backend connected",
        failed: "Connection failed",
        no_profiles: "No entrepreneur profiles found",
        prototype_notice:
            "Prototype dashboard. Tool interfaces are being integrated.",
        Idea: "Idea",
        Starting: "Starting",
        Existing: "Existing",
        Growing: "Growing",
        Beginner: "Beginner",
        Intermediate: "Intermediate",
        Experienced: "Experienced"
    },

    Kannada: {
        select_profile: "ಉದ್ಯಮಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        journey: "ನಿಮ್ಮ ವ್ಯಾಪಾರದ ಪ್ರಯಾಣ",
        welcome: "ಸ್ವಾಗತ",
        budget: "ಲಭ್ಯವಿರುವ ಬಜೆಟ್",
        stage: "ವ್ಯಾಪಾರದ ಹಂತ",
        experience: "ಅನುಭವ",
        challenge: "ನಿಮ್ಮ ಮುಖ್ಯ ಸವಾಲು",
        toolkit: "ನಿಮ್ಮ ವ್ಯಾಪಾರ ಸಾಧನಗಳು",
        toolkit_description:
            "ನಿಮ್ಮ ವ್ಯಾಪಾರವನ್ನು ಯೋಜಿಸಲು ಅಗತ್ಯ ಸಾಧನಗಳು.",
        connected: "ಸಂಪರ್ಕ ಯಶಸ್ವಿಯಾಗಿದೆ",
        failed: "ಸಂಪರ್ಕ ವಿಫಲವಾಗಿದೆ",
        no_profiles: "ಉದ್ಯಮಿಗಳ ವಿವರಗಳು ಲಭ್ಯವಿಲ್ಲ",
        prototype_notice:
            "ಮಾದರಿ ಮುಖ್ಯ ಪುಟ. ಸಾಧನಗಳ ಸಂಪರ್ಕ ಕಾರ್ಯ ಪ್ರಗತಿಯಲ್ಲಿದೆ.",
        Idea: "ಕಲ್ಪನೆ",
        Starting: "ಆರಂಭದ ಹಂತ",
        Existing: "ಚಾಲ್ತಿಯಲ್ಲಿರುವ ವ್ಯಾಪಾರ",
        Growing: "ಬೆಳವಣಿಗೆಯ ಹಂತ",
        Beginner: "ಆರಂಭಿಕ",
        Intermediate: "ಮಧ್ಯಮ",
        Experienced: "ಅನುಭವಿ"
    }
};

const tools = [
    {
        icon: "🤖",
        en: "AI Co-Founder",
        kn: "AI ವ್ಯಾಪಾರ ಮಾರ್ಗದರ್ಶಕ",
        description: "Personalized business guidance",
        kannada: "ವೈಯಕ್ತಿಕ ವ್ಯಾಪಾರ ಮಾರ್ಗದರ್ಶನ"
    },
    {
        icon: "🛡️",
        en: "Business Stress Tester",
        kn: "ವ್ಯಾಪಾರ ಅಪಾಯ ವಿಶ್ಲೇಷಣೆ",
        description: "Identify financial weaknesses",
        kannada: "ಹಣಕಾಸು ಅಪಾಯಗಳನ್ನು ಗುರುತಿಸಿ"
    },
    {
        icon: "📊",
        en: "Business Digital Twin",
        kn: "ವ್ಯಾಪಾರ ಸನ್ನಿವೇಶ ವಿಶ್ಲೇಷಣೆ",
        description: "Simulate possible business outcomes",
        kannada: "ಸಂಭಾವ್ಯ ವ್ಯಾಪಾರ ಫಲಿತಾಂಶಗಳನ್ನು ಪರಿಶೀಲಿಸಿ"
    },
    {
        icon: "🧭",
        en: "Opportunity Navigator",
        kn: "ವ್ಯಾಪಾರ ಅವಕಾಶಗಳು",
        description: "Discover relevant official resources",
        kannada: "ಅಧಿಕೃತ ಸಂಪನ್ಮೂಲಗಳನ್ನು ಹುಡುಕಿ"
    },
    {
        icon: "🧮",
        en: "Financial Simulator",
        kn: "ಹಣಕಾಸು ಲೆಕ್ಕಾಚಾರ",
        description: "Calculate costs, profits and break-even",
        kannada: "ವೆಚ್ಚ ಮತ್ತು ಲಾಭವನ್ನು ಲೆಕ್ಕ ಹಾಕಿ"
    },
    {
        icon: "📋",
        en: "Execution Roadmap",
        kn: "ವ್ಯಾಪಾರ ಕಾರ್ಯಯೋಜನೆ",
        description: "Your seven-day business action plan",
        kannada: "ನಿಮ್ಮ ಏಳು ದಿನಗಳ ವ್ಯಾಪಾರ ಕಾರ್ಯಯೋಜನೆ"
    }
];

const $ = id => document.getElementById(id);

function t(key) {
    return translations[language][key] || key;
}

function renderTools() {

    const grid = $("tool-grid");

    grid.replaceChildren();

    tools.forEach(tool => {

        const card = document.createElement("article");
        card.className = "tool-card";

        const icon = document.createElement("div");
        icon.className = "tool-icon";
        icon.textContent = tool.icon;

        const title = document.createElement("h3");

        title.textContent = language === "Kannada"
            ? tool.kn : tool.en;

        const description = document.createElement("p");

        description.textContent =
            language === "Kannada"
                ? tool.kannada
                : tool.description;

        
card.append(icon, title, description);

if (tool.en === "AI Co-Founder") {

    const button = document.createElement("button");

    button.className = "tool-button";
    button.type = "button";
    button.textContent = t("open_tool");

    button.addEventListener("click", () => {

        openModule("mentor-panel");
        renderMentorContext();

        $("mentor-panel").scrollIntoView({
            behavior: "smooth"
        });

    });

    card.appendChild(button);
}

if (tool.en === "Financial Simulator") {

    const button = document.createElement("button");

    button.className = "tool-button";
    button.type = "button";
    button.textContent = t("open_tool");

    button.addEventListener("click", () => {

        openModule("finance-panel");
        $("finance-panel").scrollIntoView({
            behavior: "smooth"
        });

    });

    card.appendChild(button);
}

if (tool.en === "Business Digital Twin") {

    const button = document.createElement("button");

    button.className = "tool-button";
    button.type = "button";
    button.textContent = t("open_tool");

    button.addEventListener("click", () => {

        openModule("twin-panel");

        $("twin-panel").scrollIntoView({
            behavior: "smooth"
        });

    });

    card.appendChild(button);
}

if (tool.en === "Business Stress Tester") {

    const button = document.createElement("button");

    button.className = "tool-button";
    button.type = "button";
    button.textContent = t("open_tool");

    button.addEventListener("click", () => {

        openModule("stress-panel");

        $("stress-panel").scrollIntoView({
            behavior: "smooth"
        });

    });

    card.appendChild(button);
}

if (tool.en === "Opportunity Navigator") {

    const button = document.createElement("button");

    button.className = "tool-button";
    button.type = "button";
    button.textContent = t("open_tool");

    button.addEventListener("click", () => {

        openModule("opportunity-panel");

        $("opportunity-panel").scrollIntoView({
            behavior: "smooth"
        });

    });

    card.appendChild(button);
}

if (tool.en === "Execution Roadmap") {

    const button = document.createElement("button");

    button.className = "tool-button";
    button.type = "button";
    button.textContent = t("open_tool");

    button.addEventListener("click", () => {

        openModule("execution-panel");

        renderExecutionResults();

        $("execution-panel").scrollIntoView({
            behavior: "smooth"
        });

    });

    card.appendChild(button);
}

grid.appendChild(card);
    });
}

function renderProfile() {

    $("welcome-message").textContent = activeProfile
        ? `${t("welcome")}, ${activeProfile.name}`
        : t("welcome");

    $("business-name").textContent = activeProfile
        ? activeProfile.business_idea : "—";

    $("business-budget").textContent = activeProfile
        ? "₹" + Number(activeProfile.budget)
            .toLocaleString("en-IN")
        : "—";

    $("business-stage").textContent = activeProfile
        ? t(activeProfile.business_stage) : "—";

    $("business-experience").textContent = activeProfile
        ? t(activeProfile.experience) : "—";

    $("business-challenge").textContent = activeProfile
        ? activeProfile.main_challenge : "—";
}

function applyLanguage() {

    document.documentElement.lang =
        language === "Kannada" ? "kn" : "en";

    document.querySelectorAll("[data-i18n]")
        .forEach(element => {
            element.textContent = t(element.dataset.i18n);
        });

    $("language-select").value = language;

    renderTools();
    renderProfile();
    renderConnectionStatus();
    renderMentorContext();
    renderFinanceResults();
    renderTwinResults();
    renderStressResults();
    renderOpportunityResults();
    renderExecutionResults();
}

let connectionState = "connecting";

function renderConnectionStatus() {

    const status = $("connection-status");

    if (connectionState === "connected") {
        status.textContent = t("connected");
        status.style.color = "#047857";
    } else if (connectionState === "failed") {
        status.textContent = t("failed");
        status.style.color = "#b91c1c";
    } else {
        status.textContent = "Connecting...";
    }
}

async function loadProfiles(preferredId = null) {

    try {

        const response = await fetch(
            "/entrepreneur/profiles",
            { cache: "no-store" }
        );

        if (!response.ok) {
            throw new Error("Unable to retrieve profiles");
        }

        const data = await response.json();

        profiles = Array.isArray(data)
            ? data
            : data.profiles
                ?? data.entrepreneurs
                ?? data.list
                ?? data.data;

        if (!Array.isArray(profiles)) {
            throw new Error("Unexpected profile response");
        }

        const selector = $("profile-select");

        selector.replaceChildren();

        profiles.forEach(profile => {

            const option = document.createElement("option");

            option.value = profile.profile_id;

            option.textContent =
                `${profile.name} — ${profile.business_idea}`;

            selector.appendChild(option);

        });

        selector.disabled = profiles.length === 0;

        activeProfile = profiles.find(
            profile => profile.profile_id === preferredId
        ) || profiles[0] || null;

        if (activeProfile) {

            selector.value = activeProfile.profile_id;

            language = activeProfile.language === "Kannada"
                ? "Kannada" : "English";

        } else {

            const option = document.createElement("option");
            option.textContent = t("no_profiles");
            selector.appendChild(option);

        }

        connectionState = "connected";

        applyLanguage();

    } catch (error) {

        connectionState = "failed";

        renderConnectionStatus();

        console.error(error);
    }
}

$("language-select").addEventListener("change", event => {

    language = event.target.value;

    applyLanguage();

});

$("profile-select").addEventListener("change", event => {

    activeProfile = profiles.find(
        profile => profile.profile_id === event.target.value
    ) || null;

    if (activeProfile) {
        language = activeProfile.language === "Kannada"
            ? "Kannada" : "English";
    }

    applyLanguage();

});

Object.assign(translations.English, {

    new_profile: "+ Create New Business Profile",
    full_name: "Full Name",
    location: "Location",
    preferred_language: "Preferred Language",
    business_idea: "Business Idea",
    create_profile: "Create My Business Profile",
    creating_profile: "Creating your profile...",
    profile_created: "Profile created successfully!",
    registration_failed: "Unable to create profile.",
    refresh_profiles: "Profile saved. Refresh to load it."

});

Object.assign(translations.Kannada, {

    new_profile: "+ ಹೊಸ ವ್ಯಾಪಾರದ ವಿವರಗಳನ್ನು ಸೇರಿಸಿ",
    full_name: "ಪೂರ್ಣ ಹೆಸರು",
    location: "ಸ್ಥಳ",
    preferred_language: "ಆದ್ಯತೆಯ ಭಾಷೆ",
    business_idea: "ವ್ಯಾಪಾರ ಕಲ್ಪನೆ",
    create_profile: "ನನ್ನ ವ್ಯಾಪಾರದ ವಿವರಗಳನ್ನು ಉಳಿಸಿ",
    creating_profile: "ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಉಳಿಸಲಾಗುತ್ತಿದೆ...",
    profile_created: "ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ!",
    registration_failed: "ವಿವರಗಳನ್ನು ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    refresh_profiles: "ವಿವರಗಳನ್ನು ಉಳಿಸಲಾಗಿದೆ. ಪುಟವನ್ನು ಮರುತೆರೆಯಿರಿ."

});


$("registration-form").addEventListener(
    "submit",
    async event => {

        event.preventDefault();

        const form = event.currentTarget;
        const button = $("register-button");
        const status = $("registration-status");

        const formData = new FormData(form);

        const payload = {

            name: formData.get("name").trim(),

            location: formData.get("location").trim(),

            language: formData.get("language"),

            business_idea:
                formData.get("business_idea").trim(),

            budget: Number(formData.get("budget")),

            experience: formData.get("experience"),

            business_stage:
                formData.get("business_stage"),

            main_challenge:
                formData.get("main_challenge").trim()
        };

        button.disabled = true;

        status.textContent = t("creating_profile");
        status.style.color = "#64748b";

        try {

            const response = await fetch(
                "/entrepreneur/profile",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(payload)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                console.error(result);
                throw new Error("Registration failed");
            }

            const newProfileId =
                result.profile_id ||
                result.profile?.profile_id;

            await loadProfiles(newProfileId);

            status.textContent =
                newProfileId &&
                activeProfile?.profile_id === newProfileId
                    ? t("profile_created")
                    : t("refresh_profiles");

            status.style.color = "#047857";

            form.reset();

            form.elements.language.value = language;

        } catch (error) {

            console.error(error);

            status.textContent =
                t("registration_failed");

            status.style.color = "#b91c1c";

        } finally {

            button.disabled = false;

        }
    }
);

Object.assign(translations.English, {

    open_tool: "Open Tool",
    mentor_title: "AI Co-Founder",
    mentor_description: "Your personalized business mentor",
    ask_mentor: "Ask your business question",
    send_question: "Send Question",
    mentor_thinking: "AI is preparing your answer...",
    mentor_error: "Unable to generate an answer. Please try again.",
    mentor_ready: "Answer generated successfully.",
    select_first: "Please select an entrepreneur profile.",
    response_language: "AI response language",
    mentor_disclaimer:
        "AI guidance may contain mistakes. Verify important business decisions."

});

Object.assign(translations.Kannada, {

    open_tool: "ಸಾಧನ ತೆರೆಯಿರಿ",
    mentor_title: "AI ವ್ಯಾಪಾರ ಮಾರ್ಗದರ್ಶಕ",
    mentor_description: "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ವ್ಯಾಪಾರ ಮಾರ್ಗದರ್ಶಕ",
    ask_mentor: "ನಿಮ್ಮ ವ್ಯಾಪಾರದ ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಿ",
    send_question: "ಪ್ರಶ್ನೆ ಕಳುಹಿಸಿ",
    mentor_thinking: "AI ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತಿದೆ...",
    mentor_error: "ಉತ್ತರವನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    mentor_ready: "ಉತ್ತರ ಯಶಸ್ವಿಯಾಗಿ ಸಿದ್ಧವಾಗಿದೆ.",
    select_first: "ದಯವಿಟ್ಟು ಉದ್ಯಮಿಯ ವಿವರಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    response_language: "AI ಉತ್ತರದ ಭಾಷೆ",
    mentor_disclaimer:
        "AI ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ತಪ್ಪುಗಳಿರಬಹುದು. ಪ್ರಮುಖ ವ್ಯಾಪಾರ ನಿರ್ಧಾರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ."

});

let mentorBusy = false;
let mentorProfileId = null;
let mentorRevision = 0;

function renderMentorContext() {

    const profileId = activeProfile?.profile_id || null;

    if (mentorProfileId !== profileId) {

        mentorProfileId = profileId;
        mentorRevision++;

        $("mentor-conversation").replaceChildren();
        $("mentor-status").textContent = "";
        $("mentor-question").value = "";
    }

    if (!activeProfile) {

        $("mentor-context").textContent =
            t("select_first");

    } else {

        const responseLanguage =
            activeProfile.language === "Kannada"
                ? "ಕನ್ನಡ"
                : activeProfile.language;

        $("mentor-context").textContent =
            activeProfile.name + " · " +
            activeProfile.business_idea + " · " +
            t("response_language") + ": " +
            responseLanguage;
    }

    $("mentor-send").disabled =
        mentorBusy || !activeProfile;
}

function appendChatMessage(message, sender) {

    const conversation = $("mentor-conversation");

    const bubble = document.createElement("div");

    bubble.className = sender === "user"
        ? "chat-message user-message"
        : "chat-message ai-message";

    bubble.textContent = message;

    conversation.appendChild(bubble);

    conversation.scrollTop =
        conversation.scrollHeight;
}

$("mentor-form").addEventListener(
    "submit",
    async event => {

        event.preventDefault();

        if (mentorBusy || !activeProfile) {
            return;
        }

        const question =
            $("mentor-question").value.trim();

        if (question.length < 5) {
            return;
        }

        const requestProfileId =
            activeProfile.profile_id;

        const requestRevision = mentorRevision;

        mentorBusy = true;

        $("mentor-send").disabled = true;

        appendChatMessage(question, "user");

        $("mentor-question").value = "";

        $("mentor-status").textContent =
            t("mentor_thinking");

        try {

            const response = await fetch(
                "/mentor/chat",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        profile_id: requestProfileId,

                        question: question

                    })
                }
            );

            const result = await response.json();

            if (!response.ok || !result.answer) {

                console.error(result);

                throw new Error("Mentor request failed");
            }

            if (requestRevision === mentorRevision) {

                appendChatMessage(
                    result.answer,
                    "ai"
                );

                $("mentor-status").textContent =
                    t("mentor_ready");
            }

        } catch (error) {

            console.error(error);

            if (requestRevision === mentorRevision) {

                $("mentor-status").textContent =
                    t("mentor_error");
            }

        } finally {

            mentorBusy = false;

            renderMentorContext();

        }
    }
);

Object.assign(translations.English, {

    finance_title: "Financial Simulator",
    finance_description: "Understand your business finances",
    selling_price: "Selling Price per Unit (₹)",
    variable_cost: "Cost per Unit (₹)",
    monthly_sales: "Monthly Sales (Units)",
    fixed_expenses: "Monthly Fixed Expenses (₹)",
    calculate_finances: "Calculate Finances",

    monthly_revenue: "Monthly Revenue",
    variable_expenses: "Variable Expenses",
    total_expenses: "Total Expenses",
    monthly_profit: "Monthly Profit / Loss",
    contribution_per_unit: "Contribution per Unit",
    profit_margin: "Profit Margin",
    break_even: "Break-even Sales",
    business_status: "Business Status",

    finance_calculating: "Calculating finances...",
    finance_success: "Calculation completed successfully.",
    finance_error: "Unable to calculate finances.",

    "Projected profit": "Projected Profit",
    "Projected loss": "Projected Loss",
    "Break-even": "Break-even",
    "Pricing needs revision": "Pricing Needs Revision",

    not_applicable: "Not applicable",
    units: "units",

    finance_disclaimer:
        "These are projected results based on your assumptions."

});


Object.assign(translations.Kannada, {

    finance_title: "ಹಣಕಾಸು ಲೆಕ್ಕಾಚಾರ",
    finance_description: "ನಿಮ್ಮ ವ್ಯಾಪಾರದ ಹಣಕಾಸು ಸ್ಥಿತಿಯನ್ನು ತಿಳಿಯಿರಿ",
    selling_price: "ಪ್ರತಿ ಘಟಕದ ಮಾರಾಟ ಬೆಲೆ (₹)",
    variable_cost: "ಪ್ರತಿ ಘಟಕದ ವೆಚ್ಚ (₹)",
    monthly_sales: "ಮಾಸಿಕ ಮಾರಾಟ (ಘಟಕಗಳು)",
    fixed_expenses: "ಮಾಸಿಕ ಸ್ಥಿರ ವೆಚ್ಚ (₹)",
    calculate_finances: "ಲೆಕ್ಕ ಹಾಕಿ",

    monthly_revenue: "ಮಾಸಿಕ ಆದಾಯ",
    variable_expenses: "ಬದಲಾಗುವ ವೆಚ್ಚ",
    total_expenses: "ಒಟ್ಟು ವೆಚ್ಚ",
    monthly_profit: "ಮಾಸಿಕ ಲಾಭ / ನಷ್ಟ",
    contribution_per_unit: "ಪ್ರತಿ ಘಟಕದ ಕೊಡುಗೆ",
    profit_margin: "ಲಾಭದ ಪ್ರಮಾಣ",
    break_even: "ಲಾಭ ಅಥವಾ ನಷ್ಟವಿಲ್ಲದ ಮಾರಾಟ ಪ್ರಮಾಣ",
    business_status: "ವ್ಯಾಪಾರದ ಸ್ಥಿತಿ",

    finance_calculating: "ಲೆಕ್ಕಾಚಾರ ಮಾಡಲಾಗುತ್ತಿದೆ...",
    finance_success: "ಲೆಕ್ಕಾಚಾರ ಯಶಸ್ವಿಯಾಗಿದೆ.",
    finance_error: "ಲೆಕ್ಕಾಚಾರ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",

    "Projected profit": "ಅಂದಾಜು ಲಾಭ",
    "Projected loss": "ಅಂದಾಜು ನಷ್ಟ",
    "Break-even": "ಲಾಭ ಅಥವಾ ನಷ್ಟ ಇಲ್ಲ",
    "Pricing needs revision": "ಬೆಲೆಯನ್ನು ಮರುಪರಿಶೀಲಿಸಿ",

    not_applicable: "ಅನ್ವಯಿಸುವುದಿಲ್ಲ",
    units: "ಘಟಕಗಳು",

    finance_disclaimer:
        "ಇವು ನಿಮ್ಮ ಅಂದಾಜುಗಳ ಆಧಾರದ ಮೇಲಿನ ಫಲಿತಾಂಶಗಳಾಗಿವೆ."

});


let latestFinanceResult = null;


function formatMoney(value) {

    return "₹" + Number(value).toLocaleString("en-IN");
}


function renderFinanceResults() {

    const container = $("finance-results");

    container.replaceChildren();

    if (!latestFinanceResult) {
        return;
    }

    const result = latestFinanceResult;

    const metrics = [

        {
            label: "monthly_revenue",
            value: formatMoney(result.monthly_revenue)
        },

        {
            label: "variable_expenses",
            value: formatMoney(result.variable_expenses)
        },

        {
            label: "total_expenses",
            value: formatMoney(result.total_expenses)
        },

        {
            label: "monthly_profit",
            value: formatMoney(result.monthly_profit),
            type: result.monthly_profit < 0
                ? "loss" : "profit"
        },

        {
            label: "contribution_per_unit",
            value: formatMoney(result.contribution_per_unit)
        },

        {
            label: "profit_margin",
            value: result.profit_margin_percent == null
                ? t("not_applicable")
                : result.profit_margin_percent + "%"
        },

        {
            label: "break_even",
            value: result.break_even_units == null
                ? t("not_applicable")
                : result.break_even_units + " " + t("units")
        },

        {
            label: "business_status",
            value: t(result.business_status)
        }
    ];

    metrics.forEach(metric => {

        const card = document.createElement("article");

        card.className =
            "finance-result-card " + (metric.type || "");

        const label = document.createElement("span");

        label.textContent = t(metric.label);

        const value = document.createElement("h3");

        value.textContent = metric.value;

        card.append(label, value);

        container.appendChild(card);

    });
}


$("finance-form").addEventListener(
    "submit",
    async event => {

        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        const button = $("finance-calculate");

        const status = $("finance-status");

        const payload = {

            selling_price:
                Number(formData.get("selling_price")),

            variable_cost:
                Number(formData.get("variable_cost")),

            monthly_sales:
                Number(formData.get("monthly_sales")),

            fixed_expenses:
                Number(formData.get("fixed_expenses"))
        };

        button.disabled = true;

        status.textContent = t("finance_calculating");

        latestFinanceResult = null;

        renderFinanceResults();

        try {

            const response = await fetch(
                "/finance/simulate",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(payload)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                console.error(result);
                throw new Error("Calculation failed");
            }

            const financialResult =
                result.financial_summary ??
                result.financial_results ??
                result;

            const requiredFields = [
                "monthly_revenue",
                "variable_expenses",
                "total_expenses",
                "monthly_profit",
                "contribution_per_unit"
            ];

            if (!requiredFields.every(
                key => Number.isFinite(financialResult[key])
            )) {
                throw new Error("Unexpected financial response");
            }

            latestFinanceResult = financialResult;

            renderFinanceResults();

            status.textContent = t("finance_success");

        } catch (error) {

            console.error(error);

            status.textContent = t("finance_error");

        } finally {

            button.disabled = false;
        }

    }
);

Object.assign(translations.English, {

    twin_title: "Business Digital Twin",

    twin_description:
        "Explore different business outcomes",

    run_simulation: "Run Business Simulation",

    low_demand: "Low Demand",
    expected_demand: "Expected Demand",
    high_demand: "High Demand",

    scenario_comparison:
        "Monthly Profit / Loss Comparison",

    demand_risk: "Demand Risk Level",

    High: "High",
    Moderate: "Moderate",
    Low: "Low",

    twin_loading: "Simulating business scenarios...",

    twin_success: "Simulation completed successfully.",

    twin_error: "Unable to simulate business scenarios.",

    twin_assumption:
        "Demand varies by 30% while prices and costs remain constant."

});

Object.assign(translations.Kannada, {

    twin_title: "ವ್ಯಾಪಾರ ಸನ್ನಿವೇಶ ವಿಶ್ಲೇಷಣೆ",

    twin_description:
        "ವ್ಯಾಪಾರದ ವಿವಿಧ ಫಲಿತಾಂಶಗಳನ್ನು ಪರಿಶೀಲಿಸಿ",

    run_simulation: "ವ್ಯಾಪಾರ ಸನ್ನಿವೇಶಗಳನ್ನು ಲೆಕ್ಕ ಹಾಕಿ",

    low_demand: "ಕಡಿಮೆ ಬೇಡಿಕೆ",
    expected_demand: "ನಿರೀಕ್ಷಿತ ಬೇಡಿಕೆ",
    high_demand: "ಹೆಚ್ಚಿನ ಬೇಡಿಕೆ",

    scenario_comparison:
        "ಮಾಸಿಕ ಲಾಭ ಮತ್ತು ನಷ್ಟದ ಹೋಲಿಕೆ",

    demand_risk: "ಬೇಡಿಕೆಯ ಅಪಾಯದ ಮಟ್ಟ",

    High: "ಹೆಚ್ಚು",
    Moderate: "ಮಧ್ಯಮ",
    Low: "ಕಡಿಮೆ",

    twin_loading:
        "ವ್ಯಾಪಾರ ಸನ್ನಿವೇಶಗಳನ್ನು ಲೆಕ್ಕ ಹಾಕಲಾಗುತ್ತಿದೆ...",

    twin_success:
        "ಲೆಕ್ಕಾಚಾರ ಯಶಸ್ವಿಯಾಗಿ ಪೂರ್ಣಗೊಂಡಿದೆ.",

    twin_error:
        "ವ್ಯಾಪಾರ ಸನ್ನಿವೇಶಗಳನ್ನು ಲೆಕ್ಕ ಹಾಕಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",

    twin_assumption:
        "ಬೆಲೆ ಮತ್ತು ವೆಚ್ಚಗಳು ಸ್ಥಿರವಾಗಿದ್ದು, ಬೇಡಿಕೆ 30% ಬದಲಾಗುತ್ತದೆ."

});

let latestTwinResult = null;

function renderTwinResults() {

    const results = $("twin-results");
    const chart = $("twin-chart");
    const risk = $("twin-risk");

    results.replaceChildren();
    chart.replaceChildren();
    risk.replaceChildren();

    if (!latestTwinResult) {
        return;
    }

    const result = latestTwinResult;

    const scenarioKeys = [
        "low_demand",
        "expected_demand",
        "high_demand"
    ];

    const scenarios = scenarioKeys.map(key => {

        const scenario = result.scenarios[key];

        return {
            key: key,
            sales: scenario.monthly_sales,
            profit:
                scenario.financial_results.monthly_profit
        };
    });

    // Create scenario result cards.

    scenarios.forEach(scenario => {

        const card = document.createElement("article");

        card.className =
            "finance-result-card " +
            (scenario.profit < 0 ? "loss" : "profit");

        const title = document.createElement("span");

        title.textContent = t(scenario.key);

        const profit = document.createElement("h3");

        profit.textContent =
            formatMoney(scenario.profit);

        const sales = document.createElement("p");

        sales.textContent =
            scenario.sales + " " + t("units");

        card.append(title, profit, sales);

        results.appendChild(card);

    });

    // Create the positive and negative profit chart.

    const heading = document.createElement("h3");

    heading.textContent = t("scenario_comparison");

    chart.appendChild(heading);

    const maxProfit = Math.max(
        1,
        ...scenarios.map(
            scenario => Math.abs(scenario.profit)
        )
    );

    scenarios.forEach(scenario => {

        const row = document.createElement("div");

        row.className = "scenario-row";

        const label = document.createElement("div");

        label.className = "scenario-label";

        const name = document.createElement("span");

        name.textContent = t(scenario.key);

        const amount = document.createElement("span");

        amount.textContent =
            formatMoney(scenario.profit);

        label.append(name, amount);

        const track = document.createElement("div");

        track.className = "scenario-track";

        const bar = document.createElement("div");

        bar.className = "scenario-bar";

        const width =
            Math.abs(scenario.profit) /
            maxProfit * 50;

        bar.style.width = width + "%";

        if (scenario.profit < 0) {

            bar.classList.add("negative");

            bar.style.left = (50 - width) + "%";

        } else {

            bar.style.left = "50%";
        }

        track.appendChild(bar);

        row.append(label, track);

        chart.appendChild(row);

    });

    // Display backend-calculated risk.

    const riskLevel = result.demand_risk_level;

    const banner = document.createElement("div");

    banner.className = "risk-banner";

    if (["Low", "Moderate", "High"].includes(riskLevel)) {

        banner.classList.add(
            "risk-" + riskLevel.toLowerCase()
        );
    }

    banner.textContent =
        t("demand_risk") + ": " + t(riskLevel);

    risk.appendChild(banner);
}

$("twin-form").addEventListener(
    "submit",
    async event => {

        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        const button = $("twin-simulate");

        const status = $("twin-status");

        const payload = {

            selling_price:
                Number(formData.get("selling_price")),

            variable_cost:
                Number(formData.get("variable_cost")),

            monthly_sales:
                Number(formData.get("monthly_sales")),

            fixed_expenses:
                Number(formData.get("fixed_expenses"))
        };

        button.disabled = true;

        status.textContent = t("twin_loading");

        latestTwinResult = null;

        renderTwinResults();

        try {

            const response = await fetch(
                "/digital-twin/simulate",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(payload)
                }
            );

            const result = await response.json();

            if (!response.ok) {

                console.error(result);

                throw new Error("Simulation failed");
            }

            const keys = [
                "low_demand",
                "expected_demand",
                "high_demand"
            ];

            const valid = keys.every(key => {

                const scenario = result.scenarios?.[key];

                return Number.isFinite(
                    scenario?.monthly_sales
                ) && Number.isFinite(
                    scenario?.financial_results?.monthly_profit
                );
            });

            if (!valid) {
                throw new Error("Invalid simulation response");
            }

            latestTwinResult = result;

            renderTwinResults();

            status.textContent = t("twin_success");

        } catch (error) {

            console.error(error);

            status.textContent = t("twin_error");

        } finally {

            button.disabled = false;
        }
    }
);

Object.assign(translations.English, {

    stress_title: "Business Stress Tester",
    stress_description: "Identify financial risks before launching",
    include_ai_advice: "Include personalized AI advice",
    analyze_risks: "Analyze Business Risks",
    risk_level: "Financial Risk Level",
    identified_risks: "Identified Risks",
    financial_guidance: "Financial Guidance",
    ai_guidance: "AI-Generated Guidance",
    stress_loading: "Analyzing business risks...",
    stress_success: "Risk analysis completed.",
    stress_error: "Unable to analyze business risks.",
    no_risks: "No financial risks flagged by the current rules.",
    advice_unavailable: "AI advice unavailable or withheld.",
    stress_disclaimer:
        "Risk assessment is based on assumptions and does not guarantee success.",
    "No flagged financial risk": "No flagged financial risk"

});


Object.assign(translations.Kannada, {

    stress_title: "ವ್ಯಾಪಾರ ಅಪಾಯ ವಿಶ್ಲೇಷಣೆ",
    stress_description: "ವ್ಯಾಪಾರ ಆರಂಭಿಸುವ ಮೊದಲು ಹಣಕಾಸು ಅಪಾಯಗಳನ್ನು ಗುರುತಿಸಿ",
    include_ai_advice: "ವೈಯಕ್ತಿಕ AI ಸಲಹೆಯನ್ನು ಸೇರಿಸಿ",
    analyze_risks: "ವ್ಯಾಪಾರ ಅಪಾಯಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ",
    risk_level: "ಹಣಕಾಸು ಅಪಾಯದ ಮಟ್ಟ",
    identified_risks: "ಗುರುತಿಸಲಾದ ಅಪಾಯಗಳು",
    financial_guidance: "ಹಣಕಾಸು ಮಾರ್ಗದರ್ಶನ",
    ai_guidance: "AI ನೀಡಿದ ಮಾರ್ಗದರ್ಶನ",
    stress_loading: "ಅಪಾಯಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
    stress_success: "ಅಪಾಯ ವಿಶ್ಲೇಷಣೆ ಪೂರ್ಣಗೊಂಡಿದೆ.",
    stress_error: "ಅಪಾಯಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    no_risks: "ಪ್ರಸ್ತುತ ನಿಯಮಗಳ ಪ್ರಕಾರ ಯಾವುದೇ ಹಣಕಾಸು ಅಪಾಯ ಗುರುತಿಸಲಾಗಿಲ್ಲ.",
    advice_unavailable: "AI ಸಲಹೆ ಲಭ್ಯವಿಲ್ಲ.",
    stress_disclaimer:
        "ಈ ವಿಶ್ಲೇಷಣೆಯು ಅಂದಾಜುಗಳನ್ನು ಆಧರಿಸಿದೆ. ಯಶಸ್ಸಿನ ಖಾತರಿ ನೀಡುವುದಿಲ್ಲ.",
    "No flagged financial risk": "ಯಾವುದೇ ಹಣಕಾಸು ಅಪಾಯ ಗುರುತಿಸಲಾಗಿಲ್ಲ"

});


let latestStressResult = null;
let stressBusy = false;
let stressProfileId = null;


function createGuidanceCard(title, content) {

    const card = document.createElement("article");
    card.className = "guidance-card";

    const heading = document.createElement("h3");
    heading.textContent = title;

    const paragraph = document.createElement("p");
    paragraph.textContent = content;

    card.append(heading, paragraph);

    return card;
}


function renderStressResults() {

    const results = $("stress-results");
    const guidance = $("stress-guidance");

    results.replaceChildren();
    guidance.replaceChildren();

    const currentId = activeProfile?.profile_id || null;

    if (stressProfileId !== currentId) {

        latestStressResult = null;
        stressProfileId = currentId;

        $("stress-status").textContent = "";
    }

    $("stress-analyze").disabled =
        stressBusy || !activeProfile;

    if (!latestStressResult) {
        return;
    }

    const result = latestStressResult;

    const assessment = result.assessment;

    const finance = assessment.financial_summary;

    const metrics = [

        ["monthly_revenue",
         formatMoney(finance.monthly_revenue)],

        ["total_expenses",
         formatMoney(finance.total_expenses)],

        ["monthly_profit",
         formatMoney(finance.monthly_profit)],

        ["profit_margin",
         finance.profit_margin_percent == null
            ? t("not_applicable")
            : finance.profit_margin_percent + "%"],

        ["break_even",
         finance.break_even_units == null
            ? t("not_applicable")
            : finance.break_even_units + " " + t("units")],

        ["risk_level",
         t(assessment.risk_level)]
    ];


    metrics.forEach(([label, value]) => {

        const card = document.createElement("article");

        card.className = "finance-result-card";

        if (label === "monthly_profit") {

            card.classList.add(
                finance.monthly_profit < 0
                    ? "loss" : "profit"
            );
        }

        const heading = document.createElement("span");
        heading.textContent = t(label);

        const amount = document.createElement("h3");
        amount.textContent = value;

        card.append(heading, amount);

        results.appendChild(card);
    });


    const riskLevel = assessment.risk_level;

    const riskBanner = document.createElement("div");

    riskBanner.className = "risk-banner";

    const riskClasses = {
        High: "risk-high",
        Moderate: "risk-moderate",
        Low: "risk-low",
        "No flagged financial risk": "risk-low"
    };

    riskBanner.classList.add(
        riskClasses[riskLevel] || "risk-moderate"
    );

    riskBanner.textContent =
        t("risk_level") + ": " + t(riskLevel);

    guidance.appendChild(riskBanner);


    const risks = assessment.identified_risks || [];

    const riskText = risks.length

        ? risks.map(risk =>
            risk.risk + " (" + t(risk.severity) + ")\n"
            + risk.reason
          ).join("\n\n")

        : t("no_risks");


    guidance.appendChild(
        createGuidanceCard(
            t("identified_risks"),
            riskText
        )
    );


    if (result.localized_guidance) {

        guidance.appendChild(
            createGuidanceCard(
                t("financial_guidance") + " — ಕನ್ನಡ",
                result.localized_guidance
            )
        );
    }


    if (result.ai_advice &&
        result.ai_status === "Generated") {

        const adviceLanguage =
            result.advice_language === "Kannada"
                ? "ಕನ್ನಡ" : "English";

        guidance.appendChild(
            createGuidanceCard(
                t("ai_guidance") + " — " + adviceLanguage,
                result.ai_advice
            )
        );

    } else if (result.ai_status !== "Not requested") {

        guidance.appendChild(
            createGuidanceCard(
                t("ai_guidance"),
                t("advice_unavailable")
            )
        );
    }
}


$("stress-form").addEventListener(
    "submit",
    async event => {

        event.preventDefault();

        if (stressBusy) {
            return;
        }

        if (!activeProfile) {

            $("stress-status").textContent =
                t("select_first");

            return;
        }

        const formData = new FormData(event.currentTarget);

        const requestProfileId = activeProfile.profile_id;

        const payload = {

            profile_id: requestProfileId,

            financials: {

                selling_price:
                    Number(formData.get("selling_price")),

                variable_cost:
                    Number(formData.get("variable_cost")),

                monthly_sales:
                    Number(formData.get("monthly_sales")),

                fixed_expenses:
                    Number(formData.get("fixed_expenses"))
            },

            include_ai: formData.has("include_ai")
        };

        stressBusy = true;
        latestStressResult = null;
        stressProfileId = requestProfileId;

        renderStressResults();

        $("stress-status").textContent =
            t("stress_loading");

        try {

            const response = await fetch(
                "/stress-tester/analyze",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(payload)
                }
            );

            const result = await response.json();

            if (!response.ok ||
                !result.assessment?.financial_summary) {

                console.error(result);

                throw new Error("Risk analysis failed");
            }

            if (activeProfile?.profile_id === requestProfileId) {

                latestStressResult = result;

                renderStressResults();

                $("stress-status").textContent =
                    t("stress_success");
            }

        } catch (error) {

            console.error(error);

            if (activeProfile?.profile_id === requestProfileId) {

                $("stress-status").textContent =
                    t("stress_error");
            }

        } finally {

            stressBusy = false;

            renderStressResults();
        }
    }
);

Object.assign(translations.English, {

    opportunity_title: "Opportunity Navigator",

    opportunity_description:
        "Discover relevant government resources",

    opportunity_question:
        "What information are you looking for?",

    find_opportunities: "Find Opportunities",

    opportunity_loading: "Searching for resources...",

    opportunity_success: "Resource search completed.",

    opportunity_error: "Unable to search resources.",

    resources_found: "Relevant resources found",

    no_resources: "No matching resources found.",

    official_website: "Visit Official Website",

    fallback_guidance: "Source-based Kannada Guidance",

    fallback_notice:
        "AI translation failed. Kannada resource summaries are available instead.",

    opportunity_disclaimer:
        "Verify eligibility and current requirements through official government websites."

});


Object.assign(translations.Kannada, {

    opportunity_title: "ವ್ಯಾಪಾರ ಅವಕಾಶಗಳು",

    opportunity_description:
        "ಸಂಬಂಧಿತ ಸರ್ಕಾರಿ ಸಂಪನ್ಮೂಲಗಳನ್ನು ಹುಡುಕಿ",

    opportunity_question:
        "ನೀವು ಯಾವ ಮಾಹಿತಿಯನ್ನು ಹುಡುಕುತ್ತಿದ್ದೀರಿ?",

    find_opportunities: "ಅವಕಾಶಗಳನ್ನು ಹುಡುಕಿ",

    opportunity_loading:
        "ಸಂಪನ್ಮೂಲಗಳನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ...",

    opportunity_success:
        "ಸಂಪನ್ಮೂಲಗಳ ಹುಡುಕಾಟ ಪೂರ್ಣಗೊಂಡಿದೆ.",

    opportunity_error:
        "ಸಂಪನ್ಮೂಲಗಳನ್ನು ಹುಡುಕಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",

    resources_found: "ಸಂಬಂಧಿತ ಸಂಪನ್ಮೂಲಗಳು",

    no_resources:
        "ಸಂಬಂಧಿತ ಸಂಪನ್ಮೂಲಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",

    official_website: "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್",

    fallback_guidance: "ಮೂಲಾಧಾರಿತ ಕನ್ನಡ ಮಾರ್ಗದರ್ಶನ",

    fallback_notice:
        "AI ಅನುವಾದ ವಿಫಲವಾಗಿದೆ. ಬದಲಾಗಿ ಕನ್ನಡದಲ್ಲಿ ಸಂಪನ್ಮೂಲಗಳ ಸಾರಾಂಶ ಲಭ್ಯವಿದೆ.",

    opportunity_disclaimer:
        "ಅರ್ಹತೆ ಮತ್ತು ಪ್ರಸ್ತುತ ಅವಶ್ಯಕತೆಗಳನ್ನು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್‌ಗಳಲ್ಲಿ ಪರಿಶೀಲಿಸಿ."

});


let latestOpportunityResult = null;
let opportunityBusy = false;
let opportunityProfileId = null;
let opportunityRevision = 0;


function renderOpportunityResults() {

    const container = $("opportunity-results");

    container.replaceChildren();

    const currentId = activeProfile?.profile_id || null;

    if (opportunityProfileId !== currentId) {

        opportunityProfileId = currentId;
        opportunityRevision++;
        latestOpportunityResult = null;

        $("opportunity-status").textContent = "";
    }

    $("opportunity-search").disabled =
        opportunityBusy || !activeProfile;

    if (!latestOpportunityResult) {
        return;
    }

    const result = latestOpportunityResult;

    const sources = result.sources || [];

    const count = document.createElement("p");

    count.className = "resource-count";

    count.textContent =
        t("resources_found") + ": " + sources.length;

    container.appendChild(count);


    if (sources.length === 0) {

        const message = document.createElement("p");

        message.textContent =
            result.ai_status === "Question translation failed"
                ? t("opportunity_error")
                : t("no_resources");

        container.appendChild(message);

        return;
    }


    // Display Kannada fallback separately from AI advice.

    if (result.localized_guidance) {

        container.appendChild(
            createGuidanceCard(
                t("fallback_guidance"),
                result.localized_guidance
            )
        );

        const notice = document.createElement("p");

        notice.className = "notice";
        notice.textContent = t("fallback_notice");

        container.appendChild(notice);

    }


    // Display the generated answer with its actual language.

    if (result.ai_answer) {

        const answerLanguage =
            result.answer_language === "Kannada"
                ? "ಕನ್ನಡ" : "English";

        const answerCard = createGuidanceCard(
            t("ai_guidance") + " — " + answerLanguage,
            result.ai_answer
        );

        container.appendChild(answerCard);

    } else if (result.ai_status !== "Not requested") {

        container.appendChild(
            createGuidanceCard(
                t("ai_guidance"),
                t("advice_unavailable")
            )
        );
    }


    // Display retrieved resources and official links.

    sources.forEach(source => {

        const card = document.createElement("article");

        card.className = "resource-card";

        const name = document.createElement("h3");

        name.textContent = source.name;

        const category = document.createElement("span");

        category.className = "resource-category";

        category.textContent =
            source.id + " · " + source.category;

        const description = document.createElement("p");

        description.textContent = source.description;

        card.append(name, category, description);

        try {

            const url = new URL(source.source);

            if (url.protocol === "https:") {

                const link = document.createElement("a");

                link.className = "resource-link";
                link.href = url.href;
                link.target = "_blank";
                link.rel = "noopener noreferrer";

                link.textContent = t("official_website");

                card.appendChild(link);
            }

        } catch (error) {

            console.warn("Invalid resource URL");
        }

        container.appendChild(card);
    });
}


$("opportunity-form").addEventListener(
    "submit",
    async event => {

        event.preventDefault();

        if (opportunityBusy || !activeProfile) {
            return;
        }

        const formData = new FormData(event.currentTarget);

        const question = formData.get("question").trim();

        if (question.length < 5) {
            return;
        }

        const payload = {

            profile_id: activeProfile.profile_id,

            question: question,

            include_ai: formData.has("include_ai")
        };

        const requestRevision = opportunityRevision;

        opportunityBusy = true;

        latestOpportunityResult = null;

        renderOpportunityResults();

        $("opportunity-status").textContent =
            t("opportunity_loading");

        try {

            const response = await fetch(
                "/opportunities/search",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(payload)
                }
            );

            const result = await response.json();

            if (!response.ok ||
                !Array.isArray(result.sources)) {

                throw new Error("Resource search failed");
            }

            if (requestRevision === opportunityRevision) {

                latestOpportunityResult = result;

                renderOpportunityResults();

                $("opportunity-status").textContent =
                    result.ai_status === "Question translation failed"
                        ? t("opportunity_error")
                        : t("opportunity_success");
            }

        } catch (error) {

            console.error(error);

            if (requestRevision === opportunityRevision) {

                $("opportunity-status").textContent =
                    t("opportunity_error");
            }

        } finally {

            opportunityBusy = false;

            renderOpportunityResults();
        }
    }
);

Object.assign(translations.English, {

    execution_title: "Execution Roadmap",

    execution_description:
        "Your seven-day business action plan",

    generate_roadmap: "Generate My Roadmap",

    execution_loading: "Preparing your business roadmap...",

    execution_success: "Roadmap generated successfully.",

    execution_error: "Unable to generate roadmap.",

    duration: "Duration",

    days: "days",

    day: "Day",

    total_tasks: "Total Tasks",

    success_metric: "Success Metric",

    task_status: "Status",

    Pending: "Pending",

    relevant_resources: "Relevant Resources",

    roadmap_english_notice:
        "This profile currently has an English roadmap.",

    execution_disclaimer:
        "This roadmap is suggested guidance. Verify actual business requirements."

});

Object.assign(translations.Kannada, {

    execution_title: "ವ್ಯಾಪಾರ ಕಾರ್ಯಯೋಜನೆ",

    execution_description:
        "ನಿಮ್ಮ ಏಳು ದಿನಗಳ ವ್ಯಾಪಾರ ಕಾರ್ಯಯೋಜನೆ",

    generate_roadmap: "ನನ್ನ ಕಾರ್ಯಯೋಜನೆಯನ್ನು ಸಿದ್ಧಪಡಿಸಿ",

    execution_loading:
        "ನಿಮ್ಮ ಕಾರ್ಯಯೋಜನೆಯನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...",

    execution_success:
        "ಕಾರ್ಯಯೋಜನೆ ಯಶಸ್ವಿಯಾಗಿ ಸಿದ್ಧವಾಗಿದೆ.",

    execution_error:
        "ಕಾರ್ಯಯೋಜನೆಯನ್ನು ಸಿದ್ಧಪಡಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",

    duration: "ಅವಧಿ",

    days: "ದಿನಗಳು",

    day: "ದಿನ",

    total_tasks: "ಒಟ್ಟು ಕಾರ್ಯಗಳು",

    success_metric: "ಸಾಧನೆಯ ಗುರಿ",

    task_status: "ಸ್ಥಿತಿ",

    Pending: "ಬಾಕಿ ಇದೆ",

    relevant_resources: "ಸಂಬಂಧಿತ ಸಂಪನ್ಮೂಲಗಳು",

    roadmap_english_notice:
        "ಈ ಉದ್ಯಮಿಯ ಕಾರ್ಯಯೋಜನೆ ಪ್ರಸ್ತುತ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಲಭ್ಯವಿದೆ.",

    execution_disclaimer:
        "ಇದು ಸೂಚಿಸಲಾದ ಕಾರ್ಯಯೋಜನೆ. ವ್ಯಾಪಾರದ ನಿಜವಾದ ಅವಶ್ಯಕತೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ."

});

let latestExecutionResult = null;
let executionBusy = false;
let executionProfileId = null;
let executionRevision = 0;

function renderExecutionResults() {

    const summary = $("execution-summary");
    const tasksContainer = $("execution-tasks");
    const resourcesContainer = $("execution-resources");

    summary.replaceChildren();
    tasksContainer.replaceChildren();
    resourcesContainer.replaceChildren();

    const currentId = activeProfile?.profile_id || null;

    // Clear previous results when switching profiles.

    if (executionProfileId !== currentId) {

        executionProfileId = currentId;
        executionRevision++;

        latestExecutionResult = null;

        $("execution-status").textContent = "";
    }

    $("execution-context").textContent = activeProfile

        ? activeProfile.name + " · "
            + activeProfile.business_idea

        : t("select_first");

    $("execution-generate").disabled =
        executionBusy || !activeProfile;

    if (!latestExecutionResult) {
        return;
    }

    const result = latestExecutionResult;

    // Display business summary.

    const metrics = [

        ["stage", t(result.business_stage)],

        ["budget", formatMoney(result.available_budget)],

        ["duration",
         result.plan_duration_days + " " + t("days")],

        ["total_tasks", result.total_tasks]

    ];

    metrics.forEach(([label, value]) => {

        const card = document.createElement("article");

        card.className = "finance-result-card";

        const heading = document.createElement("span");

        heading.textContent = t(label);

        const amount = document.createElement("h3");

        amount.textContent = value;

        card.append(heading, amount);

        summary.appendChild(card);
    });

    // Select Kannada or English roadmap.

    const hasKannadaTasks =
        Array.isArray(result.localized_tasks) &&
        result.localized_tasks.length === result.tasks.length;

    const tasks = language === "Kannada" && hasKannadaTasks

        ? result.localized_tasks

        : result.tasks;

    if (language === "Kannada" && !hasKannadaTasks) {

        const notice = document.createElement("p");

        notice.className = "notice";

        notice.textContent = t("roadmap_english_notice");

        tasksContainer.appendChild(notice);
    }

    // Render the seven daily tasks.

    tasks.forEach(task => {

        const card = document.createElement("article");

        card.className = "roadmap-task";

        const day = document.createElement("div");

        day.className = "task-day";

        day.textContent = t("day") + " " + task.day;

        const content = document.createElement("div");

        content.className = "task-content";

        const title = document.createElement("h3");

        title.textContent = task.title;

        const description = document.createElement("p");

        description.textContent = task.description;

        const metric = document.createElement("div");

        metric.className = "task-metric";

        metric.textContent =
            t("success_metric") + ": " + task.success_metric;

        const status = document.createElement("div");

        status.className = "task-status";

        status.textContent =
            t("task_status") + ": " + t(task.status);

        content.append(title, description, metric, status);

        card.append(day, content);

        tasksContainer.appendChild(card);
    });

    // Display relevant official resources.

    const resources = result.relevant_resources || [];

    if (resources.length > 0) {

        const heading = document.createElement("h2");

        heading.textContent = t("relevant_resources");

        resourcesContainer.appendChild(heading);
    }

    resources.forEach(resource => {

        const card = document.createElement("article");

        card.className = "resource-card";

        const name = document.createElement("h3");

        name.textContent = resource.name;

        const category = document.createElement("p");

        category.textContent = resource.category;

        card.append(name, category);

        try {

            const url = new URL(resource.source);

            if (url.protocol === "https:") {

                const link = document.createElement("a");

                link.className = "resource-link";

                link.href = url.href;

                link.target = "_blank";

                link.rel = "noopener noreferrer";

                link.textContent = t("official_website");

                card.appendChild(link);
            }

        } catch (error) {

            console.warn("Invalid resource URL");
        }

        resourcesContainer.appendChild(card);
    });
}

$("execution-generate").addEventListener(
    "click",
    async () => {

        if (executionBusy || !activeProfile) {
            return;
        }

        const requestProfileId = activeProfile.profile_id;

        const requestRevision = executionRevision;

        executionBusy = true;

        latestExecutionResult = null;

        renderExecutionResults();

        $("execution-status").textContent =
            t("execution_loading");

        try {

            const response = await fetch(

                "/execution/plan/" +
                encodeURIComponent(requestProfileId),

                { cache: "no-store" }
            );

            const result = await response.json();

            if (!response.ok || !Array.isArray(result.tasks)) {

                console.error(result);

                throw new Error("Roadmap generation failed");
            }

            if (requestRevision === executionRevision) {

                latestExecutionResult = result;

                renderExecutionResults();

                $("execution-status").textContent =
                    t("execution_success");
            }

        } catch (error) {

            console.error(error);

            if (requestRevision === executionRevision) {

                $("execution-status").textContent =
                    t("execution_error");
            }

        } finally {

            executionBusy = false;

            renderExecutionResults();
        }
    }
);
Object.assign(translations.English, {
    back_dashboard: "← Back to Dashboard",
    prototype_notice:
        "FounderBridge AI is a business planning assistant. Verify important decisions independently."
});

Object.assign(translations.Kannada, {
    back_dashboard: "← ಮುಖ್ಯ ಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
    prototype_notice:
        "FounderBridge AI ವ್ಯಾಪಾರ ಯೋಜನಾ ಸಹಾಯಕವಾಗಿದೆ. ಪ್ರಮುಖ ನಿರ್ಧಾರಗಳನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ."
});

function openModule(panelId) {

    document.querySelectorAll(".module-panel")
        .forEach(panel => {
            panel.hidden = panel.id !== panelId;
        });
}

function initializeModuleNavigation() {

    document.querySelectorAll(".module-panel")
        .forEach(panel => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "back-button";
            button.dataset.i18n = "back_dashboard";
            button.textContent = t("back_dashboard");

            button.addEventListener("click", () => {

                document.querySelectorAll(".module-panel")
                    .forEach(item => {
                        item.hidden = true;
                    });

                document.querySelector(".toolkit")
                    .scrollIntoView({
                        behavior: "smooth"
                    });
            });

            panel.prepend(button);
        });
}
initializeModuleNavigation();
applyLanguage();
loadProfiles();