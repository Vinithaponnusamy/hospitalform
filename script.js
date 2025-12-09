console.log("script loaded"); // Debug check

document.getElementById("patientForm").addEventListener("submit", async (event) => {
    event.preventDefault(); // Prevent page refresh on submit

    const data = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        gender: document.getElementById("gender").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        address: document.getElementById("address").value,
        condition: document.getElementById("condition").value,
        doctor: document.getElementById("doctor").value,
    };

    try {
        const response = await fetch("http://localhost:5000/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        const result = await response.json();
        document.getElementById("msg").innerText = result.message;
        document.getElementById("patientForm").reset();
    } catch (error) {
        document.getElementById("msg").innerText = "Server Error!";
    }
});