let wqee=document.getElementById("wqee");
let qew=document.getElementById("qew");
let theme_toggle = document.getElementById("theme-toggle");
let goals = [
  { icon: "</>",
     color: "#2f7bff",
      title: "أبقى مبرمج محترف",
       desc: "أطوّر مهاراتي وأبني خبرة قوية في البرمجة.",
        percent: 35 
    },
  { 
    icon: "🚀",
     color: "#10b981",
      title: "أبني مشاريع حقيقية", 
      desc: "أنشئ مشاريع عملية ومفيدة وتساعد الناس.",
       percent: 20 
    },
  { icon: "🧠", 
    color: "#a855f7", 
    title: "أتعلم الذكاء الاصطناعي",
     desc: "أستكشف أدوات الذكاء الاصطناعي وأطبقها.", 
     percent: 10 },
  { icon: "🌍", color: "#f59e0b", title: "أعمل موقع مشهور", desc: "أعمل موقع ناس كتير تستخدمه.", percent: 70 }
];

document.getElementById("goals-container").innerHTML = `
  <div class="cardq"><div class="icon" style="background:${goals[0].color}">${goals[0].icon}</div><h3>${goals[0].title}</h3><p>${goals[0].desc}</p><b>${goals[0].percent}%</b><div class="bar"><div class="fill" style="width:${goals[0].percent}%; background:${goals[0].color}"></div></div></div>
  <div class="cardq"><div class="icon" style="background:${goals[1].color}">${goals[1].icon}</div><h3>${goals[1].title}</h3><p>${goals[1].desc}</p><b>${goals[1].percent}%</b><div class="bar"><div class="fill" style="width:${goals[1].percent}%; background:${goals[1].color}"></div></div></div>
  <div class="cardq"><div class="icon" style="background:${goals[2].color}">${goals[2].icon}</div><h3>${goals[2].title}</h3><p>${goals[2].desc}</p><b>${goals[2].percent}%</b><div class="bar"><div class="fill" style="width:${goals[2].percent}%; background:${goals[2].color}"></div></div></div>
  <div class="cardq"><div class="icon" style="background:${goals[3].color}">${goals[3].icon}</div><h3>${goals[3].title}</h3><p>${goals[3].desc}</p><b>${goals[3].percent}%</b><div class="bar"><div class="fill" style="width:${goals[3].percent}%; background:${goals[3].color}"></div></div></div>
`;
theme_toggle.onclick = function () {
  document.body.style.background="#ffffffff"
    qe.style.color="#000000ff"

}

wqee.onclick = function () {
  document.body.style.background="#020A1F"
    qe.style.color="#fff"

}
