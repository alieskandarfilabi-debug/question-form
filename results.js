const id = new URLSearchParams(location.search).get("id");
const qs = JSON.parse(localStorage.getItem(`form_${id}`)) || [];
const ans = JSON.parse(localStorage.getItem(`ans_${id}`)) || [];

const res = document.getElementById("res");

qs.forEach((q, i) => {
  res.innerHTML += `<h3>سؤال ${i + 1}: ${q.text}</h3>`;

  if (q.textEnabled)
    ans.filter(a => a.qid === q.id && a.text)
       .forEach(a => res.innerHTML += `<div>${a.text}</div>`);

  
  if (q.optionsEnabled)
    q.options.forEach(o => {
      const c = ans.filter(a => a.qid === q.id && a.option === o).length;
      res.innerHTML +=`<div>? ${0}: ${c}</div>;
    });

  res.innerHTML += `<hr>`;
});  
