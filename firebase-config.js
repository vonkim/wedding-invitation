/* ★ 참석 의사(RSVP) 저장용 Firebase 설정
   Firebase 콘솔 → 프로젝트 설정(톱니바퀴) → 일반 → 내 앱(웹 앱) → "SDK 설정 및 구성"의
   firebaseConfig 객체 값을 아래에 그대로 붙여넣으세요. (이 값은 공개용 클라이언트 설정입니다)
   이 파일은 관리자 페이지(https://vonkim.github.io/wedding-rsvp/)에서도 함께 읽어갑니다. */
window.FIREBASE_CONFIG = {
  apiKey: "여기에_붙여넣기",
  authDomain: "프로젝트ID.firebaseapp.com",
  projectId: "프로젝트ID",
  storageBucket: "프로젝트ID.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:0000000000000000"
};
