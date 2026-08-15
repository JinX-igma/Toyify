"use client";

import {
  DragEvent,
  ChangeEvent,
  CSSProperties,
  PointerEvent as ReactPointerEvent,
  SyntheticEvent,
  useEffect,
  useRef,
  useState,
} from "react";

type ProductType = "bead" | "figure" | "keychain";
type Language = "zh" | "en";
type CropSelection = { x: number; y: number; width: number; height: number };

const fullCrop: CropSelection = { x: 0, y: 0, width: 1, height: 1 };

const ui = {
  zh: {
    navMake: "开始制作", navHow: "怎么玩", navInspiration: "灵感墙", tryIt: "试试看",
    heroEyebrow: "PERSONAL TOY STUDIO / 01", heroTitleTop: "把照片，变成", heroTitleBottom: "想收藏的玩具。",
    heroIntroTop: "上传一张照片，选择你喜欢的形态。", heroIntroBottom: "Toyify 帮你把日常，变成一件小小的实体纪念品。",
    heroCta: "开始 Toyify", proof: "已经有 2,400+ 个小玩意儿诞生", fromPhoto: "FROM PHOTO", toToy: "TO TOY",
    tiny: "A TINY", version: "VERSION OF YOU", makeEyebrow: "MAKE YOUR OWN / 02", makeTitleTop: "先放一张照片，", makeTitleBottom: "剩下的交给我们。",
    makeAsideTop: "不需要会画画，", makeAsideBottom: "只需要一张你喜欢的照片。", uploadAria: "上传照片", uploadTitle: "拖一张照片到这里",
    uploadOr: "或者", uploadChoose: "从设备选择", uploadHelper: "JPG / PNG / WEBP · 最大 10 MB", replace: "更换照片", uploadReady: "已准备好",
    privacy: "你的照片只用于本次生成", stepCount: "01 / 02", picker: "选择你的形态", options: "OPTIONS", generateWith: "生成",
    startUpload: "上传照片开始", freePreview: "免费预览 · 不满意可以重新选择", apiHint: "生成入口：/api/toyify · 接上你的图像 API 即可创造", apiGenerating: "正在创造你的 Toyify...", apiFallback: "已接入 OpenAI · 预览已生成", apiError: "API 暂时不可用 · 保留本地预览", resultEyebrow: "YOUR TOYIFY / 03", resultTitleTop: "这就是你的",
    flipUploadEyebrow: "UPLOAD YOUR PHOTO", flipUploadTitle: "先放一张照片", flipUploadBody: "卡片背面会变成你的 Pixel 拼豆版本", flipBackEyebrow: "PIXEL VERSION", flipBackTitle: "变成可以收藏的像素", flipHint: "点击翻面 · 自动循环展示",
    resultTitleBottom: "迷你版本。", resultDescription: "预览一下它变成实体之后的样子。喜欢的话，就把它带回家。", current: "当前形态", eta: "预计制作",
    days: "7–10 个工作日", change: "换一种形态", howEyebrow: "HOW IT WORKS / 04", howTitleTop: "三步，", howTitleBottom: "玩起来。",
    workbenchEyebrow: "PIXEL WORKBENCH / DIY", workbenchHint: "点击或拖拽格子，调整你的拼豆图纸。", paintTool: "涂色", eraseTool: "擦除", showGrid: "显示网格", hideGrid: "隐藏网格", undoTool: "撤销", redoTool: "重做", resetTool: "重置", colorKey: "颜色与用量", totalCells: "总点数", colorsUsed: "已用颜色", points: "点", selectedColor: "当前颜色", resolution: "分辨率", downloadTitle: "下载图纸", downloadHint: "每格颜色已写入文件", downloadSvg: "SVG 图纸", downloadCsv: "CSV 清单", downloadJson: "JSON 数据", printPdf: "打印 / PDF", cropHint: "拖动选择正方形范围", cropReset: "居中裁剪",
    howAsideTop: "从屏幕里的那一刻，", howAsideBottom: "到手心里的那一刻。", steps: [
      ["上传一张照片", "宠物、朋友、旅行，", "任何你想留住的瞬间。"],
      ["选择你的形态", "想要 DIY、收藏，", "还是随身带着走？"],
      ["把它带回家", "确认你的专属设计，", "等待它变成真实的小玩意儿。"],
    ],
    communityEyebrow: "FROM THE COMMUNITY / 05", seeMore: "直接玩 Pixel Lab", inspLabels: ["像素拼豆图", "钥匙链工程稿", "桌宠白模"], inspMeta: ["PIXEL / 24 × 24", "ACRYLIC / ENGINEERING", "3D / WHITE MODEL"],
    demoResultEyebrow: "PIXEL LAB / DEMO", demoResultTitleTop: "先玩一张", demoResultTitleBottom: "示例拼豆图。", demoResultDescription: "不上传照片也可以直接编辑、换色、统计用量，并下载图纸。", demoStickerTop: "示例", demoStickerBottom: "可直接玩",
    footerTag: "tiny objects, big feelings.", langAria: "切换语言",
  },
  en: {
    navMake: "Make yours", navHow: "How it works", navInspiration: "Inspiration", tryIt: "Try it",
    heroEyebrow: "PERSONAL TOY STUDIO / 01", heroTitleTop: "Turn photos into", heroTitleBottom: "tiny keepsakes.",
    heroIntroTop: "Upload a photo, then pick your favorite form.", heroIntroBottom: "Toyify turns everyday moments into a little object you can keep.",
    heroCta: "Start Toyify", proof: "2,400+ tiny things already made", fromPhoto: "FROM PHOTO", toToy: "TO TOY",
    tiny: "A TINY", version: "VERSION OF YOU", makeEyebrow: "MAKE YOUR OWN / 02", makeTitleTop: "Drop in a photo,", makeTitleBottom: "we'll take it from here.",
    makeAsideTop: "No drawing skills needed,", makeAsideBottom: "just one photo you love.", uploadAria: "Upload a photo", uploadTitle: "Drop a photo here",
    uploadOr: "or", uploadChoose: "choose from device", uploadHelper: "JPG / PNG / WEBP · MAX 10 MB", replace: "Change photo", uploadReady: "ready to go",
    privacy: "Your photo is used for this preview only", stepCount: "01 / 02", picker: "Choose your form", options: "OPTIONS", generateWith: "Make",
    startUpload: "Upload to start", freePreview: "Free preview · Switch forms anytime", apiHint: "Generator hook: /api/toyify · connect your image API to create", apiGenerating: "Creating your Toyify...", apiFallback: "OpenAI connected · preview ready", apiError: "API unavailable · keeping the local preview", resultEyebrow: "YOUR TOYIFY / 03", resultTitleTop: "Meet your",
    flipUploadEyebrow: "UPLOAD YOUR PHOTO", flipUploadTitle: "Drop in a photo", flipUploadBody: "The back becomes your Pixel bead version", flipBackEyebrow: "PIXEL VERSION", flipBackTitle: "A pixel keepsake in the making", flipHint: "Tap to flip · loops automatically",
    resultTitleBottom: "mini version.", resultDescription: "See how it could look as a real object. Like it? Take it home.", current: "FORM", eta: "MADE IN",
    days: "7–10 WORKING DAYS", change: "Try another form", howEyebrow: "HOW IT WORKS / 04", howTitleTop: "Three steps,", howTitleBottom: "then play.",
    workbenchEyebrow: "PIXEL WORKBENCH / DIY", workbenchHint: "Click or drag across cells to tune your bead pattern.", paintTool: "Paint", eraseTool: "Erase", showGrid: "Show grid", hideGrid: "Hide grid", undoTool: "Undo", redoTool: "Redo", resetTool: "Reset", colorKey: "COLOR KEY / QUANTITY", totalCells: "TOTAL CELLS", colorsUsed: "COLORS USED", points: "pts", selectedColor: "ACTIVE COLOR", resolution: "RESOLUTION", downloadTitle: "DOWNLOAD PATTERN", downloadHint: "Every cell color is included", downloadSvg: "SVG PATTERN", downloadCsv: "CSV LIST", downloadJson: "JSON DATA", printPdf: "PRINT / PDF", cropHint: "Drag to choose a square frame", cropReset: "Center crop",
    howAsideTop: "From the moment on screen,", howAsideBottom: "to the moment in your hand.", steps: [
      ["Upload a photo", "Pets, friends, trips—", "anything worth keeping."],
      ["Choose your form", "DIY, display,", "or carry it with you?"],
      ["Take it home", "Approve your custom design,", "then wait for the real thing."],
    ],
    communityEyebrow: "FROM THE COMMUNITY / 05", seeMore: "Play Pixel Lab", inspLabels: ["Pixel bead pattern", "Keychain engineering", "Desk pet white model"], inspMeta: ["PIXEL / 24 × 24", "ACRYLIC / ENGINEERING", "3D / WHITE MODEL"],
    demoResultEyebrow: "PIXEL LAB / DEMO", demoResultTitleTop: "Play with a", demoResultTitleBottom: "sample pattern.", demoResultDescription: "No upload needed. Edit cells, swap colors, check quantities, and download the pattern.", demoStickerTop: "DEMO", demoStickerBottom: "PLAY",
    footerTag: "tiny objects, big feelings.", langAria: "Switch language",
  },
} as const;

