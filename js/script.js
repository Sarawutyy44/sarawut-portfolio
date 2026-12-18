
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let subject = document.getElementById("subject").value.trim();
        let message = document.getElementById("message").value.trim();

        // ตรวจสอบว่ากรอกข้อมูลครบหรือไม่
        if (name === "" || email === "" || subject === "" || message === "") {
            alert("กรุณากรอกข้อมูลให้ครบถ้วน");
            return;
        }

        // ตรวจสอบรูปแบบอีเมล
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("กรุณากรอกอีเมลให้ถูกต้อง");
            return;
        }

        // แสดงข้อความเมื่อกรอกข้อมูลครบ
        alert("ส่งข้อความเสร็จสิ้น");

        // ล้างข้อมูลในฟอร์ม
        contactForm.reset();

    });
}
