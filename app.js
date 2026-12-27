/* ===== 연락처 (바꾸려면 여기와 index.html 두 곳의 전화번호·카카오 주소를 같이 고치세요) ===== */
var TEL="0313145864",TELV="031-314-5864",TEL2="01099895864",TELV2="010-9989-5864",KAKAO="https://pf.kakao.com/_lQaxbn/chat";

/* ===== 페이지 기본 정보 ===== */
var P={
 kids:{n:"어린이 공연",s:"어린이집 · 유치원",d:"아이들의 눈높이에 맞춘 참여형 마술 이야기 공연입니다. 함께 소리치고 따라 하며 이야기 속 주인공이 됩니다.",lead:"공연의 주인공은 바로 우리 아이들! 직접 참여해 함께 만들어 가는 체험형 공연 프로그램입니다.",who:"영유아 · 유치부",where:"원 내 강당 · 교실",prog:"마술 공연 5가지",img:"images/p_a56bdea52f.jpg"},
 street:{n:"거리 공연",s:"축제 · 행사",d:"누구나 함께 즐길 수 있는 거리 공연 탱쇼. 마술과 댄스, 불 퍼포먼스까지 관객과 함께 완성합니다.",lead:"지나가던 발걸음을 멈추게 하는 거리 공연. 장소가 어디든, 관객이 누구든 함께 즐길 수 있는 무대를 만듭니다.",who:"모든 연령",where:"거리 · 축제 · 야외 행사",prog:"탱쇼 · 방울가게",img:"images/p_d0aacd7fc8.jpg"},
 school:{n:"학교 공연",s:"학교 행사",d:"학교 행사와 교육 일정에 맞춰 진행하는 공연입니다. 라이트 픽쳐쇼와 방울가게, 두 가지 공연을 준비했어요.",lead:"학교 행사와 교육 일정에 맞춰 진행하는 공연. 라이트 픽쳐쇼와 방울가게, 두 가지 공연을 준비했어요.",who:"초등 · 중등",where:"강당 · 체육관 · 운동장",prog:"라이트 픽쳐쇼 · 방울가게",img:"images/p_018dc77e69.jpg"},
 library:{n:"도서관 공연",s:"무대 공연",d:"도서관에서 만나는 무대 공연. 라이트 픽쳐쇼와 방울가게를 준비했어요.",lead:"도서관에서 만나는 무대 공연. 라이트 픽쳐쇼와 방울가게, 두 가지 공연을 준비했어요.",who:"어린이 · 가족",where:"도서관 강당 · 문화행사실",prog:"라이트 픽쳐쇼 · 방울가게",img:"images/p_bd5e9989cd.jpg"},
 regular:{n:"정기공연",s:"키즈카페",d:"키즈카페에서 매주 토·일에 만나는 정기공연. 비눗방울, 불빛, 풍선, 마술 공연이 매주 바뀌며 찾아갑니다.",lead:"비눗방울, 불빛, 풍선, 마술 공연이 매주 주말 키즈카페로 찾아갑니다.",who:"키즈카페",where:"카페 안",prog:"매주 바뀌는 공연 4가지",img:"images/rg_team2.jpg"}
};
var K=["kids","street","school","library","regular"];

/* ===== 사진 ===== */
var IMG={"friend_0":"images/p_f18f797637.jpg","friend_2":"images/p_ce9f8cde82.jpg","friend_4":"images/p_4d9aed7501.jpg","friend_6":"images/p_ffd69d6e47.jpg","light_0":"images/p_b383c8ccc0.jpg","light_2":"images/p_018dc77e69.jpg","light_3":"images/p_bf9d1db3b1.jpg","light_4":"images/p_d0a58e54c3.jpg","bubble_0":"images/p_3f3ec56c7b.jpg","bubble_1":"images/p_a56bdea52f.jpg","bubble_2":"images/p_fb1e261681.jpg","bubble_3":"images/p_bd5e9989cd.jpg","balloon_0":"images/p_9daa6ead8b.jpg","balloon_3":"images/p_4573320617.jpg","balloon_4":"images/p_2c09ff2969.jpg","balloon_2":"images/p_0415f2fc7a.jpg","eulleo_0":"images/p_9331296e26.jpg","eulleo_1":"images/p_8c7295deb3.jpg","eulleo_2":"images/p_75b04a660e.jpg","eulleo_5":"images/p_6d9d51e3a7.jpg"};
var T_IMG={"tang_0":"images/p_d0aacd7fc8.jpg","tang_1":"images/p_9a98e916d6.jpg","tang_2":"images/p_0ce70ac81b.jpg","tang_3":"images/p_12e5c4ec34.jpg","tang_4":"images/p_c0e6136742.jpg","tang_5":"images/p_3b093b15a2.jpg"};
var LPI={"lp_profile":"images/p_dbc79671ea.jpg","lp_stars":"images/p_7a1ef9d9a5.jpg","lp_ajeossi":"images/p_4140227cfa.jpg","lp_magic":"images/p_4c3cdccbd8.jpg","lp_move":"images/p_5e934016ce.jpg","lp_imag":"images/p_8b6a1eb4b8.jpg","lp_led":"images/p_ed77eec519.jpg"};

