let d=[];
let qwe = document.querySelector('#qwe');
let v = document.querySelector('#wqqq');
let sas = document.querySelector('#sasa');
let q = document.querySelector('#qqqqqq');
q.style.display='none';
document.querySelector('#w').onclick = function () {
    let url = document.querySelector('#url').value;
    let name = document.querySelector('#name').value;
    //d.push(`url=${url}   name=${name}`);
    console.log("url: "+url);
    console.log("name : " + name);
    q.textContent = name;
    q.style.display='block';
    q.onclick = function (e) {
    e.preventDefault();
    location.href = url;
};
};



sas.addEventListener('click', function () {
    v.style.display = 'block';
    qwe.textContent = "جاري العمل علي الميزة دي";

});

const m = [
"https://lh5.googleusercontent.com/proxy/c9a5nYLUI6ujT0s_LuJCttfoVLaH8Ia-0N-tGsUKeT9g8gUEvMpNJxkOGBN3UnknP8By18DkHpH7rEDCli6_441WLrhkC7YLJMjoeFlBTks_MRhYEK6ebz_ytjh_Ty_4GBPdAQvkWmY2=w3840-h2160-p-k-no-nd-mv"
,
"https://lh6.googleusercontent.com/proxy/aK5oX7WOwF0aH0SyfwS_r1s3RGjOFcg7u0_K69y4fbgsgNXyleDRNCBXNMemrKUy8zC6nmVXLgF4gPu8fzGwLVQ3IxixKo8I6dofnsKtuMUW1SbCdubAqKY7mpB_bFtOIjbb9aEX9958qPlYFHU8YA=w3840-h2160-p-k-no-nd-mv"
,
"https://lh3.googleusercontent.com/proxy/N8fSud3kdhKH2T6rcLaoG0V8dGxJBUaTY5-XnsBBymO2iFMisxgKFz0dyZsPooK4-2NuztMVTUhq9AaS88HkBfXaZRr0hl98ZH4jicaTWMiIYDuQV4jb3LdBAGHO8hjyRLW9jvgmzMvDs47EMfUf1NnTwnc=w3840-h2160-p-k-no-nd-mv"
,
"https://lh6.googleusercontent.com/proxy/wWl_D07iX5l4ZDo9T24GRa0G9ifaP5fRf80jwIrH8rDvQiZ3gbcJKQZlVcT6PZrzurWKgXbfba8ENwRMVJnldOt6ua2kqgB49jubP4MVzj6Y4hksZg0fCIf6dhQBYsh_g4cqNXFybzd7GuryiMTt4K-Z0KgIxg=w3840-h2160-p-k-no-nd-mv"
,
"https://picsum.photos/id/10/1920/1080"
,
"https://picsum.photos/id/15/1920/1080"
,
"https://picsum.photos/id/16/1920/1080"
,
"https://picsum.photos/id/29/1920/1080"
,
"https://picsum.photos/id/43/1920/1080"
,
"https://picsum.photos/id/54/1920/1080"
,
"https://picsum.photos/id/77/1920/1080"
];

document.querySelector('#s').addEventListener('click', function () {
    document.body.style.backgroundImage = `url("${m[0]}")`;

    document.querySelector('#s').addEventListener('click', function () {
        document.body.style.backgroundImage = `url("${m[1]}")`;

        document.querySelector('#s').addEventListener('click', function () {
            document.body.style.backgroundImage = `url("${m[2]}")`;

            document.querySelector('#s').addEventListener('click', function () {
                document.body.style.backgroundImage = `url("${m[3]}")`;

                document.querySelector('#s').addEventListener('click', function () {
                    document.body.style.backgroundImage = `url("${m[4]}")`;

                    document.querySelector('#s').addEventListener('click', function () {
                        document.body.style.backgroundImage = `url("${m[5]}")`;

                        document.querySelector('#s').addEventListener('click', function () {
                            document.body.style.backgroundImage = `url("${m[6]}")`;

                            document.querySelector('#s').addEventListener('click', function () {
                                document.body.style.backgroundImage = `url("${m[7]}")`;

                                document.querySelector('#s').addEventListener('click', function () {
                                    document.body.style.backgroundImage = `url("${m[8]}")`;

                                    document.querySelector('#s').addEventListener('click', function () {
                                        document.body.style.backgroundImage = `url("${m[9]}")`;

                                        document.querySelector('#s').addEventListener('click', function () {
                                            document.body.style.backgroundImage = `url("${m[10]}")`;
                                        });
                                    });
                                });
                            });
                        });
                    });
                });
            });
        });
    });
});