const products: Array<{
  id: ProductType;
  index: string;
  nameZh: string;
  nameEn: string;
  englishName: string;
  detailZh: string;
  detailEn: string;
  metaZh: string;
  metaEn: string;
  color: string;
}> = [
  {
    id: "bead",
    index: "01",
    nameZh: "Pixel 拼豆图",
    nameEn: "Pixel Bead Pattern",
    englishName: "PERLER PATTERN",
    detailZh: "生成可打印的拼豆图纸",
    detailEn: "A printable bead pattern",
    metaZh: "适合 DIY",
    metaEn: "MADE TO DIY",
    color: "peach",
  },
  {
    id: "figure",
    index: "02",
    nameZh: "桌面 Figure",
    nameEn: "Desk Figure",
    englishName: "DESK FIGURE",
    detailZh: "把你的照片变成小小角色",
    detailEn: "Your photo as a tiny character",
    metaZh: "适合收藏",
    metaEn: "MADE TO KEEP",
    color: "blue",
  },
  {
    id: "keychain",
    index: "03",
    nameZh: "亚克力 Keychain",
    nameEn: "Acrylic Keychain",
    englishName: "ACRYLIC KEYCHAIN",
    detailZh: "随身携带的专属小挂件",
    detailEn: "A custom charm to carry",
    metaZh: "适合送礼",
    metaEn: "MADE TO GIFT",
    color: "yellow",
  },
];

const heroShowcaseCards = [
  {
    id: "corgi-beads",
    image: "/demos/pixel-bead-demo.png",
    rank: "HOT / 01",
    meta: "PIXEL / 24 × 24",
    altZh: "热门柯基拼豆展示图",
    altEn: "Popular corgi Pixel bead showcase",
  },
];

const demoPixelImage = "/demos/community/pixel-bead-pattern.webp";

const pixelPalette = [
  { nameZh: "珊瑚", nameEn: "Coral", hex: "#fb765a" },
  { nameZh: "奶油黄", nameEn: "Butter", hex: "#f8c74e" },
  { nameZh: "钴蓝", nameEn: "Cobalt", hex: "#5c8ab1" },
  { nameZh: "深海蓝", nameEn: "Navy", hex: "#13233f" },
  { nameZh: "薄荷", nameEn: "Mint", hex: "#cce4da" },
  { nameZh: "蜜桃", nameEn: "Peach", hex: "#f3c1a8" },
  { nameZh: "月白", nameEn: "Ivory", hex: "#fafbf6" },
  { nameZh: "薰衣草", nameEn: "Lavender", hex: "#9d8bc3" },
  { nameZh: "莓红", nameEn: "Berry", hex: "#d85a65" },
  { nameZh: "墨黑", nameEn: "Ink", hex: "#27374e" },
] as const;

const pixelResolutions = [16, 24, 32] as const;
const defaultPixelResolution = 24;

const fallbackPixelCells = Array.from({ length: 24 * 24 }, (_, index) => {
  const x = index % 24;
  const y = Math.floor(index / 24);
  const ring = Math.min(x, y, 23 - x, 23 - y);
  return pixelPalette[(x * 3 + y * 5 + ring) % pixelPalette.length].hex;
});

function centeredCrop(width: number, height: number): CropSelection {
  if (!width || !height) return fullCrop;
  const aspect = width / height;
  if (aspect >= 1) {
    const cropWidth = 1 / aspect;
    return { x: (1 - cropWidth) / 2, y: 0, width: cropWidth, height: 1 };
  }
  const cropHeight = aspect;
  return { x: 0, y: (1 - cropHeight) / 2, width: 1, height: cropHeight };
}

