
// GLOBAL PROBLEM HUB

const fields = [
    { name: "Education", icon: "🎓" },
    { name: "Healthcare", icon: "🏥" },
    { name: "Agriculture", icon: "🌱" },
    { name: "Environment", icon: "🌍" },
    { name: "Technology", icon: "💻" },
    { name: "Transportation", icon: "🚗" },
    { name: "Social Welfare", icon: "🤝" }
];

// Problem statement database

const problems = [];

function addProblems(field, statements) {
    statements.forEach(statement => {
        const parts = statement.split("|");
        problems.push({
            title: parts[0],
            description: parts[1],
            field: field
        });
    });
}

// 1. EDUCATION - 25 PROBLEMS

addProblems("Education", [
"Student Dropout Prevention|Develop a system to identify students at risk of dropping out and provide support.",
"Online Learning Accessibility|Create affordable online learning opportunities for students in remote areas.",
"Smart Attendance System|Develop an automated attendance system using digital technology.",
"Personalized Learning Platform|Build a platform that provides learning materials based on student performance.",
"Digital Library Management|Create a digital library that allows students to access books online.",
"Language Learning Barriers|Develop tools to help students learn different languages easily.",
"Exam Stress Management|Create a platform that helps students manage examination stress.",
"Career Guidance System|Develop a career guidance platform based on students' skills and interests.",
"Scholarship Information Portal|Create a website to help students find suitable scholarships.",
"Rural Education Development|Improve educational resources for students in rural communities.",
"Special Education Support|Develop learning tools for students with different learning needs.",
"Teacher Student Communication|Create a platform for better communication between teachers and students.",
"School Bus Tracking System|Develop a real-time school bus tracking application for parents.",
"Student Performance Analysis|Create a system to analyse academic performance and identify improvement areas.",
"Digital Note Sharing|Build a platform where students can share and access study notes.",
"Affordable Education Resources|Provide low-cost educational materials for economically weaker students.",
"Classroom Resource Management|Develop a system to manage classroom equipment and learning resources.",
"Fake Educational Certificate Detection|Create a system to verify educational certificates digitally.",
"Student Collaboration Platform|Build an online platform for students to work together on projects.",
"Homework Management System|Develop a platform to assign, submit and track homework.",
"School Safety Monitoring|Create a system to improve safety inside school campuses.",
"AI Based Doubt Solving|Develop a learning platform that helps students understand difficult subjects.",
"Digital Skill Development|Create a platform to teach students practical and job-related skills.",
"College Event Management|Develop a website to manage college events and registrations.",
"Student Accommodation Finder|Build a platform to help students find affordable hostels and accommodation."
]);

// 2. HEALTHCARE - 10 PROBLEMS

addProblems("Healthcare", [
"Remote Patient Monitoring|Develop a system to monitor patients' health from their homes.",
"Medicine Reminder Application|Create an application that reminds patients to take medicines on time.",
"Blood Donor Finder|Build a platform connecting blood donors with people in need.",
"Hospital Appointment System|Develop an online hospital appointment booking system.",
"Medical Record Management|Create a secure digital platform to manage patient records.",
"Rural Healthcare Access|Improve access to medical services in rural areas.",
"Emergency Ambulance Locator|Develop a system to locate nearby available ambulances.",
"Mental Health Support Platform|Create a platform that provides mental wellness resources and support.",
"Medicine Availability Tracker|Build a system to identify pharmacies with required medicines.",
"Health Awareness Platform|Create a platform to spread awareness about common diseases and prevention."
]);

// 3. AGRICULTURE - 10 PROBLEMS

addProblems("Agriculture", [
"Smart Irrigation System|Develop an automated irrigation system to reduce water wastage.",
"Crop Disease Detection|Create a system to identify crop diseases using plant images.",
"Weather Prediction for Farmers|Provide weather information to help farmers plan agricultural activities.",
"Soil Quality Monitoring|Develop a system to analyse soil conditions for better crop production.",
"Farmer Market Connection|Build a platform connecting farmers directly with buyers.",
"Crop Price Prediction|Create a system to estimate future crop market prices.",
"Pest Detection System|Develop a tool to identify harmful pests affecting crops.",
"Fertilizer Recommendation System|Suggest suitable fertilizers based on soil conditions.",
"Farm Equipment Sharing|Create a platform for farmers to rent and share agricultural equipment.",
"Food Storage Management|Develop solutions to reduce food losses after harvesting."
]);

// 4. ENVIRONMENT - 10 PROBLEMS

addProblems("Environment", [
"Smart Waste Management|Develop a system to improve waste collection and segregation.",
"Air Quality Monitoring|Create a platform to monitor air pollution levels.",
"Water Pollution Detection|Develop a system to identify polluted water sources.",
"Plastic Waste Reduction|Create solutions to reduce single-use plastic consumption.",
"Rainwater Harvesting Monitoring|Build a system to monitor rainwater collection and storage.",
"Forest Fire Detection|Develop an early warning system for forest fire risks.",
"Energy Consumption Monitoring|Create a platform to track and reduce electricity consumption.",
"Tree Plantation Tracker|Build a system to monitor tree plantation activities.",
"Flood Prediction System|Develop a system to identify flood risks using weather and water-level data.",
"Food Waste Management|Create a platform to connect excess food with people in need."
]);