/* ===== 어린이 공연 프로그램 5가지 ===== */
var S=[
{c:"#4f9a3a",n:"나랑 친구할래?",t:"마술인형극",time:"공연관람 30분 + 사진촬영 20분",h:"외딴섬에 살고 있는 스텐리에게 동물 친구들이 찾아왔어요!",d:"스텐리는 마술로 동물 친구들의 문제를 해결하고 새로운 친구들과 친하게 지낼 수 있을까요? 우리 모두 친하게 지내자! 아이들에게 교훈을 주는 특별한 이야기예요.",steps:[["외딴섬에서 꽃을 키우며 살던 스텐리","동물 친구들이 찾아왔어요!"],["첫 번째 친구는 꿀꿀이!","길거리에서 쓰레기를 먹고 아파하는데, 스텐리는 어떻게 도와줄 수 있을까요?"],["두 번째 친구는 모자토끼!","토끼가 좋아하는 음식은 뭘까요?"],["세 번째 친구는 코끼리와 거북이!","혼자 일어나지 못하는 거북이를 돕기 싫어하는 코끼리, 무슨 일이 있었던 걸까요?"]],p:["friend_0","friend_2","friend_4","friend_6"],o:0,a:"나랑 친구할래? 공연 장면"},
{c:"#8a5bd6",n:"라이트 픽쳐쇼",t:"마술쇼 · LED 불빛쇼",time:"공연관람 40분 + 사진촬영 20분",h:"반짝반짝 빛나는 불빛 마술! 아이들 눈빛도 반짝반짝!",d:"눈부시게 펼쳐지는 마술과 불빛 공연 속에서 아이들의 호기심도, 눈빛도 반짝이며 빛납니다. 아이들에게 마법 같은 순간을 선물하세요!",steps:[["1부 · 마술 공연 (20분)","아이들이 집중할 수 있는 신기한 마술"],["2부 · 불빛쇼 (20분)","만화 캐릭터, 꽃, 별 등 화려한 LED 쇼"]],p:["light_0","light_2","light_3","light_4"],o:1,a:"라이트 픽쳐쇼 공연 장면"},
{c:"#2f80d8",n:"매직 버블쇼",t:"마술쇼 · 버블쇼",time:"공연관람 40분 + 사진촬영 20분",h:"마술과 버블의 환상적인 만남",d:"신비로운 버블과 신기한 마술이 어우러져 아이들의 호기심과 상상력을 자극합니다. 아이들이 직접 참여하고 체험하는 시간을 통해 잊지 못할 특별한 경험을 선사해요.",steps:[["1부 · 마술 공연 (20분)","아이들이 집중할 수 있는 신기한 마술"],["2부 · 버블쇼 (20분)","대왕 비눗방울, 공기 대포, 비눗방울 터널"]],p:["bubble_0","bubble_1","bubble_2","bubble_3"],o:1,a:"매직 버블쇼 공연 장면"},
{c:"#e8860c",n:"벌룬 페스티벌",t:"마술쇼 · 벌룬아트",time:"공연관람 40분 + 사진촬영 20분",h:"풍선 선물 받고 싶은 사람! 눈앞에서 만들어지는 풍선 선물!",d:"풍선 하나로 꽃, 동물 등 다양하게 펼쳐지는 벌룬아트와 마술이 만난 특별한 공연! 아이들에게 잊지 못할 선물과 추억을 선사합니다.",steps:[["1부 · 마술 공연 (20분)","아이들이 집중할 수 있는 신기한 마술"],["2부 · 벌룬아트 (20분)","물고기, 대왕문어, 타조까지! 신나는 벌룬아트"]],p:["balloon_0","balloon_3","balloon_4","balloon_2"],o:1,a:"벌룬 페스티벌 공연 장면"},
{c:"#e0566f",n:"을러의 엉망진창 하루",t:"마술인형극",time:"공연관람 40분 + 사진촬영 20분",h:"늦게 자고 잘 씻지 않는 을러! 부지런하게 변할 수 있을까요?",d:"을러의 동생 꾸기는 오늘도 게으른 을러가 걱정돼요. 어떻게 하면 을러가 건강한 음식을 먹고 잘 씻을 수 있을까요?",steps:[["오늘 밤도 늦게까지 놀다 잠이 든 을러!","동생 꾸기는 요즘 잘 씻지도 않는 게으른 을러가 걱정돼요."],["꾸기의 고민상담","꾸기는 을러의 여자친구 잔소리에게 을러에 대한 고민상담을 하게 되는데!"],["잔소리의 마술 작전!","아이들과 마술로 을러를 바꿀 수 있을까요?"],["우리 을러가 바뀌었어요!","잔소리의 작전이 효과가 있었나 봐요! 과연 을러는 어떻게 달라졌을까요?"]],p:["eulleo_0","eulleo_1","eulleo_2","eulleo_5"],o:0,a:"을러의 엉망진창 하루 공연 장면"}
];

/* ===== 거리 공연 (탱쇼) ===== */
var T_H=[["2014","서울 시청 광장 버스킹 · 인천 버스킹 페스티벌 · 신촌 원더 프레젠트 버스킹 · 부곡 코미디 영화제 버스킹 · 대학로 문화축제 버스킹 부문 수상"],["2015","마술인의 날 버스킹 분야 수상 · 여수 버스킹 페스티벌 · 부천 국제 만화 축제 · 부산 국제 매직 페스티벌 게스트"],["2016","광주 프린지 페스티벌 · 시흥시 물왕예술제 버스킹 · 여주 도자기 축제 버스킹 · 서울 밤도깨비 야시장 · 세계 예술 치유 축제 · 제주 프린지 페스티벌"],["2017","강릉 리날레 페스티벌 · 어린이 대공연 축제 · 상암 DMC 페스티벌 · 동탄 예술시장 거리 공연"],["2018","롯데월드 롯데몰 조이 씨어터 · 일산 원마운트 무대 광장 · 춘장대 푸드킹 페스티벌 · 경기 천년 대축제"],["2019","메리 패밀리 데이 · 동탄 거리 예술 축제 · 거제 차 없는 거리 축제 · 누구나 마임 프로젝트 · 야금야금 고래마켓 · 케이윌 콘서트 게스트"],["2020","경기 예술의전당 무대기술×라이브 퍼포먼스"],["2021","춘천 걷다 보는 마임 · 대전 현대 프리미엄 아울렛 · 수요 워크샵 쇼케이스 · 별아래 캠핑장 할로윈 페스티벌"],["2022","춘천 마임 프린지 · 한국 마술은 전쟁이다"]];
var T_S=[["READY?","공연의 시작, 관객과의 첫 만남. 어색한 분위기를 단숨에 녹이는 코믹한 오프닝과 유쾌한 인터랙션!"],["EVERYBODY!","화려한 댄스와 마술 퍼포먼스가 어우러지는 신나는 공연! 관객의 참여와 호응으로 완성되는 에너지 넘치는 하이라이트."],["마음의 공","어린아이의 마음을 담은 하나의 공에서 시작되는 이야기. 관객들과 함께 마음을 나누며 만들어 가는 상징적인 퍼포먼스."],["FIRE!","한국의 전통놀이인 쥐불놀이에서 착안한 ‘포이’ 퍼포먼스. 무대 상황에 맞는 Fire 또는 LED 중 하나로 무대를 장식하는 시각적 클라이맥스!"]];

