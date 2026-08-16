function generateRoadmap() {

    let name = document.getElementById("studentName").value;
    let career = document.getElementById("career").value;

    let knownSkills = document
        .getElementById("knownSkills")
        .value
        .toLowerCase()
        .split(",")
        .map(skill => skill.trim());

    let roadmap = "";
    let requiredSkills = [];

    if (career === "Data Analyst") {
        roadmap = "Excel | SQL | Python | Power BI | Statistics";
        requiredSkills = ["excel", "sql", "python", "power bi", "statistics"];
    }
    else if (career === "Web Developer") {
        roadmap = "HTML | CSS | JavaScript | React | Git";
        requiredSkills = ["html", "css", "javascript", "react", "git"];
    }
    else if (career === "AI Engineer") {
        roadmap = "Python | Machine Learning | Deep Learning | TensorFlow";
        requiredSkills = ["python", "machine learning", "deep learning", "tensorflow"];
    }
    else if (career === "Cyber Security") {
        roadmap = "Networking | Linux | Cyber Security | Ethical Hacking";
        requiredSkills = ["networking", "linux", "cyber security", "ethical hacking"];
    }
    else {
        alert("Please select a career.");
        return;
    }

    let known = [];
    let learn = [];

    requiredSkills.forEach(skill => {
        if (knownSkills.includes(skill)) {
            known.push(skill);
        } else {
            learn.push(skill);
        }
    });

    document.getElementById("result").style.display = "block";
    document.getElementById("skills").style.display = "block";
    document.getElementById("progressCard").style.display = "block";
    document.getElementById("studyPlan").style.display = "block";
    document.getElementById("careerSuggestion").style.display = "block";
    document.getElementById("courses").style.display = "block";
    document.getElementById("resources").style.display = "block";
    document.getElementById("readiness").style.display = "block";

    document.getElementById("result").innerHTML =
        "<h2>👋 Welcome, " + name + "</h2>" +
        "<h3>🎯 Career Goal: " + career + "</h3>" +
        "<p>" + roadmap + "</p>";

    document.getElementById("skills").innerHTML =
        "<h3>📊 Skill Gap Analysis</h3>" +
        "<b>Already Known:</b><br>" +
        "• " + (known.length ? known.join("<br>• ") : "None") +
        "<br><br>" +
        "<b>Need To Learn:</b><br>" +
        "• " + learn.join("<br>• ");

    let progress = Math.round(
        (known.length / requiredSkills.length) * 100
    );

    document.getElementById("progress").innerHTML =
        progress + "% Completed";

    document.getElementById("progressBar").style.width =
        progress + "%";

    document.getElementById("progressBar").innerHTML =
        progress + "%";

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

    let studyPlan = "";

    learn.forEach((skill, index) => {
        studyPlan +=
            "Week " + (index + 1) +
            " → " + skill + "<br>";
    });

    document.getElementById("studyPlan").innerHTML =
        "<h3>📚 Study Plan</h3>" + studyPlan;

    let suggestion = "";

    if (progress >= 80) {
        suggestion = "Excellent! You are almost job ready.";
    }
    else if (progress >= 50) {
        suggestion = "Good progress. Continue learning the remaining skills.";
    }
    else {
        suggestion = "You are at the beginning stage. Follow the study plan consistently.";
    }

    document.getElementById("careerSuggestion").innerHTML =
        "<h3>💡 Career Suggestion</h3><p>" + suggestion + "</p>";

       let courses = "";

learn.forEach(skill => {

    if(skill === "excel"){
        courses += "📚 Excel Basics<br>";
    }

    else if(skill === "sql"){
        courses += "📚 SQL for Beginners<br>";
    }

    else if(skill === "python"){
        courses += "📚 Python Programming<br>";
    }

    else if(skill === "power bi"){
        courses += "📚 Power BI Dashboard<br>";
    }

    else if(skill === "statistics"){
        courses += "📚 Statistics Fundamentals<br>";
    }

    else if(skill === "html"){
        courses += "📚 HTML & CSS Basics<br>";
    }

    else if(skill === "css"){
        courses += "📚 CSS Styling & Flexbox<br>";
    }

    else if(skill === "javascript"){
        courses += "📚 JavaScript Essentials<br>";
    }

    else if(skill === "react"){
        courses += "📚 React JS Fundamentals<br>";
    }

    else if(skill === "git"){
        courses += "📚 Git & GitHub<br>";
    }

    else if(skill === "machine learning"){
        courses += "📚 Machine Learning Basics<br>";
    }

    else if(skill === "deep learning"){
        courses += "📚 Deep Learning Fundamentals<br>";
    }

    else if(skill === "tensorflow"){
        courses += "📚 TensorFlow for Beginners<br>";
    }

    else if(skill === "networking"){
        courses += "📚 Networking Fundamentals<br>";
    }

    else if(skill === "linux"){
        courses += "📚 Linux Essentials<br>";
    }

    else if(skill === "cyber security"){
        courses += "📚 Cyber Security Essentials<br>";
    }

    else if(skill === "ethical hacking"){
        courses += "📚 Ethical Hacking Basics<br>";
    }

});

document.getElementById("courses").innerHTML =
"<h3>📚 Recommended Courses</h3>" + courses; 

let resources = "";

learn.forEach(skill => {

    if(skill === "excel"){
        resources += "📺 Excel Tutorial - YouTube<br>";
    }

    else if(skill === "sql"){
        resources += "🌐 SQLBolt<br>";
    }

    else if(skill === "python"){
        resources += "🐍 W3Schools Python<br>";
    }

    else if(skill === "power bi"){
        resources += "📊 Microsoft Power BI Learn<br>";
    }

    else if(skill === "statistics"){
        resources += "📈 Khan Academy Statistics<br>";
    }

    else if(skill === "html"){
        resources += "🌐 W3Schools HTML<br>";
    }

    else if(skill === "css"){
        resources += "🎨 W3Schools CSS<br>";
    }

    else if(skill === "javascript"){
        resources += "⚡ JavaScript.info<br>";
    }

    else if(skill === "react"){
        resources += "⚛ React Official Docs<br>";
    }

    else if(skill === "git"){
        resources += "🔧 GitHub Skills<br>";
    }

    else if(skill === "machine learning"){
        resources += "🤖 Google ML Crash Course<br>";
    }

    else if(skill === "deep learning"){
        resources += "🧠 DeepLearning.AI<br>";
    }

    else if(skill === "tensorflow"){
        resources += "🔥 TensorFlow Tutorials<br>";
    }

    else if(skill === "networking"){
        resources += "🌐 Cisco Networking Basics<br>";
    }

    else if(skill === "linux"){
        resources += "🐧 Linux Journey<br>";
    }

    else if(skill === "cyber security"){
        resources += "🔒 Cisco Cybersecurity Essentials<br>";
    }

    else if(skill === "ethical hacking"){
        resources += "🛡 TryHackMe Beginner Path<br>";
    }

});

document.getElementById("resources").innerHTML =
"<h3>📚 Learning Resources</h3>" + resources;
}  

