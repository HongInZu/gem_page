# Daytech Gems - 寶石精品網站

## 啟動方式

### 環境需求

- Node.js 16.x 或以上版本
- npm 8.x 或以上版本

### 安裝與執行

1. **安裝依賴套件**

```bash
npm install
```

2. **啟動開發伺服器**

```bash
npm start
```
## 專案結構

```
src/
├── components/           # 共用元件
│   ├── Navigation/       # 導航欄
│   ├── Filter/           # 篩選排序
│   └── GemCard/          # 寶石卡片
├── pages/                # 頁面元件
│   ├── GemList/          # 寶石列表頁
│   └── GemDetail/        # 寶石詳情頁
├── data/                 # 硬編碼資料
│   └── gems.ts           # 寶石資料
├── types/                # TypeScript 型別定義
│   └── gem.ts
├── App.tsx               # 應用程式入口
└── index.tsx             # React 進入點
```

## 功能特色

### 寶石列表頁
- 響應式頂部導航欄
- 6 種寶石類別篩選（紅寶石、藍寶石、祖母綠、鑽石、翡翠、珍珠）
- 5 種排序方式（最新上架、價格高低、克拉大小）
- 18 件寶石商品展示
- 點擊商品可跳轉至詳情頁

### 寶石詳情頁
- 圖片畫廊（支援多圖切換）
- 完整商品規格（克拉、切工、淨度、顏色、產地、認證）
- 特色亮點說明
- 購買功能區塊

## 技術棧

- React 18
- TypeScript 4.9
- React Router DOM 6
- CSS（無框架，純手寫樣式）
