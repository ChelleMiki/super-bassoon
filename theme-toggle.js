// Theme toggle: injects button into header and persists choice via localStorage
(function(){
  var STORAGE_KEY = 'olc-dark';
  
  // Apply stored preference on load
  function applyStored(){
    try{
      var val = localStorage.getItem(STORAGE_KEY);
      if(val === 'on') document.documentElement.classList.add('dark-mode');
      else document.documentElement.classList.remove('dark-mode');
    }catch(e){ /* ignore */ }
  }
  
  // Toggle dark mode and update button state
  function toggle(btn){
    var now = document.documentElement.classList.toggle('dark-mode');
    try{ localStorage.setItem(STORAGE_KEY, now ? 'on' : 'off'); }catch(e){}
    if(btn) btn.setAttribute('aria-pressed', now ? 'true' : 'false');
    btn && (btn.textContent = now ? '☀️' : '🌙');
  }
  
  // Create and insert the toggle button into the header
  function makeButton(){
    var header = document.querySelector('header');
    if(!header) return;
    if(document.getElementById('themeToggle')) return;
    var btn = document.createElement('button');
    btn.id = 'themeToggle';
    btn.className = 'theme-toggle';
    btn.type = 'button';
    btn.setAttribute('aria-label','Toggle dark mode');
    btn.addEventListener('click', function(){ toggle(btn); });
    
    // Apply stored preference (defaults to light mode if not set)
    applyStored();
    
    // Ensure light mode initially unless explicitly stored as 'on'
    var storedVal = null;
    try{ storedVal = localStorage.getItem(STORAGE_KEY); }catch(e){}
    if(storedVal === null) {
      document.documentElement.classList.remove('dark-mode');
    }
    
    // Set initial button state
    btn.setAttribute('aria-pressed', document.documentElement.classList.contains('dark-mode') ? 'true' : 'false');
    btn.textContent = document.documentElement.classList.contains('dark-mode') ? '☀️' : '🌙';
    var cta = header.querySelector('.cta-button');
    if(cta) header.insertBefore(btn, cta);
    else header.appendChild(btn);
  }
  
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', makeButton); else makeButton();
})();
