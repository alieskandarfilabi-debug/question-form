let questions = [];

function addQuestion() {
  questions.push({
    id: Date.now() + Math.random(),
    text: "",
    textEnabled: false,
    optionsEnabled: false,
    options: []
  });
  render();
}

function render() {
  const box = document.getElementById("questions");
  box.innerHTML = "";

  questions.forEach((q, i) => {
    box.innerHTML += `
    <div class="question">
      <b>سؤال ${i + 1}</b>
      <textarea onchange="q.text=this.value"></textarea>

      <label>
        <input type="checkbox" onchange="q.textEnabled=this.checked">
        پاسخ متنی
      </label><br>

      <label>
        <input type="checkbox" onchange="q.optionsEnabled=this.checked">
        چندگزینه‌ای
      </label>

      <div id="opt-${q.id}"></div>
      <button onclick="addOption(${q.id})">➕ گزینه</button>
    </div>`;
  });
}

function addOption(id) {
  const q = questions.find(q => q.id === id);
  q.options.push("");
  document.getElementById(`opt-${id}`).innerHTML =
    q.options.map((_, i) =>
      `<input placeholder="گزینه" onchange="q.options[${i}]=this.value">`
    ).join("");
}

function saveForm() {
  const formId = Date.now().toString();
  localStorage.setItem(`form_${formId}`, JSON.stringify(questions));

  document.getElementById("links").innerHTML = `
  لینک پاسخ:
  <a href="fill.html?id=${formId}" target="_blank">fill.html?id=${formId}</a><br>
  لینک نتایج:
  <a href="results.html?id=${formId}" target="_blank">results.html?id=${formId}</a>
  `;
}
