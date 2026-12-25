// @ts-nocheck
// Client interaction layer ported from the original single-file build:
// capped scroll, search overlay, quick-view modal, bag + packing animation,
// showcase film, marquee, categories/grid/offers/shade/FAQ rendering,
// reveal/parallax, chapter rail, cursor. Hero choreography is React (components/Hero.tsx).
import { PRODUCTS, GRID_IDS, GRID_TAGS, CATS, OFFERS, TONES, FAQS } from "./data";

export function initEffects() {
  if ((window as any).__effectsInit) return;
  (window as any).__effectsInit = true;


var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var $ = function(s,c){return (c||document).querySelector(s)};
var $$ = function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var money = function(n){return "$"+n.toFixed(2)};
/* single rAF loop drives every scrubbed/ambient animation */
var TICKERS=[];
function addTicker(fn){ TICKERS.push(fn); }
(function masterLoop(t){
  for(var i=0;i<TICKERS.length;i++) TICKERS[i](t||0);
  requestAnimationFrame(masterLoop);
})(0);

/* ============ product photography (real product photos in assets/) ============ */
function photo(p,extra){
  return '<img loading="lazy" decoding="async" src="'+p.img+'" alt="'+p.brand+' '+p.name+'"'+(extra?' style="'+extra+'"':'')+'>';
}

/* ============ data ============ */
/* PRODUCTS imported from lib/data */
/* GRID_IDS imported from lib/data */
/* GRID_TAGS imported from lib/data */

/* ============ toast ============ */
var toastTimer;
function toast(msg){
  var t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(function(){t.classList.remove("show")}, 2800);
}
$$("[data-toast]").forEach(function(el){ el.addEventListener("click", function(){ toast(el.getAttribute("data-toast")); }); });

/* ============ preloader + hero title split ============ */
(function(){
  var title = $("#heroTitle");
  var words = ["Beauty","without"];
  if(title) title.innerHTML = words.map(function(w,i){
    return '<span class="w"><span style="transition-delay:'+(0.15+i*0.14)+'s">'+w+'</span></span>';
  }).join(" ") + '<br><span class="w"><span style="transition-delay:.45s"><em>compromise</em></span></span>';
  var pct = 0, fill = $("#loadFill"), label = $("#loadPct"), loader = $("#loader");
  var dur = reduced ? 60 : 620, start = null;
  function step(ts){
    if(!start) start = ts;
    var p = Math.min(1,(ts-start)/dur);
    pct = Math.round((1-Math.pow(1-p,3))*100);
    fill.style.width = pct+"%"; label.textContent = pct+"%";
    if(p<1) requestAnimationFrame(step);
    else setTimeout(function(){ loader.classList.add("done"); document.body.classList.add("loaded"); setTimeout(function(){loader.style.display="none"},750); }, 80);
  }
  requestAnimationFrame(step);
})();

/* ============ pearls & bubbles ============ */
(function(){
  var host = $("#pearls"), html = "";
  if(!host) return;
  var pearls = [[30,66,15],[52,84,11],[70,58,13],[88,80,10],[60,18,11],[94,34,12]];
  pearls.forEach(function(p,i){
    html += '<span class="pearl" data-depth="'+(10+i*3)+'" style="left:'+p[0]+'%;bottom:'+p[1]+'%;width:'+p[2]+'px;height:'+p[2]+'px;--d:'+(6+i)+'s"></span>';
  });
  for(var i=0;i<4;i++){
    var s = 8+Math.random()*14;
    html += '<span class="bubble" style="left:'+(8+Math.random()*86)+'%;bottom:'+(6+Math.random()*30)+'%;width:'+s+'px;height:'+s+'px;--d:'+(9+Math.random()*7)+'s;animation-delay:-'+(Math.random()*9)+'s"></span>';
  }
  host.innerHTML = html;
})();


/* ============ hero products: tooltip + silhouette hit-testing ============
   No dots/rings: the product image's own alpha shape is the hover/click
   target, so transparent corners never steal the mark from a neighbour. */
var stageEl = $("#stage"), hoverHot = null;
$$(".hot").forEach(function(hot){
  var p = PRODUCTS[hot.getAttribute("data-hot")];
  var tip = $(".tip",hot);
  tip.innerHTML =
    '<span class="tb">'+p.brand+'</span>'+
    '<span class="tn" style="display:block">'+p.name+'</span>'+
    '<span class="ts">'+p.shade+'</span><br>'+
    '<span class="stars">★★★★★<b>'+p.rating+'</b></span> <span class="ts">('+p.reviews+')</span>'+
    '<span class="tp"><b>'+money(p.price)+'</b>'+(p.was?'<s>'+money(p.was)+'</s>':'')+'</span>'+
    '<span class="t-slot"></span>'+
    '<span class="th">Tap to explore</span>';
  hot._pin = function(){
    $$(".hot").forEach(function(h){
      h.classList.remove("sel");
      var slot=$(".t-slot",h); if(slot) slot.innerHTML="";
    });
    hot.classList.add("sel"); placeTip(hot);
    var slot=$(".t-slot",tip);
    slot.innerHTML='<span class="t-actions"><button type="button" class="t-add">Add to Bag</button>'+
      '<button type="button" class="t-open">Quick view</button></span>';
    $(".t-add",slot).addEventListener("click", function(e){
      e.stopPropagation();
      addToBag(p.id, 1, hot, null, $(".ph img",hot));
    });
    $(".t-open",slot).addEventListener("click", function(e){
      e.stopPropagation();
      hot._unpin();
      openModal(p.id, hot);
    });
  };
  hot._unpin = function(){
    hot.classList.remove("sel");
    var slot=$(".t-slot",tip); if(slot) slot.innerHTML="";
  };
  hot._open = function(){ openModal(p.id, hot); };
  hot.addEventListener("keydown", function(e){
    if(e.key==="Enter" || e.key===" "){
      e.preventDefault();
      dismissHint();
      if(hot.classList.contains("sel")){ hot._unpin(); hot._open(); }
      else hot._pin();
    }
  });
});
function placeTip(hot){
  var tip=$(".tip",hot); if(!tip) return;
  tip.classList.remove("flip"); tip.style.setProperty("--tip-x","0px");
  var r=hot.getBoundingClientRect();
  if(r.top<320) tip.classList.add("flip");
  requestAnimationFrame(function(){
    var tr=tip.getBoundingClientRect(), dx=0;
    if(tr.left<12) dx=12-tr.left;
    if(tr.right>window.innerWidth-12) dx=window.innerWidth-12-tr.right;
    tip.style.setProperty("--tip-x",dx+"px");
  });
}
var hintEl = $("#heroHint");
function dismissHint(){ if(hintEl) hintEl.classList.add("gone"); }
function buildMask(img){
  try{
    var w=112, h=Math.max(1,Math.round(112*img.naturalHeight/img.naturalWidth));
    var c=document.createElement("canvas"); c.width=w; c.height=h;
    var ctx=c.getContext("2d",{willReadFrequently:true});
    ctx.drawImage(img,0,0,w,h);
    img._mask={w:w,h:h,data:ctx.getImageData(0,0,w,h).data};
  }catch(e){ /* box fallback */ }
}
$$(".hot .ph img").forEach(function(img){
  if(img.complete && img.naturalWidth) buildMask(img);
  else img.addEventListener("load", function(){ buildMask(img); });
});
function imgHit(img,x,y){
  var r=img.getBoundingClientRect();
  if(x<r.left||x>r.right||y<r.top||y>r.bottom) return false;
  if(!img._mask) return true;
  var mx=Math.min(img._mask.w-1,Math.max(0,Math.floor((x-r.left)/r.width*img._mask.w)));
  var my=Math.min(img._mask.h-1,Math.max(0,Math.floor((y-r.top)/r.height*img._mask.h)));
  return img._mask.data[(my*img._mask.w+mx)*4+3]>60;
}
var hotList = $$(".hot").slice().sort(function(a,b){
  return (parseInt(getComputedStyle(b).zIndex,10)||0)-(parseInt(getComputedStyle(a).zIndex,10)||0);
});
function hitHot(x,y){
  for(var i=0;i<hotList.length;i++){
    var imgs=$$(".ph img",hotList[i]);
    for(var j=0;j<imgs.length;j++) if(imgHit(imgs[j],x,y)) return hotList[i];
  }
  return null;
}
if(stageEl){
  document.addEventListener("pointermove", function(e){
    if(e.pointerType==="touch") return;
    var h=hitHot(e.clientX,e.clientY);
    if(h!==hoverHot){
      if(hoverHot) hoverHot.classList.remove("hover");
      hoverHot=h;
      if(hoverHot){ hoverHot.classList.add("hover"); placeTip(hoverHot); dismissHint(); }
      stageEl.style.cursor=h?"pointer":"";
    }
  });
  /* no stage pointerleave clear: serum sits outside stage bounds */
  /* single click pins the detail card; clicking the pinned product
     again (or double-clicking) opens the quick-view popup */
  document.addEventListener("click", function(e){
    if(e.target.closest(".tip")) return;
    var h=hitHot(e.clientX,e.clientY);
    if(!h) return;
    dismissHint();
    if(h.classList.contains("sel")){ h._unpin(); h._open(); }
    else h._pin();
  });
  document.addEventListener("dblclick", function(e){
    if(e.target.closest(".tip")) return;
    var h=hitHot(e.clientX,e.clientY);
    if(!h) return;
    dismissHint(); h._unpin();
    if(!modalOpen) h._open();
  });
  /* pause pearl/bubble decor while the hero is offscreen */
  new IntersectionObserver(function(es){
    stageEl.classList.toggle("paused", !es[0].isIntersecting);
  }).observe($("#hero"));
}
document.addEventListener("click", function(e){
  if(!e.target.closest(".hot") && !(stageEl && stageEl.contains(e.target) && hitHot(e.clientX,e.clientY)))
    $$(".hot").forEach(function(h){ h._unpin(); });
});

/* ============ hero scroll scrub + tilt (damped = film playhead) ============ */
var heroWrap = $("#heroWrap"), lipCap = $("#lipCapImg"), lipBody = $("#lipBodyImg"), stageTilt = $("#stageTilt"), stage = $("#stage");
var tiltX=0, tiltY=0, curX=0, curY=0, scrollVel=0, lastY=window.scrollY, heroProgCur=0;
var heroPanel=$(".hero-panel"), heroCopy=$(".hero-copy");
var depthEls = $$("[data-depth]", stage).filter(function(el){ return !el.classList.contains("hot"); });
var heroGeom=null;
function getHeroGeom(){
  if(!heroGeom){
    var r=heroWrap.getBoundingClientRect();
    heroGeom={top:r.top+window.scrollY, height:heroWrap.offsetHeight};
  }
  return heroGeom;
}
window.addEventListener("resize", function(){ heroGeom=null; });
window.addEventListener("load", function(){ heroGeom=null; });
var heroEl = $("#hero");
if(heroEl && window.matchMedia("(pointer:fine)").matches && !reduced){
  heroEl.addEventListener("mousemove", function(e){
    if(document.querySelector(".hot.sel")){ tiltX=0; tiltY=0; return; } /* pinned detail stays put */
    if(hoverHot) return; /* product under cursor stays put */
    tiltY = (e.clientX/window.innerWidth - .5) * 4;
    tiltX = -(e.clientY/window.innerHeight - .5) * 3;
  });
  heroEl.addEventListener("mouseleave", function(){ tiltX=0; tiltY=0; });
}
function heroFrame(){
  if(!heroWrap) return;
  var y = window.scrollY;
  scrollVel = scrollVel*0.9 + (y-lastY)*0.1; lastY = y;
  var g = getHeroGeom(), vh = window.innerHeight;
  if(y > g.top + g.height + vh) return; /* hero far above: zero work */
  var total = g.height - vh;
  var prog = total>0 ? Math.min(1, Math.max(0, (y-g.top)/total)) : 0;
  /* damped playhead: the scrub glides and settles like video, never jumps */
  heroProgCur += (prog-heroProgCur)*(reduced?1:0.085);
  if(Math.abs(prog-heroProgCur)<0.0004) heroProgCur=prog;
  var ease = heroProgCur<.5 ? 2*heroProgCur*heroProgCur : 1-Math.pow(-2*heroProgCur+2,2)/2;
  if(lipCap && lipBody && !window.__heroChoreo){
    /* uncapping, Go Go Gorgeous style: cap starts over the bullet,
       lifts up-left rotating and fades; scroll up reverses it */
    var capFade = Math.min(1, Math.max(0, (ease-0.55)/0.45));
    lipCap.style.opacity = (1-capFade*0.92).toFixed(3);
    lipCap.style.transform = "translate("+(26-ease*72).toFixed(1)+"px,"+(36-ease*104).toFixed(1)+"px) rotate("+(7-ease*21).toFixed(2)+"deg)";
    lipBody.style.transform = "translateY("+(ease*12).toFixed(1)+"px) scale("+(1+ease*0.045).toFixed(4)+")";
  }
  if(!reduced && heroCopy && !window.__heroChoreo){
    heroCopy.style.transform="translateY("+(-ease*46).toFixed(1)+"px)";
    heroCopy.style.opacity=(1-ease*0.38).toFixed(3);
  }
  /* camera pull-out: hero scene scales away as the film moves on (no blur) */
  if(!reduced && heroPanel){
    var exit=Math.min(1,Math.max(0,(y-g.top-total)/(vh*0.85)));
    var ex=exit*exit*(3-2*exit);
    heroPanel.style.transform="scale("+(1-ex*0.055).toFixed(4)+") translateY("+(-ex*36).toFixed(1)+"px)";
    heroPanel.style.opacity=(1-ex*0.3).toFixed(3);
  }
  curX += (tiltX-curX)*0.06; curY += (tiltY-curY)*0.06;
  if(stageTilt) stageTilt.style.transform = "rotateX("+curX.toFixed(2)+"deg) rotateY("+curY.toFixed(2)+"deg)";
  for(var i=0;i<depthEls.length;i++){
    var d = parseFloat(depthEls[i].getAttribute("data-depth"))||10;
    depthEls[i].style.translate = (curY*d/6).toFixed(1)+"px "+(-curX*d/6).toFixed(1)+"px";
  }
}
addTicker(heroFrame);

/* header state */
var headerEl=$("#header"), headerScrolled=false;
addTicker(function(){
  var sc = window.scrollY>24;
  if(sc!==headerScrolled){ headerScrolled=sc; headerEl.classList.toggle("scrolled", sc); }
});

/* ============ menu ============ */
var menu = $("#menu");
function setMenu(open){
  if(open){ menu.hidden=false; requestAnimationFrame(function(){ menu.classList.add("open"); }); }
  else { menu.classList.remove("open"); setTimeout(function(){ if(!menu.classList.contains("open")) menu.hidden=true; },480); }
  document.body.style.overflow = open ? "hidden" : "";
  if(open) $$("#menuNav a").forEach(function(a,i){ a.style.transitionDelay = (0.08+i*0.07)+"s"; });
}
$("#burger").addEventListener("click", function(){ setMenu(true); });
$("#menuClose").addEventListener("click", function(){ setMenu(false); });
$$("#menuNav a").forEach(function(a){ a.addEventListener("click", function(){ setMenu(false); }); });

/* ============ marquee (JS, scroll-velocity reactive) ============ */
function buildMarquee(id, items, speed, dir){
  var track = $("#"+id+" .mq-track");
  var html = items.map(function(t,i){
    return '<span class="'+(i%2?"it":"")+'">'+t+'</span><span class="sep">✦</span>';
  }).join("");
  track.innerHTML = html + html;
  var offset = 0, half = 0;
  function measure(){ half = track.scrollWidth/2; }
  measure(); window.addEventListener("resize", measure);
  var paused = false, visible = true;
  track.parentElement.addEventListener("mouseenter", function(){paused=true});
  track.parentElement.addEventListener("mouseleave", function(){paused=false});
  new IntersectionObserver(function(es){ visible=es[0].isIntersecting; }).observe(track.parentElement);
  addTicker(function(){
    if(!visible || paused || reduced) return;
    offset += dir * (speed + Math.min(6, Math.abs(scrollVel)*0.22));
    if(half>0){
      if(offset <= -half) offset += half;
      if(offset > 0) offset -= half;
    }
    track.style.transform = "translateX("+offset.toFixed(1)+"px)";
  });
}
buildMarquee("mq1", ["Rare Beauty","Charlotte Tilbury","Dior","NARS","HUDA BEAUTY","LANEIGE","Fenty Beauty","Glossier"], 0.85, -1);
buildMarquee("mq2", ["Sol de Janeiro","K18","The Ordinary","Summer Fridays","rhode","PATRICK TA","Tower 28","Kérastase"], 0.6, 1);

/* ============ categories ============ */
/* CATS imported from lib/data */
var catsEl = $("#cats");
catsEl.innerHTML = CATS.map(function(c,i){
  return '<button class="cat'+(i===0?" active":"")+'" data-cat="'+c.name+'" aria-label="Shop '+c.name+'">'+
    '<span class="bg"><img loading="lazy" decoding="async" src="'+c.img+'" alt="'+c.name+' beauty photography"></span><span class="shade"></span>'+
    '<span class="vert">'+c.name+'</span><span class="count">'+c.count+'</span>'+
    '<span class="c-in"><h3>'+c.name+'</h3><span class="c-meta" style="display:block"><p>'+c.desc+'</p>'+
    '<span class="c-chips">'+c.chips.map(function(x){return "<span>"+x+"</span>"}).join("")+'</span>'+
    '<span class="c-shop">Shop '+c.name+' →</span></span></span></button>';
}).join("");
$$(".cat",catsEl).forEach(function(cat){
  function activate(){
    $$(".cat",catsEl).forEach(function(c){c.classList.remove("active")});
    cat.classList.add("active");
  }
  cat.addEventListener("mouseenter", activate);
  cat.addEventListener("focus", activate);
  cat.addEventListener("click", function(){
    activate();
    var name = cat.getAttribute("data-cat");
    var filter = (name==="Skincare"||name==="Hair") ? name : "Makeup";
    setFilter(filter);
    if(window.__glideToElement) window.__glideToElement(document.getElementById("bestsellers"), true); else document.getElementById("bestsellers").scrollIntoView();
  });
});

/* ============ grid ============ */
var grid = $("#grid"), wishlist = {}, activeFilter = "all", searchTerm = "";
function cardHTML(p){
  var off = p.was ? Math.round((1-p.price/p.was)*100) : 0;
  return '<article class="card rv in" data-id="'+p.id+'" tabindex="0" role="button" aria-label="'+p.brand+' '+p.name+', '+money(p.price)+'. Click for details, double-click to quick view.">'+
    '<div class="art" style="background:'+p.bg+'">'+
      '<span class="tag'+(off>=25?" hot-tag":"")+'">'+(GRID_TAGS[p.id]||p.cat)+'</span>'+
      '<button class="heart'+(wishlist[p.id]?" on":"")+'" data-heart="'+p.id+'" aria-label="Toggle wishlist for '+p.name+'"><svg viewBox="0 0 24 24"><path d="M12 20.5C6 16.5 3 13.3 3 9.6 3 6.9 5 5 7.6 5c1.7 0 3.4 1 4.4 2.6C13 6 14.7 5 16.4 5 19 5 21 6.9 21 9.6c0 3.7-3 6.9-9 10.9Z"/></svg></button>'+
      photo(p)+
    '</div>'+
    '<button class="quick-add" data-add="'+p.id+'">Quick Add — '+money(p.price)+'</button>'+
    '<p class="brand">'+p.brand+'</p><h3>'+p.name+'</h3>'+
    '<p class="shade-name">'+p.shade+'</p>'+
    '<div class="row"><span class="stars">★★★★★<b>'+p.rating+'</b></span>'+
    '<span class="price">'+money(p.price)+(p.was?'<s>'+money(p.was)+'</s>':'')+'</span></div></article>';
}
function renderGrid(){
  var ids = GRID_IDS.filter(function(id){
    var p = PRODUCTS[id];
    var okFilter = activeFilter==="all" || p.cat===activeFilter;
    var okSearch = !searchTerm || (p.brand+" "+p.name+" "+p.cat).toLowerCase().indexOf(searchTerm)>-1;
    return okFilter && okSearch;
  });
  grid.innerHTML = ids.length ? ids.map(function(id){return cardHTML(PRODUCTS[id])}).join("")
    : '<p class="no-results">No matches in this vanity — try “lipstick”, “serum” or “K18”.</p>';
  $$(".card",grid).forEach(function(card){
    card.addEventListener("click", function(e){
      if(e.target.closest("[data-heart]") || e.target.closest("[data-add]")) return;
      openModal(card.getAttribute("data-id"), card);
    });
    card.addEventListener("keydown", function(e){
      if(e.key==="Enter" || e.key===" "){ e.preventDefault(); openModal(card.getAttribute("data-id"), card); }
    });
  });
  $$("[data-heart]",grid).forEach(function(h){
    h.addEventListener("click", function(e){
      e.stopPropagation();
      var id = h.getAttribute("data-heart");
      wishlist[id] = !wishlist[id];
      h.classList.toggle("on", !!wishlist[id]);
      h.classList.remove("pop"); void h.offsetWidth; h.classList.add("pop");
      updateBadges();
      toast(wishlist[id] ? "Saved to your wishlist ♡" : "Removed from wishlist");
    });
  });
  $$("[data-add]",grid).forEach(function(b){
    b.addEventListener("click", function(e){
      e.stopPropagation();
      var cardEl=b.closest(".card"); addToBag(b.getAttribute("data-add"), 1, b, null, cardEl?$(".art img",cardEl):null);
    });
  });
}
function setFilter(f){
  activeFilter = f;
  $$(".tab").forEach(function(t){ t.classList.toggle("on", t.getAttribute("data-filter")===f); });
  renderGrid();
}
$$(".tab").forEach(function(t){ t.addEventListener("click", function(){ setFilter(t.getAttribute("data-filter")); }); });
/* ============ full-screen search (icon opens, live results) ============ */
var searchInput = $("#search"), searchOverlay = $("#searchOverlay"), searchOpen = false, searchLastFocus = null;
function soCard(p,i){
  return '<button class="so-card" data-so="'+p.id+'" style="animation-delay:'+Math.min(i,11)*0.045+'s" aria-label="'+p.brand+' '+p.name+', '+money(p.price)+'">'+
    '<span class="so-art" style="background:'+p.bg+'">'+photo(p)+'</span>'+
    '<span class="brand">'+p.brand+'</span><h3>'+p.name+'</h3>'+
    '<span class="so-meta"><span>'+p.shade+'</span>'+
    '<span class="so-price">'+money(p.price)+(p.was?'<s>'+money(p.was)+'</s>':'')+'</span></span></button>';
}
function bindSoCards(host){
  $$("[data-so]",host).forEach(function(el){
    el.addEventListener("click", function(){
      var id = el.getAttribute("data-so");
      closeSearch();
      openModal(id, null);
    });
  });
}
function renderSearchHome(){
  var popular = ["Lipstick","Serum","K18","Blush","Lip Sleeping Mask","Foundation","Perfume","Hair Oil"];
  $("#searchChips").innerHTML = popular.map(function(q){
    return '<button class="so-chip" data-q="'+q+'">'+q+'</button>';
  }).join("");
  var brands = ["Charlotte Tilbury","Rare Beauty","HUDA BEAUTY","The Ordinary","LANEIGE","DIOR","K18","NARS"];
  $("#searchBrands").innerHTML = brands.map(function(q){
    return '<button class="so-chip" data-q="'+q+'">'+q+'</button>';
  }).join("");
  var trending = ["lipstick","blush","lipmask","k18","compact","lipbalm","perfume","tint"];
  $("#searchTrending").innerHTML = trending.map(function(id,i){ return soCard(PRODUCTS[id],i); }).join("");
  $$("[data-q]",searchOverlay).forEach(function(chip){
    chip.addEventListener("click", function(){
      searchInput.value = chip.getAttribute("data-q");
      runSearch();
      searchInput.focus();
    });
  });
  bindSoCards($("#searchTrending"));
}
function runSearch(){
  var q = searchInput.value.trim().toLowerCase();
  $("#searchClear").hidden = !q;
  if(!q){
    $("#searchHome").hidden = false;
    $("#searchResultsWrap").hidden = true;
    return;
  }
  var words = q.split(/\s+/);
  var KW = {serum:"serum niacinamide dropper",foundation:"foundation base",tint:"serum foundation spf",
    compact:"powder baking setting",cream:"body cream moisturizer",mascara:"mascara lashes eyes",
    lipmask:"lip mask sleeping berry",lipbalm:"lip balm butter",lipstain:"lip stain liquid lipstick",
    k18:"hair mask repair leave-in",kerastase:"hair oil elixir",primer:"primer grip hydro",
    perfume:"perfume fragrance miss dior",blush:"blush liquid cheek",lipstick:"lipstick matte pillow talk",
    nars:"foundation radiant",ordinary2:"peeling solution aha bha exfoliating"};
  var hits = Object.keys(PRODUCTS).map(function(id){ return PRODUCTS[id]; }).filter(function(p){
    var hay = (p.brand+" "+p.name+" "+p.cat+" "+p.shade+" "+(KW[p.id]||"")).toLowerCase();
    return words.every(function(w){ return hay.indexOf(w)>-1; });
  });
  $("#searchHome").hidden = true;
  $("#searchResultsWrap").hidden = false;
  $("#searchCount").textContent = hits.length
    ? hits.length+" result"+(hits.length>1?"s":"")+" for “"+searchInput.value.trim()+"”"
    : "No results for “"+searchInput.value.trim()+"”";
  $("#searchResults").innerHTML = hits.map(function(p,i){ return soCard(p,i); }).join("");
  $("#searchEmpty").hidden = hits.length>0;
  bindSoCards($("#searchResults"));
}
function openSearch(){
  if(searchOpen) return;
  searchOpen = true;
  searchLastFocus = document.activeElement;
  searchOverlay.hidden = false;
  renderSearchHome();
  runSearch();
  requestAnimationFrame(function(){
    searchOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
    searchInput.focus();
    searchInput.select();
  });
}
function closeSearch(){
  if(!searchOpen) return;
  searchOpen = false;
  searchOverlay.classList.remove("open");
  document.body.style.overflow = "";
  setTimeout(function(){ if(!searchOpen) searchOverlay.hidden = true; }, 460);
  if(searchLastFocus && searchLastFocus.focus) searchLastFocus.focus();
}
if(searchInput){
  searchInput.addEventListener("input", runSearch);
  $("#searchBtn").addEventListener("click", openSearch);
  $("#searchClose").addEventListener("click", closeSearch);
  $("#searchClear").addEventListener("click", function(){
    searchInput.value = ""; runSearch(); searchInput.focus();
  });
  var bnSearch = $("#bnSearch");
  if(bnSearch) bnSearch.addEventListener("click", openSearch);
  searchOverlay.addEventListener("click", function(e){
    if(e.target === searchOverlay || e.target.classList.contains("so-inner")) closeSearch();
  });
  document.addEventListener("keydown", function(e){
    if(e.key === "Escape" && searchOpen) closeSearch();
    if((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"){
      e.preventDefault();
      if(searchOpen) closeSearch(); else openSearch();
    }
  });
}
renderGrid();

/* editorial open */
$$("[data-open]").forEach(function(el){
  el.addEventListener("click", function(){ openModal(el.getAttribute("data-open"), el); });
});

/* ============ offers ============ */
/* OFFERS imported from lib/data */
var rail = $("#offerRail");
rail.innerHTML = OFFERS.map(function(o){
  var p = PRODUCTS[o.pid];
  return '<button class="offer" data-offer="'+o.pid+'" style="background:'+o.bg+'" aria-label="'+o.title+'">'+
    '<span class="o-eyebrow">'+o.eyebrow+'</span><h3>'+o.title+'</h3><p>'+o.desc+'</p>'+
    '<span class="o-cta">'+o.cta+' →</span><span class="o-art">'+photo(p)+'</span></button>';
}).join("");
$$("[data-offer]",rail).forEach(function(el){
  el.addEventListener("click", function(){ openModal(el.getAttribute("data-offer"), el); });
});
var offPrev = $("#offPrev"), offNext = $("#offNext");
function offerArrows(){
  offPrev.disabled = rail.scrollLeft <= 8;
  offNext.disabled = rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 8;
}
offPrev.addEventListener("click", function(){ rail.scrollBy({left:-420,behavior:"smooth"}); });
offNext.addEventListener("click", function(){ rail.scrollBy({left:420,behavior:"smooth"}); });
rail.addEventListener("scroll", offerArrows, {passive:true});
offerArrows();

/* ============ shade finder ============ */
/* TONES imported from lib/data */
var capsEl = $("#capsules"), shadePanel = $("#shadePanel");
capsEl.innerHTML = TONES.map(function(t,i){
  var h = 92 + i*13;
  return '<button class="capsule'+(i===3?" sel":"")+'" role="option" aria-selected="'+(i===3)+'" data-i="'+i+'" style="height:'+(i===3?h+44:h)+'px;background:linear-gradient(180deg,'+t[0]+','+t[0]+' 70%,rgba(0,0,0,.14))" aria-label="Skin tone '+t[1]+'"><span class="cap-dot"></span></button>';
}).join("");
function selectTone(i){
  var t = TONES[i];
  $$(".capsule",capsEl).forEach(function(c,j){
    var base = 92 + j*13;
    c.classList.toggle("sel", j===i);
    c.setAttribute("aria-selected", j===i);
    c.style.height = (j===i ? base+44 : base)+"px";
  });
  $("#shadeSw").style.background = t[0];
  $("#shadeName").textContent = t[1];
  $("#shadeDesc").textContent = t[2];
  shadePanel.style.background = "linear-gradient(120deg,#FFF6F8,"+t[0]+")";
}
$$(".capsule",capsEl).forEach(function(c){
  c.addEventListener("click", function(){ selectTone(parseInt(c.getAttribute("data-i"),10)); });
  c.addEventListener("mouseenter", function(){ selectTone(parseInt(c.getAttribute("data-i"),10)); });
});
selectTone(3);
$("#shadeCta").addEventListener("click", function(e){ openModal("foundation", e.currentTarget); });

/* ============ quote scroll fill ============ */
(function(){
  var q = $("#quote");
  var words = q.textContent.trim().split(/\s+/);
  q.innerHTML = words.map(function(w){
    var it = w.charAt(0)==="*";
    return '<span class="qw'+(it?" it":"")+'">'+w.replace(/\*/g,"")+'</span>';
  }).join(" ");
  var spans = $$(".qw",q), qVisible=false;
  new IntersectionObserver(function(es){ qVisible=es[0].isIntersecting; }).observe(q);
  function update(){
    var r = q.getBoundingClientRect();
    var lag = window.scrollY - (typeof window.__cineY==="number" ? window.__cineY : window.scrollY);
    var prog = Math.min(1, Math.max(0, (window.innerHeight*0.82 - (r.top+lag)) / (window.innerHeight*0.55)));
    var lit = Math.round(prog * spans.length);
    spans.forEach(function(s,i){ s.classList.toggle("lit", i<lit); });
  }
  if(!reduced) addTicker(function(){ if(qVisible) update(); });
  update();
})();

/* ============ FAQ ============ */
/* FAQS imported from lib/data */
$("#faqList").innerHTML = FAQS.map(function(f,i){
  return '<div class="faq-item'+(i===0?" open":"")+'"><button class="faq-q" aria-expanded="'+(i===0)+'">'+f[0]+'<span class="plus">+</span></button>'+
    '<div class="faq-a"><p>'+f[1]+'</p></div></div>';
}).join("");
function faqHeights(){
  $$(".faq-item").forEach(function(item){
    var a = $(".faq-a",item);
    a.style.maxHeight = item.classList.contains("open") ? a.scrollHeight+"px" : "0px";
  });
}
$$(".faq-item").forEach(function(item){
  $(".faq-q",item).addEventListener("click", function(){
    var wasOpen = item.classList.contains("open");
    $$(".faq-item").forEach(function(i){ i.classList.remove("open"); $(".faq-q",i).setAttribute("aria-expanded","false"); });
    if(!wasOpen){ item.classList.add("open"); $(".faq-q",item).setAttribute("aria-expanded","true"); }
    faqHeights();
  });
});
faqHeights(); window.addEventListener("resize", faqHeights);

/* ============ footer letters ============ */
(function(){
  var el = $("#footBig"), text = el.textContent, out = "", idx = 0;
  text.split(" ").forEach(function(word,wi,arr){
    var isEm = wi >= arr.length-2;
    out += '<span style="white-space:nowrap">';
    word.split("").forEach(function(ch){
      out += '<span class="fl" style="animation-delay:'+(idx*0.028)+'s">'+(isEm?"<em>"+ch+"</em>":ch)+'</span>'; idx++;
    });
    out += "</span> ";
  });
  el.innerHTML = out;
})();

/* ============ reveals + parallax ============ */
var io = new IntersectionObserver(function(entries){
  entries.forEach(function(en){
    if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
  });
},{threshold:0.04,rootMargin:'0px 0px 320px 0px'});
$$(".rv").forEach(function(el){ io.observe(el); });
io.observe($("#footer"));
var parallaxEls = $$("[data-parallax]").map(function(el){
  return {el:el, parent:el.parentElement, top:0, height:0, ok:false};
});
function measureParallax(){
  parallaxEls.forEach(function(o){
    var r=o.parent.getBoundingClientRect();
    o.top=r.top+window.scrollY; o.height=r.height; o.ok=true;
  });
}
measureParallax();
window.addEventListener("resize", measureParallax);
window.addEventListener("load", measureParallax);
addTicker(function(){
  if(reduced) return;
  var y=window.scrollY, vh=window.innerHeight;
  parallaxEls.forEach(function(o){
    if(!o.ok) return;
    var vTop=o.top-y;
    if(vTop+o.height<0 || vTop>vh) return;
    var p=(vTop+o.height/2-vh/2)/vh;
    o.el.style.transform="translateY("+(p*-34).toFixed(1)+"px)";
  });
});

/* ============ magnetic buttons + cursor ============ */
if(window.matchMedia("(pointer:fine)").matches && !reduced){
  $$(".magnetic").forEach(function(btn){
    btn.addEventListener("mousemove", function(e){
      var r = btn.getBoundingClientRect();
      btn.style.transform = "translate("+((e.clientX-r.left-r.width/2)*0.22)+"px,"+((e.clientY-r.top-r.height/2)*0.3)+"px)";
    });
    btn.addEventListener("mouseleave", function(){ btn.style.transform=""; });
  });
  /* cursor ring removed per Md */
  document.addEventListener("mouseover", function(e){
  });
}

/* ============ bag ============ */
var bag = {}; /* id -> {qty, shade} */
function bagCount(){ return Object.keys(bag).reduce(function(s,k){return s+bag[k].qty},0); }
function updateBadges(bump){
  var n = bagCount(), w = Object.keys(wishlist).filter(function(k){return wishlist[k]}).length;
  [["#bagBadge",n],["#bnBadge",n],["#wishBadge",w]].forEach(function(pair){
    var el = $(pair[0]); if(!el) return;
    el.textContent = pair[1];
    el.classList.toggle("on", pair[1]>0);
    if(bump && pair[1]>0){ el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
  });
}
/* Add to Bag: the photorealistic 3D SEPHORA bag rises, the product arcs
   in with a sparkle trail and packs behind the bag's front panel, the
   bag settles with a bounce and handle sway, badge updates. */
var packBagEl=$("#packBag"), packFrontEl=$("#packFront"), packPlusEl=$("#packPlus"), packBusy=0;
function animateBag(frames,opts){
  var a=packBagEl.animate(frames,opts);
  if(packFrontEl) packFrontEl.animate(frames,opts);
  return a;
}
function packSource(fromEl, id){
  if(fromEl && fromEl.tagName==="IMG") return fromEl;
  if(fromEl){
    var card=fromEl.closest ? fromEl.closest(".card") : null;
    if(card) return $(".art img",card);
    var hot=fromEl.closest ? fromEl.closest(".hot") : null;
    if(hot) return $(".ph img",hot);
    if(fromEl.id==="filmAdd") return $("#filmProduct");
    if(fromEl.closest && fromEl.closest("#modal")) return $("#mArt img");
  }
  return null;
}
function packIntoBag(id, fromEl, sourceImg, done){
  var src=sourceImg || packSource(fromEl,id);
  if(reduced || !src || !packBagEl || !src.getBoundingClientRect){ done(); return; }
  var a=src.getBoundingClientRect();
  if(a.width<8){ done(); return; }
  packBusy++;
  packBagEl.style.visibility="visible";
  if(packFrontEl) packFrontEl.style.visibility="visible";
  packPlusEl.style.opacity="0";
  /* the 3D bag rises into frame and settles on its shadow */
  animateBag([
    {transform:"translateY(210px) rotate(5deg) scale(.9)",opacity:0},
    {transform:"translateY(-12px) rotate(-1.6deg) scale(1.02)",opacity:1,offset:.64},
    {transform:"translateY(0) rotate(0deg) scale(1)",opacity:1}
  ],{duration:430,easing:"cubic-bezier(.16,.84,.24,1.12)",fill:"forwards"});
  var bagRect=function(){ return packBagEl.getBoundingClientRect(); };
  /* product clone arcs from its place into the bag opening */
  var clone=document.createElement("img");
  clone.className="pack-fly";
  clone.src=(id==="lipstick" && src && (src.id==="filmProduct" || src.id==="lipBodyImg")) ? "/assets/extracted/img-534464f808e7.webp" : PRODUCTS[id].img;
  clone.alt="";
  var w=Math.min(Math.max(a.width,74),190), h=w*(a.height/Math.max(a.width,1));
  h=Math.min(h,240);
  clone.style.width=w+"px"; clone.style.height=h+"px";
  clone.style.left=(a.left+a.width/2-w/2)+"px";
  clone.style.top=(a.top+a.height/2-h/2)+"px";
  document.body.appendChild(clone);
  var startX=a.left+a.width/2, startY=a.top+a.height/2;
  setTimeout(function(){
    var b=bagRect();
    /* opening sits at the top of the bag body, front-panel centre */
    var mouthX=b.left+b.width*0.42, mouthY=b.top+b.height*0.275;
    var dx=mouthX-startX, dy=mouthY-startY;
    var anim=clone.animate([
      {transform:"translate(0,0) rotate(0deg) scale(1)",opacity:1},
      {transform:"translate("+(dx*0.45)+"px,"+(dy*0.45-Math.min(150,Math.abs(dy)*0.35+60))+"px) rotate(-7deg) scale(.72)",opacity:1,offset:.48},
      {transform:"translate("+dx+"px,"+(dy-6)+"px) rotate(4deg) scale(.2)",opacity:1,offset:.86},
      /* slides down behind the front panel: packed inside */
      {transform:"translate("+dx+"px,"+(dy+b.height*0.16)+"px) rotate(4deg) scale(.14)",opacity:1}
    ],{duration:730,easing:"cubic-bezier(.3,.7,.25,1)",fill:"forwards"});
    /* sparkle trail along the flight path */
    var sparkTimer=setInterval(function(){
      if(!clone.isConnected){ clearInterval(sparkTimer); return; }
      var r=clone.getBoundingClientRect();
      var s=document.createElement("span");
      s.className="pack-spark";
      var sz=6+Math.random()*8;
      s.style.width=sz+"px"; s.style.height=sz+"px";
      s.style.left=(r.left+r.width/2+(Math.random()-0.5)*r.width*0.7)+"px";
      s.style.top=(r.top+r.height/2+(Math.random()-0.5)*r.height*0.5)+"px";
      document.body.appendChild(s);
      var sa=s.animate([
        {transform:"translate(0,0) scale(.4)",opacity:0},
        {transform:"translate(0,-14px) scale(1.15)",opacity:1,offset:.35},
        {transform:"translate(0,-34px) scale(.3)",opacity:0}
      ],{duration:560,easing:"ease-out",fill:"forwards"});
      sa.onfinish=function(){ s.remove(); };
    },65);
    anim.onfinish=function(){
      clearInterval(sparkTimer);
      clone.remove();
      /* realistic settle: squash, rebound, handle sway ±1.5deg */
      animateBag([
        {transform:"translateY(0) rotate(0deg) scale(1,1)"},
        {transform:"translateY(6px) rotate(-1.5deg) scale(1.05,.93)",offset:.3},
        {transform:"translateY(-8px) rotate(1.2deg) scale(.98,1.04)",offset:.58},
        {transform:"translateY(2px) rotate(-.6deg) scale(1.01,.99)",offset:.8},
        {transform:"translateY(0) rotate(0deg) scale(1,1)"}
      ],{duration:500,easing:"cubic-bezier(.16,.84,.24,1.15)",fill:"forwards"});
      packPlusEl.animate([
        {opacity:0,transform:"translateY(10px) scale(.6)"},
        {opacity:1,transform:"translateY(-6px) scale(1.12)",offset:.45},
        {opacity:1,transform:"translateY(-14px) scale(1)",offset:.75},
        {opacity:0,transform:"translateY(-26px) scale(.94)"}
      ],{duration:760,easing:"ease-out",fill:"forwards"});
      done();
      packBusy--;
      setTimeout(function(){
        if(packBusy>0) return;
        var out=animateBag([
          {transform:"translateY(0) rotate(0deg) scale(1)",opacity:1},
          {transform:"translateY(190px) rotate(4deg) scale(.94)",opacity:0}
        ],{duration:430,easing:"cubic-bezier(.5,0,.8,.4)",fill:"forwards"});
        out.onfinish=function(){
          packBagEl.style.visibility="hidden";
          if(packFrontEl) packFrontEl.style.visibility="hidden";
        };
      },540);
    };
  },115);
}
function addToBag(id, qty, fromEl, shadeName, sourceImg){
  if(!bag[id]) bag[id] = {qty:0, shade:shadeName||PRODUCTS[id].shade};
  bag[id].qty += qty;
  if(shadeName) bag[id].shade = shadeName;
  renderBag();
  packIntoBag(id, fromEl, sourceImg, function(){
    updateBadges(true);
    toast("Packed into your bag ✓ "+PRODUCTS[id].brand+" "+PRODUCTS[id].name);
  });
}
function renderBag(){
  var host = $("#bagItems"), keys = Object.keys(bag);
  if(!keys.length){
    host.innerHTML = '<div class="bag-empty"><img class="bag-empty-img" src="/assets/extracted/img-1375abcaf127.webp" alt="Sephora striped shopping bag">Your bag is empty —<br>your glow awaits.</div>';
  } else {
    host.innerHTML = keys.map(function(id){
      var p = PRODUCTS[id], it = bag[id];
      return '<div class="bag-item"><span class="bi-art" style="background:'+p.bg+'">'+photo(p)+'</span>'+
        '<div><b>'+p.name+'</b><span>'+p.brand+' · '+it.shade+' · ×'+it.qty+'</span><br>'+
        '<button class="rm" data-rm="'+id+'">Remove</button></div>'+
        '<span class="bi-price"><b>'+money(p.price*it.qty)+'</b></span></div>';
    }).join("");
    $$("[data-rm]",host).forEach(function(b){
      b.addEventListener("click", function(){
        delete bag[b.getAttribute("data-rm")];
        updateBadges(); renderBag();
      });
    });
  }
  var total = keys.reduce(function(s,id){return s+PRODUCTS[id].price*bag[id].qty},0);
  $("#bagTotal").textContent = money(total);
}
renderBag(); updateBadges();

var drawer = $("#drawer"), overlay = $("#overlay");
function setDrawer(open){
  drawer.classList.toggle("open", open);
  drawer.setAttribute("aria-hidden", !open);
  overlay.classList.toggle("open", open || modalOpen);
  document.body.style.overflow = (open || modalOpen) ? "hidden" : "";
}
$("#bagBtn").addEventListener("click", function(){ setDrawer(true); });
$("#bnBag").addEventListener("click", function(){ setDrawer(true); });
$("#drawerClose").addEventListener("click", function(){ setDrawer(false); });
$("#wishBtn").addEventListener("click", function(){
  var w = Object.keys(wishlist).filter(function(k){return wishlist[k]}).length;
  toast(w ? w+" item"+(w>1?"s":"")+" in your wishlist ♡" : "Tap a heart on any product to save it here.");
});
$("#checkoutBtn").addEventListener("click", function(){
  toast(bagCount() ? "Concept checkout — your glow is safe with us." : "Your bag is empty — add a little glow first.");
});

/* ============ quick-view modal ============ */
var modal = $("#modal"), modalOpen = false, current = null, currentShade = null, qty = 1, lastFocus = null;
(window as any).__addToBag = addToBag;
const openModal = (window as any).__openModal = function openModal(id, sourceEl){
  var p = PRODUCTS[id]; if(!p) return;
  current = p; qty = 1; $("#qVal").textContent = "1";
  lastFocus = document.activeElement;
  $("#mCrumb").textContent = "Home / "+p.cat+" / "+p.brand;
  $("#mBrand").textContent = p.brand;
  $("#mName").textContent = p.name;
  $("#mStars").innerHTML = "★★★★★<b>"+p.rating+"</b>";
  $("#mReviews").textContent = p.reviews+" reviews";
  $("#mSku").textContent = "SKU: "+p.id.toUpperCase()+"-01";
  $("#mPrice").textContent = money(p.price);
  $("#mWas").textContent = p.was ? money(p.was) : "";
  var off = p.was ? Math.round((1-p.price/p.was)*100) : 0;
  $("#mSave").textContent = off ? "SAVE "+money(p.was-p.price) : "";
  $("#mSave").style.display = off ? "" : "none";
  $("#mOff").textContent = off ? "-"+off+"%" : "New";
  $("#mDesc").textContent = p.desc;
  $("#mVisual").style.background = p.bg;
  $("#mArt").innerHTML = photo(p);
  $("#mBenefits").innerHTML = p.benefits.map(function(b){
    return '<li><svg viewBox="0 0 24 24"><path d="M12 21c-5-3.5-8-7-8-11V5l8-2 8 2v5c0 4-3 7.5-8 11Z"/><path d="m9 11.5 2 2 4-4.5"/></svg>'+b+'</li>';
  }).join("");
  /* shades */
  currentShade = p.shades[0][0];
  $("#mSwatches").innerHTML = p.shades.map(function(s,i){
    return '<button class="swatch'+(i===0?" on":"")+'" data-shade="'+s[0]+'" data-color="'+s[1]+'" aria-label="Shade '+s[0]+'"><i style="background:'+s[1]+'"></i><small>'+s[0]+'</small></button>';
  }).join("");
  $$(".swatch").forEach(function(sw){
    sw.addEventListener("click", function(){
      $$(".swatch").forEach(function(x){x.classList.remove("on")});
      sw.classList.add("on");
      currentShade = sw.getAttribute("data-shade");
      $("#mShadeName").textContent = currentShade;
      $("#mShadeLine").textContent = currentShade;
      if(p.id==="lipstick"){
        var filters={"Pillow Talk":"none","Walk of No Shame":"hue-rotate(-14deg) saturate(1.5)",
          "Ruby Wine":"hue-rotate(-24deg) saturate(2.1) brightness(.82)",
          "Scarlet Spell":"hue-rotate(-32deg) saturate(2.4)",
          "Mauve Moment":"hue-rotate(16deg) saturate(1.15)"};
        var mimg=$("#mArt img");
        if(mimg) mimg.style.filter=filters[currentShade]||"none";
      }
    });
  });
  $("#mShadeName").textContent = currentShade;
  $("#mShadeLine").textContent = p.shade;
  /* thumbs */
  var thumbViews=["scale(1)","scale(1.55) translateY(9%)","scale(1.55) translateY(-11%)","scale(1.3) rotate(-4deg)"];
  $("#mThumbs").innerHTML = [0,1,2,3].map(function(i){
    return '<button class="'+(i===0?"on":"")+'" data-view="'+i+'" aria-label="View '+(i+1)+'">'+photo(p)+'</button>';
  }).join("");
  $$("#mThumbs button").forEach(function(t){
    t.addEventListener("click", function(){
      $$("#mThumbs button").forEach(function(x){x.classList.remove("on")});
      t.classList.add("on");
      var mimg = $("#mArt img");
      if(mimg) mimg.style.transform=thumbViews[parseInt(t.getAttribute("data-view"),10)];
    });
  });
  modal.hidden = false;
  requestAnimationFrame(function(){
    modal.classList.add("open");
    modalOpen = true;
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
    $("#mClose").focus();
    /* shared-element fly: clone source visual into modal visual */
    if(sourceEl && !reduced){
      var srcArt = sourceEl.querySelector(".ph, .art, .o-art, .ed-product, .bg-photo") || sourceEl;
      var a = srcArt.getBoundingClientRect();
      var b = $("#mVisual").getBoundingClientRect();
      if(a.width>10 && b.width>10){
        var fly = document.createElement("div");
        fly.className = "fly";
        fly.innerHTML = photo(p);
        fly.style.left = a.left+"px"; fly.style.top = a.top+"px";
        fly.style.width = a.width+"px"; fly.style.height = a.height+"px";
        fly.style.opacity = "0.95";
        document.body.appendChild(fly);
        requestAnimationFrame(function(){
          fly.style.left = (b.left+b.width/2-90)+"px";
          fly.style.top = (b.top+b.height/2-140)+"px";
          fly.style.width = "180px"; fly.style.height = "280px";
          fly.style.opacity = "0";
        });
        setTimeout(function(){ fly.remove(); }, 800);
      }
    }
  });
}
function closeModal(){
  modal.classList.remove("open");
  modalOpen = false;
  overlay.classList.remove("open");
  document.body.style.overflow = "";
  setTimeout(function(){ modal.hidden = true; }, 420);
  if(lastFocus && lastFocus.focus) lastFocus.focus();
}
$("#mClose").addEventListener("click", closeModal);
overlay.addEventListener("click", function(){ if(modalOpen) closeModal(); setDrawer(false); });
document.addEventListener("keydown", function(e){
  if(e.key==="Escape"){
    if(modalOpen) closeModal();
    setDrawer(false); setMenu(false);
  }
  if(e.key==="Tab" && modalOpen){
    var focusables = $$("button,input,a[href]", $("#modalCard")).filter(function(el){return el.offsetParent!==null});
    if(!focusables.length) return;
    var first = focusables[0], last = focusables[focusables.length-1];
    if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); }
  }
});
$("#qMinus").addEventListener("click", function(){ qty=Math.max(1,qty-1); $("#qVal").textContent=qty; });
$("#qPlus").addEventListener("click", function(){ qty=Math.min(9,qty+1); $("#qVal").textContent=qty; });
$("#mAdd").addEventListener("click", function(e){
  if(current) addToBag(current.id, qty, e.currentTarget, currentShade, $("#mArt img"));
});
$("#mOrder").addEventListener("click", function(e){
  if(!current) return;
  addToBag(current.id, qty, e.currentTarget, currentShade, $("#mArt img"));
  setTimeout(function(){ closeModal(); setDrawer(true); }, reduced?650:1500);
});

/* newsletter */
$("#newsForm").addEventListener("submit", function(e){
  e.preventDefault();
  toast("Welcome to the glow list ✦ Check your inbox for 10% off.");
  e.target.reset();
});

/* ============================================================
   CINEMATIC SCROLL SYSTEM
   One damped scroll timeline drives the whole page like a film:
   chapter rail, scene background, pinned 3D showcase, 3D card
   entrances and scene-to-scene camera transitions. No skew/bend:
   scrolling scrubs one continuous product film.
   ============================================================ */
(function(){
  var clamp=function(v,a,b){return Math.min(b,Math.max(a,v))};
  var lerp=function(a,b,t){return a+(b-a)*t};
  var seg=function(p,a,b){return clamp((p-a)/(b-a),0,1)};
  var easeIO=function(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2};
  var easeOut=function(t){return 1-Math.pow(1-t,3)};
  if(!reduced) document.documentElement.classList.add("cine-on");

  /* ---------- chapter rail ---------- */
  var CHAPTERS=[
    ["Lipstick","act1"],["Categories","categories"],["Compact","act2"],["Serum","act3"],["The Bag","act4"],
    ["Bestsellers","bestsellers"],["Offers","offers"],["Shade Finder","shadeSec"],
    ["Just Dropped","dropped"],["Insider","insider"],["FAQ","faq"]
  ];
  var railTrack=$("#railTrack"), railFill=$("#railFill"), dots=[];
  CHAPTERS.forEach(function(ch){
    var b=document.createElement("button");
    b.className="ch-dot"; b.setAttribute("aria-label","Go to "+ch[0]);
    b.innerHTML="<span>"+ch[0]+"</span><i></i>";
    b.addEventListener("click",function(){
      var el=document.getElementById(ch[1]);
      if(el && window.__glideToElement) window.__glideToElement(el, true);
      else if(el) el.scrollIntoView();
    });
    railTrack.appendChild(b); dots.push(b);
  });
  function placeDots(){
    CHAPTERS.forEach(function(ch,i){
      dots[i].style.top=(CHAPTERS.length>1?i/(CHAPTERS.length-1)*100:0)+"%";
    });
  }
  var cachedTops=null;
  function chapterTops(){
    if(!cachedTops){
      cachedTops=CHAPTERS.map(function(ch){
        var el=document.getElementById(ch[1]);
        return el?el.getBoundingClientRect().top+window.scrollY:0;
      });
    }
    return cachedTops;
  }

  /* ---------- chapter title word-mask reveal ---------- */
  function splitTitle(h){
    var idx=0;
    function walk(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(child){
        if(child.nodeType===3){
          var frag=document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function(part){
            if(!part) return;
            if(/^\s+$/.test(part)){ frag.appendChild(document.createTextNode(" ")); return; }
            var wm=document.createElement("span"); wm.className="wm";
            var inner=document.createElement("span");
            inner.textContent=part;
            inner.style.transitionDelay=(idx*0.07)+"s"; inner.style.setProperty("--wi",idx); idx++;
            wm.appendChild(inner); frag.appendChild(wm);
          });
          node.replaceChild(frag,child);
        } else if(child.nodeType===1 && child.tagName!=="BR"){
          walk(child);
        }
      });
    }
    walk(h);
  }
  var titleIO=new IntersectionObserver(function(es){
    es.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("title-in"); titleIO.unobserve(en.target);} });
  },{threshold:0.3});
  if(!reduced){
    $$(".sec-head h2,.offers-head h2,#shadeSec h2,#insider h2,#faq h2").forEach(function(h){
      splitTitle(h); titleIO.observe(h);
    });
  }

  /* ---------- 3D scroll choreography for every section/product ---------- */
  var revealIO=new IntersectionObserver(function(es){
    es.forEach(function(en){
      if(en.isIntersecting){
        en.target.classList.add("in-view");
        revealIO.unobserve(en.target);
        setTimeout(function(){ en.target.style.transitionDelay=""; },1400);
      }
    });
  },{threshold:0.08,rootMargin:"0px 0px -6% 0px"});
  function prepare(list){
    if(reduced) return;
    list.forEach(function(el,i){
      if(el.classList.contains("cine-pre")) return;
      el.classList.add("cine-pre");
      el.style.transitionDelay=(Math.min(i,7)*0.09)+"s";
      revealIO.observe(el);
    });
  }
  function prepareAll(){
    prepare($$("#grid .card"));
    prepare($$("#cats .cat"));
    prepare($$("#offerRail .offer"));
    prepare($$(".ed-card"));
    prepare($$("#capsules .capsule"));
    prepare($$(".perk"));
    prepare($$("#faqList .faq-item"));
    prepare([$("#shadePanel"),$(".insider")].filter(Boolean));
  }
  prepareAll();
  var gridEl=$("#grid");
  if(gridEl && !reduced){
    new MutationObserver(function(){ cachedTops=null; prepare($$("#grid .card")); })
      .observe(gridEl,{childList:true});
  }

  /* ---------- insider points counter ---------- */
  var pointsEl=$("#pointsCount"), counted=false;
  if(pointsEl){
    new IntersectionObserver(function(es,io){
      if(es[0].isIntersecting && !counted){
        counted=true; io.disconnect();
        if(reduced){ pointsEl.textContent="1,250"; return; }
        var t0=null;
        (function count(ts){
          if(!t0)t0=ts;
          var p=clamp((ts-t0)/1700,0,1);
          pointsEl.textContent=Math.round(easeOut(p)*1250).toLocaleString("en-US");
          if(p<1) requestAnimationFrame(count);
        })(performance.now());
      }
    },{threshold:0.4}).observe(pointsEl);
  }

  /* ---------- pinned 3D showcase film ---------- */
  var showcase=$("#showcase"), filmProduct=$("#filmProduct"),
      fpCap=$("#fpCap"), fpBullet=$("#fpBullet"), fpCollar=$("#fpCollar"), fpBase=$("#fpBase"),
      fpSweep=$("#fpSweep"), filmShadow=$("#filmShadow"), filmFinale=$("#filmFinale"),
      filmShades=$("#filmShades"), filmShadeName=$("#filmShadeName"), filmFinaleShade=$("#filmFinaleShade"),
      filmActNum=$("#filmActNum"), filmActName=$("#filmActName"),
      filmFill=$("#filmFill"), filmPct=$("#filmPct"),
      callouts=$$(".callout"), shadeDots=$$(".fs-dot");
  var SHADES=[
    {name:"Pillow Talk", rgb:[201,123,132]},
    {name:"Ruby Wine",   rgb:[126,10,44]},
    {name:"Scarlet Spell",rgb:[194,24,7]}
  ];
  var filmShadeIdx=0, filmAct="";
  function shadeColor(t){
    var a,b,f;
    if(t<0.5){ a=SHADES[0].rgb; b=SHADES[1].rgb; f=t*2; }
    else { a=SHADES[1].rgb; b=SHADES[2].rgb; f=(t-0.5)*2; }
    return [0,1,2].map(function(i){return Math.round(lerp(a[i],b[i],f))});
  }
  function rgbStr(c,f){
    return "rgb("+c.map(function(v){return clamp(Math.round(v*f),0,255)}).join(",")+")";
  }
  /* floating particles & petals with depth */
  var particles=[];
  (function(){
    var host=$("#filmParticles"); if(!host) return;
    var html="";
    for(var i=0;i<8;i++){
      var s=4+Math.random()*11;
      html+='<span class="film-particle" data-d="'+(0.4+Math.random()*1.4)+'" data-ph="'+(Math.random()*6.28)+
        '" style="left:'+(4+Math.random()*92)+'%;top:'+(14+Math.random()*72)+'%;width:'+s+'px;height:'+s+'px;opacity:'+(0.25+Math.random()*0.4)+'"></span>';
    }
    for(var j=0;j<2;j++){
      html+='<span class="film-petal" data-d="'+(0.5+Math.random())+'" data-ph="'+(Math.random()*6.28)+
        '" style="left:'+(6+Math.random()*88)+'%;top:'+(20+Math.random()*64)+'%;transform:rotate('+(Math.random()*70-35)+'deg)"></span>';
    }
    host.innerHTML=html;
    particles=$$("#filmParticles > span");
  })();
  shadeDots.forEach(function(d){
    d.addEventListener("click",function(){
      var i=parseInt(d.getAttribute("data-shade-idx"),10);
      var top=showcase.getBoundingClientRect().top+window.scrollY;
      var span=showcase.offsetHeight-window.innerHeight;
      if(window.__glideTo) window.__glideTo(top+span*(0.63+i*0.095), true); else window.scrollTo(0, top+span*(0.63+i*0.095));
    });
  });
  var filmAddEl=$("#filmAdd"); if(filmAddEl) filmAddEl.addEventListener("click",function(e){
    addToBag("lipstick",1,e.currentTarget,SHADES[filmShadeIdx].name,$("#filmProduct"));
  });
  var filmQuickEl=$("#filmQuick"); if(filmQuickEl) filmQuickEl.addEventListener("click",function(e){ openModal("lipstick",e.currentTarget); });

  function renderFilm(p,time){
    if(!filmProduct) return;
    var vw=window.innerWidth;
    var reveal=easeIO(seg(p,0.02,0.24));
    var explode=easeIO(seg(p,0.27,0.5))*(1-easeIO(seg(p,0.58,0.78)));
    var rest=easeIO(seg(p,0.58,0.8));            /* cap settles beside the product */
    var shadeT=easeIO(seg(p,0.6,0.87));
    var finale=easeIO(seg(p,0.84,0.97));
    var baseScale=vw<=820?0.8:(vw<=1100?0.94:1.04);
    var scale=baseScale*(0.9+0.1*reveal+0.17*finale);
    var shiftX=vw>820?-Math.min(310,vw*0.23)*finale:0;
    var shiftY=(vw<=820?-86*finale:26*(1-reveal))+(vw>820?18*(1-reveal):0);
    /* gentle turn only — a flat photo at 44deg reads squashed, so the
       lipstick stays round: uniform scale, tiny rotateY/rotateX */
    var rotY=lerp(-11,5,reveal)-5*explode+8*seg(p,0.6,0.87);
    rotY=lerp(rotY,-4,finale);
    var rotX=lerp(5,-2,reveal)+3*explode;
    rotX=lerp(rotX,1,finale);
    filmProduct.style.transform="translate("+shiftX+"px,"+shiftY+"px) rotateX("+rotX.toFixed(2)+"deg) rotateY("+rotY.toFixed(2)+"deg) scale("+scale.toFixed(3)+")";
    /* ONE lipstick divides into its own parts — cap, bullet, collar,
       case separate vertically with gaps, then reassemble */
    var ex=explode;
    if(fpCap) fpCap.style.transform="translate("+(-58*ex).toFixed(1)+"px,"+(-64*ex).toFixed(1)+"px) rotate("+(-8*ex).toFixed(2)+"deg)";
    if(fpBullet) fpBullet.style.transform="translateY("+(-52*ex).toFixed(1)+"px)";
    if(fpCollar) fpCollar.style.transform="translateY("+(-8*ex).toFixed(1)+"px)";
    if(fpBase) fpBase.style.transform="translateY("+(48*ex).toFixed(1)+"px)";
    /* shade morph: crossfade pre-filtered layers (opacity only) */
    if(!renderFilm._layers && fpBullet) renderFilm._layers=$$(".shade-layer",fpBullet);
    var layers=renderFilm._layers;
    if(layers && layers.length===3){
      if(shadeT<0.5){ var f1=shadeT*2;
        layers[1].style.opacity=f1.toFixed(3); layers[2].style.opacity="0";
      } else { var f2=(shadeT-0.5)*2;
        layers[1].style.opacity="1"; layers[2].style.opacity=f2.toFixed(3);
      }
    }
    var idx=Math.round(shadeT*2);
    if(idx!==filmShadeIdx){
      filmShadeIdx=idx;
      filmShadeName.textContent=SHADES[idx].name;
      filmFinaleShade.textContent=SHADES[idx].name;
      shadeDots.forEach(function(d,i){ d.classList.toggle("on",i===idx); });
    }
    /* light sweep across the product */
    var sweepP=Math.max(reveal,finale);
    fpSweep.style.opacity=(Math.sin(clamp(sweepP,0,1)*Math.PI)*0.85).toFixed(2);
    fpSweep.style.transform="translateX("+(-58+sweepP*116)+"%)";
    /* callouts during the exploded act */
    callouts.forEach(function(co,i){
      var o=seg(explode,i*0.16,i*0.16+0.45);
      co.style.opacity=o.toFixed(2);
      var dir=co.classList.contains("left")?-1:1;
      var dx=(parseFloat(co.getAttribute("data-dx"))||0)*ex;
      var dy=(parseFloat(co.getAttribute("data-dy"))||0)*ex;
      var slide=dir*(1-o)*22;
      co.style.transform=(dir<0
        ? "translateX(calc(-100% + "+(dx+slide).toFixed(1)+"px)) translateY(calc(-50% + "+dy.toFixed(1)+"px))"
        : "translateX("+(dx+slide).toFixed(1)+"px) translateY(calc(-50% + "+dy.toFixed(1)+"px))");
    });
    /* shade picker + finale panel */
    var shadesO=seg(p,0.58,0.68)*(1-seg(p,0.86,0.95));
    filmShades.style.opacity=shadesO.toFixed(2);
    filmShades.style.transform="translateY("+((1-shadesO)*22)+"px)";
    filmShades.style.pointerEvents=shadesO>0.5?"auto":"none";
    filmShades.style.visibility=shadesO>0.04?"visible":"hidden";
    filmShades.style.display=shadesO>0.04?"flex":"none";
    filmFinale.style.opacity=finale.toFixed(2);
    filmFinale.style.transform=vw<=820
      ? "translate(50%,"+((1-finale)*34)+"px)"
      : "translateY(calc(-50% + "+((1-finale)*48)+"px))";
    filmFinale.style.pointerEvents=finale>0.55?"auto":"none";
    filmFinale.style.visibility=finale>0.04?"visible":"hidden";
    filmFinale.style.display=finale>0.04?"block":"none";
    /* shadow + particles + rings */
    filmShadow.style.transform="translateX("+shiftX+"px) scale("+(1+0.35*explode+0.2*finale)+")";
    filmShadow.style.opacity=(0.85-0.3*explode).toFixed(2);
    particles.forEach(function(pt){
      var d=parseFloat(pt.getAttribute("data-d")), ph=parseFloat(pt.getAttribute("data-ph"));
      pt.style.translate=(Math.sin(time/1600+ph)*14*d).toFixed(1)+"px "+
        (-p*190*d+Math.cos(time/1900+ph)*10).toFixed(1)+"px";
    });
    /* act label + progress */
    var act=p<0.25?["01","The Reveal"]:p<0.56?["02","Exploded Layers"]:p<0.84?["03","Shade Morph"]:["04","Yours to Wear"];
    if(act[0]!==filmAct){ filmAct=act[0]; filmActNum.textContent=act[0]; filmActName.textContent=act[1]; }
    filmFill.style.transform="scaleX("+p.toFixed(4)+")";
    filmPct.textContent=String(Math.round(p*100)).padStart(2,"0")+"%";
  }

  /* ---------- master damped scroll loop ----------
     Geometry is cached (document tops/heights) and invalidated by a
     ResizeObserver, so the per-frame work is transform/opacity only —
     no layout reads, no filters, no backdrop blur. */
  var sceneBg=$("#sceneBg"), filmBar=$("#filmBar"), footWord=$("#footWordmark");
  var hots=$$(".hot"), heroWrapEl=$("#heroWrap");
  var filmCur=0, frameCount=0;
  var smoothY=window.scrollY;
  window.__cineY=smoothY;
  var scenes=[];
  [["#categories",".wrap"],["#bestsellers",".wrap"],["#offers",".wrap"],
   ["#shadeSec",".wrap"],["#dropped",".wrap"],[".quote-sec",".wrap"],
   ["#insider",".wrap"],["#faq",".wrap"]].forEach(function(pair){
    var sec=$(pair[0]); if(!sec) return;
    var inner=$(pair[1],sec); if(!inner) return;
    inner.classList.add("scene-inner");
    scenes.push({sec:sec,inner:inner});
  });
  var filmPanelEl=$("#filmPanel"), marqueeEl=$(".marquee-zone");
  var geomCache=new Map();
  function geom(el){
    var g=geomCache.get(el);
    if(!g){
      var r=el.getBoundingClientRect();
      g={top:r.top+window.scrollY, height:r.height};
      geomCache.set(el,g);
    }
    return g;
  }
  function clearGeom(){ geomCache.clear(); cachedTops=null; }
  if(window.ResizeObserver) new ResizeObserver(clearGeom).observe(document.body);
  placeDots();
  window.addEventListener("resize",function(){ clearGeom(); placeDots(); });
  window.addEventListener("load",function(){ clearGeom(); placeDots(); });
  function frame(time){
    var yReal=window.scrollY, vh=window.innerHeight;
    if(yReal===frame._y && Math.abs(yReal-smoothY)<0.05 && frame._settled) return;
    frame._y=yReal; frame._settled=false;
    smoothY+=(yReal-smoothY)*0.16;
    if(Math.abs(yReal-smoothY)<0.05){ smoothY=yReal; frame._settled=true; }
    window.__cineY=smoothY;
    var y=smoothY;
    var docMax=document.documentElement.scrollHeight-vh;
    var prog=docMax>0?clamp(y/docMax,0,1):0;
    /* progress bar + chapter rail + scene background (transform only) */
    filmBar.style.transform="scaleX("+prog.toFixed(4)+")";
    var tops=chapterTops(), active=0;
    for(var ti=0;ti<tops.length;ti++) if(tops[ti]<=y+vh*0.48) active=ti;
    if(railFill){
      var segP=1;
      if(active<tops.length-1){
        var a0=tops[active]-vh*0.48, a1=tops[active+1]-vh*0.48;
        segP=a1>a0?clamp((y-a0)/(a1-a0),0,1):0;
      }
      railFill.style.transform="scaleY("+((active+segP)/(CHAPTERS.length-1)).toFixed(4)+")";
    }
    if(active!==frame._active){ frame._active=active;
      for(var di=0;di<dots.length;di++) dots[di].classList.toggle("on",di===active); }
    /* sceneBg is static: per-frame transform + root --scene write
       repainted a full-screen fixed gradient every frame (main lag) */
    /* scene transitions: camera push-in on entry, pull-out on exit */
    if(vh>1700){
      scenes.forEach(function(sc){ sc.inner.style.opacity=""; sc.inner.style.transform=""; });
      if(filmPanelEl){ filmPanelEl.style.opacity=""; filmPanelEl.style.transform=""; }
      if(marqueeEl){ marqueeEl.style.opacity=""; marqueeEl.style.transform=""; }
    } else {
      scenes.forEach(function(sc){
        var g=geom(sc.sec), vTop=g.top-y, vBottom=vTop+g.height;
        if(vBottom<-vh*0.4||vTop>vh*1.6) return;
        var tIn=easeIO(clamp((vh*0.98-vTop)/(vh*0.5),0,1));
        var tOut=easeIO(clamp((vh*0.44-vBottom)/(vh*0.44),0,1));
        sc.inner.style.opacity=((0.78+0.22*tIn)*(1-0.22*tOut)).toFixed(3);
        sc.inner.style.transform="translateY("+((1-tIn)*36-tOut*34).toFixed(1)+"px) scale("+(0.98+0.02*tIn-0.014*tOut).toFixed(4)+")";
      });
      if(filmPanelEl && showcase){
        var sg=geom(showcase), svTop=sg.top-y, svBottom=svTop+sg.height;
        if(svBottom>-vh*0.4 && svTop<vh*1.6){
          var fIn=easeIO(clamp((vh*0.98-svTop)/(vh*0.55),0,1));
          var fOut=easeIO(clamp((vh*0.5-svBottom)/(vh*0.5),0,1));
          filmPanelEl.style.opacity=((0.88+0.12*fIn)*(1-0.16*fOut)).toFixed(3);
          filmPanelEl.style.transform="translateY("+((1-fIn)*44-fOut*32).toFixed(1)+"px) scale("+(0.965+0.035*fIn-0.018*fOut).toFixed(4)+")";
        }
      }
      if(marqueeEl){
        var mg=geom(marqueeEl), mvTop=mg.top-y;
        if(mvTop<vh*1.4 && mvTop+mg.height>-vh*0.4){
          var mIn=easeIO(clamp((vh*0.98-mvTop)/(vh*0.5),0,1));
          marqueeEl.style.opacity=(0.6+0.4*mIn).toFixed(3);
          marqueeEl.style.transform="translateY("+((1-mIn)*38).toFixed(1)+"px)";
        }
      }
    }
    /* hero products drift at different depths while uncapping */
    if(!reduced && heroWrapEl){
      var hg=geom(heroWrapEl);
      if(hg.top+hg.height>y){
        var hp=clamp((y-hg.top)/Math.max(1,hg.height-vh),0,1);
        for(var hi=0;hi<hots.length;hi++){
          var d=parseFloat(hots[hi].getAttribute("data-depth"))||20;
          hots[hi].style.translate="0px "+(-hp*d*1.5).toFixed(1)+"px";
        }
      }
    }
    /* product art parallax inside visible cards only */
    if(!reduced){
      var cards=$$("#grid .card");
      for(var ci=0;ci<cards.length;ci++){
        var cg=geom(cards[ci]), cvTop=cg.top-y;
        if(cvTop+cg.height<0||cvTop>vh) continue;
        var off=((cvTop+cg.height/2)-vh/2)/vh*-16;
        var img=cards[ci].querySelector(".art img");
        if(img) img.style.translate="0px "+off.toFixed(1)+"px";
      }
    }
    /* footer wordmark parallax */
    if(footWord && !reduced){
      var fg=geom(footWord), fvTop=fg.top-y;
      if(fvTop<vh&&fvTop+fg.height>0){
        var fp=clamp((vh-fvTop)/(vh+fg.height),0,1);
        footWord.style.transform="translateX("+((fp-0.5)*-130).toFixed(1)+"px)";
      }
    }
    /* safety: anything already scrolled past is revealed, never stuck hidden */
    frameCount++;
    if(frameCount%45===0){
      $$(".cine-pre:not(.in-view)").forEach(function(el){
        var r=el.getBoundingClientRect();
        if(r.bottom<0||r.top<vh*0.94) el.classList.add("in-view");
      });
      $$(".sec-head h2:not(.title-in),.offers-head h2:not(.title-in),#shadeSec h2:not(.title-in),#insider h2:not(.title-in),#faq h2:not(.title-in)")
        .forEach(function(h){ var r=h.getBoundingClientRect();
          if(r.bottom<0||r.top<vh*0.94) h.classList.add("title-in"); });
    }
    /* pinned film: damped progress = buttery playhead, only while on screen */
    if(showcase && !reduced){
      var fg2=geom(showcase), fvTop2=fg2.top-y;
      if(fvTop2+fg2.height>0 && fvTop2<vh){
        var span=fg2.height-vh;
        var target=span>0?clamp(-fvTop2/span,0,1):0;
        filmCur+=(target-filmCur)*0.11;
        if(Math.abs(target-filmCur)<0.0004) filmCur=target;
        renderFilm(filmCur,time||0);
      }
    }
  }
  if(reduced){
    /* static, readable fallback: assembled product, finale visible via CSS */
    filmShadeName.textContent=SHADES[0].name;
    if(filmBar) filmBar.style.display="none";
  } else {
    addTicker(frame);
  }
})();

