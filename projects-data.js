/**
 * 黃婉綾 個人作品集資料庫
 * 主軸定位：智慧醫療 × 多源資料整合 × 資訊系統開發
 * 原則：以實際場域需求為出發點，兼顧臨床/照護痛點與誠實精準的工程細節
 */

export const personalInfo = {
  name: "黃婉綾",
  nameEn: "HUANG, WAN-LING",
  title: "智慧醫療 × AI × 資訊系統開發",
  contact: {
    email: "12400654@me.mcu.edu.tw",
    phone: "0971-725-609",
    avatar: "assets/avatar.webp"
  },
  education: {
    school: "銘傳大學",
    dept: "智慧醫療與永續管理學系（原 醫療資訊與管理學系）",
    period: "112.9 - 迄今",
    courses: [
      "醫療訊號處理實作",
      "醫學資訊實驗",
      "深度學習與應用",
      "網頁程式設計",
      "系統分析與設計",
      "數位影像處理",
      "行動裝置程式設計"
    ]
  },
  internship: {
    unit: "臺大醫院 資訊室",
    period: "115.7 - 115.8",
    items: [
      "臨床資料視覺化儀表板開發",
      "AI 智慧輔助工具的導入與維護",
      "智慧醫療知識庫問答系統開發"
    ]
  },
  teaching: [
    { sem: "113-1", role: "程式設計(一) TA" },
    { sem: "113-2", role: "程式設計(二) TA" },
    { sem: "115-1", role: "系統分析與設計 TA" },
    { sem: "115-1", role: "網頁程式設計 TA" }
  ],
  leadership: [
    { sem: "113-2 ~ 115-1", role: "班級代表" },
    { sem: "在學期間", role: "醫資實驗室管理人員" }
  ],
  awards: [
    { sem: "112-1", title: "健康暨醫學工程學院 書卷獎（全班第 1 名）" },
    { sem: "112-2", title: "銘傳大學創辦人李應兆優良學生獎學金（全班第 2 名）" },
    { sem: "113-1", title: "健康暨醫學工程學院 書卷獎（全班第 1 名）" },
    { sem: "113-1", title: "銘傳大學應兆優良學生獎學金" },
    { sem: "113-2", title: "健康暨醫學工程學院 書卷獎（全班第 1 名）" },
    { sem: "113-2", title: "銘傳大學德明模範學生獎學金" },
    { sem: "113-2", title: "通識課程優良專題報告佳作獎" },
    { sem: "114-1", title: "銘傳大學創辦人包德明模範學生獎學金" }
  ],
  certifications: [
    { name: "TQC+ 基礎行動裝置應用程式設計 Android 9", level: "實用級" },
    { name: "TQC+ 基礎程式語言 Python 3", level: "實用級" }
  ],
  skills: {
    software: [
      "C#",
      "ASP.NET Core",
      "Python",
      "Flask",
      "PyQt5 / PyQt6",
      "JavaScript / jQuery",
      "HTML / CSS",
      "SQL Server / SQLite",
      "ChromaDB",
      "PyTorch / YOLO",
      "OpenCV / YuNet / SFace"
    ],
    hardware: [
      "ESP32",
      "CanMV-K230",
      "Arduino Uno",
      "SR602 PIR 人體感測",
      "MLX90614 紅外體溫",
      "Grove 超音波測距",
      "AM2320 溫濕度",
      "EZ Kit+ 聲光告警",
      "MAX30102 PPG",
      "PN532 NFC",
      "SGP30 CO2"
    ]
  }
};

