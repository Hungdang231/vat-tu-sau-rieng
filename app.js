let data=[],activeGroup="Tất cả",favorites=new Set(JSON.parse(localStorage.getItem("durian-favs")||"[]")),onlyFav=false;
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const groups=["Tất cả",...new Set([])];
function allGroups(){return ["Tất cả",...Array.from(new Set(data.map(s=>s.group))).sort((a,b)=>a.localeCompare(b,"vi"))]}
function rowKey(s,i){return `${s.id}-${i}`}
function flatten(){let a=[];data.forEach(s=>s.rows.forEach((r,i)=>a.push({s,r,i,key:rowKey(s,i)})));return a}
function primary(r){return r[0]||"Thông tin"}
function renderFilters(){
 $("filters").innerHTML=allGroups().map(g=>`<button class="chip ${g===activeGroup?"active":""}" data-group="${esc(g)}">${esc(g)}</button>`).join("");
 $("filters").querySelectorAll("button").forEach(b=>b.onclick=()=>{activeGroup=b.dataset.group;renderFilters();render()});
}
function render(){
 const q=$("q").value.trim().toLocaleLowerCase("vi");
 const rows=flatten().filter(x=>(activeGroup==="Tất cả"||x.s.group===activeGroup)&&(!onlyFav||favorites.has(x.key))&&(!q||[x.s.title,x.s.group,...x.s.headers,...x.r].join(" ").toLocaleLowerCase("vi").includes(q)));
 $("count").textContent=`${rows.length} kết quả`;
 $("favOnly").classList.toggle("active",onlyFav);$("favOnly").textContent=onlyFav?"★ Đang xem yêu thích":"☆ Yêu thích";
 $("results").innerHTML=rows.length?rows.map(x=>`<article class="card" data-key="${x.key}"><div class="cardtop"><h3>${esc(primary(x.r))}</h3><span class="tag">${esc(x.s.group)}</span></div><div class="preview">${esc(x.s.title)} · ${esc(x.r.slice(1).join(" · ").slice(0,240))}</div></article>`).join(""):`<div class="empty">Không tìm thấy kết quả phù hợp.</div>`;
 $("results").querySelectorAll(".card").forEach(card=>card.onclick=()=>{let x=rows.find(x=>x.key===card.dataset.key);if(x)showDetail(x)});
}
function showDetail(x){
 const saved=favorites.has(x.key);
 $("detail").hidden=false;
 $("detail").innerHTML=`<div class="detailhead"><button id="back">‹ Quay lại</button><strong>Chi tiết vật tư</strong></div><div class="detailbody"><div class="tag">${esc(x.s.title)}</div><div class="detailtitle">${esc(primary(x.r))}</div>${x.r.map((v,i)=>`<div class="field"><label>${esc(x.s.headers[i]||"Thông tin")}</label><div>${esc(v||"Chưa có thông tin")}</div></div>`).join("")}<button class="action" id="save">${saved?"★ Bỏ yêu thích":"☆ Thêm yêu thích"}</button></div>`;
 $("back").onclick=()=>$("detail").hidden=true;
 $("save").onclick=()=>{if(favorites.has(x.key))favorites.delete(x.key);else favorites.add(x.key);localStorage.setItem("durian-favs",JSON.stringify([...favorites]));showDetail(x);render()};
}
$("q").addEventListener("input",render);$("clear").onclick=()=>{$("q").value="";render();$("q").focus()};
$("favOnly").onclick=()=>{onlyFav=!onlyFav;render()};
fetch("catalog.json?rev=20261221-1",{cache:"no-store"}).then(r=>r.json()).then(j=>{data=j;renderFilters();render()}).catch(()=>{$("count").textContent="Không tải được dữ liệu. Hãy kết nối Internet và tải lại app."});
if("serviceWorker" in navigator)window.addEventListener("load",async()=>{
 try{
  const reg=await navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"});
  // Kiểm tra phiên bản mới mỗi lần mở app; không đụng tới localStorage hay IndexedDB.
  const checkForAppUpdate=()=>reg.update().catch(()=>{});
  checkForAppUpdate();
  window.addEventListener("pageshow",checkForAppUpdate);
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")checkForAppUpdate()});
  let reloading=false;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{
   if(reloading)return;
   reloading=true;
   window.location.reload();
  });
 }catch(err){console.warn("Không kiểm tra được bản cập nhật:",err)}
});
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);
const standalone=window.matchMedia("(display-mode: standalone)").matches||navigator.standalone;
if(isIOS&&!standalone){$("installHelp").style.display="block";$("installHelp").innerHTML="<b>Cài lên màn hình chính:</b> mở bằng Safari → nút Chia sẻ → Thêm vào Màn hình chính → Thêm. Sau đó mở bằng biểu tượng app."}
