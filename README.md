# ERC-20 & ERC-721 블록체인 프로젝트

**학생**: 정동혁 (92113841)  
**과목**: 블록체인 프로그래밍  
**학교**: 중부대학교 정보보호학과

---

## 📋 프로젝트 정보

### 배포된 컨트랙트
- **ERC-20 토큰**: `0xF2271d269b45D9352F917A983753F9d9FE9dd922`
- **ERC-721 NFT**: `0x14ED6E500d09A50373ba4F4063da4e4dE8aAcA9a`
- **네트워크**: Sepolia 테스트넷

---

## 🚀 실행 방법

### 1단계: 의존성 설치
```bash
npm install
```

### 2단계: MetaMask 주소 입력
`app/page.jsx` 파일 **4번 줄** 수정:
```javascript
const OWNER_ADDRESS = "YOUR_METAMASK_ADDRESS"  // 👈 본인 MetaMask 주소
```

### 3단계: 개발 서버 실행
```bash
npm run dev
```

브라우저에서 `http://localhost:3000` 접속!

---

## 📁 프로젝트 구조

```
erc-project/
├── app/
│   └── page.jsx          # 메인 페이지
├── contracts/
│   ├── MyToken.sol       # ERC-20 컨트랙트
│   └── MyNFT.sol         # ERC-721 컨트랙트
├── package.json
├── next.config.js
└── README.md
```

---

## ✅ 과제 요구사항 충족

- [x] 초기 화면에 학번과 이름 표시
- [x] ERC-20 토큰 컨트랙트 배포 및 주소 표시
- [x] ERC-721 NFT 컨트랙트 배포 및 주소 표시
- [x] 소유자 주소 표시
- [ ] GitHub 저장소 업로드
- [ ] Vercel 배포

---

## 🌐 배포 방법

### Vercel 배포
1. https://vercel.com 접속
2. GitHub 계정으로 로그인
3. "New Project" 선택
4. 저장소 import
5. "Deploy" 클릭

---

## 🔗 참고 링크

- [ERC-20 Etherscan](https://sepolia.etherscan.io/address/0xF2271d269b45D9352F917A983753F9d9FE9dd922)
- [ERC-721 Etherscan](https://sepolia.etherscan.io/address/0x14ED6E500d09A50373ba4F4063da4e4dE8aAcA9a)
- [Remix IDE](https://remix.ethereum.org/)

---

**완성일**: 2024년 11월 22일
