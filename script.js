function checkQuiz() {

    let score = 0;

    let answer = document.getElementById("q1").value;

    if (answer === "A cyberattack that tricks users into revealing information") {
        score++;
    }

    alert("Your score is " + score + "/1");
}
window.onload = function() {
    const canvas = document.getElementById("cyberCanvas");

    if (canvas) {
        const ctx = canvas.getContext("2d");

        ctx.fillStyle = "#0d6efd";
        ctx.fillRect(20, 20, 220, 100);

        ctx.fillStyle = "white";
        ctx.font = "20px Arial";
        ctx.fillText("Cybersecurity", 70, 80);
    }
};