/* ===== 라이트 픽쳐쇼 구성 (도서관 · 학교) ===== */
var LPP=[["마술사 아저씨","2분",0,"우당탕탕 마술사 아저씨의 등장! 첫 등장부터 즐거운 공연을 기대하게 만드는 아이스 브레이킹 파트로, 신발, 지팡이, 모자 등 다양한 공연 물품을 이용해 진행됩니다.","lp_ajeossi"],["마음의 공","5분",1,"보이지 않는 마음의 공으로 진행되는 마임 & 매직. 봉투를 이용한 마임으로 보이지 않는 공을 만지고 튕기고 던지며, 마술로 마음의 공이 나타나는 순간을 함께 만들어 갑니다.",null],["매직쇼","5분",0,"신나는 음악과 함께 지팡이, 손수건 등 알록달록한 색상으로 시각적 즐거움을 주는 마술 퍼포먼스입니다.","lp_magic"],["나처럼 해봐요","5분",1,"마술사를 따라 진행되는 참여형 마술 공연. 앉은 자리에서 마술사를 따라 해 보고, 무대 앞으로 나와 함께 무대를 꾸며 보는 시간입니다.",null],["움직이는 빛","4분",0,"마치 빛이 살아 움직이는 애니메이션 라이팅쇼. 책에서 꺼낸 불빛이 손에서 봉으로 넘어가며 살아 있는 것처럼 움직입니다.","lp_move"],["상상의 빛","6분",1,"친구들의 머릿속 상상의 빛을 꺼내어 진행되는 참여형 공연. 풍선과 장미를 이용해 상상 속 빛을 눈앞에 보여 줍니다.","lp_imag"],["라이트 픽쳐","5분",0,"비쥬얼 포이로 공중에 빛을 그려내는 퍼포먼스. 문양, 모양, 캐릭터 등 다양한 그림이 공중에 나타납니다.","lp_led"],["신나는 동요","4분",0,"동요에 맞춰 아이들이 좋아하는 캐릭터가 나오는 라이팅쇼입니다.",null]];

/* ===== 조각 만드는 함수 ===== */
function video(){return '<div class="vid"><video controls preload="metadata" playsinline poster="video/lightshow_poster.jpg" src="video/lightshow_web.mp4" aria-label="라이트 픽쳐쇼 공연 소개 영상"></video></div>'}
function bvideo(){return '<div class="vid"><video controls preload="metadata" playsinline poster="video/bangul_poster.jpg" src="video/bangul_web.mp4" aria-label="방울가게 공연 홍보 영상"></video></div>'}
function strip(items,round){return '<div class="strip'+(round?' round':'')+'">'+items.map(function(x){return '<img src="'+x[0]+'" alt="'+x[1]+'" loading="lazy">'}).join("")+'</div>'}
function steps(arr){return '<ol class="steps">'+arr.map(function(x){return '<li><div><b>'+x[0]+'</b>'+(x[1]?'<span>'+x[1]+'</span>':'')+'</div></li>'}).join("")+'</ol>'}
function more(title,html,open){return '<details'+(open?' open':'')+'><summary>'+title+'</summary>'+html+'</details>'}
function facts(arr,sm){return '<dl class="facts'+(sm?' sm':'')+'">'+arr.map(function(x){return '<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>'}).join("")+'</dl>'}
function prog(o){
 return '<article class="prog" style="--c:'+o.c+'"><div class="pl"><h3>'+o.title+(o.en?'<small>'+o.en+'</small>':'')+'</h3><p class="kind"><i></i>'+o.kind+'</p>'+(o.hl?'<p class="hl">'+o.hl+'</p>':'')+'</div>'+
 '<div class="pr">'+o.desc.map(function(x){return '<p>'+x+'</p>'}).join("")+(o.time?'<p class="time">'+o.time+'</p>':'')+(o.facts||'')+'</div>'+
 (o.imgs||'')+(o.extra?'<div class="px">'+o.extra+'</div>':'')+'</article>'}
