var WA_NUMBER="6283820575846"; // nomor WhatsApp TROPICUTS (format 62...)
var PRICE=15000;
var MENU=[
{id:"tm",foto:"https://cdn.phototourl.com/anon/2026-11-28-b7ac6df2-d30e-4a0c-a024-f923364c86fb.png",img:"tropical-mix",bg:"#ffe3e6",ic:["Semangka","Melon","Pepaya"],name:"Tropical Mix",desc:"Semangka, melon, dan pepaya"},
{id:"sm",foto:"https://cdn.phototourl.com/anon/2026-11-28-fd3609a3-4c97-4ebf-ae74-b4965d595831.png",img:"sunny-mango",bg:"#fff1c9",ic:["Mangga","Melon"],name:"Sunny Mango",desc:"Mangga dan melon"},
{id:"sf",foto:"https://cdn.phototourl.com/anon/2026-11-28-84757490-79c6-4603-a8da-c4ac5aa7e022.webp",img:"sweet-fresh",bg:"#fff8c2",ic:["Nanas","Semangka","Pepaya"],name:"Sweet & Fresh",desc:"Nanas, semangka, dan pepaya"},
{id:"cf",foto:"https://cdn.imagetourls.com/uploads/tyImg/6bnArfkX.png",img:"choco-fruit-cup",bg:"#e9f6d8",ic:["Pisang","Melon","Buah naga"],name:"Choco Fruit Cup",desc:"Pisang, melon, dan buah naga"},
{id:"my",foto:"https://cdn.imagetourls.com/uploads/tyImg/1hzHawiGY.webp",img:"mix-your-own",bg:"#fde0ef",ic:["Mangga","Buah naga","Nanas"],name:"Mix Your Own",desc:"Pilih sendiri kombinasi buahnya",mix:true}
];
var FRUITS=["Semangka","Melon","Pepaya","Nanas","Mangga","Pisang","Buah naga"];
var slug=function(t){return t.toLowerCase().replace(/ /g,"-")};
var SV=function(b){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+b+'</svg>'};
var FRUIT_SVG={
"Semangka":SV('<path d="M8 32A42 42 0 0 0 92 32Z" fill="#2e8b4a"/><path d="M14 32A36 36 0 0 0 86 32Z" fill="#d6f0b0"/><path d="M19 32A31 31 0 0 0 81 32Z" fill="#ff4d62"/><g fill="#2a1a1a"><ellipse cx="36" cy="46" rx="2.4" ry="4" transform="rotate(-20 36 46)"/><ellipse cx="50" cy="56" rx="2.4" ry="4"/><ellipse cx="64" cy="46" rx="2.4" ry="4" transform="rotate(20 64 46)"/><ellipse cx="43" cy="40" rx="2.2" ry="3.6"/><ellipse cx="58" cy="40" rx="2.2" ry="3.6"/></g>'),
"Melon":SV('<circle cx="50" cy="50" r="42" fill="#7cc04a"/><circle cx="50" cy="50" r="36" fill="#e4f3a6"/><circle cx="50" cy="50" r="18" fill="#fff4c9"/><g fill="#f1e2a0"><ellipse cx="44" cy="46" rx="2" ry="4"/><ellipse cx="56" cy="46" rx="2" ry="4"/><ellipse cx="50" cy="56" rx="2" ry="4"/><ellipse cx="50" cy="42" rx="2" ry="4"/></g>'),
"Pepaya":SV('<ellipse cx="50" cy="52" rx="30" ry="42" fill="#f08a24"/><ellipse cx="50" cy="52" rx="25" ry="37" fill="#ffae4a"/><ellipse cx="50" cy="52" rx="12" ry="22" fill="#e86f1c"/><g fill="#2a1a1a"><circle cx="46" cy="42" r="3"/><circle cx="54" cy="46" r="3"/><circle cx="46" cy="53" r="3"/><circle cx="54" cy="59" r="3"/><circle cx="48" cy="64" r="3"/></g>'),
"Nanas":SV('<circle cx="50" cy="50" r="42" fill="#e5a91d"/><circle cx="50" cy="50" r="36" fill="#ffe066"/><g stroke="#f3c630" stroke-width="2.5"><path d="M50 14V86M14 50H86M25 25L75 75M75 25L25 75"/></g><circle cx="50" cy="50" r="10" fill="#f6c936"/>'),
"Mangga":SV('<ellipse cx="50" cy="56" rx="32" ry="40" transform="rotate(-25 50 56)" fill="#ffb02e"/><ellipse cx="42" cy="66" rx="20" ry="26" transform="rotate(-25 42 66)" fill="#f5603f" opacity=".55"/><ellipse cx="38" cy="38" rx="7" ry="12" transform="rotate(-25 38 38)" fill="#fff" opacity=".35"/><path d="M62 16Q78 6 90 14Q76 26 62 16Z" fill="#3f9b4a"/><path d="M62 16Q56 22 58 28" stroke="#6b4a1f" stroke-width="3" fill="none"/>'),
"Pisang":SV('<path d="M12 58Q48 100 90 36Q96 28 88 28Q58 78 24 44Q10 46 12 58Z" fill="#ffd93b" stroke="#c99a12" stroke-width="2.5" stroke-linejoin="round"/><path d="M88 28L92 20" stroke="#6b4a1f" stroke-width="4" stroke-linecap="round"/><path d="M26 52Q54 80 82 40" stroke="#f3bd1a" stroke-width="2" fill="none"/>'),
"Buah naga":SV('<ellipse cx="50" cy="54" rx="36" ry="40" fill="#e0237f"/><path d="M14 40L4 34L16 30ZM86 40L96 34L84 30ZM50 14L44 4L56 4Z" fill="#43a047"/><ellipse cx="50" cy="54" rx="29" ry="33" fill="#fff"/><g fill="#1a1a1a"><circle cx="40" cy="44" r="1.8"/><circle cx="56" cy="40" r="1.8"/><circle cx="64" cy="54" r="1.8"/><circle cx="48" cy="58" r="1.8"/><circle cx="36" cy="64" r="1.8"/><circle cx="58" cy="68" r="1.8"/><circle cx="48" cy="32" r="1.8"/><circle cx="68" cy="38" r="1.8"/><circle cx="32" cy="52" r="1.8"/><circle cx="50" cy="72" r="1.8"/></g>')
};
var FRUIT_BG={"Semangka":"#ffe3e6","Melon":"#eef7cf","Pepaya":"#ffe8cf","Nanas":"#fff6bf","Mangga":"#fff0c4","Pisang":"#fff7c9","Buah naga":"#fde0ef"};
var FRUIT_IMG={
"Semangka":"https://cdn.phototourl.com/anon/2026-11-28-db6fa32a-403d-4617-9816-a1fd164f5727.jpg",
"Melon":"https://cdn.phototourl.com/anon/2026-11-28-c66cd215-f357-44fd-8424-1c173882a8f1.jpg",
"Pepaya":"https://cdn.phototourl.com/anon/2026-11-28-3aff4b4e-fa7d-4049-8ef7-5c6909c8b1e0.webp",
"Nanas":"https://cdn.phototourl.com/anon/2026-11-28-47e9a880-b7b8-4f48-87fa-a6b5f88c4cfe.png",
"Mangga":"https://cdn.phototourl.com/anon/2026-11-28-9bbbd947-ebb3-4c9f-9d94-272cd9f90aee.jpg",
"Pisang":"https://cdn.phototourl.com/anon/2026-11-28-aaae20c0-9c11-49aa-8334-15e4af0f9d2f.jpg",
"Buah naga":"https://cdn.phototourl.com/anon/2026-11-28-fbb160c4-8be1-42e8-9b8a-0c018f09b29a.jpg"
};
// foto asli ditampilkan sesuai urutan daftar buah; ilustrasi SVG hanya muncul kalau foto gagal dimuat.
var IMGERR='onerror="var p=this.parentNode;this.remove();if(!p.children.length)p.parentNode.classList.add(\'nofoto\')"';
var imgs=function(names){return '<div class="pics n'+names.length+'">'+names.map(function(n){return '<img src="'+FRUIT_IMG[n]+'" alt="'+n+'" loading="lazy" '+IMGERR+'>'}).join("")+'</div>'};
var photo=function(alt,names,bg){return '<div class="ph" role="img" aria-label="'+alt+'" style="background:'+bg+'">'+imgs(names)+'<div class="ic">'+names.map(function(n){return FRUIT_SVG[n]}).join("")+'</div></div>'};
// gambar produk: foam tray berisi potongan buah sesuai menu
var CUBE={
"Semangka":function(x,y){return '<rect x="'+x+'" y="'+y+'" width="30" height="30" rx="6" fill="#ff4d62"/><rect x="'+x+'" y="'+(y+25)+'" width="30" height="5" rx="2" fill="#2e8b4a"/><ellipse cx="'+(x+10)+'" cy="'+(y+10)+'" rx="1.6" ry="2.8" fill="#2a1a1a"/><ellipse cx="'+(x+21)+'" cy="'+(y+15)+'" rx="1.6" ry="2.8" fill="#2a1a1a"/><ellipse cx="'+(x+12)+'" cy="'+(y+20)+'" rx="1.6" ry="2.8" fill="#2a1a1a"/>'},
"Melon":function(x,y){return '<rect x="'+x+'" y="'+y+'" width="30" height="30" rx="6" fill="#cfe98f"/><rect x="'+(x+5)+'" y="'+(y+5)+'" width="20" height="20" rx="4" fill="#e6f5b8"/>'},
"Pepaya":function(x,y){return '<rect x="'+x+'" y="'+y+'" width="30" height="30" rx="6" fill="#ff9d3b"/><rect x="'+(x+5)+'" y="'+(y+5)+'" width="20" height="20" rx="4" fill="#ffb65e"/>'},
"Nanas":function(x,y){return '<rect x="'+x+'" y="'+y+'" width="30" height="30" rx="6" fill="#ffd93b"/><path d="M'+(x+8)+' '+(y+6)+'V'+(y+24)+'M'+(x+15)+' '+(y+6)+'V'+(y+24)+'M'+(x+22)+' '+(y+6)+'V'+(y+24)+'" stroke="#f0b81a" stroke-width="2" stroke-linecap="round"/>'},
"Mangga":function(x,y){return '<rect x="'+x+'" y="'+y+'" width="30" height="30" rx="6" fill="#ffb02e"/><rect x="'+(x+4)+'" y="'+(y+4)+'" width="12" height="8" rx="4" fill="#fff" opacity=".35"/>'},
"Pisang":function(x,y){return '<rect x="'+x+'" y="'+y+'" width="30" height="30" rx="15" fill="#fff0b0"/><circle cx="'+(x+15)+'" cy="'+(y+15)+'" r="9" fill="#ffe58a"/><circle cx="'+(x+15)+'" cy="'+(y+15)+'" r="2.4" fill="#b88a2a"/>'},
"Buah naga":function(x,y){return '<rect x="'+x+'" y="'+y+'" width="30" height="30" rx="6" fill="#e0237f"/><g fill="#1a1a1a"><circle cx="'+(x+9)+'" cy="'+(y+9)+'" r="1.5"/><circle cx="'+(x+20)+'" cy="'+(y+12)+'" r="1.5"/><circle cx="'+(x+12)+'" cy="'+(y+21)+'" r="1.5"/><circle cx="'+(x+23)+'" cy="'+(y+23)+'" r="1.5"/></g>'}
};
var trayImg=function(names){var g="";for(var r=0;r<3;r++)for(var k=0;k<4;k++){g+=CUBE[names[(r*4+k+r)%names.length]](26+k*36,26+r*36)}
 return '<svg viewBox="0 0 200 160" aria-hidden="true"><rect x="10" y="14" width="180" height="132" rx="16" fill="#f6f3ec" stroke="#d6cfbd" stroke-width="3"/>'+g+'<path d="M16 22L96 14L66 146L16 146Z" fill="#fff" opacity=".18"/></svg>'};
