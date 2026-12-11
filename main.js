/* ===== 圖鑑資料（影片請直接在 index.html 修改） =====
   img 填入圖片路徑，例如 "assets/mushroom.png"；留空會顯示 emoji */
const CFG={
    dex:{
        "食材":[
            {n:"番茄",e:"🍅",img:"assets/pic/Ingr/tomato.png",d:{"種類":"蔬果","來源":"番茄怪","出現樓層":"第 1 層起"},t:""},
            {n:"紅蘿蔔",e:"🥕",img:"assets/pic/Ingr/carrot.png",d:{"種類":"蔬果","來源":"紅蘿蔔怪、馬鈴薯怪","出現樓層":"第 1 層起"},t:""},
            {n:"馬鈴薯",e:"🥔",img:"assets/pic/Ingr/potato.png",d:{"種類":"蔬果","來源":"馬鈴薯怪、衝鋒山豬、震地蠻牛","出現樓層":"第 1 層起"},t:""},
            {n:"蘑菇",e:"🍄‍🟫",img:"assets/pic/Ingr/mushroom.png",d:{"種類":"蔬果","來源":"蘑菇怪、紅蘿蔔怪、衝鋒山豬、震地蠻牛","出現樓層":"第 1 層起"},t:""},
            {n:"香草",e:"🌿",img:"assets/pic/Ingr/vanilla.png",d:{"種類":"香料","來源":"蘑菇怪、啄刃鬥雞、厚毛鐵頭羊","出現樓層":"第 1 層起"},t:""},
            {n:"洋蔥",e:"🧅",img:"assets/pic/Ingr/onion.png",d:{"種類":"蔬果","來源":"馬鈴薯怪、衝鋒山豬、厚毛鐵頭羊、震地蠻牛","出現樓層":"第 1 層起"},t:""},
            {n:"雞肉",e:"🍗",img:"",d:{"種類":"肉品","來源":"啄刃鬥雞","出現樓層":"第 11 層起"},t:""},
            {n:"豬肉",e:"🐖",img:"assets/pic/Ingr/pork.png",d:{"種類":"肉品","來源":"衝鋒山豬","出現樓層":"第 11 層起"},t:""},
            {n:"羊肉",e:"🐑",img:"",d:{"種類":"肉品","來源":"厚毛鐵頭羊","出現樓層":"第 11 層起"},t:""},
            {n:"牛肉",e:"🥩",img:"assets/pic/Ingr/beef.png",d:{"種類":"肉品","來源":"震地蠻牛","出現樓層":"第 11 層起"},t:""},
            {n:"蘋果",e:"🍎",img:"",d:{"種類":"蔬果","來源":"果蝠","出現樓層":"第 21–30 層"},t:""},

        ],
        "料理":[
        ],
        "怪物":[
            {n:"番茄怪",e:"🍅",img:"assets/pic/mob/tomato.png",d:{"行為":"近身短撲","掉落":"番茄","出現樓層":"第 1 層起"},t:""},
            {n:"紅蘿蔔怪",e:"🥕",img:"assets/pic/mob/carrot.png",d:{"行為":"7 公尺直線衝鋒","掉落":"紅蘿蔔、香草、蘑菇","出現樓層":"第 1 層起"},t:""},
            {n:"馬鈴薯怪",e:"🥔",img:"assets/pic/mob/potato.png",d:{"行為":"拍地範圍攻擊,不可彈反","掉落":"馬鈴薯、紅蘿蔔、洋蔥","出現樓層":"第 1 層起"},t:""},
            {n:"蘑菇怪",e:"🍄‍🟫",img:"assets/pic/mob/mushroom.png",d:{"行為":"10 公尺外噴孢子;玩家靠近會後退","掉落":"蘑菇、香草","出現樓層":"第 2 層起"},t:""},
            {n:"啄刃鬥雞",e:"🐓",img:"assets/pic/mob/chicken.png",d:{"行為":"跳躍游擊,二連啄後拍翅後撤","掉落":"雞肉、香草、番茄","出現樓層":"第 11 層起"},t:""},
            {n:"衝鋒山豬",e:"🐗",img:"assets/pic/mob/pig.png",d:{"行為":"長距離衝鋒,撲空會自己暈住","掉落":"豬肉、馬鈴薯、蘑菇、洋蔥","出現樓層":"第 11 層起"},t:""},
            {n:"厚毛鐵頭羊",e:"🐑",img:"assets/pic/mob/sheep.png",d:{"行為":"羊毛吸收 75% 傷害,打 4 下剃掉;頭槌擊退力大","掉落":"羊肉、香草、洋蔥","出現樓層":"第 11 層起"},t:""},
            {n:"震地蠻牛",e:"🐃",img:"assets/pic/mob/ox.png",d:{"行為":"踩地震波(可以跳過)與角掃","掉落":"牛肉、馬鈴薯、洋蔥、番茄、蘑菇","出現樓層":"第 11 層起,較少見"},t:""},
            {n:"果蝠",e:"🦇",img:"assets/pic/mob/bat.png",d:{"行為":"飛行:俯衝與丟水果彈","掉落":"蘋果","出現樓層":"第 21–30 層"},t:""},

        ]
    }
};

const $=s=>document.querySelector(s);
const modal=$("#modal"),mc=$("#mcontent");
/* 遊玩介紹：點擊卡片 → 放大播放該卡片的影片 */
document.querySelectorAll(".card").forEach(card=>{
    card.onclick=()=>{
        const src=card.querySelector("video").getAttribute("src");
        const title=card.querySelector("h3").textContent;
        const desc=card.querySelector("p").textContent;
        mc.innerHTML=`<div class="big"><video src="${src}" autoplay loop controls playsinline></video></div>
      <div class="body"><h3 style="margin:0;color:#5f7280">${title}</h3><p>${desc}</p></div>`;
        modal.classList.add("open");
    };
});

/* 圖鑑 */
let cur=Object.keys(CFG.dex)[0];
function render(){
    $("#tabs").innerHTML=Object.keys(CFG.dex).map(k=>`<button class="${k===cur?"on":""}" data-k="${k}">${k}</button>`).join("");
    $("#tabs").querySelectorAll("button").forEach(b=>b.onclick=()=>{cur=b.dataset.k;render()});
    $("#grid").innerHTML=CFG.dex[cur].map((x,i)=>`<div class="item" data-i="${i}"><div class="pic">${x.img?`<img src="${x.img}" alt="${x.n}">`:x.e}</div><strong>${x.n}</strong></div>`).join("");
    $("#grid").querySelectorAll(".item").forEach(el=>el.onclick=()=>{
        const x=CFG.dex[cur][el.dataset.i];
        mc.innerHTML=`<div class="big">${x.img?`<img src="${x.img}" alt="${x.n}">`:x.e}</div><div class="body"><h3 style="margin:0;color:#5f7280">${x.n}</h3><p>${x.t}</p><dl>${Object.entries(x.d).map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl></div>`;
        modal.classList.add("open");
    });
}
render();

/* 關閉彈窗 */
const close=()=>{modal.classList.remove("open");mc.innerHTML=""};
$("#close").onclick=close;
modal.onclick=e=>{if(e.target===modal)close()};
document.onkeydown=e=>{if(e.key==="Escape")close()};