function sec(title,body){return '<section class="sec"><div class="split"><h2>'+title+'</h2><div>'+body+'</div></div></section>'}
function idx(skip){return '<ul class="idx">'+K.filter(function(k){return k!==skip}).map(function(k){var p=P[k];return '<li><a href="#'+k+'"><div><h3>'+p.n+'</h3><p>'+p.d+'</p></div><img src="'+p.img+'" alt="" loading="lazy"></a></li>'}).join("")+'</ul>'}
function others(skip){return '<section class="sec"><h2 class="solo">다른 공연도 만나 보세요</h2>'+idx(skip)+'</section>'}
var CT='<section class="sec"><div class="split"><h2>공연 문의 · 예약</h2><div><p>공연 종류, 날짜, 장소, 관객 인원을 알려 주시면 일정과 비용을 안내해 드립니다.</p><a class="tel" href="tel:'+TEL+'">'+TELV+'</a><br><a class="tel2" href="tel:'+TEL2+'">'+TELV2+'</a><br><a class="kk" href="'+KAKAO+'" target="_blank" rel="noopener">카카오톡으로 문의</a></div></div></section>';
function head(k){var p=P[k];return '<header class="ph"><div><h1>'+p.n+'</h1><p class="lead">'+p.lead+'</p></div><img class="disc" src="'+p.img+'" alt=""></header>'+facts([["대상",p.who],["장소",p.where],["프로그램",p.prog]])}

/* ===== 공연 블록 ===== */
function bb(street){
 return prog({c:"#2f9e9e",title:"방울가게",en:"Bubble Shop",kind:"버블 퍼포먼스 거리극 · 참여형",hl:"순간의 기억을 방울에 담아 추억으로 선물해드립니다.",
  desc:(street?["탱쇼와 함께 거리·축제 무대에서 만날 수 있는 참여형 버블 퍼포먼스입니다."]:[]).concat(["방울가게는 사람들의 소중한 기억과 이야기를 작은 방울에 담아 펼쳐내는 참여형 거리공연입니다. 비눗방울과 함께 마술, 서커스까지 관객과 함께 즐길 수 있어요."]),
  facts:facts([["공연 장르","버블 · 마술 · 서커스"],["러닝타임","30분"],["셋업 / 철수","5분 / 10분"],["관람 대상","전 연령"]],1),
  imgs:bvideo()+strip([["images/p_4e39dd82cc.jpg","방울가게 방울 카트를 끌고 등장하는 마브"],["images/p_102e506200.jpg","방울가게 카트 앞에서 비눗방울을 부는 모습"],["images/p_6f84d23e82.jpg","방울가게 긴 막대로 만드는 대형 비눗방울"],["images/p_6fdc81fcbf.jpg","방울가게 하늘 가득 떠오르는 비눗방울"],["images/p_63a15b99a1.jpg","방울가게 커다란 비눗방울과 함께하는 공연"],["images/p_07f8917852.jpg","방울가게 카트와 비눗방울 공연 장면"]]),
  extra:more("이야기",'<p>거리 한편에 작은 가게가 나타납니다. 이동형 카트를 끌고 등장한 공연자 \'마브\'가 거리 한복판에 \'방울가게\' 오픈을 준비해요.</p><p>이 가게는 돈을 받고 물건을 파는 곳이 아니라, 사람들의 감정을 받아들이는 곳입니다. 아이와 축제에 놀러 와 행복한 마음, 일상에 지쳐 쉬러 온 마음까지. 오늘 어떤 감정을 가진 사람이든 그 기억을 방울에 담아 이야기로 보여 줍니다.</p>',1)+
   more("만든 이유",'<p>일상 속에서 사라져 가는 기억과 감정을 하나의 소중한 보물처럼 바라보고, 공연으로 관객과 함께 나누고 싶었습니다. 비눗방울은 각자의 추억과 감정이 담길 수 있는 특별한 매개체입니다. 기억을 추억으로 만들어 드리고 싶은 어느 방울가게 사장님의 이야기예요.</p>',1)+
   more("공연 환경 안내",'<ul class="list"><li>헬륨 버블이 하늘 높이 올라가는 장면이 있어, 천장이 없는 야외에서 진행하는 것이 좋아요.</li><li>바닥에 버블액이 많이 흐를 수 있어요.</li><li>비가 오면 공연이 어려워요.</li><li>야간 공연은 전체 조명이 필요해요.</li><li>무대 세트: 방울 카트(1500 × 800 × 3200mm), 입간판, 버블 테이블</li></ul>')});
}
function lp(school){
 var im=function(k,a){return [LPI[k],a]};
 return prog({c:"#8a5bd6",title:"라이트 픽쳐쇼",en:"Light Picture Show",kind:"마술 · 마임 · 서커스 · "+(school?"학교":"도서관")+" 버전",hl:"신기한 마술과 화려한 불빛으로 공중에 그림을 그리는 공연",
  desc:["신기한 마술과 화려한 불빛을 이용해 진행되는 공연으로, 비쥬얼 포이라는 도구로 공중에 그림을 만들어 보여줍니다. 매직텔러의 창제작 작품입니다."],
  facts:facts([["공연 장르","마술, 마임, 서커스"],["공연 시간","40분"],["셋업 시간","20분"],["관람 대상",school?"학생 · 어린이":"아이를 동반한 가족"]],1),
  imgs:video()+strip([im("lp_profile","라이트 픽쳐쇼 공연자"),im("lp_stars","별 모양 LED 불빛 퍼포먼스"),im("lp_led","비쥬얼 포이 LED 퍼포먼스")])});
}