var menuPic=function(alt,names,bg,foto){return '<div class="ph ptray" role="img" aria-label="'+alt+'" style="background:'+bg+'"><div class="pics n1"><img src="'+foto+'" alt="'+alt+'" loading="lazy" '+IMGERR+'></div><div class="ic">'+trayImg(names)+'</div></div>'};
var SAUCES=["Tanpa saus","Yogurt","Madu","SKM"];
var cart=[];
var rp=function(n){return "Rp"+n.toLocaleString("id-ID")};
var $=function(i){return document.getElementById(i)};

$("fruitGrid").innerHTML=FRUITS.map(function(f){return '<figure class="fruit">'+photo(f,[f],FRUIT_BG[f])+'<figcaption>'+f+'</figcaption></figure>'}).join("");

// tray dekoratif
var cols=["#ff6b6b","#ffc93c","#ff8a3d","#f0467b","#7bc96f","#ffd966","#ff8a5b","#e8559a"];
var ems=["🍉","🥭","🍈","🍍","🍌","🐉","🍉","🥭","🍈","🍍","🍌","🍉"];
$("trayGrid").innerHTML=ems.map(function(e,i){return '<div class="cube" style="background:'+cols[i%cols.length]+'33">'+e+'</div>'}).join("");

// kartu menu
$("menuCards").innerHTML=MENU.map(function(m){
 var mix=m.mix?'<div class="mix" id="mixbox">'+FRUITS.map(function(f){return '<label><input type="checkbox" value="'+f+'">'+f+'</label>'}).join("")+'</div>':"";
 return '<div class="card">'+menuPic(m.name,m.ic,m.bg,m.foto)+'<h3>'+m.name+'</h3><p>'+m.desc+'</p>'+mix+
 '<label style="font-size:.85rem">Saus <select id="s_'+m.id+'" style="width:100%;padding:6px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink)">'+SAUCES.map(function(s){return '<option>'+s+'</option>'}).join("")+'</select></label>'+
 '<div class="price">'+rp(PRICE)+' / tray</div><button data-id="'+m.id+'">Tambah ke keranjang</button></div>'}).join("");

