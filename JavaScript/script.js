const sideBar = document.getElementById('sidbar')

const Bar = document.getElementById('Bar')
const Sid = document.getElementById('Sid')

Bar.addEventListener('click',() => {
    sideBar.style.display='block';
})

Sid.addEventListener('click',() => {
    sideBar.style.display='none';
})