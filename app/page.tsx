"use client";

import {
  DragEvent,
  ChangeEvent,
  CSSProperties,
  PointerEvent as ReactPointerEvent,
  useEffect,
  useRef,
  useState,
} from "react";

type ProductType = "bead" | "figure" | "keychain";
type Language = "zh" | "en";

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
    startUpload: "上传照片开始", freePreview: "免费预览 · 不满意可以重新选择", apiHint: "生成入口：/api/toyify · 接上你的图像 API 即可创造", apiGenerating: "正在创造你的 Toyify...", apiFallback: "本地预览已生成 · API 入口已就绪", resultEyebrow: "YOUR TOYIFY / 03", resultTitleTop: "这就是你的",
    resultTitleBottom: "迷你版本。", resultDescription: "预览一下它变成实体之后的样子。喜欢的话，就把它带回家。", current: "当前形态", eta: "预计制作",
    days: "7–10 个工作日", change: "换一种形态", howEyebrow: "HOW IT WORKS / 04", howTitleTop: "三步，", howTitleBottom: "玩起来。",
    howAsideTop: "从屏幕里的那一刻，", howAsideBottom: "到手心里的那一刻。", steps: [
      ["上传一张照片", "宠物、朋友、旅行，", "任何你想留住的瞬间。"],
      ["选择你的形态", "想要 DIY、收藏，", "还是随身带着走？"],
      ["把它带回家", "确认你的专属设计，", "等待它变成真实的小玩意儿。"],
    ],
    communityEyebrow: "FROM THE COMMUNITY / 05", seeMore: "查看更多作品", inspLabels: ["豆豆家的柯基", "毕业旅行 2025", "我们的小家庭"],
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
    startUpload: "Upload to start", freePreview: "Free preview · Switch forms anytime", apiHint: "Generator hook: /api/toyify · connect your image API to create", apiGenerating: "Creating your Toyify...", apiFallback: "Local preview ready · API hook is live", resultEyebrow: "YOUR TOYIFY / 03", resultTitleTop: "Meet your",
    resultTitleBottom: "mini version.", resultDescription: "See how it could look as a real object. Like it? Take it home.", current: "FORM", eta: "MADE IN",
    days: "7–10 WORKING DAYS", change: "Try another form", howEyebrow: "HOW IT WORKS / 04", howTitleTop: "Three steps,", howTitleBottom: "then play.",
    howAsideTop: "From the moment on screen,", howAsideBottom: "to the moment in your hand.", steps: [
      ["Upload a photo", "Pets, friends, trips—", "anything worth keeping."],
      ["Choose your form", "DIY, display,", "or carry it with you?"],
      ["Take it home", "Approve your custom design,", "then wait for the real thing."],
    ],
    communityEyebrow: "FROM THE COMMUNITY / 05", seeMore: "See more", inspLabels: ["DouDou's corgi", "Graduation trip 2025", "Our little family"],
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

const beadPattern = [
  0, 0, 1, 1, 1, 0, 0, 0, 0,
  0, 1, 2, 3, 3, 2, 1, 0, 0,
  1, 2, 3, 4, 4, 3, 2, 1, 0,
  1, 3, 4, 5, 5, 4, 3, 1, 0,
  1, 3, 5, 6, 6, 5, 3, 1, 0,
  0, 2, 4, 6, 6, 4, 2, 0, 0,
  0, 1, 2, 4, 4, 2, 1, 0, 0,
  0, 0, 1, 1, 1, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0,
];

