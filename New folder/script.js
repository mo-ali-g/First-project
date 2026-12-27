let my_last = ["بات مان", "نيمو", "نروتو", "سبنج بوب", "الأسد الملك", "قصة لعبة", "فرزن", "كونغ فو باندا", "سبيدر مان"];
let btn = document.getElementById("btn");

if (btn) {
    btn.onclick = function () {
        location.href = "./log_in.HTML";
    };
}

alert("3C Movies and TV Shows website is coming soon!");

let q = document.getElementById("q");

if (q) {
    q.onclick = function () {
        let inp = document.querySelector("#eee").value;
        if (my_last.includes(inp)) {
            alert(`موجود: ${inp}`);
        } else {
            alert(`مش موجود ${inp}`);
        }
    };
}
