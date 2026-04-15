let Btn = document.getElementById("CalBtn");
Btn.addEventListener("click", function () {
    let height = Number(document.getElementById("height").value);
    let weight = Number(document.getElementById("weight").value);

    let bmi = weight / (height ** 2);

    document.getElementById("result").innerHTML = bmi.toFixed(2);

    switch (true) {
        case (bmi < 18.5):
            document.getElementById("current").innerHTML = "Underweight (Gầy).";
            break;

        case (bmi < 25):
            document.getElementById("current").innerHTML = "Normal (Bình thường).";
            break;

        case (bmi < 30):
            document.getElementById("current").innerHTML = "Overweight (Thừa cân).";
            break;

        case (bmi >= 30):
            document.getElementById("current").innerHTML = "Obese (Béo phì).";
            break;
            default:
                document.getElementById("current").innerHTML = "Invalid (Số không hợp lệ).";
    }
});