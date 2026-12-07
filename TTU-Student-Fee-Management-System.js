// Payment Search
const searchInput = document.getElementById("paymentSearch");

searchInput.addEventListener("keyup", function () {

    // Get the value entered by the user
    let searchValue = searchInput.value.toLowerCase();

    // Get all payment records
    let tableRows = document.querySelectorAll("tbody tr");

    // Check each payment record
    tableRows.forEach(function (row) {

        let studentName = row.cells[0].textContent.toLowerCase();
        let studentID = row.cells[1].textContent.toLowerCase();

        // Complete this condition
        if (studentName.includes(searchValue) || studentID.includes(searchValue)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });

});


// Select the payment form
const paymentForm = document.getElementById("paymentForm");

// Select the payment table body
const tableBody = document.querySelector("tbody");

// Listen for form submission
paymentForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get values from the form
    const name = document.getElementById("studentName").value;
    const studentID = document.getElementById("studentID").value;
    const amount = Number(document.getElementById("amountPaid").value);
    const tuitionFee = Number(document.getElementById("tuitionFee").value);
    const date = document.getElementById("paymentDate").value;

    let status;

    if (amount <= 0) {
        status = "Unpaid";
    } else if (amount < tuitionFee) {
        status = "Partially Paid";
    } else if(amount === tuitionFee) {
        status = " fully Paid";
    }else if(amount >tuitionFee ){
        alert("Amount paid cannot exceed tuition fee.");
    }
    // Create a new table row
    const newRow = document.createElement("tr");

    newRow.innerHTML = `
    <td>${name}</td>
    <td>${studentID}</td>
    <td>GH₵${tuitionFee.toLocaleString()}</td>
    <td>GH₵${Number(amount).toLocaleString()}</td>
    <td>${date}</td>
    <td>${status}</td>
    <td>
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
    </td>
`;

    tableBody.appendChild(newRow);

    // Save records
    savePayments();

    // Update dashboard
    updateDashboard();

    // Clear the form
    paymentForm.reset();

});

// Dashboard Elements
const totalStudents = document.getElementById("totalStudents");
const totalFeesElement = document.getElementById("totalFees");
const totalPaid = document.getElementById("totalPaid");
const outstandingBalance = document.getElementById("outstandingBalance");




function savePayments() {

    const rows = tableBody.querySelectorAll("tr");

    const payments = [];

    rows.forEach(function(row) {

        payments.push({
            name: row.cells[0].textContent,
            studentID: row.cells[1].textContent,
            tuitionFee: row.cells[2].textContent,
            amountPaid: row.cells[3].textContent,
            date: row.cells[4].textContent,
            status: row.cells[5].textContent
        });

    });

    try {
        localStorage.setItem("payments", JSON.stringify(payments));

        console.log("Payments successfully saved!");

    } catch (error) {
    console.error("Saving failed:", error);
    }
}

 function loadPayments() {

    const savedPayments = JSON.parse(
        localStorage.getItem("payments")
    ) || [];

    tableBody.innerHTML = "";

    savedPayments.forEach(function(payment) {

        const newRow = document.createElement("tr");

        newRow.innerHTML = `
           <td>${payment.name}</td>
            <td>${payment.studentID}</td>
            <td>${payment.tuitionFee}</td>
            <td>${payment.amountPaid}</td>
            <td>${payment.date}</td>
            <td>${payment.status}</td>
            <td>
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </td>
        `;

        tableBody.appendChild(newRow);

    });
}
function updateDashboard() {

    const rows = document.querySelectorAll("tbody tr");

    let totalFees = 0;
    let totalPaidAmount = 0;

    rows.forEach(function (row) {

        const tuitionFee = Number(
          row.cells[2].textContent.replace(/[^\d.-]/g, "")
        );
        const amountPaid = Number(
            row.cells[3].textContent.replace(/[^\d.-]/g, "")
        );

        totalFees += tuitionFee;
        totalPaidAmount += amountPaid;

    });

    const outstanding = totalFees - totalPaidAmount;

    totalStudents.textContent = rows.length;

    totalFeesElement.textContent =
        "GH₵" + totalFees.toLocaleString();

    totalPaid.textContent =        "GH₵" + totalPaidAmount.toLocaleString();

    outstandingBalance.textContent =
        "GH₵" + outstanding.toLocaleString();
}

loadPayments();
updateDashboard();
// Edit Payment
tableBody.addEventListener("click", function (event) {

    if (event.target.classList.contains("edit-btn")) {

        const row = event.target.closest("tr");

        // Get existing payment details
        const name = row.cells[0].textContent;
        const studentID = row.cells[1].textContent;
        const tuitionFee = row.cells[2].textContent.replace(/[^\d.-]/g, "");
        const amountPaid = row.cells[3].textContent.replace(/[^\d.-]/g, "");
        const date = row.cells[4].textContent;
        const status = row.cells[5].textContent;

        // Put existing details into the form
        document.getElementById("studentName").value = name;
        document.getElementById("studentID").value = studentID;
        document.getElementById("tuitionFee").value = tuitionFee;
        document.getElementById("amountPaid").value = amountPaid;
        document.getElementById("paymentDate").value = date;

        row.remove();

        savePayments();
        updateDashboard();
    }

});
// Delete Payment
tableBody.addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-btn")) {

        const row = event.target.closest("tr");

        const confirmDelete = confirm(
            "Are you sure you want to delete this payment?"
        );

        if (confirmDelete) {

            row.remove();

            savePayments();

            updateDashboard();

            alert("Payment deleted successfully!");

        }

    }

});
const navLinks = document.querySelectorAll(".nav-link");

console.log(navLinks);


//payment search
// Find an existing student
const findStudentBtn = document.getElementById("findStudentBtn");

findStudentBtn.addEventListener("click", function () {

    const searchValue = searchInput.value.trim().toLowerCase();

    if (searchValue === "") {
        alert("Enter a student name or ID.");
        return;
    }

    const rows = tableBody.querySelectorAll("tr");

    let foundStudent = null;

    rows.forEach(function (row) {

        const studentName = row.cells[0].textContent.trim().toLowerCase();
        const studentID = row.cells[1].textContent.trim().toLowerCase();

        if (studentID === searchValue || studentName === searchValue) {
            foundStudent = row;
        }

    });

    if (foundStudent) {

        // Populate the payment form
        document.getElementById("studentName").value =
            foundStudent.cells[0].textContent.trim();

        document.getElementById("studentID").value =
            foundStudent.cells[1].textContent.trim();

        document.getElementById("tuitionFee").value =
            foundStudent.cells[2].textContent.replace(/[^\d.]/g, "");  //(/[^\d.]/g, "") it acceppts digits and decimal number 

        // Prepare for the additional payment
        document.getElementById("amountPaid").value = "";
        document.getElementById("paymentDate").value = "";

        alert("Student found! Enter the additional payment.");

    } else {

        alert("Student not found. Check the name or Student ID.");

    }

});