export const corePillars = [
  {
    num: "01",
    enTitle: "Health Systems & CDSS",
    zhTitle: "智慧醫療 × 系統設計開發",
    tech: "ASP.NET Core · Flask · PyQt6 · SQL Server",
    desc: "從臨床與照護場域需求出發，規劃前後端架構、資料庫與工作流程，建立可落地的智慧醫療與決策支援系統。"
  },
  {
    num: "02",
    enTitle: "Multi-Source Data & RAG",
    zhTitle: "多源資料整合 × 知識工程",
    tech: "ETL · ChromaDB · E5 Embeddings · RAG",
    desc: "整理臨床文本、生理訊號與環境感測等異質資料，建立具來源追蹤與一致性之資料管線與可追溯知識檢索架構。"
  },
  {
    num: "03",
    enTitle: "AI & Computer Vision",
    zhTitle: "資料分析 × AI 輔助辨識",
    tech: "LLM · YuNet / SFace · OpenCV · PyTorch",
    desc: "運用大型語言模型、深度學習與影像校正演算法，協助辨識風險特徵、戴口罩身份與文件曲面資訊，提供系統輔助判斷。"
  },
  {
    num: "04",
    enTitle: "Biomedical IoT & Sensing",
    zhTitle: "生醫感測 × 邊緣預警閉環",
    tech: "ESP32 · CanMV-K230 · SR602 PIR · PPG",
    desc: "整合非接觸生理感測、多變量體溫回歸補償與時序動線推導，建構從感測喚醒、異常判讀到即時警示之健康管理閉環。"
  }
];

export const projectFilters = [
  { key: "all", label: "全部作品" },
  { key: "medical", label: "醫療與健康資訊" },
  { key: "engineering", label: "影像與系統開發" }
];

