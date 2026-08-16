function generateRoadmap() {
    const name = document.getElementById("studentName").value.trim();
    const career = document.getElementById("career").value;

    const knownSkills = document
        .getElementById("knownSkills")
        .value
        .toLowerCase()
        .split(",")
        .map(skill => skill.trim())
        .filter(skill => skill !== "");

    let roadmap = "";
    let requiredSkills = [];

    if (career === "Data Analyst") {
        roadmap = "Excel | SQL | Python | Power BI | Statistics";
        requiredSkills = [
            "excel",
            "sql",
            "python",
            "power bi",
            "statistics"
        ];
    } 
    else if (career === "Web Developer") {
        roadmap = "HTML | CSS | JavaScript | React | Git";
        requiredSkills = [
            "html",
            "css",
            "javascript",
            "react",
            "git"
        ];
    } 
    else if (career === "AI Engineer") {
        roadmap = "Python | Machine Learning | Deep Learning | TensorFlow";
        requiredSkills = [
            "python",
            "machine learning",
            "deep learning",
            "tensorflow"
        ];
    } 
    else if (career === "Cyber Security") {
        roadmap = "Networking | Linux | Cyber Security | Ethical Hacking";
        requiredSkills = [
            "networking",
            "linux",
            "cyber security",
            "ethical hacking"
        ];
    } 
    else {
        alert("Please select a career.");
        return;
    }

    const known = [];
    const learn = [];

    requiredSkills.forEach(skill => {
        if (knownSkills.includes(skill)) {
            known.push(skill);
        } else {
            learn.push(skill);
        }
    });

    // Show result sections
    document.getElementById("result").style.display = "block";
    document.getElementById("skills").style.display = "block";
    document.getElementById("progressCard").style.display = "block";
    document.getElementById("studyPlan").style.display = "block";
    document.getElementById("careerSuggestion").style.display = "block";
    document.getElementById("courses").style.display = "block";
    document.getElementById("resources").style.display = "block";
    document.getElementById("readiness").style.display = "block";

    // Welcome / roadmap
    document.getElementById("result").innerHTML =
        "<h2>👋 Welcome, " + escapeHTML(name || "Learner") + "</h2>" +
        "<h3>🎯 Career Goal: " + escapeHTML(career) + "</h3>" +
        "<p>" + escapeHTML(roadmap) + "</p>";

    // Skill gap analysis
    document.getElementById("skills").innerHTML =
        "<h3>📊 Skill Gap Analysis</h3>" +
        "<b>Already Known:</b><br>" +
        (known.length
            ? "• " + known.map(escapeHTML).join("<br>• ")
            : "None") +
        "<br><br>" +
        "<b>Need To Learn:</b><br>" +
        (learn.length
            ? "• " + learn.map(escapeHTML).join("<br>• ")
            : "None");

    // Progress
    const progress = Math.round(
        (known.length / requiredSkills.length) * 100
    );

    document.getElementById("progress").innerHTML =
        progress + "% Completed";

    document.getElementById("progressBar").style.width =
        progress + "%";

    document.getElementById("progressBar").innerHTML =
        progress + "%";

    // Career readiness
    let readiness = "";

    if (progress <= 30) {
        readiness = "🔴 Beginner";
    } 
    else if (progress <= 70) {
        readiness = "🟡 Intermediate";
    } 
    else {
        readiness = "🟢 Job Ready";
    }

    document.getElementById("readiness").innerHTML =
        "<h3>🎯 Career Readiness</h3>" +
        "<p><b>Score:</b> " + progress + "%</p>" +
        "<p><b>Status:</b> " + readiness + "</p>";

    // Study plan
    let studyPlan = "";

    learn.forEach((skill, index) => {
        studyPlan +=
            "Week " + (index + 1) +
            " → " + escapeHTML(skill) +
            "<br>";
    });

    if (!studyPlan) {
        studyPlan = "🎉 You already know all the required skills!";
    }

    document.getElementById("studyPlan").innerHTML =
        "<h3>📚 Study Plan</h3>" + studyPlan;

    // Career suggestion
    let suggestion = "";

    if (progress >= 80) {
        suggestion = "Excellent! You are almost job ready.";
    } 
    else if (progress >= 50) {
        suggestion = "Good progress. Continue learning the remaining skills.";
    } 
    else {
        suggestion =
            "You are at the beginning stage. Follow the study plan consistently.";
    }

    document.getElementById("careerSuggestion").innerHTML =
        "<h3>💡 Career Suggestion</h3>" +
        "<p>" + suggestion + "</p>";

    // Recommended courses
    let courses = "";

    learn.forEach(skill => {
        const course = getCourse(skill);

        if (course) {
            courses += "📚 " + course + "<br>";
        }
    });

    if (!courses) {
        courses = "🎉 No additional courses required!";
    }

    document.getElementById("courses").innerHTML =
        "<h3>📚 Recommended Courses</h3>" + courses;

    // Learning resources
    let resources = "";

    learn.forEach(skill => {
        const resource = getResource(skill);

        if (resource) {
            resources += resource + "<br>";
        }
    });

    if (!resources) {
        resources = "🎉 You have completed all recommended skills!";
    }

    document.getElementById("resources").innerHTML =
        "<h3>📚 Learning Resources</h3>" + resources;
}


