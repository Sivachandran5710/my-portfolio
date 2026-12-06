(function(){
  var root=document.documentElement;
  // Mobile menu
  var links=document.getElementById('links');
  document.getElementById('menu').addEventListener('click',function(){links.classList.toggle('open')});
  links.addEventListener('click',function(e){if(e.target.tagName==='A')links.classList.remove('open')});
  // Typed roles
  var roles=['Python & AI Automation','Agentic AI & LangGraph','RAG & Document Intelligence','Web Scraping & Data Pipelines'];
  var el=document.getElementById('typed'),r=0,c=0,del=false;
  function tick(){
    var w=roles[r];
    el.textContent=w.slice(0,c);
    if(!del&&c===w.length){del=true;return setTimeout(tick,1500)}
    if(del&&c===0){del=false;r=(r+1)%roles.length}
    c+=del?-1:1;
    setTimeout(tick,del?35:70);
  }
  tick();
  // Reveal on scroll + count-up
  function count(n){
    var end=parseFloat(n.dataset.count),dec=+n.dataset.dec||0,t0=null;
    function step(t){t0=t0||t;var p=Math.min((t-t0)/1100,1);n.textContent=(end*p).toFixed(dec);if(p<1)requestAnimationFrame(step)}
    requestAnimationFrame(step);
  }
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(x){io.observe(x)});
  var io2=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){count(e.target);io2.unobserve(e.target)}});
  },{threshold:.6});
  document.querySelectorAll('[data-count]').forEach(function(x){io2.observe(x)});
  // Active nav link
  var secs=document.querySelectorAll('main section[id]'),as=document.querySelectorAll('.links a');
  var io3=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){as.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)})}});
  },{rootMargin:'-45% 0px -50% 0px'});
  secs.forEach(function(s){io3.observe(s)});
  document.getElementById('yr').textContent=new Date().getFullYear();
})();
