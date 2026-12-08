
// Firebase Imports
import { auth, db } from "./firebase/firebase-config.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
    doc,
    getDoc,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";


// Get HTML Elements

const boardSelect = document.getElementById("board");
const classSelect = document.getElementById("studentClass");
const groupSelect = document.getElementById("studentGroup");

const subjectsList = document.getElementById("subjectsList");
const selectedCount = document.getElementById("selectedCount");

const saveSubjectsBtn = document.getElementById("saveSubjectsBtn");
const saveMessage = document.getElementById("saveMessage");

let currentUser = null;


// Available Subjects

const subjectData = {

    "9": {
        Science: [
            "Physics",
            "Chemistry",
            "Mathematics",
            "Biology",
            "Computer Science",
            "English",
            "Urdu",
            "Islamiat",
            "Tarjuma-tul-Quran"
        ],

        Arts: [
            "General Science",
            "General Mathematics",
            "English",
            "Urdu",
            "Islamiat",
            "Tarjuma-tul-Quran",
            "Elective Subject 1",
            "Elective Subject 2"
        ]
    },

    "10": {
        Science: [
            "Physics",
            "Chemistry",
            "Mathematics",
            "Biology",
            "Computer Science",
            "English",
            "Urdu",
            "Pakistan Studies",
            "Tarjuma-tul-Quran"
        ],

        Arts: [
            "General Science",
            "General Mathematics",
            "English",
            "Urdu",
            "Pakistan Studies",
            "Tarjuma-tul-Quran",
            "Elective Subject 1",
            "Elective Subject 2"
        ]
    }
};


// Show Message

function showMessage(message, color) {
    saveMessage.textContent = message;
    saveMessage.style.color = color;
}


// Display Subjects

function displaySubjects(savedSubjects = []) {

    const studentClass = classSelect.value;
    const studentGroup = groupSelect.value;

    subjectsList.innerHTML = "";
    showMessage("", "");

    if (!studentClass || !studentGroup) {

        subjectsList.innerHTML = `
            <div class="empty-message">
                Please select your class and group to view subjects.
            </div>
        `;

        updateSelectedCount();
        return;
    }

    const subjects = subjectData[studentClass][studentGroup];

    subjects.forEach(subject => {

        const label = document.createElement("label");
        label.className = "subject-card";

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.className = "subject-checkbox";
        checkbox.value = subject;

        // Load saved selections or select default subjects
        if (savedSubjects.length > 0) {
            checkbox.checked = savedSubjects.includes(subject);
        } else {
            checkbox.checked =
                subject !== "Biology" &&
                subject !== "Computer Science" &&
                !subject.startsWith("Elective Subject");
        }

        const span = document.createElement("span");
        span.textContent = subject;

        label.appendChild(checkbox);
        label.appendChild(span);

        subjectsList.appendChild(label);

    });

    updateSelectedCount();
}


// Update Selected Subject Count

function updateSelectedCount() {

    const checkboxes = document.querySelectorAll(
        ".subject-checkbox:checked"
    );

    selectedCount.textContent =
        `Selected Subjects: ${checkboxes.length}`;

}


// Class and Group Events

classSelect.addEventListener("change", () => {
    displaySubjects();
});

groupSelect.addEventListener("change", () => {
    displaySubjects();
});


// Handle Subject Selection

subjectsList.addEventListener("change", function (event) {

    if (!event.target.classList.contains("subject-checkbox")) {
        return;
    }

    const selectedSubject = event.target.value;

    // Biology and Computer Science are alternative choices
    if (selectedSubject === "Biology" && event.target.checked) {

        const computerCheckbox = document.querySelector(
            '.subject-checkbox[value="Computer Science"]'
        );

        if (computerCheckbox) {
            computerCheckbox.checked = false;
        }
    }

    if (selectedSubject === "Computer Science" && event.target.checked) {

        const biologyCheckbox = document.querySelector(
            '.subject-checkbox[value="Biology"]'
        );

        if (biologyCheckbox) {
            biologyCheckbox.checked = false;
        }
    }

    updateSelectedCount();
    showMessage("", "");

});


// Load Student's Saved Subjects

async function loadStudentSubjects(user) {

    try {

        const profileRef = doc(
            db,
            "users",
            user.uid,
            "settings",
            "academicProfile"
        );

        const profileSnapshot = await getDoc(profileRef);

        if (profileSnapshot.exists()) {

            const profile = profileSnapshot.data();

            boardSelect.value = profile.board || "Punjab Board";
            classSelect.value = profile.class || "";
            groupSelect.value = profile.group || "";

            displaySubjects(profile.selectedSubjects || []);

            showMessage("Your saved subjects have been loaded.", "green");

        }

    } catch (error) {

        console.error("Error loading subjects:", error);

        showMessage(
            "Unable to load your saved subjects.",
            "red"
        );

    }

}


// Check Login Status

onAuthStateChanged(auth, async (user) => {

    if (!user) {

        window.location.href = "login.html";
        return;

    }

    currentUser = user;

    await loadStudentSubjects(user);

});


// Save Subjects to Firestore

saveSubjectsBtn.addEventListener("click", async function () {

    if (!currentUser) {

        showMessage("Please log in first.", "red");
        return;

    }

    const board = boardSelect.value;
    const studentClass = classSelect.value;
    const studentGroup = groupSelect.value;

    if (!studentClass || !studentGroup) {

        showMessage("Please select your class and group.", "red");
        return;

    }

    const selectedSubjects = Array.from(
        document.querySelectorAll(".subject-checkbox:checked")
    ).map(checkbox => checkbox.value);


    // Require one Biology or Computer Science choice for Science
    if (
        studentGroup === "Science" &&
        !selectedSubjects.some(subject =>
            ["Biology", "Computer Science"].includes(subject)
        )
    ) {

        showMessage(
            "Please select Biology or Computer Science.",
            "red"
        );

        return;

    }

    if (selectedSubjects.length === 0) {

        showMessage("Please select at least one subject.", "red");
        return;

    }

    saveSubjectsBtn.disabled = true;
    saveSubjectsBtn.textContent = "Saving...";

    try {

        const profileRef = doc(
            db,
            "users",
            currentUser.uid,
            "settings",
            "academicProfile"
        );

        await setDoc(profileRef, {

            board: board,
            class: studentClass,
            group: studentGroup,
            selectedSubjects: selectedSubjects,
            updatedAt: serverTimestamp()

        }, { merge: true });

        showMessage(
            "Your subjects have been saved successfully!",
            "green"
        );

    } catch (error) {

        console.error("Error saving subjects:", error);

        showMessage(
            "Unable to save subjects. Check Firebase rules and connection.",
            "red"
        );

    } finally {

        saveSubjectsBtn.disabled = false;
        saveSubjectsBtn.textContent = "Save My Subjects";

    }

});
