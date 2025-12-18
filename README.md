## Waknow – 알레르기 성분 AI 스캐너

카메라 한 번으로 제품 성분을 읽고, 개인화된 위험도를 알려주는 React Native 앱입니다. VisionCamera + ML Kit로 텍스트를 추출하고, Supabase Edge Function에서 OpenAI로 분석해 알레르기 위험도를 계산합니다.

### 주요 기능

- 이미지 스캔 & OCR: VisionCamera 촬영·앨범 업로드 후 ML Kit로 다국어 성분표 인식.
- AI 성분 분석: Supabase Functions(`supabase/functions/analyze`)에서 GPT로 성분 위험도(`safe/warning/danger`) 분류 및 안전지수 산출.
- 개인화 알레르기 관리: 내 알레르기 코드 등록/수정, 분석 시 자동 매칭.
- 결과 히스토리: 분석 세션 저장 후 홈/프로필에서 이전 결과 재확인.
- 멀티 로그인 & 국가화: Google/Apple 로그인, i18next 기반 한·영 전환.
- 프리미엄 플로우: 일일 조회 제한 확대 등 구독 진입점 구성.

### 기술 스택

- App: React Native 0.82, TypeScript, React Navigation, Unistyles, Zustand
- Data: React Query, Supabase(Auth/DB/Edge Functions)
- ML/AI: `react-native-vision-camera`, `@react-native-ml-kit/text-recognition`, OpenAI(chat completions)
- Infra: Supabase Functions(Deno)로 백엔드 최소화, `.env`는 `react-native-config`로 주입
- Test/Lint: Jest(@testing-library/react-native), ESLint, Prettier

### 화면 흐름 요약

1. 촬영/업로드 → 2) 언어 선택 후 OCR → 3) 텍스트 편집 → 4) Supabase Function으로 분석 요청 → 5) 안전지수·위험 성분·알레르기 매칭 결과 노출 → 6) 히스토리에 세션 저장

### 프로젝트 구조

- `src/features/scan`: 카메라 캡처, OCR, 분석 요청 플로우
- `src/features/common/screens/product-result`: 성분 결과/안전지수 UI
- `src/features/profile`: 분석 기록, 알레르기 관리, 설정
- `src/features/auth`: Google/Apple 기반 Supabase 인증
- `supabase/functions/analyze`: GPT로 성분 위험도 계산 및 세션/성분 저장

### 환경 변수 (`.env.*` 예시)

```
ENV=Development
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_ANALYZE_FUNCTION=analyze-test   # 미지정 시 dev/prod에 따라 fallback
GOOGLE_WEB_CLIENT_ID=
GOOGLE_ISO_CLIENT_ID=
APPLE_SERVICE_ID=
APPLE_REDIRECT_URI=
OPENAI_API_KEY=
```