function generateRoadmap() {

    let name = document.getElementById("studentName").value;
    let career = document.getElementById("career").value;

    let knownSkills = document
        .getElementById("knownSkills")
        .value
        .toLowerCase()
        .split(",")
        .map(skill => skill.trim());

    let roadmap = "";
    let requiredSkills = [];

    if (career === "Data Analyst") {
        roadmap = "Excel | SQL | Python | Power BI | Statistics";
        requiredSkills = ["excel", "sql", "python", "power bi", "statistics"];
    }
    else if (career === "Web Developer") {
        roadmap = "HTML | CSS | JavaScript | React | Git";
        requiredSkills = ["html", "css", "javascript", "react", "git"];
    }
    else if (career === "AI Engineer") {
        roadmap = "Python | Machine Learning | Deep Learning | TensorFlow";
        requiredSkills = ["python", "machine learning", "deep learning", "tensorflow"];
    }
    else if (career === "Cyber Security") {
        roadmap = "Networking | Linux | Cyber Security | Ethical Hacking";
        requiredSkills = ["networking", "linux", "cyber security", "ethical hacking"];
    }
    else {
        alert("Please select a career.");
        return;
    }

    let known = [];
    let learn = [];

    requiredSkills.forEach(skill => {
        if (knownSkills.includes(skill)) {
            known.push(skill);
        } else {
            learn.push(skill);
        }
    });

    document.getElementById("result").style.display = "block";
    document.getElementById("skills").style.display = "block";
    document.getElementById("progressCard").style.display = "block";
    document.getElementById("studyPlan").style.display = "block";
    document.getElementById("careerSuggestion").style.display = "block";
    document.getElementById("courses").style.display = "block";
    document.getElementById("resources").style.display = "block";
    document.getElementById("readiness").style.display = "block";

    document.getElementById("result").innerHTML =
        "<h2>👋 Welcome, " + name + "</h2>" +
        "<h3>🎯 Career Goal: " + career + "</h3>" +
        "<p>" + roadmap + "</p>";

    document.getElementById("skills").innerHTML =
        "<h3>📊 Skill Gap Analysis</h3>" +
        "<b>Already Known:</b><br>" +
        "• " + (known.length ? known.join("<br>• ") : "None") +
        "<br><br>" +
        "<b>Need To Learn:</b><br>" +
        "• " + learn.join("<br>• ");

    let progress = Math.round(
        (known.length / requiredSkills.length) * 100
    );

    document.getElementById("progress").innerHTML =
        progress + "% Completed";

    document.getElementById("progressBar").style.width =
        progress + "%";

    document.getElementById("progressBar").innerHTML =
        progress + "%";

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

    let studyPlan = "";

    learn.forEach((skill, index) => {
        studyPlan +=
            "Week " + (index + 1) +
            " → " + skill + "<br>";
    });

    document.getElementById("studyPlan").innerHTML =
        "<h3>📚 Study Plan</h3>" + studyPlan;

    let suggestion = "";

    if (progress >= 80) {
        suggestion = "Excellent! You are almost job ready.";
    }
    else if (progress >= 50) {
        suggestion = "Good progress. Continue learning the remaining skills.";
    }
    else {
        suggestion = "You are at the beginning stage. Follow the study plan consistently.";
    }

    document.getElementById("careerSuggestion").innerHTML =
        "<h3>💡 Career Suggestion</h3><p>" + suggestion + "</p>";

       let courses = "";

learn.forEach(skill => {

    if(skill === "excel"){
        courses += "📚 Excel Basics<br>";
    }

    else if(skill === "sql"){
        courses += "📚 SQL for Beginners<br>";
    }

    else if(skill === "python"){
        courses += "📚 Python Programming<br>";
    }

    else if(skill === "power bi"){
        courses += "📚 Power BI Dashboard<br>";
    }

    else if(skill === "statistics"){
        courses += "📚 Statistics Fundamentals<br>";
    }

    else if(skill === "html"){
        courses += "📚 HTML & CSS Basics<br>";
    }

    else if(skill === "css"){
        courses += "📚 CSS Styling & Flexbox<br>";
    }

    else if(skill === "javascript"){
        courses += "📚 JavaScript Essentials<br>";
    }

    else if(skill === "react"){
        courses += "📚 React JS Fundamentals<br>";
    }

    else if(skill === "git"){
        courses += "📚 Git & GitHub<br>";
    }

    else if(skill === "machine learning"){
        courses += "📚 Machine Learning Basics<br>";
    }

    else if(skill === "deep learning"){
        courses += "📚 Deep Learning Fundamentals<br>";
    }

    else if(skill === "tensorflow"){
        courses += "📚 TensorFlow for Beginners<br>";
    }

    else if(skill === "networking"){
        courses += "📚 Networking Fundamentals<br>";
    }

    else if(skill === "linux"){
        courses += "📚 Linux Essentials<br>";
    }

    else if(skill === "cyber security"){
        courses += "📚 Cyber Security Essentials<br>";
    }

    else if(skill === "ethical hacking"){
        courses += "📚 Ethical Hacking Basics<br>";
    }

});

document.getElementById("courses").innerHTML =
"<h3>📚 Recommended Courses</h3>" + courses; 

let resources = "";

learn.forEach(skill => {

    if(skill === "excel"){
        resources += "📺 Excel Tutorial - YouTube<br>";
    }

    else if(skill === "sql"){
        resources += "🌐 SQLBolt<br>";
    }

    else if(skill === "python"){
        resources += "🐍 W3Schools Python<br>";
    }

    else if(skill === "power bi"){
        resources += "📊 Microsoft Power BI Learn<br>";
    }

    else if(skill === "statistics"){
        resources += "📈 Khan Academy Statistics<br>";
    }

    else if(skill === "html"){
        resources += "🌐 W3Schools HTML<br>";
    }

    else if(skill === "css"){
        resources += "🎨 W3Schools CSS<br>";
    }

    else if(skill === "javascript"){
        resources += "⚡ JavaScript.info<br>";
    }

    else if(skill === "react"){
        resources += "⚛ React Official Docs<br>";
    }

    else if(skill === "git"){
        resources += "🔧 GitHub Skills<br>";
    }

    else if(skill === "machine learning"){
        resources += "🤖 Google ML Crash Course<br>";
    }

    else if(skill === "deep learning"){
        resources += "🧠 DeepLearning.AI<br>";
    }

    else if(skill === "tensorflow"){
        resources += "🔥 TensorFlow Tutorials<br>";
    }

    else if(skill === "networking"){
        resources += "🌐 Cisco Networking Basics<br>";
    }

    else if(skill === "linux"){
        resources += "🐧 Linux Journey<br>";
    }

    else if(skill === "cyber security"){
        resources += "🔒 Cisco Cybersecurity Essentials<br>";
    }

    else if(skill === "ethical hacking"){
        resources += "🛡 TryHackMe Beginner Path<br>";
    }

});

document.getElementById("resources").innerHTML =
"<h3>📚 Learning Resources</h3>" + resources;
}  