// 5. TECHNOLOGY - 10 PROBLEMS

addProblems("Technology", [
"Cybersecurity Awareness Platform|Develop a platform to educate users about online security.",
"Fake News Detection|Create a system to identify potentially misleading online information.",
"Password Security Checker|Build a tool to evaluate password strength.",
"Digital Fraud Detection|Develop a system to identify suspicious online transactions.",
"Accessible Website Design|Create websites that are easier for people with disabilities to use.",
"Lost Device Finder|Develop a system to help users locate registered lost devices.",
"Data Backup Management|Create a simple platform to manage important digital backups.",
"Online Privacy Protection|Build tools that help users understand and manage their privacy.",
"Smart Home Automation|Develop a system to control home appliances efficiently.",
"Digital Literacy Platform|Create a learning platform to improve basic digital skills."
]);

// 6. TRANSPORTATION - 10 PROBLEMS

addProblems("Transportation", [
"Traffic Congestion Monitoring|Develop a system to monitor traffic and suggest alternative routes.",
"Smart Parking Management|Create a platform to identify available parking spaces.",
"Public Transport Tracking|Build a system to track buses and trains in real time.",
"Road Accident Prevention|Develop solutions to identify dangerous road conditions.",
"Vehicle Fuel Monitoring|Create a system to track vehicle fuel consumption.",
"Electric Vehicle Charging Finder|Build a platform to locate available EV charging stations.",
"Road Damage Reporting|Develop an application for reporting damaged roads.",
"School Transport Safety|Create a system to improve student transportation safety.",
"Carpooling Platform|Develop a platform that connects people travelling on similar routes.",
"Public Transport Accessibility|Improve transport information and accessibility for people with disabilities."
]);

// 7. SOCIAL WELFARE - 10 PROBLEMS

addProblems("Social Welfare", [
"Women Safety Application|Develop a platform that helps users access emergency support.",
"Elderly Care Support|Create a system to connect elderly people with care services.",
"Disability Assistance Platform|Build a platform that provides useful resources for people with disabilities.",
"Food Donation Network|Develop a platform connecting food donors with needy communities.",
"Homeless Support System|Create a platform to connect homeless people with available support services.",
"Child Safety Monitoring|Develop tools to improve child safety and protection.",
"Employment Opportunity Finder|Build a platform to connect job seekers with employment opportunities.",
"Community Complaint Portal|Create a platform for reporting and tracking local community problems.",
"Disaster Relief Management|Develop a system to coordinate emergency relief resources.",
"Volunteer Connection Platform|Create a platform connecting volunteers with social service organisations."
]);

// Display total statistics

document.getElementById("totalProblems").textContent =
    problems.length;

document.getElementById("totalFields").textContent =
    fields.length;

// Display field cards

const fieldContainer =
    document.getElementById("fieldContainer");

const categoryFilter =
    document.getElementById("categoryFilter");

fields.forEach(field => {

    const count = problems.filter(
        p => p.field === field.name
    ).length;

    const card = document.createElement("div");

    card.className = "field-card";

    card.innerHTML = `
        <div class="field-icon">${field.icon}</div>
        <h3>${field.name}</h3>
        <p>${count} Problem Statements</p>
    `;

    card.addEventListener("click", () => {
        categoryFilter.value = field.name;
        filterProblems();

        document.getElementById("problems")
            .scrollIntoView({ behavior: "smooth" });
    });

    fieldContainer.appendChild(card);

    const option = document.createElement("option");
    option.value = field.name;
    option.textContent = field.name;

    categoryFilter.appendChild(option);
});

// Display problem cards

const problemContainer =
    document.getElementById("problemContainer");

const searchInput =
    document.getElementById("searchInput");

const noResults =
    document.getElementById("noResults");

const resultInfo =
    document.getElementById("resultInfo");

function displayProblems(list) {

    problemContainer.innerHTML = "";

    list.forEach((problem, index) => {

        const card = document.createElement("div");

        card.className = "problem-card";

        const number = problems.indexOf(problem) + 1;

        card.innerHTML = `
            <span class="problem-number">
                PROBLEM #${number}
            </span>

            <h3>${problem.title}</h3>

            <p>${problem.description}</p>

            <span class="category-tag">
                ${problem.field}
            </span>
        `;

        problemContainer.appendChild(card);
    });

    resultInfo.textContent =
        `Showing ${list.length} of ${problems.length} problem statements`;

    if (list.length === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }
}

// Search and category filtering

function filterProblems() {

    const searchText =
        searchInput.value.toLowerCase().trim();

    const selectedCategory =
        categoryFilter.value;

    const filtered = problems.filter(problem => {

        const matchesSearch =
            problem.title.toLowerCase().includes(searchText) ||
            problem.description.toLowerCase().includes(searchText) ||
            problem.field.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            problem.field === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayProblems(filtered);

    document.querySelectorAll(".field-card").forEach(card => {
        const title = card.querySelector("h3").textContent;

        card.classList.toggle(
            "active",
            title === selectedCategory
        );
    });
}

// Search while typing

searchInput.addEventListener("input", filterProblems);

// Filter when selecting a field

categoryFilter.addEventListener("change", filterProblems);

// Show all problems when website opens

displayProblems(problems);
