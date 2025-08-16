const API_URL = "https://dienst-app.onrender.com/shifts"; 

const form = document.getElementById("shiftForm");
const shiftList = document.getElementById("shiftList");

// Daten laden
async function loadShifts() {
  shiftList.innerHTML = "";
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    data.forEach(shift => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${shift.name}</td>
        <td>${shift.date}</td>
        <td>${shift.shift}</td>
      `;
      shiftList.appendChild(row);
    });
  } catch (err) {
    console.error("Fehler beim Laden:", err);
  }
}

// Schicht speichern
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const newShift = {
    name: document.getElementById("name").value,
    date: document.getElementById("date").value,
    shift: document.getElementById("shift").value
  };

  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newShift)
    });

    form.reset();
    loadShifts();
  } catch (err) {
    console.error("Fehler beim Speichern:", err);
  }
});

// Seite starten
loadShifts();
