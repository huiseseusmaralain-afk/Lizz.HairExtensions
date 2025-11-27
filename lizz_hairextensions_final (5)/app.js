// app.js - interacciones mínimas
document.addEventListener('DOMContentLoaded', function(){
  // Añadir al carrito (contador con animación)
  document.querySelectorAll('.add').forEach(btn=>btn.addEventListener('click',function(e){
    const badge = document.querySelector('.cart-badge');
    const count = Number(badge.textContent||0)+1;
    badge.textContent = count;
    
    // animación de badge
    badge.style.transform = 'scale(1.2)';
    setTimeout(()=>badge.style.transform = 'scale(1)', 200);
    
    btn.textContent = '✓ Agregado';
    btn.style.opacity = '0.85';
    setTimeout(()=>{btn.textContent='Pedir';btn.style.opacity='1'},1500);
  }));

  // Lightbox / galería
  const imageNodes = Array.from(document.querySelectorAll('.gallery img, .product img'));
  const imgs = imageNodes.map(img=> ({src: img.getAttribute('src'), alt: img.getAttribute('alt') || ''}));

  // Fallback: si una imagen falla, intentar la versión .webp equivalente o usar placeholder SVG
  const placeholderSVG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">'
    + '<rect width="100%" height="100%" fill="#222"/>'
    + '<text x="50%" y="50%" fill="#cfae66" font-family="Arial,Helvetica,sans-serif" font-size="36" text-anchor="middle" dy="12">Imagen no disponible</text>'
    + '</svg>'
  );

  function testAndSwap(imgEl, candidateUrl, success){
    const tmp = new Image();
    tmp.onload = function(){ success(candidateUrl); };
    tmp.onerror = function(){};
    tmp.src = candidateUrl;
  }

  imageNodes.forEach((imgEl, idx)=>{
    imgEl.addEventListener('error', function handleError(){
      // evitar bucles si placeholder también falla
      if(imgEl.dataset._fallbackTried) return;
      imgEl.dataset._fallbackTried = '1';

      const src = imgEl.getAttribute('src') || '';
      const base = src.replace(/\.(jpg|jpeg|png|webp)$/i, '');
      const tryWebp = base + '.webp';

      testAndSwap(imgEl, tryWebp, function(url){
        imgEl.src = url;
        imgs[idx].src = url;
      });

      // si no se carga en unos ms, establecer placeholder (no bloqueante)
      setTimeout(()=>{
        if(!imgEl.complete || imgEl.naturalWidth === 0){
          imgEl.src = placeholderSVG;
          imgs[idx].src = placeholderSVG;
        }
      }, 600);
    });
  });

  // asignar eventos de apertura
  imageNodes.forEach((img, i)=> img.addEventListener('click', (e)=>{
    e.preventDefault();
    openLightbox(i);
  }));

  const cover = document.getElementById('cover-img');
  if(cover){
    cover.addEventListener('click', (e)=>{ e.preventDefault(); openLightbox(0); });
  }

  const lb = document.getElementById('lightbox');
  if(!lb) return;
  const lbImage = lb.querySelector('.lb-image');
  const lbClose = lb.querySelector('.lb-close');
  const lbPrev = lb.querySelector('.lb-prev');
  const lbNext = lb.querySelector('.lb-next');
  const lbCounter = lb.querySelector('.lb-counter');
  lbImage.style.transition = 'opacity 0.2s ease-in-out';

  function openLightbox(index){
    if(!imgs || imgs.length===0) return;
    current = Math.max(0, Math.min(index, imgs.length-1));
    
    // fade out imagen previa
    if(lb.style.display === 'flex'){
      lbImage.style.opacity = '0';
      setTimeout(()=>{
        lbImage.src = imgs[current].src;
        lbImage.alt = imgs[current].alt || '';
        lbImage.style.opacity = '1';
      }, 150);
    } else {
      lbImage.src = imgs[current].src;
      lbImage.alt = imgs[current].alt || '';
    }
    
    lbCounter.textContent = (current+1) + ' / ' + imgs.length;
    lb.style.display = 'flex';
    lb.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox(){
    lbImage.style.opacity = '0';
    setTimeout(()=>{
      lb.style.display = 'none';
      lb.setAttribute('aria-hidden','true');
      document.body.style.overflow = '';
      lbImage.style.opacity = '1';
    }, 150);
  }

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', ()=>{ current = (current-1+imgs.length)%imgs.length; openLightbox(current); });
  lbNext.addEventListener('click', ()=>{ current = (current+1)%imgs.length; openLightbox(current); });
  lb.addEventListener('click', (e)=>{ if(e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', (e)=>{
    if(lb.style.display === 'flex'){
      if(e.key === 'Escape') closeLightbox();
      if(e.key === 'ArrowLeft') lbPrev.click();
      if(e.key === 'ArrowRight') lbNext.click();
    }
  });

});