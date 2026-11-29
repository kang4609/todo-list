# 할 일 (Todo List)

Expo(React Native)로 만든 iOS/Android 투두리스트 앱입니다. 데이터는 기기 안(AsyncStorage)에 저장됩니다.

## 기능 (MVP)
- 할 일 추가 / 수정(제목, 메모) / 삭제
- 완료 체크 · 해제
- 필터: 전체 / 진행중 / 완료
- 완료 항목 일괄 삭제, 남은 개수 표시
- 앱을 껐다 켜도 유지되는 로컬 저장
- 시스템 설정에 따른 다크 모드

## 실행
```bash
npm install
npx expo start     # 휴대폰의 Expo Go 앱으로 QR 코드를 스캔
```

## 개발 명령어
```bash
npm test           # Jest 테스트
npm run typecheck  # TypeScript 검사
npm run lint       # ESLint
```

## 구조
```
src/
├── app/              # 화면 (Expo Router)
│   ├── _layout.tsx
│   ├── index.tsx     # 할 일 목록
│   └── todo/[id].tsx # 수정 화면
├── components/       # AddTodoInput, FilterTabs, TodoItem
├── store/            # Zustand 스토어 (AsyncStorage 영구 저장)
├── types/
├── utils/
└── theme.ts          # 라이트/다크 색상
__tests__/            # 스토어 · 화면 테스트
```

## 출시
```bash
npx eas-cli@latest build -p all     # iOS/Android 클라우드 빌드
npx eas-cli@latest submit -p all    # 스토어 제출
```