/* ===== 페이지 ===== */
function say(t){return t.split(" ").map(function(w){return "<span>"+w+"</span>"}).join(" ")}
function home(){
 return '<section class="hero2"><h1 class="big">마술로<br>이야기를 전하다</h1><p class="lead">마술이 끝나도, 이야기는 남습니다.<br>불빛과 비눗방울, 풍선이 함께하는 매직텔러의 무대.</p><div class="acts"><a class="p" href="#kids">공연 보기</a><a class="s" href="#contact">공연 문의</a></div></section>'+
 '<div class="stage bleed"><div class="frame"><video src="video/hero2.mp4" poster="video/hero2_poster.jpg" autoplay muted loop playsinline preload="auto" aria-label="매직텔러 라이트 픽쳐쇼 공연 하이라이트"></video></div></div>'+
 '<section class="sec"><p class="say">'+say("매직텔러는 마술을 통해 이야기를 전하는 공연 팀입니다. 신기한 마술이 끝나면 마음에 남는 이야기가 함께 남도록, 장소와 관객에 맞춰 공연을 만들어 왔습니다.")+'</p><p class="say-sub">어린이집과 유치원, 거리, 도서관, 학교까지. 무대가 어디든 그곳에 어울리는 이야기를 들고 찾아갑니다.</p></section>'+
 '<section class="sec"><h2 class="solo">무대 위 장면</h2>'+strip([[LPI.lp_stars,"별 모양 LED 불빛 퍼포먼스"],["images/p_4e39dd82cc.jpg","방울가게 방울 카트를 끌고 등장하는 마브"],[LPI.lp_magic,"매직쇼 공연"],["images/p_6fdc81fcbf.jpg","방울가게 하늘 가득 떠오르는 비눗방울"],[LPI.lp_led,"비쥬얼 포이 LED 퍼포먼스"]])+'</section>'+
 sec("2014년부터 무대에 서왔습니다",'<ul class="list"><li>서울 시청 광장 버스킹 (2014)</li><li>부산 국제 매직 페스티벌 게스트 (2015)</li><li>롯데월드 롯데몰 조이 씨어터 (2018)</li><li>케이윌 콘서트 게스트 (2019)</li><li>경기 예술의전당 무대기술×라이브 퍼포먼스 (2020)</li></ul><p><a href="#kids">전체 공연 이력 보기</a></p>')+
 '<section class="sec"><h2 class="solo">공연 보기</h2>'+idx()+'</section>'+CT}

function kids(){
 var one=function(s){return prog({c:s.c,title:s.n,kind:s.t,hl:s.h,desc:[s.d],time:s.time,
  imgs:(s.n==="라이트 픽쳐쇼"?video():"")+strip(s.p.map(function(k,i){return [IMG[k],s.a+" "+(i+1)]}),s.o),extra:more("공연 구성 보기",steps(s.steps))})};
 var grp=function(names){return names.map(function(n){return one(S.filter(function(s){return s.n===n})[0])}).join("")};
 return head("kids")+'<section class="sec"><h2 class="solo">퍼포먼스 공연</h2>'+grp(["라이트 픽쳐쇼","매직 버블쇼","벌룬 페스티벌"])+'</section>'+
 '<section class="sec"><h2 class="solo">마술 인형극</h2>'+grp(["나랑 친구할래?","을러의 엉망진창 하루"])+'</section>'+
 sec("공연 준비는 간단해요",'<p>공연에 필요한 장비와 시설은 모두 갖추고 있어요.</p><p>아이들이 모일 장소만 준비해 주세요. 공연 후에는 아이들과 함께하는 사진촬영 시간도 있어요.</p>')+others("kids")+CT}

function street(){
 var t=function(i,a){return [T_IMG["tang_"+i],a]};
 var tang=prog({c:"#e5532d",title:"탱쇼",en:"TANG SHOW",kind:"마술 · 댄스 · 퍼포먼스",hl:"WHENEVER, WHOEVER, WHEREVER!",desc:["누구나 함께 즐길 수 있는 공연. 15년 경력 마술사 김수영의 대표 작품입니다."],
  imgs:strip([t(0,"탱쇼 마술사 프로필"),t(2,"탱쇼 공연 장면 꽃다발 마술"),t(1,"탱쇼 파이어 퍼포먼스"),t(5,"탱쇼 야외 포이 퍼포먼스")])});
 return head("street")+'<section class="sec"><h2 class="solo">공연 프로그램 2가지</h2>'+tang+bb(1)+'</section>'+
 sec("탱쇼 공연 구성",'<div style="--c:#e5532d">'+steps(T_S)+'</div>'+strip([t(3,"마음의 공 퍼포먼스"),t(4,"탱쇼 균형 마술")]))+
 sec("주요 공연 이력",more("2014 ~ 2022 공연 이력 보기",'<dl class="hist">'+T_H.map(function(x){return '<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>'}).join("")+'</dl>'))+
 others("street")+CT}

function stage(k){
 var school=k==="school";
 var list=LPP.map(function(x,i){return '<li><span class="n">'+(i+1)+'</span><div class="t"><h3>'+x[0]+'</h3><div class="m"><span>'+x[1]+'</span>'+(x[2]?'<span class="join">관객 참여</span>':'')+'</div></div><div class="d"><p>'+x[3]+'</p>'+(x[4]?'<img src="'+LPI[x[4]]+'" alt="'+x[0]+' 공연 장면" loading="lazy">':'')+'</div></li>'}).join("");
 return head(k)+'<section class="sec"><h2 class="solo">공연 프로그램 2가지</h2>'+lp(school)+bb(0)+'</section>'+
 '<section class="sec"><h2 class="solo">라이트 픽쳐쇼 공연 구성</h2><p class="intro">8개 프로그램이 이어지고, 관객이 함께하는 순서도 있어요.</p><ol class="run">'+list+'</ol></section>'+
 others(k)+CT}