// Course recommendations
function getCourse(skill) {
    const courses = {
        "excel": "Excel Basics",
        "sql": "SQL for Beginners",
        "python": "Python Programming",
        "power bi": "Power BI Dashboard",
        "statistics": "Statistics Fundamentals",
        "html": "HTML & CSS Basics",
        "css": "CSS Styling & Flexbox",
        "javascript": "JavaScript Essentials",
        "react": "React JS Fundamentals",
        "git": "Git & GitHub",
        "machine learning": "Machine Learning Basics",
        "deep learning": "Deep Learning Fundamentals",
        "tensorflow": "TensorFlow for Beginners",
        "networking": "Networking Fundamentals",
        "linux": "Linux Essentials",
        "cyber security": "Cyber Security Essentials",
        "ethical hacking": "Ethical Hacking Basics"
    };

    return courses[skill] || "";
}


// Learning resources
function getResource(skill) {
    const resources = {
        "excel": "📺 Excel Tutorial - YouTube",
        "sql": "🌐 SQLBolt",
        "python": "🐍 W3Schools Python",
        "power bi": "📊 Microsoft Power BI Learn",
        "statistics": "📈 Khan Academy Statistics",
        "html": "🌐 W3Schools HTML",
        "css": "🎨 W3Schools CSS",
        "javascript": "⚡ JavaScript.info",
        "react": "⚛ React Official Docs",
        "git": "🔧 GitHub Skills",
        "machine learning": "🤖 Google ML Crash Course",
        "deep learning": "🧠 DeepLearning.AI",
        "tensorflow": "🔥 TensorFlow Tutorials",
        "networking": "🌐 Cisco Networking Basics",
        "linux": "🐧 Linux Journey",
        "cyber security": "🔒 Cisco Cybersecurity Essentials",
        "ethical hacking": "🛡 TryHackMe Beginner Path"
    };

    return resources[skill] || "";
}


// AI Career Assistant
async function askAI() {
    const question = document
        .getElementById("userQuestion")
        .value
        .trim();

    const responseBox =
        document.getElementById("chatbotResponse");

    if (!question) {
        responseBox.innerHTML =
            "<p><b>🤖 AI Assistant:</b> Please enter a question.</p>";
        return;
    }

    responseBox.innerHTML =
        "<p><b>🤖 AI Assistant:</b> Thinking... ⏳</p>";

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                question: question
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error || "AI request failed"
            );
        }

        responseBox.innerHTML =
            "<p><b>🤖 AI Assistant:</b> " +
            escapeHTML(data.answer || "No answer received.") +
            "</p>";

    } 
    catch (error) {
        console.error("AI Error:", error);

        responseBox.innerHTML =
            "<p><b>🤖 AI Assistant:</b> " +
            "Unable to connect to AI right now. Please try again." +
            "</p>";
    }
}


// Basic HTML escaping for user/API text
function escapeHTML(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
