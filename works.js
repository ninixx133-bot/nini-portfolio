/* ===== 只需要改這個檔案 =====
   1. 影片放 assets/hero/，圖片放 assets/works/專案名/，檔名對應下面的路徑
   2. 找不到的檔案會自動顯示示意色塊，網站不會壞
   3. 新增專案：複製一整個 { ... } 區塊，改 id 與內容
   4. YouTube：motion 填 yt:"影片ID"（網址 v= 後面那串；Shorts 是 /shorts/ 後面那串）
   5. 本機影片：改填 file:"路徑.mp4", poster:"封面.jpg"；橫式影片加 wide:true */
const SITE={
  name:"nini",
  tag:"Quiet visuals and motion for small brands.",
  sub:"(把品牌日常，剪成有呼吸感的畫面)",
  about:"台中的動態剪輯與平面設計。幫中小品牌做社群視覺，從企劃到後製，少量拍攝可加購。（請換成你的自我介紹）",
  city:"Taichung", year:"2026",
  email:"niniworks0@gmail.com",
  ig:"https://www.instagram.com/eunnx.x11/",
  threads:"https://www.threads.com/@eunnx.x11?hl=zh-tw",
  line:"https://line.me/R/ti/p/@700orksp"
};
/* 首頁輪播影片：建議 3–5 支，每支 5–8 秒，1080p 以下，每支 3–5MB，靜音 */
const HERO=[
  {src:"assets/hero/01.mp4",poster:"assets/hero/01.jpg"},
  {src:"assets/hero/02.mp4",poster:"assets/hero/02.jpg"},
  {src:"assets/hero/03.mp4",poster:"assets/hero/03.jpg"}
];
const WORKS=[
{id:"CLIN",title:"CLIN",desc:"雙服飾品牌的社群營運",year:"進行中",
 role:"企劃／視覺／動態剪輯／拍攝／社群",term:"任職期間",platform:"IG／Threads／限動",volume:"每月 X 支（請填寫）",
 text:"同時營運兩個服飾品牌，各自維持調性。",
 cover:"assets/works/clin-pablo/cover.jpg",motion:[],graphic:[],feed:[]},

{id:"Pablo",title:"Pablo",desc:"雙服飾品牌的社群營運",year:"進行中",
 role:"企劃／視覺／動態剪輯／拍攝／社群",term:"任職期間",platform:"IG／Threads／限動",volume:"每月 X 支（請填寫）",
 text:"同時營運兩個服飾品牌，各自維持調性。",
 cover:"assets/works/clin-pablo/cover.jpg",motion:[],graphic:[],feed:[]},

{id:"mybra",title:"MyBra 內衣品牌",desc:"動態與平面視覺、季度專案",year:"20XX",
 role:"動態設計／平面視覺／季度企劃／拍攝／後製",term:"合作期間（請填寫）",platform:"IG／Threads／限動",volume:"每月 X 支（請填寫）",
 text:"品牌需求與你的做法寫在這裡，3 到 5 句。",
 cover:"assets/works/mybra/cover.jpg",
 motion:[{yt:"",cap:"品牌形象短片"},{file:"assets/works/mybra/reel2.mp4",poster:"assets/works/mybra/reel2.jpg",cap:"新品 Reels"}],
 graphic:[{src:"assets/works/mybra/g1.jpg",ratio:"3/4",cap:"活動海報"},{src:"assets/works/mybra/g2.jpg",ratio:"1/1",cap:"貼文版型"}],
 feed:["assets/works/mybra/f1.jpg","assets/works/mybra/f2.jpg","assets/works/mybra/f3.jpg"]},

{id:"clinic-ip",title:"醫美 IP 企劃",desc:"IP 規劃、拍攝與後製",year:"20XX",
 role:"IP 企劃／拍攝／後製",term:"合作期間（請填寫）",platform:"IG／短影音",volume:"每月 X 支（請填寫）",
 text:"品牌需求與你的做法寫在這裡，3 到 5 句。",
 cover:"assets/works/clinic-ip/cover.jpg",motion:[],graphic:[],feed:[]},
];

