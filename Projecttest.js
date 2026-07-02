document.getElementById('registrationForm').addEventListener('submit', function(event) {
    
    event.preventDefault(); 

    const name = document.getElementById('fullName').value;
    const mobile = document.getElementById('mobile').value;
    const dob = document.getElementById('dob').value;
    const department = document.getElementById('department').value;
    const course = document.getElementById('course').value;

    if (mobile.length !== 10) {
        alert("Mobile number must be exactly 10 digits long.");
        return; 
    }

    const birthDate = new Date(dob);
    const today = new Date();
    
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();
    
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    if (age <= 18) {
        alert("You must be strictly greater than 18 years old to register.");
        return;
    }

    const tableBody = document.querySelector('#studentTable tbody');
    
    const newRow = document.createElement('tr');
    
    
    newRow.innerHTML = `
        <td>${name}</td>
        <td>${course}</td>
        <td>${department}</td>
    `;

    tableBody.appendChild(newRow);

    document.getElementById('registrationForm').reset();
});