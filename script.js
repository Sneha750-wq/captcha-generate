let text = document.getElementById("captcha")
let n = "1234567890";
let c = "abcdefghijklmnopqrstuvwxyz";
let s = "@#$&!";
let b = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let total = n + c + s + b;
let captchaText = "";

for (i = 0; i <= 4; i++) {
    captchaText += total.charAt(Math.floor(Math.random() * total.length));
}
captcha.innerText = captchaText;

let input = document.getElementById("text2");
let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2")
let message = document.getElementById("message")

function check() {
    if (input.value === captchaText) {
        message.innerText = "Captcha matched"
        message.style.color = "green";
        input.value = "";
    }


    else {
        message.innerText = "Captcha was not matched"
        message.style.color = "red";
        input.value = "";

    }
}

function refresh(){
            captchaText="";

    for (i = 0; i <= 4; i++) {
        captchaText += total.charAt(Math.floor(Math.random() * total.length));
    }
    captcha.innerText = captchaText;
    input.value = "";
    message.innerText="";

}