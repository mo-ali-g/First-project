document.writeln(`<link rel="stylesheet" href="../css/projacj.css">`)
let m = prompt("عايز لغة إيه؟ (python / html / css)");
//                       || انا فاهم معني                    
//                               or ||معني ال 
//  ${m}        المعني ان يدخل متغير في الجملة 

            if ( m === 'python'|| m === 'py' ) {
                document.writeln("<h1>لغة Python حلوة جدًا!</h1>");
                document.writeln(`
                    <div class="info-box">
                        <h3>ما هي Python (بايثون)؟</h3>
                        <p>هي لغة برمجة عالية المستوى، مشهورة بسهولة قراءتها وكتابتها لقربها من اللغة الإنجليزية.</p>
                        <ul>
                            <li><strong>الذكاء الاصطناعي:</strong> اللغة الأولى في تعلم الآلة وتحليل البيانات.</li>
                            <li><strong>تطوير الويب:</strong> تُستخدم في برمجة الخوادم (Back-end) عبر أطر عمل مثل Django و Flask.</li>
                            <li><strong>الأتمتة:</strong> كتابة سكريبتات لأتمتة المهام اليومية المتكررة بسهولة.</li>
                        </ul>
                    </div>
                `);
            } 
            else if (m === 'html') {
                document.writeln("<h1>لغة HTML حلوة!</h1>");
                document.writeln(`
                    <div class="info-box">
                        <h3>ما هي HTML؟</h3>
                        <p>هي لغة الترميز الأساسية لبناء هيكل ومحتوى أي صفحة ويب (بمثابة الهيكل العظمي للموقع).</p>
                        <ul>
                            <li><strong>تنظيم المحتوى:</strong> تحديد العناوين، الفقرات، القوائم، والجداول.</li>
                            <li><strong>الوسائط والروابط:</strong> إضافة الصور، الفيديوهات، والروابط التشعبية بين الصفحات.</li>
                            <li><strong>النماذج (Forms):</strong> إنشاء حقول إدخال البيانات وتسجيل الدخول.</li>
                        </ul>
                    </div>
                `);
            
            }

            else if (m === 'css') {
                document.writeln("<h1>لغة CSS حلوة!</h1>");
                document.writeln(`
                    <div class="info-box">
                        <h3>ما هي CSS؟</h3>
                        <p>هي اللغة المسؤولة عن تنسيق وتجميل صفحات الويب وتحديد مظهرها المرئي.</p>
                        <ul>
                            <li><strong>الألوان والخطوط:</strong> التحكم الكامل في ألوان النصوص والخلفيات وأحجام الخطوط.</li>
                            <li><strong>التخطيط (Layout):</strong> ترتيب العناصر وتوزيعها بدقة باستخدام Flexbox و Grid.</li>
                            <li><strong>التصميم المتجاوب:</strong> جعل الموقع يعمل بشكل مثالي على الهواتف والشاشات الكبيرة.</li>
                        </ul>
                    </div>
                    `);
            } 
            else  {
                document.writeln(`<h1>لغة ${m} حلوة برضو!</h1>`);

            
        }
let mm =    confirm("هل انت عملت مشروع ")
if (mm === true){
    alert(" مبروك!")
}
else if (mm === false){
    alert("حسنن ")

}
