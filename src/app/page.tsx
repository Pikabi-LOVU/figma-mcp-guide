"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [copied, setCopied] = useState(false);
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Figma MCP & Cursor 사용 가이드
        </h1>
        
        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Figma MCP 설정하기
            </h2>
            
            <div className="space-y-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-medium text-gray-700 mb-4">
                  1. Local MCP Server 활성화
                </h3>
                <p className="text-gray-600 mb-4">
                  Figma에서 MCP 서버를 활성화하여 로컬 환경과 연동할 수 있도록 설정합니다.
                </p>
                <div className="flex justify-center">
                  <div className="border rounded-lg overflow-hidden max-w-[70%]">
                    <Image
                      src="/f1.png"
                      alt="Enable Local MCP Server"
                      width={827}
                      height={1023}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-medium text-gray-700 mb-4">
                  2. Placeholder 이미지 설정
                </h3>
                <p className="text-gray-600 mb-4">
                  실제 이미지 대신 임시 이미지를 사용하여 디자인 작업을 빠르게 진행할 수 있습니다.
                  Local MCP Server Settings에서 "Use placeholder images" 옵션을 선택하세요.
                </p>
                <div className="flex justify-center">
                  <div className="border rounded-lg overflow-hidden max-w-[70%]">
                    <Image
                      src="/f2.png"
                      alt="Use Placeholder Images Setting"
                      width={908}
                      height={777}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-medium text-gray-700 mb-4">
                  3. Dev Mode 활성화
                </h3>
                <p className="text-gray-600 mb-4">
                  개발자 모드를 활성화하면 디자인 요소의 CSS 코드와 측정값을 쉽게 확인할 수 있습니다.
                </p>
                <div className="flex justify-center">
                  <div className="border rounded-lg overflow-hidden max-w-[70%]">
                    <Image
                      src="/f3.png"
                      alt="Enable Dev Mode"
                      width={829}
                      height={143}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Cursor에서 MCP 설정하기
            </h2>
            
            <div className="space-y-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-medium text-gray-700 mb-4">
                  1. Cursor Settings 열기
                </h3>
                <p className="text-gray-600 mb-4">
                  Cursor에서 Preferences &gt; Cursor Settings로 이동합니다.
                </p>
                <div className="flex justify-center">
                  <div className="border rounded-lg overflow-hidden max-w-[70%]">
                    <Image
                      src="/c1.png"
                      alt="Open Cursor Settings"
                      width={701}
                      height={469}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-medium text-gray-700 mb-4">
                  2. Custom MCP 추가
                </h3>
                <p className="text-gray-600 mb-4">
                  Tools & Integration 메뉴에서 "Add Custom MCP"를 클릭합니다.
                </p>
                <div className="flex justify-center">
                  <div className="border rounded-lg overflow-hidden max-w-[70%]">
                    <Image
                      src="/c2.png"
                      alt="Add Custom MCP"
                      width={702}
                      height={512}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-medium text-gray-700 mb-4">
                  3. MCP 설정 붙여넣기
                </h3>
                <p className="text-gray-600 mb-4">
                  mcp.json 파일에 아래 설정을 붙여넣고 Ctrl/Cmd + S로 저장합니다.
                </p>
                <div className="flex justify-center mb-4">
                  <div className="border rounded-lg overflow-hidden max-w-[90%]">
                    <Image
                      src="/c3.png"
                      alt="Paste MCP Configuration"
                      width={1200}
                      height={633}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
                <div className="flex flex-col items-center gap-4">
                  <div className="inline-block relative">
                    <div className="relative bg-gray-900 p-4 pr-24 rounded-lg">
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(`{
  "mcpServers": {
    "Figma": {
      "url": "http://127.0.0.1:3845/mcp"
    }
  }
}`);
                          setCopied(true);
                          setTimeout(() => setCopied(false), 2000);
                        }}
                        className="absolute top-3 right-3 px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        {copied ? "복사됨!" : "복사하기"}
                      </button>
                      <pre className="text-gray-100">
                        <code className="text-sm">{`{
  "mcpServers": {
    "Figma": {
      "url": "http://127.0.0.1:3845/mcp"
    }
  }
}`}</code>
                      </pre>
                    </div>
                    {copied && (
                      <div className="absolute mt-2 px-3 py-1 bg-green-600 text-white text-sm rounded shadow-lg animate-fade-in-out">
                        ✓ 클립보드에 복사되었습니다
                      </div>
                    )}
                  </div>
                  <a
                    href="https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Dev-Mode-MCP-Server"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 text-gray-600 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors text-sm"
                  >
                    Figma MCP 설정 문서 보기 →
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-medium text-gray-700 mb-4">
                  4. 연결 확인
                </h3>
                <p className="text-gray-600 mb-4">
                  Tools & Integration에서 초록불이 켜지면 MCP가 성공적으로 연결된 것입니다.
                </p>
                <div className="flex justify-center">
                  <div className="border rounded-lg overflow-hidden max-w-[70%]">
                    <Image
                      src="/c4.png"
                      alt="MCP Connection Success"
                      width={578}
                      height={563}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Figma 디자인을 코드로 변환하기
            </h2>
            
            <div className="space-y-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-medium text-gray-700 mb-4">
                  1. 프레임 구조 최적화
                </h3>
                <p className="text-gray-600 mb-4">
                  Figma 프레임은 최대한 섹션별로 작은 단위로 나누어 만들어야 합니다.
                  프레임이 너무 크면 변환 시간이 오래 걸리거나 제대로 가져오지 못할 수 있습니다.
                </p>
                <div className="flex justify-center">
                  <div className="border rounded-lg overflow-hidden max-w-[70%]">
                    <Image
                      src="/c5.png"
                      alt="Frame Structure Optimization"
                      width={423}
                      height={693}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-medium text-gray-700 mb-4">
                  2. 프레임 링크 복사
                </h3>
                <p className="text-gray-600 mb-4">
                  Dev Mode가 켜진 상태에서 원하는 프레임을 마우스 우클릭하고
                  "Copy link to selection"을 선택하여 고유 링크를 복사합니다.
                </p>
                <div className="flex justify-center">
                  <div className="border rounded-lg overflow-hidden max-w-[70%]">
                    <Image
                      src="/c6.png"
                      alt="Copy Frame Link"
                      width={554}
                      height={490}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-medium text-gray-700 mb-4">
                  3. Cursor에서 코드 생성
                </h3>
                <p className="text-gray-600 mb-4">
                  복사한 링크를 Cursor AI Chat에 붙여넣고 React와 Tailwind CSS로
                  생성해달라고 요청합니다.
                </p>
                <div className="flex justify-center">
                  <div className="border rounded-lg overflow-hidden max-w-[70%]">
                    <Image
                      src="/c7.png"
                      alt="Generate Code in Cursor"
                      width={392}
                      height={237}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}