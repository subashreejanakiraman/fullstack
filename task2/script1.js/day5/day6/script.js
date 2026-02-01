async function loadReviews() {
  try {
    const response = await fetch("reviews.json");
    const data = await response.json();

    document.getElementById("jsonPreview").textContent =
      JSON.stringify(data, null, 2);

    analyzeReviews(data);
  } catch (error) {
    console.error("Error loading reviews", error);
  }
}
function analyzeReviews(data) {
  const categories = Object.keys(data);
  let averages = [];

  let output = "";

  categories.forEach(category => {
    const reviews = data[category];

    // map → get ratings
    const ratings = reviews.map(r => r.rating);

    // filter → positive reviews
    const positive = reviews.filter(r => r.rating >= 4);

    // reduce → average
    const avg =
      ratings.reduce((sum, r) => sum + r, 0) / ratings.length;

    averages.push(avg.toFixed(2));

    output += `
      <h3>${category.toUpperCase()}</h3>
      Avg Rating: ${avg.toFixed(2)} <br>
      Positive Reviews: ${positive.length}
      <hr>
    `;
  });

  document.getElementById("output").innerHTML = output;

  drawChart(categories, averages);
}
function drawChart(labels, data) {
  new Chart(document.getElementById("chart"), {
    type: "bar",
    data: {
      labels,
      datasets: [{
        label: "Average Rating",
        data,
      }]
    }
  });
}
Promise.all([
  fetch("electronics.json").then(r => r.json()),
  fetch("books.json").then(r => r.json()),
  fetch("fashion.json").then(r => r.json())
]).then(([electronics, books, fashion]) => {
  analyzeReviews({ electronics, books, fashion });
});


