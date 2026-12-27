매직텔러 홈페이지 배포 폴더

구성
- index.html  : 페이지 틀 (소개 + 어린이/거리/학교/도서관/정기공연 5개 페이지가 한 파일 안에서 전환됩니다)
- style.css   : 디자인
- app.js      : 공연 내용(글)과 페이지 전환
- images/     : 공연 사진 (39장)
- video/      : 라이트 픽쳐쇼 소개 영상(lightshow_web.mp4), 첫 화면 큰 영상(hero.mp4)과 대표 사진

수정 방법
- 연락처(전화 031-314-5864, 카카오톡 채널)와 공연 소개 글은 app.js 안에 있습니다. 전화번호(031, 010)와 카카오 주소는 app.js 맨 윗줄과 index.html 아래쪽 두 곳에 있으니 같이 고치세요.
- 색과 글씨 크기는 style.css 맨 윗부분(:root)에서 바꿀 수 있습니다.
- 사진을 바꾸려면 images 폴더의 파일을 같은 이름으로 교체하세요.

배포 방법 (Netlify 예시)
1. app.netlify.com 가입 후 Add new site > Deploy manually 선택
2. 이 폴더 전체를 화면에 끌어다 놓기 (폴더 안의 파일을 모두 올려야 합니다)
3. 주어진 주소로 먼저 확인한 뒤 Domain settings > Add a domain 에서 구입한 도메인 연결
Cloudflare Pages 도 같은 방식(Direct Upload)으로 올리면 됩니다.

주소 형태: 도메인/#library 처럼 # 뒤에 페이지 이름이 붙습니다 (home, kids, street, school, library, regular, contact).