/* ===== 키즈카페 정기공연 ===== */
/* 그림, 제목, 설명, 숫자, 숫자 설명 */
var R_CAFE=[
["why1","다시 올 이유","지난주에 온 가족도 이번 주에는 새 공연을 봅니다.","85%","“키즈카페에 체험·학습 프로그램이 늘어야 한다”"],
["why2","퍼지는 후기","부모님이 찍은 사진과 영상이 카페 후기로 이어질 수 있습니다.","49.4%","놀러 갈 곳을 인터넷 카페·블로그에서 찾는 부모"],
["why3","매주 새 소식","“이번 주말은 비눗방울 쇼”처럼 알릴 거리가 생깁니다.","53.6%","갈 곳을 고를 때 프로그램이 다양한지 보는 부모"],
["why4","머무는 시간","다음 공연을 기다리며 놀고, 부모님은 차 한 잔 더 합니다.","3.9점","쇼핑몰 가족 행사에서 “계획보다 오래 머물렀다” (5점 만점)"]];
var R_KIDS=[
["kid1","상상력","공연에서 본 장면이 아이들의 상상 놀이로 이어집니다.","450명","참여형 공연을 본 만 3~5세 약 450명, 상상 놀이가 더 활발해졌습니다 (미국)"],
["kid2","배우는 힘","“어떻게 된 거지?” 하는 놀라움이 배우고 싶은 마음을 깨웁니다.","335명","불가능해 보이는 일을 본 만 2~3세, 새 단어를 더 잘 배웠습니다 (미국)"],
["kid3","창의력","마술을 보고 따라 하며 새로운 생각을 떠올립니다.","1.3배","마술을 배운 만 10~11세가 3분 동안 떠올린 아이디어 수 (영국)"],
["kid4","표현력","무대에 나와 말하고 움직이며 자신 있게 표현합니다.","39편","국내 연구를 모아 보니, 연극 활동을 한 유아의 언어 표현과 사회성이 좋아졌습니다"]];
var R_TEAM=[
["team1","아이 눈높이에 맞춘 공연","어린이집과 유치원에서 아이들을 직접 만나며 만들어 온 공연입니다."],
["team4","직접 체험하는 참여형 공연","비눗방울 터널에 들어가고 마술 주문을 외치며, 모든 공연에 아이들이 직접 참여합니다."],
["team2","한 번 계약으로 네 가지 공연","비눗방울, 불빛, 풍선, 마술 공연이 매주 바뀌며 찾아갑니다."],
["team3","맡기면 끝나는 준비","무대 설치부터 음향, 공연 진행까지 저희가 합니다."]];
var R_SHOW=[
{w:"1주차",n:"비눗방울 공연",i:"rg_bubble",a:"관객 위로 비눗방울을 날리는 공연자",d:"마술과 비눗방울이 만나 아이들의 호기심과 상상력을 깨우는 공연입니다.",m:"머리 위로 비눗방울이 쏟아져 다 같이 손을 뻗을 때",f:[["볼거리","손 위에 올라앉는 비눗방울, 공기 대포, 사람보다 큰 대왕 비눗방울"],["함께하기","한 친구씩 무대에 나와 비눗방울 터널 속에 들어가 봅니다"],["바닥","무대에 방수포를 깔아 카페 바닥이 젖지 않게 합니다"]]},
{w:"2주차",n:"불빛 공연",i:"rg_light",a:"무지개색 LED 불빛을 돌리는 공연자",d:"불이 꺼지면 시작되는 공연입니다. 마술과 LED 불빛으로 공중에 그림을 그립니다.",m:"깜깜한 무대에 좋아하는 캐릭터가 반짝 나타날 때",f:[["볼거리","빛나는 막대와 공, 공중에 나타나는 캐릭터와 꽃과 별"],["함께하기","풍선과 장미로 상상 속의 빛을 함께 꺼내 봅니다"],["조명","공연하는 20분 동안만 형광등을 끄고 진행합니다"]]},
{w:"3주차",n:"풍선 공연",i:"rg_balloon",a:"하늘색 풍선 묶음을 아이에게 건네는 공연자",d:"길쭉한 풍선 하나가 순식간에 동물과 꽃으로 변하는 벌룬아트 공연입니다.",m:"눈앞에서 만들어진 풍선을 선물로 받을 때",f:[["볼거리","물고기와 타조, 대왕문어까지 풍선으로 만듭니다"],["함께하기","무엇이 될지 맞혀 보고 풍선 선물도 받습니다"],["현장 확인","풍선을 놓을 무대 옆 공간이 필요합니다"]]},
{w:"4주차",n:"마술 공연",i:"rg_magic",a:"빨간 지팡이를 든 보라색 재킷의 마술사",d:"신나는 음악에 맞춰 보고, 외치고, 무대에 올라 함께 만드는 공연입니다.",m:"내가 주문을 외치자 마술이 성공할 때",f:[["볼거리","춤추는 지팡이와 색색의 손수건, 끝없이 나오는 리본"],["함께하기","앉은 자리에서 따라 하고, 무대에 나와 꼬마 조수가 됩니다"],["현장 확인","아이들이 앉아서 볼 수 있는 공간이 필요합니다"]]}];
var R_FAQ=[
["비눗방울 때문에 바닥이 젖지 않나요?","비눗방울 공연 무대에는 방수포를 깔아 카페 바닥이 젖지 않게 진행합니다."],
["불빛 공연은 카페가 밝아도 되나요?","공연하는 20분 동안만 형광등을 끄고 진행합니다. 끝나면 바로 다시 켭니다."],
["공연자가 갑자기 못 오게 되면요?","걱정하지 마세요. 준비된 다른 공연자가 있어 대신 찾아가 공연합니다."],
["우리 카페 크기에서도 할 수 있나요?","카페 크기에 맞춰 무대와 공연 자리를 조정합니다. 먼저 현장을 보고 함께 정합니다."],
["카페에서 준비할 것이 있나요?","아이들이 앉을 자리만 비워 주세요. 무대, 음향, 소품은 저희가 가져갑니다."]];
function rgCards(a){return '<ul class="rg-cards">'+a.map(function(x){return '<li><img src="images/rg_'+x[0]+'.jpg" alt="" loading="lazy" width="960" height="'+(x[3]?552:600)+'"><h3>'+x[1]+'</h3><p>'+x[2]+'</p>'+(x[3]?'<div class="rg-num"><b>'+x[3]+'</b><span>'+x[4]+'</span></div>':'')+'</li>'}).join("")+'</ul>'}
function regular(){
 var dl=function(a){return '<dl class="rg-dl">'+a.map(function(x){return '<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>'}).join("")+'</dl>'};
 return '<div class="rg"><header class="ph"><div><h1>키즈카페<br>정기공연</h1><p class="lead">'+P.regular.lead+'</p></div></header>'+
 '<img class="rg-hero" src="images/rg_hero.jpg" alt="관객 위로 비눗방울을 날리는 공연자와 손을 뻗은 아이들" width="1536" height="784">'+
 '<section class="sec"><h2 class="solo">매주 토·일, 카페 안에서<br>20분 공연을 하루 5회</h2><ul class="rg-stat"><li><b>5회</b><span>하루 공연 횟수</span></li><li><b>8일</b><span>4주 동안 토·일</span></li><li><b>40회</b><span>한 달 총 공연</span></li></ul></section>'+
 '<section class="sec"><h2 class="solo">키즈카페가 공연을 하면 좋은 점</h2>'+rgCards(R_CAFE)+'<p class="rg-src">비율: 엠브레인 트렌드모니터 2025 키즈카페 조사, 미취학·초등 자녀를 둔 부모 900명 (방문 장소 선택과 정보 경로는 복수 응답)<br>점수: 호주 쇼핑몰 가족 행사 관람객 280명 조사 (Sit·Birch), 두 관람객 집단의 평균</p></section>'+
 '<section class="sec"><h2 class="solo">아이들이 공연을 보면 좋은 점</h2>'+rgCards(R_KIDS)+'<p class="rg-src">출처: 메릴랜드대(American Journal of Play, 2018), Stahl·Feigenson(PNAS, 2024), Wiseman 외(PeerJ, 2021), 신동인(한국콘텐츠학회논문지, 2018)<br>공연, 마술, 연극 활동을 다룬 연구이며 매직텔러 공연의 효과를 직접 잰 것은 아닙니다.</p></section>'+
 '<section class="sec"><h2 class="solo">어린이 공연 전문 매직텔러</h2>'+rgCards(R_TEAM)+'</section>'+
 '<section class="sec"><h2 class="solo">매주 다른 공연이 찾아갑니다</h2><p class="intro">매번 같은 공연이면 한 번 본 가족은 다시 볼 이유가 줄어듭니다. 그래서 매직텔러는 매주 공연을 바꿉니다. 공연 순서는 예시이며, 바뀔 수 있습니다.</p>'+
 R_SHOW.map(function(s){return '<article class="rg-show"><img src="images/'+s.i+'.jpg" alt="'+s.a+'" loading="lazy" width="1400" height="1050"><div><p class="rg-week">'+s.w+'</p><h3>'+s.n+'</h3><p>'+s.d+'</p>'+dl(s.f)+'<p class="rg-best"><span>아이들이 가장 좋아하는 순간</span>'+s.m+'</p></div></article>'}).join("")+'</section>'+
 '<section class="sec"><h2 class="solo">하루 5회, 시간을 나눠 공연합니다</h2><p class="intro">점심시간은 비워 두고, 오후에는 1시간 간격으로 진행합니다. 카페 운영 시간에 맞춰 조정할 수 있습니다.</p><ol class="rg-time">'+["11:00","13:00","14:00","15:00","16:00"].map(function(t,i){return '<li><span>'+(i+1)+'회</span><b>'+t+'</b></li>'}).join("")+'</ol></section>'+
 '<section class="sec"><div class="rg-show rg-stage"><img src="images/rg_stage.jpg" alt="트러스와 배경막, 스피커를 갖춘 무대 예시 이미지" loading="lazy" width="1200" height="1222"><div><h2>무대부터 음향까지 모두 준비해 갑니다</h2><p>무대가 없는 카페에서도 공연할 수 있습니다.</p>'+dl([["무대","무대가 없는 곳에는 직접 설치합니다"],["트러스","트러스를 세우고 배경막을 걸어 꾸밉니다"],["음향","양쪽 스피커와 음향 장비를 가져갑니다"],["그 밖의 준비","공연에 필요한 작업은 모두 저희가 합니다"]])+'<p class="rg-src">무대 연출 예시 이미지입니다.</p></div></div></section>'+
 sec("이번 3월에 시작하는 카페만 3개월 체험 이벤트",'<p>2027년 3월에 시작하는 카페는 3개월 먼저 해 보고 정할 수 있습니다.</p><div style="--c:#5b2a8c">'+steps([["3월~5월 · 3개월 체험 이벤트","네 가지 공연이 세 바퀴를 돌며 총 120회 열립니다"],["5월 · 함께 돌아보기","아이들 반응과 방문객 변화를 보고 이어 갈지 정합니다"],["6월부터 · 정기공연 계약","체험 이벤트가 끝나고 정기공연으로 이어 갑니다"]])+'</div>')+
 sec("진행 안내",dl([["포함 서비스","무대 설치, 트러스 배경막, 음향 장비"],["기간","1년 정기 계약 (2027년 3월 시작 카페는 3개월 체험 이벤트 가능)"],["공연일","매주 토요일·일요일"],["횟수","하루 5회, 회당 20분, 월 40회"],["다섯째 주","공연 여부를 따로 협의"],["취소·해지","공연 변경과 중도 해지 조건을 계약서에 명시"]]))+
 sec("자주 묻는 질문",R_FAQ.map(function(x,i){return more(x[0],'<p>'+x[1]+'</p>',i===0)}).join(""))+
 '<section class="sec"><div class="split"><h2>정기공연 문의</h2><div><p>카페 위치와 공연할 공간의 크기, 시작하고 싶은 시기를 알려 주시면 안내해 드립니다.</p><a class="tel" href="tel:'+TEL2+'">'+TELV2+'</a><br><a class="tel2" href="tel:'+TEL+'">'+TELV+'</a><br><a class="kk" href="'+KAKAO+'" target="_blank" rel="noopener">카카오톡으로 문의</a></div></div></section></div>'}