document.querySelectorAll("#menuCards button").forEach(function(b){b.onclick=function(){
 var m=MENU.filter(function(x){return x.id===b.dataset.id})[0],sauce=$("s_"+m.id).value,detail=m.desc;
 if(m.mix){var sel=[].slice.call(document.querySelectorAll("#mixbox input:checked")).map(function(i){return i.value});
  if(sel.length<2){alert("Pilih minimal 2 buah untuk Mix Your Own.");return}
  detail=sel.join(", ")}
 var key=m.id+"|"+detail+"|"+sauce,ex=cart.filter(function(c){return c.key===key})[0];
 if(ex)ex.q++;else cart.push({key:key,name:m.name,detail:detail,sauce:sauce,q:1});
 render();$("drawer").classList.add("open")}});

function render(){
 var n=0,t=0;
 $("items").innerHTML=cart.length?cart.map(function(c,i){n+=c.q;t+=c.q*PRICE;
  return '<div class="row"><div><b>'+c.name+'</b><small>'+c.detail+' · '+c.sauce+'</small></div><div class="qty"><button data-i="'+i+'" data-d="-1" aria-label="Kurangi">−</button><span>'+c.q+'</span><button data-i="'+i+'" data-d="1" aria-label="Tambah">+</button></div></div>'}).join(""):'<p class="empty">Keranjang masih kosong. Pilih menu dulu, ya.</p>';
 $("cnt").textContent=n;$("total").textContent=rp(t);
 document.querySelectorAll(".qty button").forEach(function(b){b.onclick=function(){
  var c=cart[+b.dataset.i];c.q+=+b.dataset.d;if(c.q<1)cart.splice(+b.dataset.i,1);render()}})}
render();

$("openCart").onclick=function(){$("drawer").classList.add("open")};
$("closeCart").onclick=function(){$("drawer").classList.remove("open")};
var d=new Date();d.setDate(d.getDate()+1);$("tgl").min=d.toISOString().slice(0,10);

$("wa").onclick=function(){
 if(!cart.length){alert("Keranjang masih kosong.");return}
 if(!$("nama").value.trim()||!$("tgl").value){alert("Isi nama dan tanggal ambil dulu.");return}
 var t=0,lines=cart.map(function(c){t+=c.q*PRICE;return "- "+c.q+"x "+c.name+" ("+c.detail+"), "+c.sauce});
 var msg="Halo TROPICUTS, saya mau pre-order:\n"+lines.join("\n")+"\nTotal: "+rp(t)+"\nNama: "+$("nama").value.trim()+"\nTanggal ambil: "+$("tgl").value+"\nCatatan: "+($("cat").value.trim()||"-");
 window.open("https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent(msg),"_blank")};
