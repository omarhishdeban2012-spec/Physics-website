// حساب الكفاءة
function calculateEfficiency() {
    const useful = parseFloat(document.getElementById("usefulEnergy")?.value);
    const total = parseFloat(document.getElementById("totalEnergy")?.value);

    const result = document.getElementById("efficiencyResult");
    if (!result) return;

    if (isNaN(useful) || isNaN(total) || total === 0) {
        result.innerText = "0%";
        return;
    }

    const efficiency = (useful / total) * 100;
    result.innerText = `الكفاءة = ${efficiency.toFixed(1)} %`;
}

// Animation لكل البطاقات عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", () => {
    const energyCards = document.querySelectorAll(".energy-card, .sun-card, .unit-card");
    energyCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = 1;
            card.style.transform = "translateY(0)";
        }, 150 * index);
    });

    // Animation للترحيب والنص
    const welcomeText = document.querySelector(".welcome h2");
    const courseInfo = document.querySelector(".course-info");
    if (welcomeText) setTimeout(() => { welcomeText.style.opacity=1; welcomeText.style.transform="translateY(0)"; },100);
    if (courseInfo) setTimeout(() => { courseInfo.style.opacity=1; courseInfo.style.transform="translateY(0)"; },700);

    // Animation لمحتوى المحاكاة في وحدة انعكاس الضوء
    const simCanvas = document.getElementById("reflectionCanvas");
    if(simCanvas) {
        const ctx = simCanvas.getContext("2d");
        let angle = 30; // زاوية مبدئية
        drawReflection(ctx, angle);

        // عند تغيير الزاوية
        const angleInput = document.getElementById("reflectionAngle");
        const angleValue = document.getElementById("reflectionValue");
        if(angleInput) {
            angleInput.addEventListener("input", (e) => {
                angle = parseFloat(e.target.value);
                if(angleValue) angleValue.innerText = angle + "°";
                drawReflection(ctx, angle);
            });
        }
    }
});
