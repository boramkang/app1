# 환경 설정 관리

이 폴더는 개발환경과 프로덕션 환경을 구분하여 관리하는 설정 파일들을 포함합니다.

## 파일 구조

- `development.js` - 개발환경 설정
- `production.js` - 프로덕션 환경 설정 (GitHub Pages)
- `index.js` - 환경 감지 및 설정 로드

## 사용법

```javascript
import { config } from '../env/index.js';

// baseURL 사용 예시
fetch(`${config.baseURL}layout/header.html`);

// 다른 설정값들
console.log(config.environment); // 'development' 또는 'production'
console.log(config.debug);       // true 또는 false
```

## 환경 감지 로직

### 개발환경으로 감지되는 경우:
- `file://` 프로토콜 사용
- `localhost` 또는 `127.0.0.1` 호스트
- 포트가 있는 경우
- 도메인에 'dev'가 포함된 경우

### 프로덕션환경으로 감지되는 경우:
- `github.io` 도메인 사용

## 설정 추가

새로운 환경별 설정을 추가하려면 각 환경 파일에 속성을 추가하고, `index.js`에서 사용하면 됩니다.

```javascript
// development.js
export const config = {
  baseURL: '/',
  apiURL: 'http://localhost:3000',
  // 새로운 설정 추가
  featureFlag: true
};
```