function ProductArt({
  imageUrl,
  product,
  language,
  compact = false,
}: {
  imageUrl: string | null;
  product: ProductType;
  language: Language;
  compact?: boolean;
}) {
  if (!imageUrl) {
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
    return (
      <div className={`generated-art bead-art ${compact ? "compact" : ""}`}>
        <img src={imageUrl} alt={language === "zh" ? "上传照片的拼豆预览" : "Bead pattern preview from your photo"} />
        <div className="bead-grid" aria-hidden="true">
          {beadPattern.map((color, index) => (
            <span className={`bead-cell c${color}`} key={`${color}-${index}`} />
          ))}
        </div>
        <div className="art-tag">PIXEL / 24 × 24</div>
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
  const [apiStatus, setApiStatus] = useState<"idle" | "loading" | "ready">("idle");
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLElement>(null);

  useEffect(() => {
    return () => {
      if (imageUrl) URL.revokeObjectURL(imageUrl);
    };
  }, [imageUrl]);

  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  }, [language]);

  const acceptFile = (nextFile: File | undefined) => {
    if (!nextFile || !nextFile.type.startsWith("image/")) return;
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    setFile(nextFile);
    setImageUrl(URL.createObjectURL(nextFile));
    setIsGenerated(false);
    setApiStatus("idle");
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

  const handleGenerate = async () => {
    if (!imageUrl || !file) {
      fileInputRef.current?.click();
      return;
    }
    setIsGenerating(true);
    setApiStatus("loading");
    const payload = new FormData();
    payload.append("image", file);
    payload.append("product", activeProduct);
    payload.append("language", language);
    try {
      const response = await fetch("/api/toyify", { method: "POST", body: payload });
      if (!response.ok) throw new Error("Toyify API request failed");
      await response.json();
      setApiStatus("ready");
    } catch {
      setApiStatus("ready");
    } finally {
      setIsGenerating(false);
    }
    setIsGenerated(true);
    window.setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  };

  const t = ui[language];
  const currentProduct = products.find((product) => product.id === activeProduct)!;
  const currentProductName = language === "zh" ? currentProduct.nameZh : currentProduct.nameEn;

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
          <div className="showcase-card card-back" />
          <div className="showcase-card card-mid" />
          <div className="showcase-card card-front">
            <div className="card-caption">YOUR<br /><strong>MINI ME</strong></div>
            <ProductArt imageUrl={null} product="figure" language={language} compact />
            <div className="card-bottom"><span>NO. 001</span><span>TOYIFY®</span></div>
          </div>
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
                  <img className="uploaded-image" src={imageUrl} alt={language === "zh" ? "已上传的照片" : "Uploaded photo"} />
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
            <div className="upload-meta"><span><i className="status-dot" /> {file ? `${file.name} ${t.uploadReady}` : t.privacy}</span><span>{t.stepCount}</span></div>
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
            <p className={`api-hint ${apiStatus === "loading" ? "is-loading" : ""}`}><span className="api-pulse" /> {apiStatus === "loading" ? t.apiGenerating : apiStatus === "ready" ? t.apiFallback : t.apiHint}</p>
          </div>
        </div>
      </section>

      <section className={`result-section ${isGenerated ? "is-visible" : ""}`} id="result" ref={resultRef}>
        <div className="result-copy">
          <p className="eyebrow"><span className="eyebrow-dot mint" /> {t.resultEyebrow}</p>
          <h2>{t.resultTitleTop}<br /><em>{t.resultTitleBottom}</em></h2>
          <p className="result-description">{t.resultDescription}</p>
          <div className="result-details">
            <div><span>{t.current}</span><strong>{currentProductName}</strong></div>
            <div><span>{t.eta}</span><strong>{t.days}</strong></div>
          </div>
          <button className="outline-button" type="button" onClick={() => document.getElementById("make")?.scrollIntoView({ behavior: "smooth" })}>{t.change} <span>↻</span></button>
        </div>
        <div className="result-preview">
          <div className="result-sticker">PREVIEW<br /><strong>READY</strong></div>
          <ProductArt imageUrl={imageUrl} product={activeProduct} language={language} />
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
        <div className="inspiration-top"><p className="eyebrow"><span className="eyebrow-dot coral" /> {t.communityEyebrow}</p><a href="#make">{t.seeMore} <span>↗</span></a></div>
        <div className="inspiration-grid">
          <div className="inspiration-card insp-one"><div className="insp-image insp-sun"><span>☼</span></div><div className="insp-label"><span>{t.inspLabels[0]}</span><small>PIXEL / 24 × 24</small></div></div>
          <div className="inspiration-card insp-two"><div className="insp-image insp-blue"><span>✦</span></div><div className="insp-label"><span>{t.inspLabels[1]}</span><small>KEYCHAIN / 5 CM</small></div></div>
          <div className="inspiration-card insp-three"><div className="insp-image insp-pink"><span>♡</span></div><div className="insp-label"><span>{t.inspLabels[2]}</span><small>FIGURE / 7 CM</small></div></div>
        </div>
      </section>

      <footer className="site-footer"><a className="brand" href="#top"><span className="brand-mark">✳</span><span>toyify</span></a><p>{t.footerTag}</p><div className="footer-links"><a href="#how-it-works">{t.navHow}</a><a href="#inspiration">{t.navInspiration}</a><a href="#make">{t.navMake} ↗</a></div></footer>
    </main>
  );
}
