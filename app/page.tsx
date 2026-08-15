"use client";

import {
  DragEvent,
  ChangeEvent,
  useEffect,
  useRef,
  useState,
} from "react";

type ProductType = "bead" | "figure" | "keychain";

const products: Array<{
  id: ProductType;
  index: string;
  name: string;
  englishName: string;
  detail: string;
  meta: string;
  color: string;
}> = [
  {
    id: "bead",
    index: "01",
    name: "Pixel 拼豆图",
    englishName: "PERLER PATTERN",
    detail: "生成可打印的拼豆图纸",
    meta: "适合 DIY",
    color: "peach",
  },
  {
    id: "figure",
    index: "02",
    name: "桌面 Figure",
    englishName: "DESK FIGURE",
    detail: "把你的照片变成小小角色",
    meta: "适合收藏",
    color: "blue",
  },
  {
    id: "keychain",
    index: "03",
    name: "亚克力 Keychain",
    englishName: "ACRYLIC KEYCHAIN",
    detail: "随身携带的专属小挂件",
    meta: "适合送礼",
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
  compact = false,
}: {
  imageUrl: string | null;
  product: ProductType;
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
        <img src={imageUrl} alt="上传照片的拼豆预览" />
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
        <img src={imageUrl} alt="上传照片的桌面 Figure 预览" />
        <div className="figure-shine" />
        <div className="art-tag">VINYL / 7 CM</div>
      </div>
    );
  }

  return (
    <div className={`generated-art keychain-art ${compact ? "compact" : ""}`}>
      <div className="keychain-loop" />
      <div className="keychain-plate">
        <img src={imageUrl} alt="上传照片的亚克力 Keychain 预览" />
        <div className="keychain-gloss" />
      </div>
      <div className="art-tag">CLEAR / 5 CM</div>
    </div>
  );
}

