const apiURL="https://api.npoint.io/433d2b54b3c3bb324e23";
let ilanlar=[];
let gorevler=JSON.parse(localStorage.getItem("gorevler"))||[];

const ilanListesi=document.getElementById("ilanListesi");
const gorevListesi=document.getElementById("gorevListesi");
const statusBar=document.getElementById("statusBar");

function updateStatus(){
if(!navigator.onLine){
statusBar.textContent="🔴 Çevrimdışı Mod - Son Veriler Gösteriliyor";
statusBar.className="offline";
ilanlar=JSON.parse(localStorage.getItem("sonVeriler"))||[];
displayIlanlar(ilanlar);
}else{
statusBar.textContent="🟢 Sistem Aktif - Online";
statusBar.className="online";
}
}

window.addEventListener("online",updateStatus);
window.addEventListener("offline",updateStatus);

fetch(apiURL)
.then(res=>res.json())
.then(data=>{
ilanlar=data;
localStorage.setItem("sonVeriler",JSON.stringify(data));
displayIlanlar(ilanlar);
})
.catch(()=>{
ilanlar=JSON.parse(localStorage.getItem("sonVeriler"))||[];
displayIlanlar(ilanlar);
});

function displayIlanlar(data){
ilanListesi.innerHTML="";
data.forEach(item=>{
const card=document.createElement("div");
card.className="card";
card.innerHTML=`
<h3>${item.title}</h3>
<p>${item.description}</p>
<p><strong>Kategori:</strong> ${item.category}</p>
<button onclick="gorevEkle('${item.title}')">Ben Üstleniyorum</button>
`;
ilanListesi.appendChild(card);
});
}

function gorevEkle(title){
if(!gorevler.includes(title)){
gorevler.push(title);
localStorage.setItem("gorevler",JSON.stringify(gorevler));
displayGorevler();
}
}

function displayGorevler(){
gorevListesi.innerHTML="";
gorevler.forEach(g=>{
const p=document.createElement("p");
p.textContent=g;
gorevListesi.appendChild(p);
});
}

displayGorevler();
updateStatus();