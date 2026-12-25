/* SUBJECT DATA */

const semesterSubjects = {

    1: [

        {
            name: "Math",
            code: "MTH 101",
            description: "Basic Mathematics & Calculus",
            icon: "∑",
            chapters: ["Chapter 1", "Chapter 2", "Chapter 3"]
        },

        {
            name: "English-I",
            code: "ENG 101",
            description: "Academic Reading & Writing",
            icon: "Aa",
            chapters: ["Chapter 1", "Chapter 2", "Chapter 3"]
        },

        {
            name: "Structured Programming in C",
            code: "IT 101",
            description: "C Fundamentals & Problem Solving",
            icon: "{}",
            chapters: ["Chapter 1", "Chapter 2", "Chapter 3"]
        },

        {
            name: "Digital Logic",
            code: "IT 102",
            description: "Boolean Algebra & Circuits",
            icon: "⚡",
            chapters: ["Chapter 1", "Chapter 2", "Chapter 3"]
        },

        {
            name: "Subject 5",
            code: "Subject Code",
            description: "Add your subject description",
            icon: "📘",
            chapters: ["Chapter 1", "Chapter 2"]
        }

    ],

    2: [

        {
            name: "Discrete Structures",
            code: "Subject Code",
            description: "Discrete Mathematics",
            icon: "∑",
            chapters: ["Chapter 1", "Chapter 2"]
        },

        {
            name: "Object Oriented Programming",
            code: "Subject Code",
            description: "Java Programming",
            icon: "{}",
            chapters: ["Chapter 1", "Chapter 2"]
        }

    ],

    3: [],
    4: [],
    5: [],
    6: [],
    7: [],
    8: []

};


/* DROPDOWN OPEN/CLOSE */

function toggleDropdown() {

    document.getElementById("dropdown-menu")
        .classList.toggle("show");

}


/* SELECT SEMESTER */

function selectSemester(semester) {

    document.getElementById("dropdown-menu")
        .classList.remove("show");

    showSubjects(semester);

    document.getElementById("subject-section")
        .scrollIntoView({ behavior: "smooth" });

}


/* SHOW SUBJECTS */

function showSubjects(semester) {

    const subjectList = document.getElementById("subject-list");
    const subjectContent = document.getElementById("subject-content");
    const subjectsDiv = document.getElementById("subjects");

    subjectContent.classList.add("hidden");
    subjectList.classList.remove("hidden");

    subjectsDiv.innerHTML = "";

    const semesterNames = {
        1: "First Semester",
        2: "Second Semester",
        3: "Third Semester",
        4: "Fourth Semester",
        5: "Fifth Semester",
        6: "Sixth Semester",
        7: "Seventh Semester",
        8: "Eighth Semester"
    };

    document.getElementById("section-title").innerText =
        "BITM-I";

    document.getElementById("section-description").innerText =
        "Select a subject to open";

    document.getElementById("semester-name").innerText =
        semesterNames[semester] + " · " +
        semesterSubjects[semester].length + " Subjects";

    semesterSubjects[semester].forEach((subject, index) => {

        subjectsDiv.innerHTML += `

            <div class="subject-card"
                 onclick="openSubject(${semester}, ${index})">

                <div class="subject-icon">
                    ${subject.icon}
                </div>

                <div class="subject-info">

                    <h2>${subject.name}</h2>

                    <p class="subject-code">${subject.code}</p>

                    <p>${subject.description}</p>

                </div>

            </div>

        `;

    });

    if (semesterSubjects[semester].length === 0) {

        subjectsDiv.innerHTML =
            "<p>No subjects added yet. Coming soon!</p>";

    }

}


/* OPEN SUBJECT */

