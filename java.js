document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('itemForm');
    const input = document.getElementById('itemInput');
    const list = document.getElementById('itemList');
    const clock = document.getElementById('clock');
    const themeToggle = document.getElementById('themeToggle');

    function addItem(text){
        const li = document.createElement('li');
        li.textContent = text;
        const rem = document.createElement('button');
        rem.textContent = 'Eliminar';
        rem.addEventListener('click', ()=> li.remove());
        li.appendChild(rem);
        list.prepend(li);
    }

    form.addEventListener('submit', (e)=>{
        e.preventDefault();
        const v = input.value.trim();
        if(!v) return;
        addItem(v);
        input.value = '';
        input.focus();
    });

    function updateClock(){
        const now = new Date();
        const hh = String(now.getHours()).padStart(2,'0');
        const mm = String(now.getMinutes()).padStart(2,'0');
        const ss = String(now.getSeconds()).padStart(2,'0');
        clock.textContent = `${hh}:${mm}:${ss}`;
    }
    updateClock();
    setInterval(updateClock,1000);

    function setTheme(dark){
        if(dark) document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
        localStorage.setItem('dark', dark ? '1' : '0');
        themeToggle.textContent = dark ? 'Modo claro' : 'Modo oscuro';
    }

    themeToggle.addEventListener('click', ()=> setTheme(!document.documentElement.classList.contains('dark')));
    const stored = localStorage.getItem('dark');
    setTheme(stored === '1');
});
