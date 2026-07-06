// Select input elements
const studentName = document.querySelector(".row input[type='text']");
const mobile = document.getElementById("mobile");
const email = document.getElementById("email");
const userId = document.getElementById("user_id");
const fatherName = document.getElementById("father_name");
const course = document.getElementById("course");
const dob = document.getElementById("dob");

const male = document.getElementById("male");
const female = document.getElementById("female");

const cse = document.getElementById("cse");
const it = document.getElementById("it");
const civil = document.getElementById("civil");

const photo = document.getElementById("file");

// Address textarea
const address = document.querySelector("textarea");

// Save button
const saveButton = document.querySelector("button");

// Save Button Click Event
saveButton.addEventListener("click", function (event) {

    // Prevent form submission
    event.preventDefault();

    // Basic Validation
    if (
        studentName.value === "" ||
        mobile.value === "" ||
        email.value === ""
    ) {
        alert("Please fill all required fields.");
        return;
    }

    // Get Selected Gender
    let gender = "";

    if (male.checked) {
        gender = "Male";
    } else if (female.checked) {
        gender = "Female";
    }

    // Get Selected Branches
    let branches = [];

    if (cse.checked) branches.push("CSE");
    if (it.checked) branches.push("IT");
    if (civil.checked) branches.push("Civil");

    // Create Object
    const studentData = {
        studentName: studentName.value,
        mobile: mobile.value,
        email: email.value,
        userId: userId.value,
        fatherName: fatherName.value,
        course: course.value,
        dob: dob.value,
        gender: gender,
        branches: branches,
        photo: photo.value,
        address: address.value
    };

    // Save into Local Storage
    localStorage.setItem("studentData", JSON.stringify(studentData));

    alert("Data Saved Successfully!");
});