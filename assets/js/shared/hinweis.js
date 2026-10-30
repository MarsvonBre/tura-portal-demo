function toast(t){var e=document.getElementById('fp-toast');e.textContent=t;e.classList.remove('hidden');clearTimeout(window.__tt);window.__tt=setTimeout(function(){e.classList.add('hidden')},2600);}