function clampCropPosition(value: number, max: number) {
  return Math.max(0, Math.min(value, max));
}

function getContainedMediaBox(containerWidth: number, containerHeight: number, imageWidth: number, imageHeight: number) {
  if (!containerWidth || !containerHeight || !imageWidth || !imageHeight) {
    return { left: 0, top: 0, width: containerWidth, height: containerHeight };
  }
  const containerAspect = containerWidth / containerHeight;
  const imageAspect = imageWidth / imageHeight;
  if (imageAspect >= containerAspect) {
    const width = containerWidth;
    const height = width / imageAspect;
    return { left: 0, top: (containerHeight - height) / 2, width, height };
  }
  const height = containerHeight;
  const width = height * imageAspect;
  return { left: (containerWidth - width) / 2, top: 0, width, height };
}

async function cropImageFile(sourceFile: File, crop: CropSelection) {
  const sourceUrl = URL.createObjectURL(sourceFile);
  try {
    const source = new window.Image();
    await new Promise<void>((resolve, reject) => {
      source.onload = () => resolve();
      source.onerror = () => reject(new Error("Unable to read image for crop"));
      source.src = sourceUrl;
    });
    const canvas = document.createElement("canvas");
    const cropWidth = Math.max(1, Math.round(source.naturalWidth * crop.width));
    const cropHeight = Math.max(1, Math.round(source.naturalHeight * crop.height));
    canvas.width = cropWidth;
    canvas.height = cropHeight;
    const context = canvas.getContext("2d");
    if (!context) return sourceFile;
    context.drawImage(
      source,
      Math.round(source.naturalWidth * crop.x),
      Math.round(source.naturalHeight * crop.y),
      cropWidth,
      cropHeight,
      0,
      0,
      cropWidth,
      cropHeight,
    );
    const outputType = sourceFile.type === "image/png" ? "image/png" : "image/jpeg";
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, outputType, 0.95));
    if (!blob) return sourceFile;
    const extension = outputType === "image/png" ? "png" : "jpg";
    return new File([blob], `${sourceFile.name.replace(/\.[^.]+$/, "")}-crop.${extension}`, { type: outputType });
  } finally {
    URL.revokeObjectURL(sourceUrl);
  }
}

function resizePixelCells(cells: string[], fromResolution: number, toResolution: number) {
  return Array.from({ length: toResolution * toResolution }, (_, index) => {
    const x = index % toResolution;
    const y = Math.floor(index / toResolution);
    const sourceX = Math.min(fromResolution - 1, Math.floor((x / toResolution) * fromResolution));
    const sourceY = Math.min(fromResolution - 1, Math.floor((y / toResolution) * fromResolution));
    return cells[sourceY * fromResolution + sourceX] ?? pixelPalette[pixelPalette.length - 1].hex;
  });
}

function downloadTextFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function csvCell(value: string | number) {
  return `"${String(value).replaceAll('"', '""')}"`;
}

function buildPixelSvg(cells: string[], resolution: number) {
  const cellSize = 24;
  const gridSize = resolution * cellSize;
  const legendHeight = 82;
  const width = gridSize + 40;
  const height = gridSize + legendHeight + 40;
  const rects = cells.map((color, index) => {
    const x = (index % resolution) * cellSize + 20;
    const y = Math.floor(index / resolution) * cellSize + 20;
    return `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" fill="${color}" stroke="#13233f" stroke-width="0.7"/>`;
  }).join("");
  const legend = pixelPalette.map((color, index) => {
    const count = cells.filter((cell) => cell === color.hex).length;
    const x = 20 + (index % 5) * Math.floor((width - 40) / 5);
    const y = gridSize + 40 + Math.floor(index / 5) * 20;
    return `<rect x="${x}" y="${y - 9}" width="10" height="10" fill="${color.hex}" stroke="#13233f" stroke-width="0.5"/><text x="${x + 15}" y="${y}" font-family="monospace" font-size="8" fill="#13233f">${color.hex} · ${count}</text>`;
  }).join("");
  return `<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#fafbf6"/><g shape-rendering="crispEdges">${rects}</g>${legend}</svg>`;
}

function buildPixelCsv(cells: string[], resolution: number) {
  const rows = [
    ["Toyify Pixel Pattern", `${resolution}x${resolution}`],
    ["row", "column", "color_hex", "color_name_en", "color_name_zh"],
  ];
  cells.forEach((color, index) => {
    const paletteColor = pixelPalette.find((candidate) => candidate.hex === color)!;
    rows.push([String(Math.floor(index / resolution) + 1), String((index % resolution) + 1), color, paletteColor.nameEn, paletteColor.nameZh]);
  });
  return rows.map((row) => row.map(csvCell).join(",")).join("\n");
}

function buildPixelJson(cells: string[], resolution: number) {
  return JSON.stringify({
    product: "Toyify Pixel Bead Pattern",
    resolution: `${resolution}x${resolution}`,
    cells,
    palette: pixelPalette.map((color) => ({ ...color, count: cells.filter((cell) => cell === color.hex).length })),
  }, null, 2);
}

function nearestPixelColor(red: number, green: number, blue: number) {
  return pixelPalette.reduce((closest, candidate) => {
    const currentDistance = (red - parseInt(candidate.hex.slice(1, 3), 16)) ** 2
      + (green - parseInt(candidate.hex.slice(3, 5), 16)) ** 2
      + (blue - parseInt(candidate.hex.slice(5, 7), 16)) ** 2;
    const closestDistance = (red - parseInt(closest.hex.slice(1, 3), 16)) ** 2
      + (green - parseInt(closest.hex.slice(3, 5), 16)) ** 2
      + (blue - parseInt(closest.hex.slice(5, 7), 16)) ** 2;
    return currentDistance < closestDistance ? candidate : closest;
  }).hex;
}

