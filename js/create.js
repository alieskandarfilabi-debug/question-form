console.log("create.js loaded ✅");

function addQuestion() {
  const container = document.getElementById("questions");

  const qDiv = document.createElement("div");
  qDiv.className = "question";

  qDiv.innerHTML = `
    <input type="text" placeholder="متن سوال">

    <label>
      <input type="checkbox" checked>
      پاسخ متنی
    </label>

    <label>
      <input type="checkbox">
      چند گزینه‌ای
    </label>

    <hr>
  `;

  container.appendChild(qDiv);
}
