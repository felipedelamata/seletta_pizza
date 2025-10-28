
function toggleFAQ(q){const a=q.querySelector('.a');a.style.display=a.style.display==='block'?'none':'block';}
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('.faq .q').forEach(q=>q.addEventListener('click',()=>toggleFAQ(q)));
  const target = document.getElementById('next-date'); if(target){
    const now=new Date(); const d1=new Date(now.getFullYear(), now.getMonth(), 8);
    const d2=new Date(now.getFullYear(), now.getMonth(), 22);
    const fmt = (d)=>d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});
    const upcoming = (now<=d1)?fmt(d1):(now<=d2)?fmt(d2):fmt(new Date(now.getFullYear(),now.getMonth()+1,8));
    target.textContent = upcoming;
    const mirror = document.getElementById('next-date-banner'); if(mirror) mirror.textContent = upcoming;
  }
});
