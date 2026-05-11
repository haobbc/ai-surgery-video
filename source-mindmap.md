```mermaid
graph LR
    A[AI在神經外科手術的應用] --> B(術前規劃)
    A --> C(術中輔助)
    A --> D(術後追蹤)

    %% 術前規劃分支
    B --> B1[影像分析與模擬]
    B1 --> B1a[技術: 深度學習, VR/AR]
    B1 --> B1b[應用: 3D定位, 分期]
    B1 --> B1c[未來: AR眼鏡模擬手術]
    B --> B2[個人化治療方案]
    B2 --> B2a[技術: 基因組學分析]
    B2 --> B2b[應用: 預測藥物反應]

    %% 術中輔助分支
    C --> C1[即時導航]
    C1 --> C1a[技術: 即時影像分析]
    C1 --> C1b[應用: 穩定機器人操作]
    C1 --> C1c[未來: AI導航精準切除]
    C --> C2[智能調控]
    C2 --> C2a[技術: 腦波整合]
    C2 --> C2b[應用: DBS、VNS實時調整參數]

    %% 術後追蹤分支
    D --> D1[併發症預測]
    D1 --> D1a[技術: 數據分析]
    D1 --> D1b[應用: 預測復發]
    D --> D2[自動化報告與跟進]
    D2 --> D2a[技術: NLP, AI對話]
    D2 --> D2b[應用: 生成報告, 語音隨訪]
    D2 --> D2c[未來: AI助手監測雲端]

    %% 樣式調整
    %% 中心節點樣式
    classDef central fill:#f9a825,stroke:#333,stroke-width:2px,color:#fff;
    class A central;

    %% 主要分支樣式
    classDef mainBranch fill:#4caf50,stroke:#1b5e20,stroke-width:2px,color:#fff;
    class B,C,D,E,F mainBranch;

    %% 子分支樣式
    classDef subBranch fill:#81c784,stroke:#388e3c,stroke-width:1px;
    class B1,B2,C1,C2,D1,D2,E1,E2,F1,F2,F3,F4 subBranch;

    %% 技術與未來想像樣式
    classDef detail fill:#e8f5e9,stroke:#a5d6a7,stroke-width:1px;
    class B1a,B1b,B1c,B2a,B2b,C1a,C1b,C1c,C2a,C2b,D1a,D1b,D2a,D2b,D2c,E1a,E1b,E2a,E2b,E2c detail;

    %% 線條樣式（加粗）
    linkStyle default stroke:#757575,stroke-width:4px;
 ```

