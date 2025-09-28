// 환경 감지 및 설정 로드
import { config as devConfig } from './development.js';
import { config as prodConfig } from './production.js';

// 환경 감지 로직
const isDevelopment = () => {
  // 개발환경 감지 조건들
  return (
    window.location.protocol === 'file:' ||           // 로컬 파일
    window.location.hostname === 'localhost' ||       // localhost
    window.location.hostname === '127.0.0.1' ||      // 127.0.0.1
    window.location.port !== '' ||                    // 포트가 있는 경우
    window.location.hostname.includes('dev')          // dev 도메인
  );
};

const isProduction = () => {
  return window.location.hostname.includes('github.io');
};

// 환경에 따른 설정 반환
export const getConfig = () => {
  if (isDevelopment()) {
    console.log('🔧 Development environment detected');
    return devConfig;
  } else if (isProduction()) {
    console.log('🚀 Production environment detected');
    return prodConfig;
  } else {
    // 기본값은 개발환경
    console.log('⚠️ Unknown environment, using development config');
    return devConfig;
  }
};

// 기본 export
export const config = getConfig();
export default config;