/* bottom nav active state */
$$("#bottomNav .bn[href]").forEach(function(a){
  a.addEventListener("click", function(){
    $$("#bottomNav .bn").forEach(function(x){x.classList.remove("on")});
    a.classList.add("on");
  });
});

/* ============================================================
   CAPPED CINEMATIC SCROLL — fixed maximum scroll velocity.
   However hard the user yanks (wheel, touch flick, keys or
   scrollbar drag), the page glides at a capped cinematic pace
   so every animation plays in front of their eyes. Input only
   moves a target; the rendered position chases it with a
   per-frame delta clamp. Anchor/nav jumps glide faster.
   ============================================================ */
(function(){
  if(reduced) return;
  var maxSpeed = window.innerWidth<=820 ? 1150 : 1350; /* px per second */
  var renderedY = window.scrollY, targetY = window.scrollY;
  var fast = false, applying = false, lastT = performance.now(), lastApplied = -1;
  function applyScroll(){
    applying = true; lastApplied = renderedY;
    window.scrollTo({top:renderedY,behavior:"instant"});
    requestAnimationFrame(function(){ applying = false; });
  }
  function maxScroll(){ return Math.max(0, document.documentElement.scrollHeight - window.innerHeight); }
  function clampY(y){ return Math.min(maxScroll(), Math.max(0, y)); }
  function locked(){
    return document.body.style.overflow === "hidden";
  }
  function setTarget(y, isFast){
    /* cap how far ahead input can queue, so a huge yank glides
       through the film and then holds, instead of running away */
    var ahead = window.innerHeight * 2.6;
    y = clampY(y);
    if(!isFast) y = Math.min(renderedY + ahead, Math.max(renderedY - ahead, y));
    targetY = y;
    fast = !!isFast;
  }
  window.__glideTo = function(y, isFast){ setTarget(y, isFast); };
  window.__glideToElement = function(el, isFast){
    if(!el) return;
    var y = el.getBoundingClientRect().top + window.scrollY - 64;
    setTarget(y, isFast);
  };
  window.__scrollCap = {
    get rendered(){ return renderedY; },
    get target(){ return targetY; },
    get maxSpeed(){ return maxSpeed; }
  };
  /* the chase loop: damped, delta-clamped, time-based */
  addTicker(function(now){
    var dt = Math.min(0.05, Math.max(0.001, ((now||performance.now()) - lastT)/1000));
    lastT = now || performance.now();
    if(locked()){ renderedY = window.scrollY; targetY = renderedY; return; }
    var diff = targetY - renderedY;
    if(Math.abs(diff) < 0.4){
      if(renderedY !== targetY){
        renderedY = targetY;
        applyScroll();
      }
      fast = false;
      return;
    }
    var cap = (fast ? maxSpeed*2.6 : maxSpeed) * dt;
    var step = diff * (1 - Math.exp(-dt * 16));
    if(step > cap) step = cap;
    if(step < -cap) step = -cap;
    if(Math.abs(step) < 0.6) step = diff > 0 ? Math.min(0.6, diff) : Math.max(-0.6, diff);
    renderedY += step;
    applyScroll();
  });
  /* wheel */
  window.addEventListener("wheel", function(e){
    if(e.ctrlKey || locked()) return;
    if(e.target.closest && e.target.closest(".rail,.cats,.so-scroll,.bag-items,.modal-card,#drawer,#searchOverlay,#menu")) return;
    e.preventDefault();
    var d = e.deltaY;
    if(e.deltaMode === 1) d *= 33;
    else if(e.deltaMode === 2) d *= window.innerHeight;
    setTarget(targetY + d, false);
  }, {passive:false});
  /* touch swipe + flick momentum */
  var touchY = null, touchX = null, touchT = 0, touchVel = 0, touchActive = false;
  window.addEventListener("touchstart", function(e){
    if(locked() || e.touches.length !== 1){ touchActive = false; return; }
    if(e.target.closest && e.target.closest(".rail,.cats,.so-scroll,.bag-items,.modal-card,#drawer,#searchOverlay,#menu,input,textarea,select")){ touchActive = false; return; }
    touchActive = true;
    touchY = e.touches[0].clientY; touchX = e.touches[0].clientX;
    touchT = performance.now(); touchVel = 0;
  }, {passive:true});
  window.addEventListener("touchmove", function(e){
    if(!touchActive || locked() || e.touches.length !== 1) return;
    var y = e.touches[0].clientY, x = e.touches[0].clientX;
    var dy = touchY - y, dx = touchX - x;
    if(Math.abs(dx) > Math.abs(dy) * 1.6) return; /* horizontal gesture: leave it */
    e.preventDefault();
    var now = performance.now(), dt = Math.max(1, now - touchT);
    touchVel = touchVel*0.7 + (dy/dt*1000)*0.3;
    touchY = y; touchX = x; touchT = now;
    setTarget(targetY + dy*1.9, false);
  }, {passive:false});
  window.addEventListener("touchend", function(){
    if(!touchActive) return;
    touchActive = false;
    if(Math.abs(touchVel) > 240) setTarget(targetY + touchVel*0.42, false); /* flick glide, still capped */
  }, {passive:true});
  /* keyboard */
  window.addEventListener("keydown", function(e){
    if(locked() || e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target;
    if(t && (t.tagName==="INPUT" || t.tagName==="TEXTAREA" || t.tagName==="SELECT" || t.isContentEditable)) return;
    var vh = window.innerHeight, handled = true;
    if(e.key==="PageDown") setTarget(targetY + vh*0.92, false);
    else if(e.key==="PageUp") setTarget(targetY - vh*0.92, false);
    else if(e.key===" " && !(t && t.tagName==="BUTTON")) setTarget(targetY + (e.shiftKey ? -vh*0.92 : vh*0.92), false);
    else if(e.key==="ArrowDown") setTarget(targetY + 140, false);
    else if(e.key==="ArrowUp") setTarget(targetY - 140, false);
    else if(e.key==="End") setTarget(maxScroll(), true);
    else if(e.key==="Home") setTarget(0, true);
    else handled = false;
    if(handled) e.preventDefault();
  });
  /* scrollbar drag / any native jump: hold position, glide there capped */
  window.addEventListener("scroll", function(){
    if(applying || locked()) return;
    var y = window.scrollY;
    if(Math.abs(y - lastApplied) < 4) return; /* our own glide echo */
    if(Math.abs(y - renderedY) > 3){
      setTarget(y, Math.abs(y - renderedY) > window.innerHeight*3);
      applyScroll();
    }
  }, {passive:true});
  /* anchors glide (faster), never teleport past the film */
  $$('a[href^="#"]').forEach(function(a){
    a.addEventListener("click", function(e){
      var id = a.getAttribute("href").slice(1);
      if(!id) return;
      var el = document.getElementById(id);
      if(!el) return;
      e.preventDefault();
      window.__glideToElement(el, true);
    });
  });
  window.addEventListener("resize", function(){
    maxSpeed = window.innerWidth<=820 ? 1150 : 1350;
    targetY = clampY(targetY);
    renderedY = clampY(renderedY);
  });
})();
}