export const projects = [
  {
    id: "health-iot",
    domain: "medical",
    category: "專題實作（整合中）",
    period: "大專生研究計畫 · 架構與核心已完成",
    unit: "銘傳大學 智慧醫療與永續管理學系",
    techStack: [
      "Python",
      "PyQt6",
      "Flask",
      "SQL Server",
      "YuNet / SFace",
      "ESP32",
      "SR602 PIR",
      "MLX90614",
      "Grove 超音波",
      "AM2320",
      "EZ Kit+",
      "CanMV-K230",
      "LINE Bot API"
    ],
    images: [
      {
        src: "assets/projects/health_iot_arch.webp",
        caption: "三層式系統架構：邊緣感測層、核心 AI 推論與醫資感控決策引擎、PyQt6/Flask 雙端預警層"
      }
    ],
    title: "基於深度學習之非接觸式健康預警與自動化管理系統",
    lead: "針對長照與日間照護機構「人力巡檢負擔重」與「高齡群聚感染風險高」之痛點，結合入口生理篩檢、場域安全聲學節點與後端感控決策引擎，建構智慧長照健康管理閉環。",
    keywords: [
      "長照智慧感控",
      "YuNet / SFace 遮罩辨識",
      "多變量體溫補償",
      "30 分鐘氣溶膠匡列",
      "PyQt6 + Flask 雙端",
      "CanMV-K230 整合中"
    ],
    sars: {
      situation:
        "長照與日間照護機構多仰賴人工量測與定時巡檢，不僅照護人力負荷沉重，在接觸式篩檢與人員移動下更易升高高齡群聚感染風險；缺乏連續性場域監測與動線紀錄，也難以及時掌握跌倒、咳嗽等早期異常並回溯接觸人員。",
      action:
        "1. 入口生理篩檢終端（已完成）：採用 SR602 PIR 人體紅外線低功耗喚醒，評估後捨棄不適合長時間運作的雷射測距並改用 Grove 超音波測距；整合 YuNet 5 點對齊 + SFace 眼周雙通道戴口罩辨識、IPD 瞳孔交叉驗證，並以 MLX90614 額溫、超音波測距與 AM2320 溫濕度建立多變量體溫回歸補償，異常時聯動 EZ Kit+ 蜂鳴器與警示燈。\n2. 醫資感控與決策引擎（已完成）：以 SQL Server 作為資料持久與 0.1s 版次熱同步底座，設計「下一站時序推導法 + 空間超時保底（TTL）」進行單向動線追蹤，並實作「+30 分鐘氣溶膠殘留安全緩衝區演算法」自動匡列接觸風險人員。\n3. 雙端應用與即時預警（已完成）：現場部署 PyQt6 Kiosk 提供靶心對位引導與硬體降級模擬；後端建置 Flask 管理工作站（即時警報看板、異常快照查核消警、員工／訪客 1:N 查重與接觸清單匯出），並透過 LINE Bot 即時推播。\n4. 場域安全與聲學節點（已開發、整合中）：於交誼廳、走廊等照護空間部署 CanMV-K230 執行人體骨架跌倒姿態偵測與麥克風咳嗽聲學分類，異常時即時擷圖通報。",
      result:
        "已完成三層式架構設計與入口篩檢終端、醫資感控決策引擎、PyQt6/Flask 雙端系統及 LINE Bot 異常通報之核心整合；場域 CanMV-K230 跌倒與咳嗽聲學節點已完成模組開發並正進行系統整合。",
      summary:
        "實踐了從感測器硬體選型取捨（如改用超音波與 PIR）、硬體連線與 API 除錯到資料庫欄位規劃的完整系統整合；後續除持續調整環境溫濕度體溫補償回歸模型外，亦已針對毫米波雷達非接觸式心率／呼吸率偵測進行原理與多人／邊緣整合可行性評估，作為未來觀測長者長時間靜止異常之延伸方向。"
    }
  },
  {
    id: "clinical-dashboard",
    domain: "medical",
    category: "實習作品",
    period: "114學年 07~08月",
    unit: "臺大醫院 資訊室",
    techStack: [
      "C#",
      "ASP.NET Core",
      "JavaScript",
      "HTML/CSS",
      "SQL Server",
      "Google Gemini",
      "Local LLM API",
      "MiniExcel",
      "Chart.js"
    ],
    images: [
      {
    src: "assets/projects/clinical_dashboard.webp",
    caption: "三級風險分流互動儀表板與 AI 智慧自適應配置介面"
  },
      {
    src: "assets/projects/clinical_charts1.webp",
    caption: "單一病人傷口狀況折線圖追蹤"
  },
  {
    src: "assets/projects/clinical_charts2.webp",
    caption: "病患入院後轉床甘特圖動態視覺化"
  }
    ],
title: "臨床資料視覺化儀表板與決策支援原型",
  lead: "突破傳統醫療報表維度單一與格式異質限制，串接 Hybrid LLM 與臨床共識知識庫，將非結構化檢驗與病理數據轉化為三級風險分流互動儀表板。",
    keywords: [
      "臨床決策支援原型",
      "三級風險分流",
      "Hybrid LLM",
      "MiniExcel 串流解析",
      "SQL Server 倉儲",
      "傷口追蹤折線圖",
      "病患轉床甘特圖"
    ],
      sars: {
  situation:
  "傳統醫療報表維度單一、格式異質且解讀門檻高。臨床檢驗與病理數據量龐大且多為非結構化文本，醫護人員難以在短時間內完成多維度風險判讀與跨科別病況追蹤。",
    action:
  "1. 串接 Google Gemini 與本地 Local LLM API，支援醫護人員在 AI 討論框以自然語言輸入代碼對照、分類要求與表格卡片設計需求，自動生成確認表與動態配置。\n2. 建構三級風險分級規則（High Risk、Normal Healed、Benign Active），根據全域臨床共識知識庫自動標註與分流。\n3. 後端結合 MiniExcel 串流解析與 SQL Server 倉儲，支援高效率圖表渲染、歷史衝突主動警示與快取容錯。\n4. 整合 Chart.js 開發單一病人傷口狀況折線圖與入院轉床歷程甘特圖。",
    result:
  "將繁複的病理與檢驗報告轉化為三級風險分類互動儀表板，提供單一病患之詳細資料與趨勢視覺化，完成從資料解析、分類到視覺呈現的原型流程。",
    summary:
  "本專案實作 LLM 與結構化規則引擎的混合式分析流程，展示其在醫療資料分類與決策支援原型上的應用價值；未來可進一步導入 FHIR 資料標準與實際臨床流程進行驗證。"
}
  },
{
  id: "rag-qa",
    domain: "medical",
      category: "實習作品",
        period: "114學年 07~08月",
          unit: "臺大醫院 資訊室",
              techStack: [
                "Python",
                "C#",
                "JavaScript",
                "RAG",
                "Google Gemini API",
                "Multilingual-E5",
                "ChromaDB",
                "SQLite",
                "ASP.NET Core",
                "PyQt5",
                "BeautifulSoup4"
              ],
                images: [
      {
        src: "assets/projects/rag_qa_system.webp",
          caption: "智慧醫療知識庫問答系統：問答解析、來源指引標註與衛教單匯出"
      },
        {
          src: "assets/projects/rag_etl_pipeline.webp",
            caption: "全自動化知識庫管理與資料萃取管線（網址爬蟲、PDF 解析、分段向量化）"
        }
    ],
      title: "智慧醫療知識庫問答與衛教指引檢索系統",
        lead: "整合臺大醫院 39 科別分散衛教資源，建置爬蟲、PDF 解析至 E5 向量化之自動化 ETL 管線，實現具來源追蹤與防幻覺約束之臨床衛教 RAG 系統。",
          keywords: [
            "39 科別衛教整合",
            "RAG 檢索增強生成",
            "自動化 ETL 管線",
            "ChromaDB / E5",
            "來源追蹤防幻覺",
            "衛教單一鍵匯出"
          ],
            sars: {
        situation:
        "臺大醫院 39 科別之衛教文獻與衛教單資源分散於各科網站與不同格式文件，傳統關鍵字檢索耗時且缺乏脈絡；直接使用通用 LLM 則容易產生醫療幻覺，無法直接應用於醫療諮詢場景。",
          action:
        "1. 開發自動化 ETL 管線：運用 BeautifulSoup4 與 PDF 解析工具，採集網頁衛教文章與文件，進行語意分段（Chunking）與結構化 QA 萃取。\n2. 建立向量檢索庫：採用 Multilingual-E5 Embeddings 向量化文本，存入 ChromaDB 本地向量資料庫。\n3. RAG 檢索增強推論：使用者提問後，檢索相關度最高之 Top-3 衛教問答塊作為 Context，並透過 Prompt 約束 Gemini API 僅根據檢索內容作答與標註來源。\n4. 開發跨平台操作介面：支援關鍵字搜尋、原始文章溯源、以及一鍵匯出「國立臺灣大學醫學院附設醫院 臨床衛教指導單」。",
          result:
        "建立具來源追蹤機制的衛教知識庫問答流程，讓生成內容可回溯至原始衛教資料，完成從資料擷取、向量化、檢索到問答與衛教單產出的完整流程。",
          summary:
        "掌握了非結構化醫學文獻自動化入庫與向量檢索的落地流程；未來可引入 BM25 + Dense Vector 混合檢索（Hybrid Search）與 Reranker 模型，進一步優化罕見醫學名詞之召回率。"
      }
    },
    {
                id: "biosignal-game",
                  domain: "medical",
                    category: "期末作品",
                      period: "114學年 第2學期",
                        unit: "課程：醫療訊號處理實作",
                          techStack: [
                            "Arduino Uno",
                            "C#",
                            "MAX30102",
                            "Gravity PN532 NFC",
                            "DFRobot LUX V30B",
                            "Grove 超音波",
                            "SGP30",
                            "HC-05 藍牙 SPP"
                          ],
                            images: [
          {
            src: "assets/projects/biosignal_hardware1.webp",
              caption: "MAX30102 心率血氧採集與 Gravity PN532 NFC 讀寫模組"
          },
            {
              src: "assets/projects/biosignal_hardware2.webp",
                caption: "生醫訊號感測器整合硬體配置圖（Arduino Uno、PPG、NFC、藍牙、多維感測）"
            },
            {
              src: "assets/projects/biosignal_game1.webp",
                caption: "即時 PPG 脈搏波形渲染與 NFC 卡片寫入介面"
            },
            {
              src: "assets/projects/biosignal_game2.webp",
                caption: "生醫訊號互動遊戲畫面：CO2 能量累積、光感加速與超音波跳躍"
            }
    ],
          title: "生醫訊號互動遊戲與 EMR 隨身健康卡系統",
            lead: "結合 MAX30102 脈搏波（PPG）訊號處理、藍牙 SPP 串流與 NFC 區塊加密，將生理量測轉化為互動遊戲並實現離線個人健康紀錄隨身攜帶。",
              keywords: [
                "生理訊號遊戲化",
                "EMR 隨身健康卡",
                "PPG 脈搏波處理",
                "NFC 區塊加密",
                "Bluetooth SPP",
                "C# 上位機"
              ],
                sars: {
            situation:
            "傳統生理量測過程單調乏味，使用者缺乏長期監測動機；同時個人健康數據通常分散在不同設備，缺乏便捷且具隱私性的離線隨身攜帶與驗證載體。",
              action:
            "1. 感測端硬體整合：以 Arduino Uno 為核心，串接 MAX30102（PPG 脈搏波採集）、SGP30（CO2 氣體濃度）、DFRobot LUX V30B（環境光）、Grove 超音波測距模組與 HC-05 藍牙模組。\n2. NFC 加密儲存：運用 Gravity PN532 模組，將量測之即時心率、健康數據與遊戲分數加密寫入 NFC 扇區。\n3. C# 上位機遊戲開發：透過藍牙 SPP 接收訊號，即時繪製 PPG 脈搏波形；並將多維感測訊號映射至遊戲機制（CO2 濃度轉換為能量放大招、位移控制角色彈跳、環境亮度控制角色加速）。",
              result:
            "完成硬體感測端、NFC 離線儲存與上位機生理波形繪製之整合，建立兼具互動性與健康數據記錄之軟硬整合原型。",
              summary:
            "實踐了從感測器通訊協定（I2C / UART / SPP）、數位訊號處理到上位機即時圖形化應用的全流程軟硬體整合。"
          }
        },
        {
          id: "dewarp-ocr",
            domain: "engineering",
              category: "期末作品",
                period: "114學年 第2學期",
                  unit: "課程：數位影像處理",
                      techStack: [
                        "Python",
                        "PyQt5",
                        "Qt Designer",
                        "OpenCV",
                        "NumPy",
                        "PyTesseract (Tesseract OCR)"
                      ],
                        images: [
              {
                src: "assets/projects/dewarp_ocr_compare.webp",
                  caption: "8 點交互式控制框雙線性拉平校正前後對比與三種影像優化輸出"
              },
                {
                  src: "assets/projects/dewarp_ocr_ui.webp",
                    caption: "全頁與局部自由框選 OCR 文字辨識操作介面"
                }
                        ],
              title: "智慧書冊與紙本文獻校正及 OCR 系統",
                lead: "自主實作 8 點控制框雙線性曲面重投影演算法（Bilinear Dewarp），搭配 PyQt5 多執行緒與雙模式 Tesseract OCR，將手持翻拍紙本文件或病歷轉換為清晰掃描檔。",
                  keywords: [
                    "Bilinear Dewarp",
                    "8 點曲面拉平",
                    "Canny / Convex Hull",
                    "PyQt5 WorkerThread",
                    "Tesseract OCR",
                    "紙本文獻數位化"
                  ],
                    sars: {
                situation:
                "手持翻拍書本與紙本文件常面臨頁面彎曲畸變、光線不均、中縫陰影與透光等問題，導致文字辨識率低下；而傳統 3D 幾何重建演算法運算負載過高，難以在一般終端即時運行。",
                  action:
                "1. 雙線性曲面重投影（Bilinear Dewarp）：捨棄高耗能 3D 模型，自主設計 8 點控制框數學模型，透過 Canny 邊緣檢測與凸包（Convex Hull）自動初選錨點，並支援使用者微調中縫頂點進行座標逆映射拉平。\n2. 影像前處理管線：載入影像自動推算最佳捲曲與陰影值，提供「文件黑白、清晰灰階、原色優化」三種輸出濾鏡。\n3. 多執行緒架構：採用 PyQt5 WorkerThread 將 Tesseract OCR 辨識運算與 UI 主線程解耦，支援 2.5 倍局部細節放大與自由框選區塊萃取。",
                  result:
                "自主實作 8 點雙線性映射與影像處理管線，完成手持翻拍書頁之拉平校正與中縫對齊，並透過多執行緒架構維持 OCR 運算下 UI 介面流暢操作。",
                  summary:
                "體會到演算法選型中「數學模型簡化 vs 運算效能」的 Trade-off 價值；未來可進一步整合輕量化深度學習文本檢測模型（如 PaddleOCR / CRAFT）強化複雜版面辨識。"
              }
            },
            {
              id: "xpark-yolo",
                domain: "engineering",
                  category: "期末作品",
                    period: "114學年 第1學期",
                      unit: "課程：簡介深度學習",
                          techStack: [
                            "Python",
                            "PyQt5",
                            "Qt Designer",
                            "Ultralytics YOLO",
                            "OpenCV",
                            "NumPy",
                            "JSON"
                          ],
                            images: [
      {
                                src: "assets/projects/xpark_yolo.webp",
                                caption: "Xpark 生物影像辨識、物種資料對應與樓層圖鑑收藏手冊介面"
                              }
                            ],
              title: "基於 YOLO 之生物影像辨識與數位圖鑑收藏手冊",
                lead: "訓練並部署 Ultralytics YOLO 物件偵測模型進行多類別物種定位與辨識，整合 PyQt5 介面與 JSON 資料管理，建立依樓層分類之個人化數位圖鑑。",
                  keywords: [
                    "Ultralytics YOLO",
                    "Object Detection",
                    "Computer Vision",
                    "PyQt5",
                    "JSON 資料管理",
                    "數位圖鑑收藏"
                  ],
                    sars: {
                situation:
                "水族館等場域展示生物種類繁多，參訪者常面臨無法即時辨識生物名稱或深入了解其生態習性的問題，傳統解說牌互動性有限。",
                  action:
                "1. 影像辨識管線：使用 Ultralytics YOLO 模型進行影像辨識與目標定位，圈選照片中的海洋生物。\n2. 資料對應與管理：解析辨識標籤並自 JSON 資料庫檢索對應之 Xpark 生物科普資料。\n3. 圖鑑系統設計：以 PyQt5 開發直觀圖鑑介面，區分「尚未完成辨識」與「成功辨識收藏」，並依樓層分類展示個人生物圖鑑。",
                  result:
                "完成生物影像辨識與科普資訊對應展示，提供個人化圖鑑收藏功能。",
                  summary:
                "加深了對深度學習目標檢測工作流（資料標註、模型推論、UI 串接）的掌握度，相關技術亦成為後續健康預警影像辨識之實作基礎。"
              }
            },
            {
              id: "culture-ticket",
                domain: "engineering",
                  category: "課外實作",
                    period: "114學年 04月",
                      unit: "課外實作專案",
                        techStack: ["ASP.NET", "HTML", "CSS", "JavaScript", "jQuery UI"],
                          images: [
                  {
                    src: "assets/projects/culture_ticket1.webp",
                      caption: "單頁應用（SPA）售票系統與即時動態金額計算"
                  },
                    {
                      src: "assets/projects/culture_ticket2.webp",
                        caption: "拖放互動投票系統（Draggable & Droppable）與熱門活動排行"
                    }
    ],
                  title: "日本文化祭單頁應用（SPA）售票與拖放互動系統",
                    lead: "深度整合 jQuery UI Draggable / Droppable、DatePicker、AutoComplete 與動態數值動畫，打造流暢無換頁體驗的前端互動與票務系統。",
                      keywords: [
                        "單頁應用 SPA",
                        "jQuery UI",
                        "Drag & Drop",
                        "DOM 操作",
                        "動態金額計算",
                        "使用者體驗優化"
                      ],
                        sars: {
                    situation:
                    "傳統活動售票流程單一，介面缺乏即時反饋與互動感，且購票與投票流程分散，使用者操作門檻較高。",
                      action:
                    "1. 單頁應用架構：整合 jQuery UI 多種元件打造無換頁 SPA 體驗。\n2. 拖放人氣投票：運用 Draggable & Droppable 技術，讓使用者以直觀拖放方式完成人氣投票。\n3. 動態計算與響應式組件：整合 DatePicker、AutoComplete 搜尋，並使用 jQuery animate 實作金額動態累加動畫。",
                      result:
                    "整合 jQuery UI 元件與非同步計算動畫，完成單頁應用售票與拖放投票之互動原型。",
                      summary:
                    "精熟了前端 DOM 操作、事件驅動架構與微動畫回饋對使用者體驗的實質提升。"
                  }
                }
];
