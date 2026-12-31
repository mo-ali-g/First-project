let my_last = ["بات مان", "نيمو", "لانا لونج بير", "لانا لونج بيرد", "سبنج بوب", "الأسد الملك", "قصة لعبة", "فرزن", "كونغ فو باندا", "سبيدر مان"];

//alert("3C Movies and TV Shows website is coming soon!");

let q = document.getElementById("q");

q.onclick = function () {
    let inp = document.querySelector("#eee").value;
    if (my_last.includes(inp)) {
        alert(`موجود: ${inp}`);
    } else {
        alert(`مش موجود ${inp}`);
    }
};

