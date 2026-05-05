const button = document.getElementById('call-form-button')
const form = document.querySelector('form')
const skinForm = document.querySelector('.skin-form')


function formButton() {
    form.style.left = "50%";
    form.style.transform = "translateX(-50%)";
    skinForm.style.visibility = "visible"
}

function hideForm() {
    form.style.left = "-360px";
    form.style.transform = "translate(0)";
    skinForm.style.visibility = "hidden"
}


button.addEventListener('click', formButton)
skinForm.addEventListener('click', hideForm)