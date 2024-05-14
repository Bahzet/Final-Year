const extra=document.querySelector('.extra')
const student=document.querySelector('.student')
const faculty=document.querySelector('.faculty')
const check=document.querySelector('.check')
const next=document.querySelector('.next')
const fst_progress=document.querySelector('.one')
const scnd_progress=document.querySelector('.two')
const second=document.querySelector('.second_extra')
const sign_up=document.querySelector('.Sign_up')
const category=document.querySelector('.second')


category.classList.remove('hidden')

student.addEventListener('click', (e) => {
    e.preventDefault()

    extra.classList.remove('hidden')
    check.classList.remove('hidden')

    student.style.border= '0.2rem solid #ff6915'
    // student.style.borderRadius= ''

    console.log('')
})

next.addEventListener('click', (e) =>{
    e.preventDefault()

    const toggle=document.querySelector('.toggle')
    toggle.textContent='2 of 2'


    extra.classList.add('hidden')

    category.classList.add('hidden')


    second.classList.remove('hidden')


    sign_up.classList.remove('hidden')
    
    next.classList.add('hidden')

    fst_progress.style.backgroundColor= '#f2f2f2'
    scnd_progress.style.backgroundColor= '#ff6915'


})


sign_up.addEventListener('click', (e) => {
    const shade=document.querySelector('.shade')
    const otp=document.querySelector('.otp')

    shade.classList.remove('hidden')

    otp.style.visibility='visible'


})