export default function Home() {
  const [activeProduct, setActiveProduct] = useState<ProductType>("bead");
  const [file, setFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isGenerated, setIsGenerated] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLElement>(null);

  useEffect(() => {
    return () => {
      if (imageUrl) URL.revokeObjectURL(imageUrl);
    };
  }, [imageUrl]);

  const acceptFile = (nextFile: File | undefined) => {
    if (!nextFile || !nextFile.type.startsWith("image/")) return;
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    setFile(nextFile);
    setImageUrl(URL.createObjectURL(nextFile));
    setIsGenerated(false);
  };

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    acceptFile(event.target.files?.[0]);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    acceptFile(event.dataTransfer.files?.[0]);
  };

  const handleGenerate = () => {
    if (!imageUrl) {
      fileInputRef.current?.click();
      return;
    }
    setIsGenerated(true);
    window.setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  };

  const currentProduct = products.find((product) => product.id === activeProduct)!;

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Toyify 首页">
          <span className="brand-mark" aria-hidden="true">✳</span>
          <span>toyify</span>
        </a>
        <nav className="main-nav" aria-label="主导航">
          <a href="#make">开始制作</a>
          <a href="#how-it-works">怎么玩</a>
          <a href="#inspiration">灵感墙</a>
        </nav>
        <a className="header-pill" href="#make">试试看 <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> PERSONAL TOY STUDIO / 01</p>
          <h1>把照片，变成<br /><em>想收藏的玩具。</em></h1>
          <p className="hero-intro">
            上传一张照片，选择你喜欢的形态。<br />
            Toyify 帮你把日常，变成一件小小的实体纪念品。
          </p>
          <a className="primary-button hero-button" href="#make">开始 Toyify <span>↘</span></a>
          <div className="hero-proof"><span className="avatar-stack"><i>✦</i><i>◒</i><i>●</i></span><span>已经有 2,400+ 个小玩意儿诞生</span></div>
        </div>
        <div className="hero-showcase" aria-label="Toyify 产品预览">
          <div className="showcase-note note-top">FROM PHOTO<br /><strong>TO TOY</strong></div>
          <div className="showcase-card card-back" />
          <div className="showcase-card card-mid" />
          <div className="showcase-card card-front">
            <div className="card-caption">YOUR<br /><strong>MINI ME</strong></div>
            <ProductArt imageUrl={null} product="figure" compact />
            <div className="card-bottom"><span>NO. 001</span><span>TOYIFY®</span></div>
          </div>
          <span className="showcase-spark spark-one">✳</span>
          <span className="showcase-spark spark-two">✦</span>
          <span className="showcase-hand" aria-hidden="true">╰</span>
          <div className="showcase-note note-bottom">A TINY<br />VERSION OF YOU</div>
        </div>
      </section>

      <section className="maker-section" id="make">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot coral" /> MAKE YOUR OWN / 02</p>
            <h2>先放一张照片，<br /><em>剩下的交给我们。</em></h2>
          </div>
          <p className="section-aside">不需要会画画，<br />只需要一张你喜欢的照片。</p>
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
              aria-label="上传照片"
            >
              <input ref={fileInputRef} type="file" accept="image/png,image/jpeg,image/webp" onChange={handleUpload} hidden />
              {imageUrl ? (
                <>
                  <img className="uploaded-image" src={imageUrl} alt="已上传的照片" />
                  <div className="upload-overlay"><span>更换照片</span><b>↗</b></div>
                </>
              ) : (
                <div className="upload-empty">
                  <div className="upload-icon"><span>+</span></div>
                  <p className="upload-title">拖一张照片到这里</p>
                  <p className="upload-subtitle">或者 <u>从设备选择</u></p>
                  <p className="upload-helper">JPG / PNG / WEBP · 最大 10 MB</p>
                </div>
              )}
            </div>
            <div className="upload-meta"><span><i className="status-dot" /> {file ? `${file.name} 已准备好` : "你的照片只用于本次生成"}</span><span>01 / 02</span></div>
          </div>

          <div className="product-picker">
            <div className="picker-label"><span>选择你的形态</span><span className="picker-count">{String(products.length).padStart(2, "0")} OPTIONS</span></div>
            <div className="product-options">
              {products.map((product) => (
                <button
                  key={product.id}
                  className={`product-option ${product.color} ${activeProduct === product.id ? "selected" : ""}`}
                  onClick={() => { setActiveProduct(product.id); setIsGenerated(false); }}
                  type="button"
                >
                  <span className="option-top"><small>{product.index}</small><span className="option-radio" /></span>
                  <span className="option-name">{product.name}</span>
                  <span className="option-detail">{product.detail}</span>
                  <span className="option-footer"><span>{product.englishName}</span><strong>{product.meta}</strong></span>
                </button>
              ))}
            </div>
            <button className="primary-button make-button" onClick={handleGenerate} type="button">
              {imageUrl ? `生成 ${currentProduct.name}` : "上传照片开始"} <span>↗</span>
            </button>
            <p className="privacy-note"><span>✦</span> 免费预览 · 不满意可以重新选择</p>
          </div>
        </div>
      </section>

      <section className={`result-section ${isGenerated ? "is-visible" : ""}`} id="result" ref={resultRef}>
        <div className="result-copy">
          <p className="eyebrow"><span className="eyebrow-dot mint" /> YOUR TOYIFY / 03</p>
          <h2>这就是你的<br /><em>迷你版本。</em></h2>
          <p className="result-description">预览一下它变成实体之后的样子。喜欢的话，就把它带回家。</p>
          <div className="result-details">
            <div><span>当前形态</span><strong>{currentProduct.name}</strong></div>
            <div><span>预计制作</span><strong>7–10 个工作日</strong></div>
          </div>
          <button className="outline-button" type="button" onClick={() => document.getElementById("make")?.scrollIntoView({ behavior: "smooth" })}>换一种形态 <span>↻</span></button>
        </div>
        <div className="result-preview">
          <div className="result-sticker">PREVIEW<br /><strong>READY</strong></div>
          <ProductArt imageUrl={imageUrl} product={activeProduct} />
          <div className="result-caption"><span>{currentProduct.englishName}</span><strong>TOYIFY LAB / 2026</strong></div>
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="section-heading compact-heading">
          <div><p className="eyebrow"><span className="eyebrow-dot yellow" /> HOW IT WORKS / 04</p><h2>三步，<em>玩起来。</em></h2></div>
          <p className="section-aside">从屏幕里的那一刻，<br />到手心里的那一刻。</p>
        </div>
        <div className="steps-grid">
          <article className="step-card step-upload"><span className="step-number">01</span><div className="step-visual"><span className="visual-photo" /><span className="visual-plus">+</span><span className="visual-spark">✳</span></div><h3>上传一张照片</h3><p>宠物、朋友、旅行，<br />任何你想留住的瞬间。</p></article>
          <article className="step-card step-shape"><span className="step-number">02</span><div className="step-visual"><span className="visual-choice">PIXEL<br /><b>FIGURE</b><br />KEYCHAIN</span></div><h3>选择你的形态</h3><p>想要 DIY、收藏，<br />还是随身带着走？</p></article>
          <article className="step-card step-door"><span className="step-number">03</span><div className="step-visual"><span className="visual-door" /><span className="visual-heart">♥</span></div><h3>把它带回家</h3><p>确认你的专属设计，<br />等待它变成真实的小玩意儿。</p></article>
        </div>
      </section>

      <section className="inspiration-section" id="inspiration">
        <div className="inspiration-top"><p className="eyebrow"><span className="eyebrow-dot coral" /> FROM THE COMMUNITY / 05</p><a href="#make">查看更多作品 <span>↗</span></a></div>
        <div className="inspiration-grid">
          <div className="inspiration-card insp-one"><div className="insp-image insp-sun"><span>☼</span></div><div className="insp-label"><span>豆豆家的柯基</span><small>PIXEL / 24 × 24</small></div></div>
          <div className="inspiration-card insp-two"><div className="insp-image insp-blue"><span>✦</span></div><div className="insp-label"><span>毕业旅行 2025</span><small>KEYCHAIN / 5 CM</small></div></div>
          <div className="inspiration-card insp-three"><div className="insp-image insp-pink"><span>♡</span></div><div className="insp-label"><span>我们的小家庭</span><small>FIGURE / 7 CM</small></div></div>
        </div>
      </section>

      <footer className="site-footer"><a className="brand" href="#top"><span className="brand-mark">✳</span><span>toyify</span></a><p>tiny objects, big feelings.</p><div className="footer-links"><a href="#how-it-works">怎么玩</a><a href="#inspiration">灵感墙</a><a href="#make">开始制作 ↗</a></div></footer>
    </main>
  );
}
