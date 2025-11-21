'use client'

export default function Home() {
  const OWNER_ADDRESS = "0xc62f6840dfca9f05a7782acfa41c32b86c7c9dc7"

  // 학생 정보
  const STUDENT = {
    id: "92113841",
    name: "정동혁"
  }

  // 배포된 컨트랙트 주소
  const CONTRACTS = {
    token: "0xF2271d269b45D9352F917A983753F9d9FE9dd922",
    nft: "0x14ED6E500d09A50373ba4F4063da4e4dE8aAcA9a"
  }

  return (
    <html lang="ko">
      <head>
        <meta charSet="UTF-8" />
        <title>ERC-20 & ERC-721 프로젝트</title>
      </head>
      <body style={{ margin: 0, padding: 0, fontFamily: 'system-ui, sans-serif' }}>
        <div style={{ minHeight: '100vh', background: '#f0f9ff' }}>
          
          {/* 헤더 */}
          <header style={{ 
            background: 'white', 
            padding: '20px 0',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
              <h1 style={{ 
                fontSize: '28px', 
                fontWeight: 'bold',
                color: '#0369a1',
                margin: 0
              }}>
                블록체인 프로그래밍 과제 - ERC-20 & ERC-721
              </h1>
            </div>
          </header>

          {/* 메인 컨텐츠 */}
          <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
            
            {/* 학생 정보 */}
            <section style={{
              background: 'white',
              borderRadius: '10px',
              padding: '40px',
              marginBottom: '30px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              border: '3px solid #0369a1'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>👨‍🎓</div>
                <h2 style={{ 
                  fontSize: '36px', 
                  fontWeight: 'bold',
                  color: '#1e293b',
                  marginBottom: '10px',
                  margin: '0 0 10px 0'
                }}>
                  {STUDENT.name}
                </h2>
                <p style={{ 
                  fontSize: '24px',
                  color: '#64748b',
                  marginBottom: '20px',
                  margin: '0 0 20px 0'
                }}>
                  학번: {STUDENT.id}
                </p>
                <div style={{
                  background: '#e0f2fe',
                  padding: '15px',
                  borderRadius: '8px',
                  color: '#075985'
                }}>
                  중부대학교 정보보호학과
                </div>
              </div>
            </section>

            {/* 컨트랙트 정보 */}
            <section>
              <h3 style={{
                fontSize: '24px',
                fontWeight: 'bold',
                color: '#1e293b',
                marginBottom: '20px'
              }}>
                📋 배포된 컨트랙트 정보
              </h3>

              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '20px'
              }}>
                
                {/* ERC-20 토큰 */}
                <div style={{
                  background: 'white',
                  borderRadius: '10px',
                  padding: '30px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                    <span style={{ fontSize: '32px', marginRight: '10px' }}>🪙</span>
                    <h4 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>
                      ERC-20 토큰
                    </h4>
                  </div>
                  <div style={{ marginBottom: '15px' }}>
                    <p style={{ 
                      fontSize: '13px', 
                      color: '#64748b',
                      marginBottom: '5px',
                      fontWeight: 'bold',
                      margin: '0 0 5px 0'
                    }}>
                      컨트랙트 주소:
                    </p>
                    <p style={{
                      fontSize: '11px',
                      fontFamily: 'monospace',
                      background: '#f1f5f9',
                      padding: '10px',
                      borderRadius: '5px',
                      wordBreak: 'break-all',
                      color: '#0f172a',
                      margin: 0
                    }}>
                      {CONTRACTS.token}
                    </p>
                  </div>
                  <a
                    href={`https://sepolia.etherscan.io/address/${CONTRACTS.token}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-block',
                      background: '#0369a1',
                      color: 'white',
                      padding: '10px 20px',
                      borderRadius: '5px',
                      textDecoration: 'none',
                      fontSize: '14px'
                    }}
                  >
                    Etherscan 보기 →
                  </a>
                </div>

                {/* ERC-721 NFT */}
                <div style={{
                  background: 'white',
                  borderRadius: '10px',
                  padding: '30px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                    <span style={{ fontSize: '32px', marginRight: '10px' }}>🖼️</span>
                    <h4 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>
                      ERC-721 NFT
                    </h4>
                  </div>
                  <div style={{ marginBottom: '15px' }}>
                    <p style={{ 
                      fontSize: '13px', 
                      color: '#64748b',
                      marginBottom: '5px',
                      fontWeight: 'bold',
                      margin: '0 0 5px 0'
                    }}>
                      컨트랙트 주소:
                    </p>
                    <p style={{
                      fontSize: '11px',
                      fontFamily: 'monospace',
                      background: '#f1f5f9',
                      padding: '10px',
                      borderRadius: '5px',
                      wordBreak: 'break-all',
                      color: '#0f172a',
                      margin: 0
                    }}>
                      {CONTRACTS.nft}
                    </p>
                  </div>
                  <a
                    href={`https://sepolia.etherscan.io/address/${CONTRACTS.nft}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-block',
                      background: '#0369a1',
                      color: 'white',
                      padding: '10px 20px',
                      borderRadius: '5px',
                      textDecoration: 'none',
                      fontSize: '14px'
                    }}
                  >
                    Etherscan 보기 →
                  </a>
                </div>

                {/* 소유자 */}
                <div style={{
                  background: 'white',
                  borderRadius: '10px',
                  padding: '30px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                    <span style={{ fontSize: '32px', marginRight: '10px' }}>👤</span>
                    <h4 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>
                      소유자 (Owner)
                    </h4>
                  </div>
                  <div style={{ marginBottom: '15px' }}>
                    <p style={{ 
                      fontSize: '13px', 
                      color: '#64748b',
                      marginBottom: '5px',
                      fontWeight: 'bold',
                      margin: '0 0 5px 0'
                    }}>
                      지갑 주소:
                    </p>
                    <p style={{
                      fontSize: '11px',
                      fontFamily: 'monospace',
                      background: '#f1f5f9',
                      padding: '10px',
                      borderRadius: '5px',
                      wordBreak: 'break-all',
                      color: '#0f172a',
                      margin: 0
                    }}>
                      {OWNER_ADDRESS}
                    </p>
                  </div>
                  <a
                    href={`https://sepolia.etherscan.io/address/${OWNER_ADDRESS}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-block',
                      background: '#0369a1',
                      color: 'white',
                      padding: '10px 20px',
                      borderRadius: '5px',
                      textDecoration: 'none',
                      fontSize: '14px'
                    }}
                  >
                    Etherscan 보기 →
                  </a>
                </div>
              </div>
            </section>

            {/* 과제 체크리스트 */}
            <section style={{
              background: 'white',
              borderRadius: '10px',
              padding: '30px',
              marginTop: '30px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{
                fontSize: '20px',
                fontWeight: 'bold',
                color: '#1e293b',
                marginBottom: '15px',
                margin: '0 0 15px 0'
              }}>
                ✅ 과제 제출 체크리스트
              </h3>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                lineHeight: '2',
                margin: 0
              }}>
                <li style={{ color: '#059669' }}>✅ 초기 화면에 학번과 이름 표시</li>
                <li style={{ color: '#059669' }}>✅ ERC-20 토큰 컨트랙트 배포 및 주소 표시</li>
                <li style={{ color: '#059669' }}>✅ ERC-721 NFT 컨트랙트 배포 및 주소 표시</li>
                <li style={{ color: '#059669' }}>✅ 소유자 주소 표시</li>
                <li style={{ color: '#ea580c' }}>⏳ GitHub 저장소 업로드</li>
                <li style={{ color: '#ea580c' }}>⏳ Vercel 배포</li>
              </ul>
            </section>
          </main>

          {/* 푸터 */}
          <footer style={{
            background: 'white',
            marginTop: '50px',
            padding: '30px 0',
            textAlign: 'center',
            borderTop: '1px solid #e2e8f0'
          }}>
            <p style={{ color: '#64748b', marginBottom: '5px', margin: '0 0 5px 0' }}>
              Sepolia 테스트넷에서 운영 중 🌐
            </p>
            <p style={{ color: '#94a3b8', fontSize: '14px', margin: 0 }}>
              중부대학교 정보보호학과 - 블록체인 프로그래밍
            </p>
          </footer>
        </div>
      </body>
    </html>
  )
}