async function askAI() {

    const question = document
        .getElementById("userQuestion")
        .value
        .trim();

    const responseBox = document.getElementById("chatbotResponse");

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
            throw new Error(data.error || "AI request failed");
        }

        responseBox.innerHTML =
            "<p><b>🤖 AI Assistant:</b> " +
            data.answer +
            "</p>";

    } catch (error) {

        responseBox.innerHTML =
            "<p><b>🤖 AI Assistant:</b> " +
            "Unable to connect to AI right now. Please try again after deployment." +
            "</p>";

        console.error(error);
    }
}
    let question = document
        .getElementById("userQuestion")
        .value
        .toLowerCase()
        .trim();

    let answer = "";

    // Fix common spelling mistakes
    question = question
        .replace(/carrer/g, "career")
        .replace(/analitics/g, "analytics")
        .replace(/cybersecurity/g, "cyber security");


    // =========================
    // 🎯 GENERAL CAREER QUESTIONS
    // =========================

    if (
        question.includes("best career") ||
        question.includes("which career") ||
        question.includes("career suggestion") ||
        question.includes("suggest a career") ||
        question.includes("career should i choose") ||
        question.includes("what career")
    ) {

        answer =
        "Choose Data Analyst if you enjoy working with data and business insights. " +
        "Choose Web Developer if you enjoy creating websites and applications. " +
        "Choose AI Engineer if you enjoy Artificial Intelligence and Machine Learning. " +
        "Choose Cyber Security if you enjoy security, networking and ethical hacking.";
    }


    // =========================
    // 📊 DATA ANALYST
    // =========================

    else if (
        question.includes("data analyst") ||
        question.includes("data analysis") ||
        question.includes("data analytics")
    ) {

        if (
            question.includes("skill") ||
            question.includes("need") ||
            question.includes("required") ||
            question.includes("learn")
        ) {

            answer =
            "For Data Analytics, learn Excel, SQL, Python, Power BI, Statistics and Data Visualization. " +
            "Build real-world projects to improve your practical skills.";

        }

        else if (
            question.includes("how") ||
            question.includes("become") ||
            question.includes("start") ||
            question.includes("roadmap")
        ) {

            answer =
            "Start with Excel, then learn SQL and Statistics. After that learn Python and Power BI, and finally build real-world Data Analytics projects.";

        }

        else if (
            question.includes("python")
        ) {

            answer =
            "Yes. Python is very useful for Data Analytics. Learn Pandas, NumPy and Matplotlib for data cleaning, analysis and visualization.";

        }

        else if (
            question.includes("project")
        ) {

            answer =
            "Good Data Analyst projects include Sales Dashboard, Customer Analysis, E-commerce Analysis and Student Performance Analysis.";

        }

        else {

            answer =
            "Data Analysts collect, clean, analyze and visualize data to help organizations make better decisions.";
        }
    }


    // =========================
    // 🌐 WEB DEVELOPER
    // =========================

    else if (
        question.includes("web developer") ||
        question.includes("web development") ||
        question.includes("frontend") ||
        question.includes("front end")
    ) {

        if (
            question.includes("skill") ||
            question.includes("need") ||
            question.includes("required") ||
            question.includes("learn")
        ) {

            answer =
            "For Web Development, learn HTML, CSS, JavaScript, React, Git and Responsive Web Design.";

        }

        else if (
            question.includes("how") ||
            question.includes("become") ||
            question.includes("start") ||
            question.includes("roadmap")
        ) {

            answer =
            "Start with HTML, then CSS and JavaScript. After learning JavaScript fundamentals, learn React, Git and build responsive web projects.";

        }

        else if (
            question.includes("react")
        ) {

            answer =
            "Yes. React is important for modern frontend development. It helps developers build interactive and reusable user interfaces.";

        }

        else if (
            question.includes("javascript")
        ) {

            answer =
            "JavaScript is essential for modern Web Development because it adds interactivity and dynamic functionality to websites.";

        }

        else if (
            question.includes("project")
        ) {

            answer =
            "Good Web Development projects include Portfolio Website, E-commerce Website, Task Manager and AI-powered Web Applications.";

        }

        else {

            answer =
            "Web Developers create websites and web applications using technologies such as HTML, CSS, JavaScript and React.";
        }
    }


    // =========================
    // 🤖 AI ENGINEER
    // =========================

    else if (
        question.includes("ai engineer") ||
        question.includes("artificial intelligence") ||
        question.includes("ai career")
    ) {

        if (
            question.includes("skill") ||
            question.includes("need") ||
            question.includes("required") ||
            question.includes("learn")
        ) {

            answer =
            "AI Engineers should learn Python, Mathematics, Statistics, Machine Learning, Deep Learning and AI frameworks.";

        }

        else if (
            question.includes("how") ||
            question.includes("become") ||
            question.includes("start") ||
            question.includes("roadmap")
        ) {

            answer =
            "Start with Python, then learn Mathematics and Statistics. Next learn Machine Learning, Deep Learning and build AI projects.";

        }

        else if (
            question.includes("machine learning") ||
            question.includes("ml")
        ) {

            answer =
            "Start Machine Learning with Python, NumPy, Pandas and Statistics. Then learn algorithms such as Linear Regression, Decision Trees and Classification.";

        }

        else if (
            question.includes("project")
        ) {

            answer =
            "Good AI projects include a recommendation system, chatbot, image classifier, prediction system and AI-powered career assistant.";

        }

        else {

            answer =
            "An AI Engineer develops AI-powered applications and Machine Learning systems using data, algorithms and programming.";
        }
    }


    // =========================
    // 🔐 CYBER SECURITY
    // =========================

    else if (
        question.includes("cyber security") ||
        question.includes("cyber") ||
        question.includes("ethical hacking")
    ) {

        if (
            question.includes("skill") ||
            question.includes("need") ||
            question.includes("required") ||
            question.includes("learn")
        ) {

            answer =
            "Cyber Security skills include Networking, Linux, Operating Systems, Security Fundamentals, Cryptography and Ethical Hacking.";

        }

        else if (
            question.includes("how") ||
            question.includes("become") ||
            question.includes("start") ||
            question.includes("roadmap")
        ) {

            answer =
            "Start with Networking and Linux. Then learn Cyber Security Fundamentals, Cryptography, Web Security and Ethical Hacking.";

        }

        else if (
            question.includes("ethical hacking")
        ) {

            answer =
            "Ethical Hacking is authorized security testing used to find vulnerabilities and improve the security of systems and networks.";

        }

        else if (
            question.includes("linux")
        ) {

            answer =
            "Yes. Linux is an important skill in Cyber Security because many security tools and servers use Linux.";

        }

        else {

            answer =
            "Cyber Security professionals protect systems, networks and data from security threats and vulnerabilities.";
        }
    }


    // =========================
    // 📚 GENERAL SKILLS
    // =========================

    else if (
        question.includes("skill") ||
        question.includes("required") ||
        question.includes("what should i learn")
    ) {

        answer =
        "The required skills depend on your career. " +
        "Data Analyst: Excel, SQL, Python and Power BI. " +
        "Web Developer: HTML, CSS, JavaScript and React. " +
        "AI Engineer: Python and Machine Learning. " +
        "Cyber Security: Networking, Linux and Security Fundamentals.";
    }


    // =========================
    // 🐍 PYTHON
    // =========================

    else if (question.includes("python")) {

        answer =
        "Python is widely used in Data Analytics and AI. It is beginner-friendly and has powerful libraries such as Pandas, NumPy and Matplotlib.";
    }


    // =========================
    // ❓ DEFAULT
    // =========================

    else {

        answer =
        "🤖 I can help with Data Analytics, Web Development, AI Engineering and Cyber Security. " +
        "Ask me about skills, career paths, projects, Python, React, Machine Learning or Ethical Hacking.";
    }


    // Display answer
    document.getElementById("chatbotResponse").innerHTML =
        "<p><b>🤖 AI Assistant:</b> " + answer + "</p>";
