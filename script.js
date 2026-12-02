const loadBtn = document.getElementById("loadBtn");
const failBtn = document.getElementById("failBtn");
const loadAsyncBtn = document.getElementById("loadAsyncBtn");
const statusText = document.getElementById("status");
const resultsList = document.getElementById("results");

let shouldFail = false;

// The fake fetch - returns a Promise
function fetchResults() {
  return new Promise((resolve, reject) => {
    statusText.textContent = "Loading... Please wait";
    resultsList.innerHTML = "";

    setTimeout(() => {
      if (shouldFail) {
        reject("Failed to load results. Check your network!");
      } else {
        resolve([
          { name: "Fhylishia", score: 92 },
          { name: "Brian", score: 85 },
          { name: "Mary", score: 78 },
          { name: "Nancy", score: 80},
          { name: "Leoncy", score: 90},
          { name: "Alex", score: 68},
          { name: "Leon", score: 65}
        ]);
      }
    }, 3000); // 3 seconds like the homework says
  });
}

// VERSION 1: With .then() .catch() .finally()
loadBtn.addEventListener("click", () => {
  shouldFail = false;
  fetchResults()
    .then((students) => {
      statusText.textContent = "Results loaded!";
      students.forEach(student => {
        const li = document.createElement("li");
        li.textContent = student.name + " - " + student.score;
        resultsList.appendChild(li);
      });
    })
    .catch((error) => {
      statusText.textContent = error;
    })
    .finally(() => {
      console.log("Fetch attempt finished");
    });
});

// Simulate error button
failBtn.addEventListener("click", () => {
  shouldFail = true;
  fetchResults()
    .then((students) => {
      statusText.textContent = "Loaded";
    })
    .catch((error) => {
      statusText.textContent = error;
    });
});

// VERSION 2: With async / await
loadAsyncBtn.addEventListener("click", async () => {
  shouldFail = false;
  try {
    const students = await fetchResults();
    statusText.textContent = "Results loaded with async/await!";
    students.forEach(student => {
      const li = document.createElement("li");
      li.textContent = student.name + " - " + student.score;
      resultsList.appendChild(li);
    });
  } catch (error) {
    statusText.textContent = error;
  } finally {
    console.log("Async fetch finished");
  }
});