function choosePlan(planName) {
    const confirmChoice = confirm(
        "Do you want to continue with the " + planName + " plan?"
    );

    if (confirmChoice) {
        alert(
            "Thank you for choosing the " + planName + " plan.\n" +
            "Our team will contact you shortly."
        );
    }
}

function showTrialMessage() {
    alert("Free Trial will be available soon.");
}