function PixelGrid({ imageUrl, language, crop, compact = false }: { imageUrl: string; language: Language; crop: CropSelection; compact?: boolean }) {
  const [cells, setCells] = useState<string[]>(fallbackPixelCells);
  const [resolution, setResolution] = useState(defaultPixelResolution);
  const [selectedColor, setSelectedColor] = useState<string>(pixelPalette[0].hex);
  const [tool, setTool] = useState<"paint" | "erase">("paint");
  const [showGrid, setShowGrid] = useState(true);
  const [history, setHistory] = useState<string[][]>([fallbackPixelCells]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const cellsRef = useRef<string[]>(fallbackPixelCells);
  const baseCellsRef = useRef<string[]>(fallbackPixelCells);
  const historyRef = useRef<string[][]>([fallbackPixelCells]);
  const historyIndexRef = useRef(0);
  const resolutionRef = useRef(defaultPixelResolution);

  useEffect(() => {
    let cancelled = false;
    const source = new window.Image();
    source.onload = () => {
      const canvas = document.createElement("canvas");
      const currentResolution = resolutionRef.current;
      canvas.width = currentResolution;
      canvas.height = currentResolution;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) return;
      const side = Math.min(source.naturalWidth, source.naturalHeight);
      const offsetX = (source.naturalWidth - side) / 2;
      const offsetY = (source.naturalHeight - side) / 2;
      const effectiveCrop = crop.width === 1 && crop.height === 1 ? centeredCrop(source.naturalWidth, source.naturalHeight) : crop;
      const cropX = effectiveCrop.x * source.naturalWidth;
      const cropY = effectiveCrop.y * source.naturalHeight;
      const cropWidth = effectiveCrop.width * source.naturalWidth;
      const cropHeight = effectiveCrop.height * source.naturalHeight;
      context.drawImage(source, cropX || offsetX, cropY || offsetY, cropWidth || side, cropHeight || side, 0, 0, currentResolution, currentResolution);
      const pixels = context.getImageData(0, 0, currentResolution, currentResolution).data;
      const nextCells = Array.from({ length: currentResolution * currentResolution }, (_, index) => {
        const channel = index * 4;
        return nearestPixelColor(pixels[channel], pixels[channel + 1], pixels[channel + 2]);
      });
      if (!cancelled) {
        cellsRef.current = nextCells;
        baseCellsRef.current = nextCells;
        historyRef.current = [nextCells];
        historyIndexRef.current = 0;
        setCells(nextCells);
        setHistory([nextCells]);
        setHistoryIndex(0);
      }
    };
    source.src = imageUrl;
    return () => {
      cancelled = true;
      source.onload = null;
    };
  }, [crop, imageUrl]);

  const commitCells = (nextCells: string[]) => {
    const nextHistory = [...historyRef.current.slice(0, historyIndexRef.current + 1), nextCells].slice(-31);
    const nextIndex = nextHistory.length - 1;
    cellsRef.current = nextCells;
    historyRef.current = nextHistory;
    historyIndexRef.current = nextIndex;
    setCells(nextCells);
    setHistory(nextHistory);
    setHistoryIndex(nextIndex);
  };

  const paintCell = (index: number) => {
    const nextColor = tool === "erase" ? pixelPalette.find((color) => color.nameEn === "Ivory")!.hex : selectedColor;
    const nextCells = cellsRef.current.slice();
    if (nextCells[index] === nextColor) return;
    nextCells[index] = nextColor;
    commitCells(nextCells);
  };

  const undo = () => {
    if (historyIndexRef.current === 0) return;
    const nextIndex = historyIndexRef.current - 1;
    const nextCells = historyRef.current[nextIndex];
    historyIndexRef.current = nextIndex;
    cellsRef.current = nextCells;
    setHistoryIndex(nextIndex);
    setCells(nextCells);
  };

  const redo = () => {
    if (historyIndexRef.current >= historyRef.current.length - 1) return;
    const nextIndex = historyIndexRef.current + 1;
    const nextCells = historyRef.current[nextIndex];
    historyIndexRef.current = nextIndex;
    cellsRef.current = nextCells;
    setHistoryIndex(nextIndex);
    setCells(nextCells);
  };

  const reset = () => commitCells(baseCellsRef.current.slice());
  const handleResolutionChange = (nextResolution: number) => {
    if (nextResolution === resolution) return;
    const nextCells = resizePixelCells(cellsRef.current, resolution, nextResolution);
    const nextBaseCells = resizePixelCells(baseCellsRef.current, resolution, nextResolution);
    resolutionRef.current = nextResolution;
    baseCellsRef.current = nextBaseCells;
    cellsRef.current = nextCells;
    historyRef.current = [nextCells];
    historyIndexRef.current = 0;
    setResolution(nextResolution);
    setCells(nextCells);
    setHistory([nextCells]);
    setHistoryIndex(0);
  };
  const colorStats = pixelPalette.map((color) => ({ ...color, count: cells.filter((cell) => cell === color.hex).length }));
  const usedPalette = colorStats.filter((color) => color.count > 0);
  const colorsUsed = usedPalette.length;
  const totalCells = resolution * resolution;
  const gridLabel = language === "zh" ? `${resolution}×${resolution} 拼豆网格，共 ${totalCells} 格` : `${resolution} by ${resolution} bead grid with ${totalCells} cells`;
  const ivoryHex = pixelPalette.find((color) => color.nameEn === "Ivory")!.hex;

  return (
    <div className={`pixel-pattern ${compact ? "compact" : ""}`}>
      {!compact && (
        <div className="pixel-workbench-header">
          <div>
            <p>{ui[language].workbenchEyebrow}</p>
            <strong>{ui[language].workbenchHint}</strong>
          </div>
          <div className="pixel-workbench-stats"><span><b>{totalCells}</b> {ui[language].totalCells}</span><span><b>{colorsUsed}</b> {ui[language].colorsUsed}</span></div>
        </div>
      )}
      {!compact && (
        <div className="pixel-toolbar">
          <div className="pixel-tool-buttons">
            <label className="pixel-resolution-select"><span>{ui[language].resolution}</span><select value={resolution} onChange={(event) => handleResolutionChange(Number(event.target.value))}>{pixelResolutions.map((option) => <option key={option} value={option}>{option} × {option}</option>)}</select></label>
            <button className={`pixel-tool ${tool === "paint" ? "is-selected" : ""}`} type="button" onClick={() => setTool("paint")} aria-pressed={tool === "paint"} title={ui[language].paintTool}>✎ <span>{ui[language].paintTool}</span></button>
            <button className={`pixel-tool ${tool === "erase" ? "is-selected" : ""}`} type="button" onClick={() => setTool("erase")} aria-pressed={tool === "erase"} title={ui[language].eraseTool}>⌫ <span>{ui[language].eraseTool}</span></button>
            <button className="pixel-tool" type="button" onClick={() => setShowGrid((visible) => !visible)} aria-pressed={showGrid} title={showGrid ? ui[language].hideGrid : ui[language].showGrid}>▦ <span>{showGrid ? ui[language].hideGrid : ui[language].showGrid}</span></button>
          </div>
          <div className="pixel-history-buttons">
            <button className="pixel-tool pixel-icon-button" type="button" onClick={undo} disabled={historyIndex === 0} aria-label={ui[language].undoTool} title={ui[language].undoTool}>↶</button>
            <button className="pixel-tool pixel-icon-button" type="button" onClick={redo} disabled={historyIndex >= history.length - 1} aria-label={ui[language].redoTool} title={ui[language].redoTool}>↷</button>
            <button className="pixel-tool pixel-reset-button" type="button" onClick={reset} aria-label={ui[language].resetTool} title={ui[language].resetTool}>↺ <span>{ui[language].resetTool}</span></button>
          </div>
        </div>
      )}
      <div className="pixel-pattern-head"><span>PIXEL GRID / {resolution} × {resolution}</span><strong>{totalCells} CELLS</strong></div>
      <div className={`pixel-grid ${showGrid ? "" : "without-grid"}`} role="grid" aria-label={gridLabel} style={{ gridTemplateColumns: `repeat(${resolution}, minmax(0, 1fr))` }}>
        {cells.map((color, index) => (
          <button
            key={`${color}-${index}`}
            className="pixel-cell"
            type="button"
            role="gridcell"
            title={`${language === "zh" ? "第" : "Row "}${Math.floor(index / 24) + 1}${language === "zh" ? "行第" : ", column "}${(index % 24) + 1}${language === "zh" ? "列" : ""}: ${color}`}
            aria-label={`${language === "zh" ? "颜色" : "Color"} ${color}`}
            style={{ backgroundColor: color }}
            onPointerDown={(event) => { event.preventDefault(); paintCell(index); }}
            onPointerEnter={(event) => { if (event.buttons === 1) paintCell(index); }}
            onClick={() => paintCell(index)}
          />
        ))}
      </div>
      {!compact ? (
        <div className="pixel-workbench-bottom">
          <div className="pixel-selected-color"><i style={{ backgroundColor: tool === "erase" ? ivoryHex : selectedColor }} /><span>{ui[language].selectedColor}<b>{tool === "erase" ? ivoryHex : selectedColor}</b></span></div>
          <div className="pixel-palette-label">{ui[language].colorKey}</div>
          <div className="pixel-palette-workbench">
            {colorStats.map((color) => (
              <button className={`pixel-palette-color ${selectedColor === color.hex && tool === "paint" ? "is-selected" : ""}`} key={color.hex} type="button" onClick={() => { setSelectedColor(color.hex); setTool("paint"); }} title={`${language === "zh" ? color.nameZh : color.nameEn}: ${color.hex}`}>
                <i style={{ backgroundColor: color.hex }} />
                <span><b>{language === "zh" ? color.nameZh : color.nameEn}</b><small>{color.hex}</small></span>
                <strong>{color.count} {ui[language].points}</strong>
              </button>
              ))}
          </div>
          <div className="pixel-download-panel">
            <div><b>{ui[language].downloadTitle}</b><span>{ui[language].downloadHint}</span></div>
            <div className="pixel-download-buttons">
              <button type="button" onClick={() => downloadTextFile(`toyify-${resolution}x${resolution}.svg`, buildPixelSvg(cells, resolution), "image/svg+xml;charset=utf-8")}>{ui[language].downloadSvg}</button>
              <button type="button" onClick={() => downloadTextFile(`toyify-${resolution}x${resolution}.csv`, buildPixelCsv(cells, resolution), "text/csv;charset=utf-8")}>{ui[language].downloadCsv}</button>
              <button type="button" onClick={() => downloadTextFile(`toyify-${resolution}x${resolution}.json`, buildPixelJson(cells, resolution), "application/json;charset=utf-8")}>{ui[language].downloadJson}</button>
              <button type="button" onClick={() => window.print()}>{ui[language].printPdf}</button>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="pixel-palette-label">{language === "zh" ? "颜色图例 / PALETTE" : "COLOR KEY / PALETTE"}</div>
          <div className="pixel-palette">
            {usedPalette.map((color) => (
              <span className="pixel-color-chip" key={color.hex} title={`${language === "zh" ? color.nameZh : color.nameEn}: ${color.hex}`}>
                <i style={{ backgroundColor: color.hex }} />
                <b>{color.hex}</b>
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ProductArt({
  imageUrl,
  product,
  language,
  crop,
  compact = false,
}: {
  imageUrl: string | null;
  product: ProductType;
  language: Language;
  crop: CropSelection;
  compact?: boolean;
}) {
  if (!imageUrl && product !== "bead") {
    return (
      <div className={`art-placeholder ${product} ${compact ? "compact" : ""}`}>
        <div className="placeholder-sun" />
        <div className="placeholder-face">
          <span />
          <span />
          <i />
        </div>
        <div className="placeholder-body" />
        <div className="placeholder-label">TOYIFY LAB</div>
      </div>
    );
  }

  if (product === "bead") {
    const pixelImageUrl = imageUrl ?? demoPixelImage;
    return (
      <div className={`generated-art bead-art ${compact ? "compact" : ""}`}>
        <PixelGrid imageUrl={pixelImageUrl} language={language} crop={crop} compact={compact} />
      </div>
    );
  }

  if (product === "figure") {
    return (
      <div className={`generated-art figure-art ${compact ? "compact" : ""}`}>
        <div className="figure-base" />
        <img src={imageUrl} alt={language === "zh" ? "上传照片的桌面 Figure 预览" : "Desk figure preview from your photo"} />
        <div className="figure-shine" />
        <div className="art-tag">VINYL / 7 CM</div>
      </div>
    );
  }

  return (
    <div className={`generated-art keychain-art ${compact ? "compact" : ""}`}>
      <div className="keychain-loop" />
      <div className="keychain-plate">
        <img src={imageUrl} alt={language === "zh" ? "上传照片的亚克力 Keychain 预览" : "Acrylic keychain preview from your photo"} />
        <div className="keychain-gloss" />
      </div>
      <div className="art-tag">CLEAR / 5 CM</div>
    </div>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("zh");
  const [activeProduct, setActiveProduct] = useState<ProductType>("bead");
  const [file, setFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isGenerated, setIsGenerated] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [apiStatus, setApiStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [heroFlipPaused, setHeroFlipPaused] = useState(false);
  const [heroFlipSide, setHeroFlipSide] = useState<"front" | "back">("front");
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false });
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 });
  const [uploadBounds, setUploadBounds] = useState({ width: 0, height: 0 });
  const [crop, setCrop] = useState<CropSelection>(fullCrop);
  const [appliedCrop, setAppliedCrop] = useState<CropSelection>(fullCrop);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLElement>(null);
  const uploadZoneRef = useRef<HTMLDivElement>(null);
  const cropRef = useRef<CropSelection>(fullCrop);
  const cropDragRef = useRef<{ startX: number; startY: number; x: number; y: number } | null>(null);

  useEffect(() => {
    return () => {
      if (imageUrl?.startsWith("blob:")) URL.revokeObjectURL(imageUrl);
    };
  }, [imageUrl]);

  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  }, [language]);

  useEffect(() => {
    const node = uploadZoneRef.current;
    if (!node) return;
    const updateBounds = () => setUploadBounds({ width: node.clientWidth, height: node.clientHeight });
    updateBounds();
    const observer = new ResizeObserver(updateBounds);
    observer.observe(node);
    return () => observer.disconnect();
  }, [imageUrl, imageDimensions.width, imageDimensions.height]);

  const updateCrop = (nextCrop: CropSelection) => {
    cropRef.current = nextCrop;
    setCrop(nextCrop);
  };

  const acceptFile = (nextFile: File | undefined) => {
    if (!nextFile || !nextFile.type.startsWith("image/")) return;
    if (imageUrl?.startsWith("blob:")) URL.revokeObjectURL(imageUrl);
    setFile(nextFile);
    setImageUrl(URL.createObjectURL(nextFile));
    setImageDimensions({ width: 0, height: 0 });
    updateCrop(fullCrop);
    setAppliedCrop(fullCrop);
    setIsGenerated(false);
    setApiStatus("idle");
  };

  const handleUploadedImageLoad = (event: SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth, naturalHeight } = event.currentTarget;
    setImageDimensions({ width: naturalWidth, height: naturalHeight });
    const nextCrop = centeredCrop(naturalWidth, naturalHeight);
    updateCrop(nextCrop);
    setAppliedCrop(nextCrop);
  };

  const handleCropPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    cropDragRef.current = { startX: event.clientX, startY: event.clientY, x: cropRef.current.x, y: cropRef.current.y };
  };

  const handleCropPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = cropDragRef.current;
    const mediaBox = getContainedMediaBox(uploadBounds.width, uploadBounds.height, imageDimensions.width, imageDimensions.height);
    if (!drag || !mediaBox.width || !mediaBox.height) return;
    const nextCrop = {
      ...cropRef.current,
      x: clampCropPosition(drag.x + (event.clientX - drag.startX) / mediaBox.width, 1 - cropRef.current.width),
      y: clampCropPosition(drag.y + (event.clientY - drag.startY) / mediaBox.height, 1 - cropRef.current.height),
    };
    updateCrop(nextCrop);
  };

  const handleCropPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!cropDragRef.current) return;
    cropDragRef.current = null;
    setAppliedCrop(cropRef.current);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };

  const resetCrop = () => {
    const nextCrop = centeredCrop(imageDimensions.width, imageDimensions.height);
    updateCrop(nextCrop);
    setAppliedCrop(nextCrop);
  };

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    acceptFile(event.target.files?.[0]);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    acceptFile(event.dataTransfer.files?.[0]);
  };

  const handleHeroPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const normalizedX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const normalizedY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    setPointer({ x: normalizedX, y: normalizedY });
    setCursor({ x: event.clientX - bounds.left, y: event.clientY - bounds.top, active: true });
  };

  const handleHeroPointerLeave = () => {
    setPointer({ x: 0, y: 0 });
    setCursor((current) => ({ ...current, active: false }));
  };

  const handleHeroFlip = () => {
    setHeroFlipPaused(true);
    setHeroFlipSide((side) => side === "front" ? "back" : "front");
  };

  const handleGenerate = async () => {
    if (!imageUrl || !file) {
      fileInputRef.current?.click();
      return;
    }
    setIsGenerating(true);
    setApiStatus("loading");
    const payload = new FormData();
    const croppedFile = await cropImageFile(file, cropRef.current).catch(() => file);
    payload.append("image", croppedFile);
    payload.append("product", activeProduct);
    payload.append("language", language);
    try {
      const response = await fetch("/api/toyify", { method: "POST", body: payload });
      if (!response.ok) throw new Error("Toyify API request failed");
      const result = await response.json() as { imageDataUrl?: string };
      if (result.imageDataUrl) {
        setImageUrl(result.imageDataUrl);
        updateCrop(fullCrop);
        setAppliedCrop(fullCrop);
      }
      setApiStatus("ready");
    } catch {
      setApiStatus("error");
    } finally {
      setIsGenerating(false);
    }
    setIsGenerated(true);
    window.setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  };

  const t = ui[language];
  const featuredHeroCard = heroShowcaseCards[0];
  const currentProduct = products.find((product) => product.id === activeProduct)!;
  const currentProductName = language === "zh" ? currentProduct.nameZh : currentProduct.nameEn;
  const isPixelDemo = !imageUrl && activeProduct === "bead";
  const mediaBox = getContainedMediaBox(uploadBounds.width, uploadBounds.height, imageDimensions.width, imageDimensions.height);
  const cropFrameStyle: CSSProperties = {
    left: mediaBox.left + crop.x * mediaBox.width,
    top: mediaBox.top + crop.y * mediaBox.height,
    width: crop.width * mediaBox.width,
    height: crop.height * mediaBox.height,
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label={language === "zh" ? "Toyify 首页" : "Toyify home"}>
          <span className="brand-mark" aria-hidden="true">✳</span>
          <span>toyify</span>
        </a>
        <nav className="main-nav" aria-label={language === "zh" ? "主导航" : "Main navigation"}>
          <a href="#make">{t.navMake}</a>
          <a href="#how-it-works">{t.navHow}</a>
          <a href="#inspiration">{t.navInspiration}</a>
        </nav>
        <div className="header-actions">
          <button className="lang-toggle metal-surface" type="button" onClick={() => setLanguage(language === "zh" ? "en" : "zh")} aria-label={t.langAria}>
            <span className={language === "zh" ? "active" : ""}>中</span><i>/</i><span className={language === "en" ? "active" : ""}>EN</span>
          </button>
          <a className="header-pill metal-surface" href="#make">{t.tryIt} <span>↗</span></a>
        </div>
      </header>

      <section className="hero" id="top" onPointerMove={handleHeroPointerMove} onPointerLeave={handleHeroPointerLeave}>
        <div className="hero-flow" aria-hidden="true"><span className="flow-orb orb-one" /><span className="flow-orb orb-two" /><span className="flow-orb orb-three" /><span className="flow-line line-one" /><span className="flow-line line-two" /></div>
        <div className={`hero-cursor ${cursor.active ? "active" : ""}`} style={{ left: cursor.x, top: cursor.y }} aria-hidden="true"><span /></div>
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> {t.heroEyebrow}</p>
          <h1>{t.heroTitleTop}<br /><em>{t.heroTitleBottom}</em></h1>
          <p className="hero-intro">
            {t.heroIntroTop}<br />
            {t.heroIntroBottom}
          </p>
          <a className="primary-button hero-button" href="#make">{t.heroCta} <span>↘</span></a>
          <div className="hero-proof"><span className="avatar-stack"><i>✦</i><i>◒</i><i>●</i></span><span>{t.proof}</span></div>
        </div>
        <div className="hero-showcase" aria-label={language === "zh" ? "Toyify 产品预览" : "Toyify product preview"} style={{ "--showcase-x": `${pointer.x * 4}px`, "--showcase-y": `${pointer.y * 4}px`, "--back-x": `${pointer.x * -10}px`, "--back-y": `${pointer.y * -8}px`, "--mid-x": `${pointer.x * 8}px`, "--mid-y": `${pointer.y * 7}px`, "--front-x": `${pointer.x * 5}px`, "--front-y": `${pointer.y * 5}px` } as CSSProperties}>
          <div className="showcase-note note-top">{t.fromPhoto}<br /><strong>{t.toToy}</strong></div>
          <button
            className={`hero-flip-card ${heroFlipPaused ? "is-paused" : ""}`}
            type="button"
            onClick={handleHeroFlip}
            aria-label={language === "zh" ? "翻转 Toyify 上传照片和 Pixel 展示卡片" : "Flip the Toyify upload and Pixel showcase card"}
          >
            <span className="hero-flip-inner" style={heroFlipPaused ? { transform: heroFlipSide === "back" ? "rotateY(180deg)" : "rotateY(0deg)" } : undefined}>
              <span className="hero-flip-face flip-card-front">
                <span className="flip-card-topline">TOYIFY / 001</span>
                <span className="flip-upload-frame">
                  <span className="flip-upload-icon">+</span>
                  <strong>{t.flipUploadEyebrow}</strong>
                  <span className="flip-upload-title">{t.flipUploadTitle}</span>
                  <small>{t.flipUploadBody}</small>
                </span>
                <span className="flip-card-footer"><span>{t.flipHint}</span><strong>DRAG / DROP</strong></span>
              </span>
              <span className="hero-flip-face flip-card-back">
                <span className="flip-card-topline">{featuredHeroCard.rank}</span>
                <span className="flip-pixel-image"><img src={featuredHeroCard.image} alt={language === "zh" ? featuredHeroCard.altZh : featuredHeroCard.altEn} /><span className="flip-image-sheen" /></span>
                <span className="flip-back-copy"><strong>{t.flipBackEyebrow}</strong><span>{t.flipBackTitle}</span></span>
                <span className="flip-card-footer"><span>{t.flipHint}</span><strong>{featuredHeroCard.meta}</strong></span>
              </span>
            </span>
          </button>
          <span className="showcase-spark spark-one">✳</span>
          <span className="showcase-spark spark-two">✦</span>
          <span className="showcase-hand" aria-hidden="true">╰</span>
          <div className="showcase-note note-bottom">{t.tiny}<br />{t.version}</div>
        </div>
      </section>

      <section className="maker-section" id="make">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot coral" /> {t.makeEyebrow}</p>
            <h2>{t.makeTitleTop}<br /><em>{t.makeTitleBottom}</em></h2>
          </div>
          <p className="section-aside">{t.makeAsideTop}<br />{t.makeAsideBottom}</p>
        </div>

        <div className="maker-layout">
          <div className="maker-left">
            <div
              ref={uploadZoneRef}
              className={`upload-zone ${isDragging ? "is-dragging" : ""} ${imageUrl ? "has-file" : ""}`}
              onDragEnter={(event) => { event.preventDefault(); setIsDragging(true); }}
              onDragOver={(event) => event.preventDefault()}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") fileInputRef.current?.click(); }}
              aria-label={t.uploadAria}
            >
              <input ref={fileInputRef} type="file" accept="image/png,image/jpeg,image/webp" onChange={handleUpload} hidden />
              {imageUrl ? (
                <>
                  <img className="uploaded-image" src={imageUrl} onLoad={handleUploadedImageLoad} alt={language === "zh" ? "已上传的照片" : "Uploaded photo"} />
                  <div
                    className="crop-selection"
                    style={cropFrameStyle}
                    onPointerDown={handleCropPointerDown}
                    onPointerMove={handleCropPointerMove}
                    onPointerUp={handleCropPointerUp}
                    onPointerCancel={handleCropPointerUp}
                    onClick={(event) => event.stopPropagation()}
                    onKeyDown={(event) => { event.stopPropagation(); if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setAppliedCrop(cropRef.current); } }}
                    role="button"
                    tabIndex={0}
                    aria-label={t.cropHint}
                  >
                    <span className="crop-corner crop-corner-tl" />
                    <span className="crop-corner crop-corner-tr" />
                    <span className="crop-corner crop-corner-bl" />
                    <span className="crop-corner crop-corner-br" />
                    <span className="crop-selection-label">{t.cropHint}</span>
                  </div>
                  <div className="upload-overlay"><span>{t.replace}</span><b>↗</b></div>
                </>
              ) : (
                <div className="upload-empty">
                  <div className="upload-icon"><span>+</span></div>
                  <p className="upload-title">{t.uploadTitle}</p>
                  <p className="upload-subtitle">{t.uploadOr} <u>{t.uploadChoose}</u></p>
                  <p className="upload-helper">{t.uploadHelper}</p>
                </div>
              )}
            </div>
            <div className="upload-meta"><span><i className="status-dot" /> {file ? `${file.name} ${t.uploadReady}` : t.privacy}</span><span>{imageUrl ? <button className="crop-reset-button" type="button" onClick={resetCrop}>{t.cropReset}</button> : t.stepCount}</span></div>
          </div>

          <div className="product-picker">
            <div className="picker-label"><span>{t.picker}</span><span className="picker-count">{String(products.length).padStart(2, "0")} {t.options}</span></div>
            <div className="product-options">
              {products.map((product) => (
                <button
                  key={product.id}
                  className={`product-option ${product.color} ${activeProduct === product.id ? "selected" : ""}`}
                  onClick={() => { setActiveProduct(product.id); setIsGenerated(false); setApiStatus("idle"); }}
                  type="button"
                >
                  <span className="option-top"><small>{product.index}</small><span className="option-radio" /></span>
                  <span className="option-name">{language === "zh" ? product.nameZh : product.nameEn}</span>
                  <span className="option-detail">{language === "zh" ? product.detailZh : product.detailEn}</span>
                  <span className="option-footer"><span>{product.englishName}</span><strong>{language === "zh" ? product.metaZh : product.metaEn}</strong></span>
                </button>
              ))}
            </div>
            <button className="primary-button make-button" onClick={handleGenerate} type="button" disabled={isGenerating} aria-busy={isGenerating}>
              {isGenerating ? t.apiGenerating : imageUrl ? `${t.generateWith} ${currentProductName}` : t.startUpload} <span>{isGenerating ? "…" : "↗"}</span>
            </button>
            <p className="privacy-note"><span>✦</span> {t.freePreview}</p>
            <p className={`api-hint ${apiStatus === "loading" ? "is-loading" : apiStatus === "error" ? "is-error" : ""}`}><span className="api-pulse" /> {apiStatus === "loading" ? t.apiGenerating : apiStatus === "ready" ? t.apiFallback : apiStatus === "error" ? t.apiError : t.apiHint}</p>
          </div>
        </div>
      </section>

      <section className={`result-section ${isGenerated ? "is-visible" : ""}`} id="result" ref={resultRef}>
        <div className="result-copy">
          <p className="eyebrow"><span className="eyebrow-dot mint" /> {isPixelDemo ? t.demoResultEyebrow : t.resultEyebrow}</p>
          <h2>{isPixelDemo ? t.demoResultTitleTop : t.resultTitleTop}<br /><em>{isPixelDemo ? t.demoResultTitleBottom : t.resultTitleBottom}</em></h2>
          <p className="result-description">{isPixelDemo ? t.demoResultDescription : t.resultDescription}</p>
          <div className="result-details">
            <div><span>{t.current}</span><strong>{currentProductName}</strong></div>
            <div><span>{t.eta}</span><strong>{t.days}</strong></div>
          </div>
          <button className="outline-button" type="button" onClick={() => document.getElementById("make")?.scrollIntoView({ behavior: "smooth" })}>{t.change} <span>↻</span></button>
        </div>
        <div className={`result-preview ${activeProduct === "bead" ? "is-pixel-workbench" : ""}`}>
          <div className="result-sticker">{isPixelDemo ? t.demoStickerTop : "PREVIEW"}<br /><strong>{isPixelDemo ? t.demoStickerBottom : "READY"}</strong></div>
              <ProductArt imageUrl={imageUrl} product={activeProduct} language={language} crop={appliedCrop} />
          <div className="result-caption"><span>{currentProduct.englishName}</span><strong>TOYIFY LAB / 2026</strong></div>
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="section-heading compact-heading">
          <div><p className="eyebrow"><span className="eyebrow-dot yellow" /> {t.howEyebrow}</p><h2>{t.howTitleTop}<em>{t.howTitleBottom}</em></h2></div>
          <p className="section-aside">{t.howAsideTop}<br />{t.howAsideBottom}</p>
        </div>
        <div className="steps-grid">
          <article className="step-card step-upload"><span className="step-number">01</span><div className="step-visual"><span className="visual-photo" /><span className="visual-plus">+</span><span className="visual-spark">✳</span></div><h3>{t.steps[0][0]}</h3><p>{t.steps[0][1]}<br />{t.steps[0][2]}</p></article>
          <article className="step-card step-shape"><span className="step-number">02</span><div className="step-visual"><span className="visual-choice">PIXEL<br /><b>FIGURE</b><br />KEYCHAIN</span></div><h3>{t.steps[1][0]}</h3><p>{t.steps[1][1]}<br />{t.steps[1][2]}</p></article>
          <article className="step-card step-door"><span className="step-number">03</span><div className="step-visual"><span className="visual-door" /><span className="visual-heart">♥</span></div><h3>{t.steps[2][0]}</h3><p>{t.steps[2][1]}<br />{t.steps[2][2]}</p></article>
        </div>
      </section>

      <section className="inspiration-section" id="inspiration">
        <div className="inspiration-top"><p className="eyebrow"><span className="eyebrow-dot coral" /> {t.communityEyebrow}</p><a href="#result">{t.seeMore} <span>↗</span></a></div>
        <div className="inspiration-grid">
          <div className="inspiration-card insp-one"><div className="insp-image"><img src="/demos/community/pixel-bead-pattern.webp" alt={t.inspLabels[0]} /></div><div className="insp-label"><span>{t.inspLabels[0]}</span><small>{t.inspMeta[0]}</small></div></div>
          <div className="inspiration-card insp-two"><div className="insp-image"><img src="/demos/community/acrylic-keychain-engineering.webp" alt={t.inspLabels[1]} /></div><div className="insp-label"><span>{t.inspLabels[1]}</span><small>{t.inspMeta[1]}</small></div></div>
          <div className="inspiration-card insp-three"><div className="insp-image"><img src="/demos/community/desk-pet-white-model.webp" alt={t.inspLabels[2]} /></div><div className="insp-label"><span>{t.inspLabels[2]}</span><small>{t.inspMeta[2]}</small></div></div>
        </div>
      </section>

      <footer className="site-footer"><a className="brand" href="#top"><span className="brand-mark">✳</span><span>toyify</span></a><p>{t.footerTag}</p><div className="footer-links"><a href="#how-it-works">{t.navHow}</a><a href="#inspiration">{t.navInspiration}</a><a href="#make">{t.navMake} ↗</a></div></footer>
    </main>
  );
}