function contact(){
 var rows=[["전화",TELV,"tel:"+TEL,"전화 걸기"],["휴대전화",TELV2,"tel:"+TEL2,"전화 걸기"],["카카오톡","카카오톡 문의",KAKAO,"채팅 열기"]];
 return '<header class="ph"><div><h1>공연 문의</h1><p class="lead">공연 종류, 날짜, 장소, 관객 인원을 알려 주시면 일정과 비용을 안내해 드립니다.</p></div></header>'+
 '<ul class="ct">'+rows.map(function(r,i){return '<li><a href="'+r[2]+'"'+(i===2?' target="_blank" rel="noopener"':'')+'><div><span>'+r[0]+'</span><b>'+r[1]+'</b></div><em>'+r[3]+'</em></a></li>'}).join("")+'</ul>'+
 sec("문의할 때 알려 주세요",'<ul class="list"><li>원하는 공연 (어린이, 거리, 학교, 도서관)</li><li>공연 날짜와 시간</li><li>공연 장소</li><li>관객 인원과 연령</li></ul>')+
 '<section class="sec"><h2 class="solo">공연 보기</h2>'+idx()+'</section>'}
function view(k){return k==="regular"?regular():k==="home"?home():k==="contact"?contact():k==="kids"?kids():k==="street"?street():stage(k)}