function openSubject(semester, index) {

    const subject = semesterSubjects[semester][index];

    document.getElementById("subject-list")
        .classList.add("hidden");

    document.getElementById("subject-content")
        .classList.remove("hidden");

    document.getElementById("content-title").innerText =
        subject.name;

    document.getElementById("content-description").innerText =
        subject.code + " · " + subject.description;

    const chaptersDiv = document.getElementById("chapters");

    chaptersDiv.innerHTML = "";

    subject.chapters.forEach((chapter, index) => {

        chaptersDiv.innerHTML += `

            <div class="chapter-card">

                <h3>${chapter}</h3>

                <p>Study materials and notes for ${chapter}.</p>

                <button class="note-button"
                    onclick="alert('PDF will be available soon!')">
                    View Notes
                </button>

                <button class="note-button"
                    onclick="alert('Download will be available soon!')">
                    Download
                </button>

            </div>

        `;

    });

}


/* BACK TO SUBJECTS */

function backToSubjects() {

    document.getElementById("subject-content")
        .classList.add("hidden");

    document.getElementById("subject-list")
        .classList.remove("hidden");

}


/* CHANGE SEMESTER */

function changeSemester() {

    document.getElementById("subject-content")
        .classList.add("hidden");

    document.getElementById("subject-list")
        .classList.add("hidden");

    document.getElementById("section-title").innerText =
        "BITM Study Materials";

    document.getElementById("section-description").innerText =
        "Select Semester from the Navigation Bar to explore subjects.";

    document.getElementById("subject-section")
        .scrollIntoView({ behavior: "smooth" });

}


/* BITM NOTES AUTO MOVING CARDS */

(function () {
    const track = document.getElementById("ads-track");
    const left = document.getElementById("ads-left");
    const right = document.getElementById("ads-right");

    if (!track || !left || !right) return;

    let paused = false;
    let dragging = false;
    let previousTime = 0;
    let pointerStartX = 0;
    let scrollStart = 0;

    const speed = 35;

    function animateCards(time) {
        if (!previousTime) previousTime = time;

        const delta = Math.min((time - previousTime) / 1000, 0.05);
        previousTime = time;

        if (!paused && !dragging) {
            track.scrollLeft += speed * delta;

            const loopPoint = track.scrollWidth / 2;
            if (loopPoint > 0 && track.scrollLeft >= loopPoint) {
                track.scrollLeft -= loopPoint;
            }
        }

        requestAnimationFrame(animateCards);
    }

    // Pause only while the pointer is over either arrow
    [left, right].forEach(function (button) {
        button.addEventListener("mouseenter", function () {
            paused = true;
        });

        button.addEventListener("mouseleave", function () {
            paused = false;
            previousTime = 0;
        });

        button.addEventListener("focus", function () {
            paused = true;
        });

        button.addEventListener("blur", function () {
            paused = false;
            previousTime = 0;
        });
    });

    // Move cards left and right using the arrow buttons
    left.addEventListener("click", function () {
        const loopPoint = track.scrollWidth / 2;
        if (track.scrollLeft <= 2 && loopPoint > 0) {
            track.scrollLeft = loopPoint;
        }

        track.scrollBy({ left: -300, behavior: "smooth" });
    });

    right.addEventListener("click", function () {
        const loopPoint = track.scrollWidth / 2;
        if (loopPoint > 0 && track.scrollLeft >= loopPoint - 2) {
            track.scrollLeft = 0;
        }

        track.scrollBy({ left: 300, behavior: "smooth" });
    });

    // Mouse drag and touch swipe
    track.addEventListener("pointerdown", function (event) {
        if (event.pointerType === "mouse" && event.button !== 0) return;

        dragging = true;
        pointerStartX = event.clientX;
        scrollStart = track.scrollLeft;

        if (event.pointerType === "mouse") {
            track.setPointerCapture(event.pointerId);
        }
    });

    track.addEventListener("pointermove", function (event) {
        if (!dragging) return;

        const distance = event.clientX - pointerStartX;
        track.scrollLeft = scrollStart - distance;
    });

    function stopDragging() {
        dragging = false;
        previousTime = 0;
    }

    track.addEventListener("pointerup", stopDragging);
    track.addEventListener("pointercancel", stopDragging);
    track.addEventListener("lostpointercapture", stopDragging);

    requestAnimationFrame(animateCards);
})();
