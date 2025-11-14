// Wait until the DOM is fully loaded
document.addEventListener("DOMContentLoaded", function () {
  const button = document.getElementById("confirm-btn");
  const statusOutput = document.getElementById("status-output");

  button.addEventListener("click", function () {
    const isUserReady = confirm("Are you ready?");
    console.log("User response:", isUserReady);

    if (isUserReady) {
      alert("User ready!");
      statusOutput.textContent = "User is ready!";
    } else {
      statusOutput.textContent = "User is not ready.";
    }
  });
});