function render(){
 var k=location.hash.slice(1);if(k!=="home"&&k!=="contact"&&!P[k])k="home";
 document.getElementById("view").innerHTML=view(k);
 document.title=(k==="home"?"매직텔러":k==="contact"?"공연 문의 | 매직텔러":P[k].n+" | 매직텔러")+" | 마술로 이야기를 전하다";
 document.getElementById("nav").innerHTML='<a class="logo" href="#home" aria-label="매직텔러 홈"><span class="mt" role="img" aria-label="매직텔러 MagicTeller"><span class="mt-w">Mag<span class="mt-i"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50,2Q54,46 98,50Q54,54 50,98Q46,54 2,50Q46,46 50,2Z"/></svg></span>cTeller<svg class="mt-arc" viewBox="0 0 200 40" aria-hidden="true"><g transform="translate(8,22) scale(.2)"><path d="M50,2Q54,46 98,50Q54,54 50,98Q46,54 2,50Q46,46 50,2Z"/></g><g transform="translate(70,2) scale(.22)"><path d="M50,2Q54,46 98,50Q54,54 50,98Q46,54 2,50Q46,46 50,2Z"/></g><g transform="translate(135,10) scale(.18)"><path d="M50,2Q54,46 98,50Q54,54 50,98Q46,54 2,50Q46,46 50,2Z"/></g></svg></span></span></a><nav class="menu" aria-label="주 메뉴"><a href="#home"'+(k==="home"?' aria-current="page"':'')+'>소개</a>'+K.map(function(x){return '<a href="#'+x+'"'+(x===k?' aria-current="page"':'')+'>'+P[x].n+'</a>'}).join("")+'<a href="#contact"'+(k==="contact"?' aria-current="page"':'')+'>공연 문의</a></nav>';
 var rm=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 var hv=document.querySelector(".frame video");if(hv&&rm){hv.removeAttribute("autoplay");hv.pause()}
 window.scrollTo(0,0);fx(rm)}

/* ===== 스크롤 효과 ===== */
var io=null,tick=null;
function fx(rm){
 if(io)io.disconnect();if(tick){window.removeEventListener("scroll",tick);window.removeEventListener("resize",tick)}
 var sel=".ph h1,.ph .lead,.ph .disc,.facts,.sec>h2,.split>*,.prog,.idx li,.steps li,.run li,.strip,.vid,.ct li,.hist div,.hero2 .big,.hero2 .lead,.acts,.say-sub,details,.intro,.rg-cards li,.rg-show,.rg-stat li,.rg-time li";
 var els=[].slice.call(document.querySelectorAll("#view "+sel));
 els.forEach(function(e){var sib=e.parentNode?[].indexOf.call(e.parentNode.children,e):0;e.classList.add("rv");e.style.setProperty("--d",Math.min(sib,5)*90+"ms")});
 if(rm||!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("in")});return}
 io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.1,rootMargin:"0px 0px -6% 0px"});
 els.forEach(function(e){io.observe(e)});
 var fr=document.querySelector(".frame"),ws=[].slice.call(document.querySelectorAll(".say span")),sy=document.querySelector(".say"),busy=false;
 if(!fr&&!sy)return;
 function upd(){busy=false;var h=window.innerHeight;
  if(fr){var r=fr.parentNode.getBoundingClientRect(),p=Math.max(0,Math.min(1,(h-r.top)/(h*.85)));fr.style.transform="scale("+(.82+.18*p)+")";fr.style.borderRadius=(36-26*p)+"px"}
  if(sy){var q=sy.getBoundingClientRect(),t=Math.max(0,Math.min(1,(h*.85-q.top)/(h*.55+q.height*.5))),n=Math.round(t*ws.length);ws.forEach(function(w,i){w.classList.toggle("on",i<n)})}}
 tick=function(){if(!busy){busy=true;requestAnimationFrame(upd)}};
 window.addEventListener("scroll",tick,{passive:true});window.addEventListener("resize",tick);upd()}
window.addEventListener("hashchange",render);render();
