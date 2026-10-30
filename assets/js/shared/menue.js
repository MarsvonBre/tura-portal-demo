function tbMenu(b){var m=b.closest('.tb-head').querySelector('.tb-mob');m.hidden=!m.hidden;b.setAttribute('aria-expanded',String(!m.hidden));
b.querySelector('.material-symbols-outlined').textContent=m.hidden?'menu':'close';}
