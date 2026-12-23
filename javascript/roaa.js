document.querySelector('#ht').style.display = "none";
document.querySelector('#button').onclick = function () {
    document.querySelector('#ht').style.display = "block";
    let phone = document.querySelector('input[name="phone"]').value;
    let address = document.querySelector('input[name="address"]').value;
    if (phone === "" || address=="") {
    console.log("");    
    } else {
    let cc = confirm(`الرقم: ${phone}\nالعنوان: ${address}`);
    if (cc === false) {
        document.querySelector('#ht').textContent = "تم الغاء الأمر ";
        document.querySelector('#ht').style.color = "red";

        document.querySelector('#ht').style.display = "block"; 

    }

    }
    console.log("تم الضغط علي الزر");
    console.log(`${phone}:رقم التليفون:`);

    console.log(`${ address}:العنوان`);
    
};
