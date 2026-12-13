
# 나의 KBO 직관 기록장 (KBO Diary)

## 1. 프로젝트 소개

KBO 야구 경기를 직접 관람한 기록을 저장하고, 자신의 응원팀 승패 및 직관 승률을 확인할 수 있는 웹 서비스이다.

React와 Firebase를 활용하여 개발하였으며, 디자인 패턴 8종을 적용하여 코드의 유지보수성과 확장성을 개선하였다.

- 개발자: 서수원
- 학번: 202446626
- 개발 형태: 개인 프로젝트
- 과목: 초급프로젝트

## 2. 서비스 접속 주소

- JCloud: http://s.jedutools.io:20045
- GitHub: https://github.com/seosuwon7364-byte/kbo-diary

## 3. 주요 기능

- 이메일 및 비밀번호를 이용한 회원가입
- 로그인 및 로그아웃
- 경기 날짜, 구장, 응원팀, 상대팀, 점수 입력
- 경기 기록 등록, 조회, 수정, 삭제
- 승리, 패배, 무승부 자동 판정
- 직관 승률 자동 계산
- 무승부 포함 및 제외 승률 계산 방식 선택
- 잘못된 입력값 검증
- 사용자별 경기 기록 관리
- Firebase 실시간 데이터 동기화

## 4. 사용 기술

| 구분 | 사용 기술 |
|---|---|
| Frontend | React, JavaScript, CSS |
| Build Tool | Vite |
| Authentication | Firebase Authentication |
| Database | Cloud Firestore |
| Version Control | Git, GitHub |
| Test | Node.js Test Runner |
| CI | GitHub Actions |
| Deployment | JCloud, Ubuntu 24.04, Nginx |

## 5. 설치 및 실행 방법

저장소 복제

```bash
git clone https://github.com/seosuwon7364-byte/kbo-diary.git
cd kbo-diary
```

패키지 설치

```bash
npm ci
```

로컬 개발 서버 실행

```bash
npm run dev
```

브라우저에서 http://localhost:5173 접속

프로덕션 빌드

```bash
npm run build
```

전체 자동 테스트 실행

```bash
node --test src/*.test.js
```

## 6. 디자인 패턴 적용

| 패턴 | 적용 내용 | 관련 파일 |
|---|---|---|
| Singleton | Firebase 인스턴스 생성 및 공유 | firebase.js |
| Observer | 경기 기록 변경 알림 및 구독자 관리 | gameObserver.js |
| Strategy | 승률 계산 알고리즘 선택 | winRateStrategies.js |
| Command | 경기 등록, 수정, 삭제 요청 객체화 | gameCommands.js |
| State | 경기 등록 및 수정 상태에 따른 동작 변경 | gameFormStates.js |
| Adapter | Firestore 스냅샷을 경기 기록 배열로 변환 | firestoreGameAdapter.js |
| Facade | Firebase 인증 기능 통합 | authFacade.js |
| Chain of Responsibility | 필수 입력, 구단, 점수 순차 검증 | gameValidators.js |

총 8종의 디자인 패턴을 실제 서비스 기능에 적용하였다.

## 7. 프로젝트 구조

```text
kbo-diary/
├── .github/
│   └── workflows/
│       └── ci.yml
├── public/
├── src/
│   ├── App.jsx
│   ├── AuthGate.jsx
│   ├── GameStats.jsx
│   ├── firebase.js
│   ├── gameRepository.js
│   ├── calculateStats.js
│   ├── gameObserver.js
│   ├── winRateStrategies.js
│   ├── gameCommands.js
│   ├── gameFormStates.js
│   ├── firestoreGameAdapter.js
│   ├── authFacade.js
│   ├── gameValidators.js
│   └── 각 기능별 테스트 파일
├── firebase.json
├── firestore.rules
├── package.json
└── README.md
```

## 8. Firebase 설정

Firebase Authentication의 이메일 및 비밀번호 인증 방식을 사용한다.

Firestore의 데이터는 사용자 UID를 기준으로 분리하여 관리한다.

### 데이터 구조

```text
users/
└── {userId}/
    └── games/
        └── {gameId}/
            ├── gameDate
            ├── stadium
            ├── myTeam
            ├── opponent
            ├── myScore
            ├── opponentScore
            └── createdAt
```

### 환경 재현 방법

1. Firebase 프로젝트를 생성한다.
2. Firebase 웹 앱을 등록한다.
3. Authentication에서 이메일 및 비밀번호 인증을 활성화한다.
4. Cloud Firestore 데이터베이스를 생성한다.
5. src/firebase.js의 Firebase 설정값을 자신의 프로젝트에 맞게 변경한다.
6. firestore.rules의 보안 규칙을 Firebase에 적용한다.

### Security Rules

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/games/{gameId} {
      allow read, write: if request.auth != null
                         && request.auth.uid == userId;
    }
  }
}
```

로그인한 사용자만 자신의 경기 기록을 읽거나 변경할 수 있다. 다른 사용자의 데이터에 대한 접근은 제한된다.

## 9. 테스트 및 검증

| 테스트 항목 | 테스트 수 |
|---|---:|
| 기존 승률 계산 | 5 |
| Singleton | 3 |
| Observer | 3 |
| Strategy | 4 |
| Command | 4 |
| State | 4 |
| Adapter | 3 |
| Facade | 5 |
| Chain of Responsibility | 7 |
| 합계 | 38 |

자동 테스트 결과

- 전체 테스트: 38개
- 성공: 38개
- 실패: 0개

GitHub Actions를 통해 코드 변경 시 자동 테스트와 빌드를 수행한다.

Firebase 규칙 플레이그라운드를 사용하여 접근 권한 시뮬레이션 8개를 수행하였으며, 모두 예상 결과와 일치하였다.

## 10. JCloud 배포

Ubuntu 24.04 환경에서 Nginx 웹 서버를 사용하여 React 빌드 결과물을 배포하였다.

- 빌드 결과물: dist/
- 웹 서버 경로: /var/www/html/
- 내부 HTTP 포트: 80
- 외부 접속 포트: 20045

## 11. 서비스 기능 확인 순서

1. JCloud 서비스 주소에 접속한다.
2. 회원가입 또는 테스트 계정으로 로그인한다.
3. 경기 기록을 입력하고 등록한다.
4. 등록된 경기 기록을 확인한다.
5. 경기 점수를 수정하여 승패 및 승률 변화를 확인한다.
6. 무승부 기록을 등록하고 승률 계산 방식을 변경한다.
7. 잘못된 점수 입력이 제한되는지 확인한다.
8. 새로고침 후에도 기록이 유지되는지 확인한다.
9. 테스트용 경기 기록을 삭제한다.
10. 로그아웃한다.

테스트 계정 정보는 LMS 제출란에 별도로 제공한다.

## 12. 제한사항 및 개선 방향

- 실제 KBO 경기 정보를 자동으로 불러오지 않고 사용자가 직접 입력한다.
- 현재 JCloud 서비스는 HTTP 접속 방식을 사용한다.
- 빌드 과정에서 JavaScript 번들 크기 경고가 발생하지만 빌드는 정상적으로 완료된다.
- 향후 HTTPS 적용, 구단별 세부 통계 및 경기 검색 기능을 추가할 수 있다.

## 13. AI 활용

ChatGPT를 활용하여 프로젝트 설계, 코드 작성, 디자인 패턴 적용, 테스트 작성 및 오류 해결에 도움을 받았다.

작성된 코드를 직접 프로젝트에 적용하고 자동 테스트, 브라우저 실행, Firebase 권한 시뮬레이션 및 JCloud 배포를 통해 검증하였다.