const id = new URLSearchParams(location.search).get("id");
const questions = JSON.parse(localStorage.getItem(`form_${id}`)) || [];
let answers = [];

const form = document.getElementById("form");

questions.forEach(q => {
  form.innerHTML += `<div class="question"><b>${q.text}</b><br>`;

  if (q.textEnabled)
    form.innerHTML += `<textarea id="t-${q.id}"></textarea>`;

  if (q.optionsEnabled)
    q.options.forEach(o =>
      form.innerHTML += `
      <label>
        <input type="radio" name="o-${q.id}" value="${o}">${o}
      </label><br>`
    );

  form.innerHTML += `</div><hr>`;
});

function submitAnswers() {
  questions.forEach(q => {
    answers.push({
      qid: q.id,
      text: document.getElementById(`t-${q.id}`)?.value || "",
      option: document.querySelector(`input[name="o-${q.id}"]:checked`)?.value || ""
    });
  });

  const old = JSON.parse(localStorage.getItem(`ans_${id}`) || "[]");
  localStorage.setItem(`ans_${id}`, JSON.stringify(old.concat(answers)));

  alert("✅ پاسخ ثبت شد");
}
