// ─── Railway 정적 파일 서버 ───────────────────────────────────────────────────
// `expo export --platform web`이 생성한 dist/ 폴더를 서빙합니다.
// Railway는 $PORT 환경변수를 자동으로 주입합니다.

const express = require('express');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;
const DIST = path.join(__dirname, 'dist');

// 정적 파일 서빙 (JS, CSS, 이미지 등)
app.use(express.static(DIST));

// SPA fallback — 모든 경로를 index.html로 라우팅
// (Expo Router의 클라이언트 사이드 라우팅 지원)
app.get('*', (_req, res) => {
  res.sendFile(path.join(DIST, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`✅  Server running on port ${PORT}`);
});
