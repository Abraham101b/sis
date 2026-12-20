let grades = [];

function addSubject() {
    let subject = document.getElementById("subject").value;
    let gradeInput = document.getElementById("grade").value;
    let grade = Number(gradeInput);

    if (subject.trim() === "" || gradeInput === "" ||
        grade < 0 || grade > 100) {
        alert("Enter a subject and a grade between 0 and 100.");
        return;
    }

    grades.push(grade);

    let item = document.createElement("li");
    item.textContent = subject + ": " + grade;

    document.getElementById("list").appendChild(item);

    document.getElementById("subject").value = "";
    document.getElementById("grade").value = "";

    document.getElementById("result").textContent = "";
    document.getElementById("comment").textContent = "";
}

function calculateAverage() {
    if (grades.length === 0) {
        alert("Please add at least one subject.");
        return;
    }

    let sum = 0;

    for (let i = 0; i < grades.length; i++) {
        sum = sum + grades[i];
    }

    let average = sum / grades.length;
    let comment;

    if (average >= 90) {
        comment = "Excellent";
    } else if (average >= 80) {
        comment = "Very Good";
    } else if (average >= 70) {
        comment = "Good";
    } else if (average >= 60) {
        comment = "Pass";
    } else {
        comment = "Fail";
    }

    document.getElementById("result").textContent =
        "Average: " + average.toFixed(2);

    document.getElementById("comment").textContent = comment;
}

function resetGrades() {
    grades = [];

    document.getElementById("list").innerHTML = "";
    document.getElementById("result").textContent = "";
    document.getElementById("comment").textContent = "";
    document.getElementById("subject").value = "";
    document.getElementById("grade").value = "";
}