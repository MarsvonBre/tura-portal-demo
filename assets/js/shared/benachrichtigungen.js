function togglePop(k,el){var ids=['notif','user'];ids.forEach(function(x){if(x!==k){var o=document.getElementById('pop-'+x);if(o)o.hidden=true;}});
var p=document.getElementById('pop-'+k);var open=p.hidden;p.hidden=!open;
if(open){var r=el.getBoundingClientRect();p.style.top=(r.bottom+8)+'px';}return false;}
function readAll(){document.querySelectorAll('.pop-badge').forEach(function(b){b.remove()});document.querySelectorAll('.pop-item.unread').forEach(function(i){i.classList.remove('unread')});}
document.addEventListener('click',function(e){if(e.target.closest('.pop-panel,[aria-haspopup]'))return;document.querySelectorAll('.pop-panel').forEach(function(p){p.hidden=true});});
document.addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('.pop-panel').forEach(function(p){p.hidden=true});});
