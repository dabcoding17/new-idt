// --- Nutrition Tracker Logic ---
const foodDB = {
  rice: { cal: 130, protein: 2.7, carbs: 28, fats: 0.3 },
  chapati: { cal: 104, protein: 3, carbs: 22, fats: 1.6 },
  egg: { cal: 78, protein: 6, carbs: 0.6, fats: 5.3 },
  milk: { cal: 103, protein: 8, carbs: 12, fats: 4.6 },
  chicken: { cal: 165, protein: 31, carbs: 0, fats: 3.6 },
  dal: { cal: 116, protein: 9, carbs: 20, fats: 0.5 },
  banana: { cal: 89, protein: 1.1, carbs: 23, fats: 0.3 },
  ghee: { cal: 112, protein: 0, carbs: 0, fats: 12.7 },
  paneer: { cal: 265, protein: 18, carbs: 1.2, fats: 20.8 },
  apple: { cal: 52, protein: 0.3, carbs: 14, fats: 0.2 },
  bread: { cal: 66, protein: 2.2, carbs: 13, fats: 1.0 },
  curd: { cal: 98, protein: 11, carbs: 6, fats: 4.3 },
  idli: { cal: 39, protein: 1.5, carbs: 7, fats: 0.3 },
  dosa: { cal: 100, protein: 2.4, carbs: 22, fats: 1.2 },
  samosa: { cal: 120, protein: 3.0, carbs: 15, fats: 6.3 },
  pakora: { cal: 150, protein: 4.5, carbs: 20, fats: 8.2 },
};

function calculateNutrition() {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value);
  const creatine = document.getElementById("creatine").value;
  const food = document.getElementById("food").value;

  const calorieNeed = weight * 30;
  const proteinNeed = weight * 1.6;
  const carbNeed = weight * 3;
  const fatNeed = weight * 1;
  const bmi = weight / Math.pow(height / 100, 2);
  const waterNeed = creatine === "yes" ? weight * 35 : weight * 30;

  const bmiComment =
    bmi >= 25
      ? "You are fat."
      : bmi < 18.5
      ? "You are skinny."
      : "Your weight is healthy.";

  const { cal, protein, carbs, fats } = foodDB[food];

  const resultText = `
    <strong>BMI:</strong> ${bmi.toFixed(2)} (${bmiComment})<br>
    <strong>Daily Calorie Need:</strong> ${calorieNeed} kcal<br>
    <strong>Daily Protein Need:</strong> ${proteinNeed.toFixed(1)} g<br>
    <strong>Daily Carbs Need:</strong> ${carbNeed.toFixed(1)} g<br>
    <strong>Daily Fats Need:</strong> ${fatNeed.toFixed(1)} g<br>
    <strong>Water Requirement:</strong> ${waterNeed.toFixed(0)} ml/day<br><br>
    <strong>Selected Food:</strong> ${
      food.charAt(0).toUpperCase() + food.slice(1)
    }<br>
    <strong>Calories:</strong> ${cal} kcal<br>
    <strong>Protein:</strong> ${protein} g<br>
    <strong>Carbs:</strong> ${carbs} g<br>
    <strong>Fats:</strong> ${fats} g
  `;

  const history = JSON.parse(localStorage.getItem("history")) || [];
  history.push({
    food,
    cal,
    protein,
    carbs,
    fats,
    waterNeed: waterNeed.toFixed(0),
    bmi: bmi.toFixed(2),
  });
  localStorage.setItem("history", JSON.stringify(history));

  document.getElementById("results").innerHTML = resultText;
}

window.onload = () => {
  const historyTable = document.getElementById("history-table");
  if (historyTable) {
    const tbody = historyTable.getElementsByTagName("tbody")[0];
    const history = JSON.parse(localStorage.getItem("history")) || [];
    history.forEach((entry) => {
      const row = tbody.insertRow();
      row.innerHTML = `
        <td>${entry.food}</td>
        <td>${entry.cal}</td>
        <td>${entry.protein}</td>
        <td>${entry.carbs}</td>
        <td>${entry.fats}</td>
        <td>${entry.waterNeed}</td>
        <td>${entry.bmi}</td>
      `;
    });
  }
};
