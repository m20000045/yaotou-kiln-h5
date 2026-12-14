const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ease = "power3.out";

const sceneNames = [
  "一捧渭北坩土",
  "千年窑火",
  "七十二道工序",
  "让黑瓷回到日常",
  "数字窑变",
  "来尧头窑看看",
  "窑火不息",
];

function animateScene(scene) {
  const targets = scene.querySelectorAll("[data-animate]");
  if (!targets.length) return;

  gsap.killTweensOf(targets);
  gsap.fromTo(
    targets,
    { autoAlpha: 0, y: reducedMotion ? 0 : 20 },
    {
      autoAlpha: 1,
      y: 0,
      duration: reducedMotion ? 0.01 : 0.78,
      stagger: reducedMotion ? 0 : 0.085,
      ease,
      clearProps: "transform",
    },
  );
}

function updatePageDots(index) {
  document.querySelectorAll(".page-dots button").forEach((dot, dotIndex) => {
    if (dotIndex === index) {
      dot.setAttribute("aria-current", "true");
    } else {
      dot.removeAttribute("aria-current");
    }
  });
  const sceneName = sceneNames[index - 1];
  if (index > 0) {
    document.querySelector(".page-mark span:first-child").textContent = String(index).padStart(2, "0");
    document.querySelector(".page-mark span:last-child").textContent = sceneName.toUpperCase();
  } else {
    document.querySelector(".page-mark span:first-child").textContent = "YAO";
    document.querySelector(".page-mark span:last-child").textContent = "TOU";
  }
}

const storySwiper = new Swiper(".story-swiper", {
  direction: "vertical",
  speed: reducedMotion ? 180 : 900,
  nested: true,
  resistanceRatio: 0.45,
  threshold: 8,
  keyboard: { enabled: true, onlyInViewport: false },
  mousewheel: { forceToAxis: true, sensitivity: 0.7, releaseOnEdges: true },
  on: {
    init() {
      updatePageDots(this.activeIndex);
      animateScene(this.slides[this.activeIndex]);
    },
    slideChangeTransitionStart() {
      updatePageDots(this.activeIndex);
      animateScene(this.slides[this.activeIndex]);
    },
  },
});
window.storySwiper = storySwiper;

document.querySelectorAll(".page-dots button").forEach((dot, index) => {
  dot.addEventListener("click", () => storySwiper.slideTo(index));
});

document.querySelectorAll("[data-next]").forEach((button) => {
button.addEventListener("click", () => {
  const cover = document.querySelector(".scene-cover");
  cover.classList.add("is-lit");
  if (reducedMotion) {
    storySwiper.slideNext();
    return;
  }

  button.disabled = true;
  gsap.fromTo(".cover-image", { scale: 1.03, filter: "brightness(0.65)" }, {
    scale: 1.1,
    filter: "brightness(1.05)",
    duration: 1.05,
    ease: "power2.inOut",
    onComplete() {
      storySwiper.slideNext();
      button.disabled = false;
      gsap.set(".cover-image", { clearProps: "filter,transform" });
    },
  });
  });
});

const productSwiper = new Swiper(".product-swiper", {
  nested: true,
  slidesPerView: 1,
  spaceBetween: 14,
  resistanceRatio: 0.6,
  pagination: {
    el: ".product-pagination",
    clickable: true,
  },
});
window.productSwiper = productSwiper;

document.querySelector(".product-prev").addEventListener("click", () => productSwiper.slidePrev());
document.querySelector(".product-next").addEventListener("click", () => productSwiper.slideNext());
document.querySelector(".product-cta").addEventListener("click", () => storySwiper.slideTo(5));

const craftStages = [
  {
    name: "选土认料",
    description: "从认识当地坩土开始，观察土色、颗粒与杂质，再按器物需要筛选配料。土性，是一只器的起点。",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Skourta_clay_pit_11.JPG/960px-Skourta_clay_pit_11.JPG",
    alt: "希腊斯库尔塔附近的陶土矿坑资料照片，并非尧头窑实拍",
    caption: "CC BY-SA 3.0 · Marcus Cyron",
    source: "https://commons.wikimedia.org/wiki/File:Skourta_clay_pit_11.JPG",
  },
  {
    name: "淘洗沉淀",
    description: "加水淘洗泥料，让较粗的杂质与细泥分开；静置后取用合适的泥浆，细致准备下一步。",
    image: "assets/craft/clay-wash.svg",
    alt: "陶土淘洗与沉淀分层的工序示意插画",
    caption: "淘洗与沉淀 · 工序示意",
  },
  {
    name: "练泥醒泥",
    description: "反复揉练泥料、排出气泡，再让泥性均匀稳定。泥料状态合适，拉坯时才更听手。",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Kneten_von_Ton_vor_der_Verarbeitung_01.jpg/960px-Kneten_von_Ton_vor_der_Verarbeitung_01.jpg",
    alt: "陶艺师在工作台上用双手揉练陶泥的资料照片，并非尧头窑实拍",
    caption: "CC BY-SA 4.0 · Kritzolina",
    source: "https://commons.wikimedia.org/wiki/File:Kneten_von_Ton_vor_der_Verarbeitung_01.jpg",
  },
  {
    name: "拉坯成形",
    description: "转盘带动泥团旋转，双手从中心向外提拉，慢慢塑出器身、口沿与大致轮廓。",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Potter_in_the_open_air_museum_Glentleiten_03.jpg/960px-Potter_in_the_open_air_museum_Glentleiten_03.jpg",
    alt: "陶艺师在转盘上塑造坯体的资料照片，并非尧头窑实拍",
    caption: "CC BY-SA 4.0 · Kritzolina",
    source: "https://commons.wikimedia.org/wiki/File:Potter_in_the_open_air_museum_Glentleiten_03.jpg",
  },
  {
    name: "修坯定器",
    description: "待坯体达到合适硬度，再修整口沿、器壁和底足；轻重与薄厚，都影响器物最后的手感。",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Potter_in_the_open_air_museum_Glentleiten_02.jpg/960px-Potter_in_the_open_air_museum_Glentleiten_02.jpg",
    alt: "陶艺师在转盘上用工具整理陶坯的资料照片，并非尧头窑实拍",
    caption: "CC BY-SA 4.0 · Kritzolina",
    source: "https://commons.wikimedia.org/wiki/File:Potter_in_the_open_air_museum_Glentleiten_02.jpg",
  },
  {
    name: "刻饰留纹",
    description: "在坯面刻划纹样或整理装饰，让光线落在凹凸之间；黑白肌理，来自手上细细的收拾。",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Pottery_vessel_with_incised_decoration_-_1rst_millenium_BC_-_Sialk_-_Kashan%2C_Isfahan_Province_-_National_Museum_of_Iran_-_Inv._number_867_-_%284%29.jpg/960px-Pottery_vessel_with_incised_decoration_-_1rst_millenium_BC_-_Sialk_-_Kashan%2C_Isfahan_Province_-_National_Museum_of_Iran_-_Inv._number_867_-_%284%29.jpg",
    alt: "伊朗国家博物馆藏古陶器上的刻划纹样资料照片，并非尧头窑器物",
    caption: "CC BY 3.0 · Darafsh",
    source: "https://commons.wikimedia.org/wiki/File:Pottery_vessel_with_incised_decoration_-_1rst_millenium_BC_-_Sialk_-_Kashan,_Isfahan_Province_-_National_Museum_of_Iran_-_Inv._number_867_-_(4).jpg",
  },
  {
    name: "阴干候水",
    description: "将成形坯体放在通风处慢慢阴干，水分均匀散去，减少后续入窑时开裂的风险。",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Clay_pot_drying.jpg/960px-Clay_pot_drying.jpg",
    alt: "制作者将陶坯摆放晾晒的资料照片，并非尧头窑实拍",
    caption: "CC BY-SA 4.0 · Alainahasan",
    source: "https://commons.wikimedia.org/wiki/File:Clay_pot_drying.jpg",
  },
  {
    name: "素烧定坯",
    description: "根据烧制安排将干燥坯体入窑预烧，使坯体初步定型，为后续施釉与烧成做准备。",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Raw_clay_vessels_and_flower_pots_are_sequenced_for_baking.jpg/960px-Raw_clay_vessels_and_flower_pots_are_sequenced_for_baking.jpg",
    alt: "印度 Hira 社区待烧制的陶坯资料照片，并非尧头窑实拍",
    caption: "CC BY-SA 4.0 · Mayurimdas",
    source: "https://commons.wikimedia.org/wiki/File:Raw_clay_vessels_and_flower_pots_are_sequenced_for_baking.jpg",
  },
  {
    name: "施釉着色",
    description: "按作品需要施加釉料。釉层的厚薄、覆盖位置与烧成条件，都会影响出窑后的光泽和色彩。",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Woman_glazing_pots_and_NweNyein.JPG/960px-Woman_glazing_pots_and_NweNyein.JPG",
    alt: "缅甸 NweNyein 的制作者为陶器施加白垩釉的资料照片，并非尧头窑实拍",
    caption: "CC BY-SA 4.0 · Wewunmaster",
    source: "https://commons.wikimedia.org/wiki/File:Woman_glazing_pots_and_NweNyein.JPG",
  },
  {
    name: "装窑排器",
    description: "将待烧作品按窑内空间和烧制要求安放，留出合适间隔，让每件器物都有稳定的烧成位置。",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Pots_assembled_for_firing_in_a_kiln.jpg/960px-Pots_assembled_for_firing_in_a_kiln.jpg",
    alt: "为入窑烧制而排列的陶器资料照片，并非尧头窑实拍",
    caption: "CC BY-SA 4.0 · VKeem",
    source: "https://commons.wikimedia.org/wiki/File:Pots_assembled_for_firing_in_a_kiln.jpg",
  },
  {
    name: "控火烧成",
    description: "烧制过程中持续观察火候与窑内状态。火与气氛不断变化，釉色和肌理也在其中慢慢形成。",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Clay_pot_workshop_-_pit_fired_pottery_20220916120834.jpg/960px-Clay_pot_workshop_-_pit_fired_pottery_20220916120834.jpg",
    alt: "露天烧制陶器时火焰与烟雾升起的资料照片，并非尧头窑实拍",
    caption: "CC BY-SA 4.0 · Philtom12",
    source: "https://commons.wikimedia.org/wiki/File:Clay_pot_workshop_-_pit_fired_pottery_20220916120834.jpg",
  },
  {
    name: "冷却出窑",
    description: "烧成后待窑温按工艺要求逐渐下降，再开窑取器；每件作品的釉光和纹理都在此时揭晓。",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e6/Mrs._Helen_Mason_taking_some_pottery_from_her_kiln%2C_which_is_fired_using_diesel_oil._Mrs._Mason_and_four_friends_built_the_kiln_themselves_%28possibly_in_Waitakere%2C_Auckland%29.jpg",
    alt: "新西兰陶艺家 Helen Mason 从窑中取出陶器的资料照片，并非尧头窑实拍",
    caption: "CC BY 2.0 · Archives New Zealand",
    source: "https://commons.wikimedia.org/wiki/File:Mrs._Helen_Mason_taking_some_pottery_from_her_kiln,_which_is_fired_using_diesel_oil._Mrs._Mason_and_four_friends_built_the_kiln_themselves_(possibly_in_Waitakere,_Auckland).jpg",
  },
];

const craftTabs = [...document.querySelectorAll("[data-craft]")];
const craftNote = document.querySelector(".craft-note");
const craftImage = document.querySelector(".craft-stage-image");
const craftCaption = document.querySelector(".craft-stage-caption");
const craftCount = document.querySelector(".craft-stage-count");
const craftTitle = document.querySelector("#craft-stage-title");
const craftPhotoButton = document.querySelector(".craft-stage-photo .photo-open");

craftTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const craftIndex = Number(tab.dataset.craft);
    const stage = craftStages[craftIndex];
    if (!stage) return;

    craftTabs.forEach((item) => item.setAttribute("aria-selected", String(item === tab)));
    craftImage.src = stage.image;
    craftImage.alt = stage.alt;
    craftTitle.textContent = stage.name;
    craftNote.textContent = stage.description;
    craftCount.textContent = `STEP ${String(craftIndex + 1).padStart(2, "0")} / ${String(craftStages.length).padStart(2, "0")}`;
    craftCaption.textContent = stage.caption;
    if (stage.source) {
      craftCaption.href = stage.source;
      craftCaption.target = "_blank";
      craftCaption.rel = "noopener noreferrer";
      craftCaption.setAttribute("aria-label", `查看${stage.name}图片的出处与授权`);
    } else {
      craftCaption.removeAttribute("href");
      craftCaption.removeAttribute("target");
      craftCaption.removeAttribute("rel");
      craftCaption.removeAttribute("aria-label");
    }
    craftPhotoButton.disabled = !stage.photoKey;
    craftPhotoButton.hidden = !stage.photoKey;
    if (stage.photoKey) {
      craftPhotoButton.dataset.photo = stage.photoKey;
      craftPhotoButton.setAttribute("aria-label", `放大查看${stage.caption}`);
    } else {
      delete craftPhotoButton.dataset.photo;
    }
  });
});
craftTabs[0]?.click();
craftTabs[0].click();

const redemptionCodes = new Map([
  ["YAO72", "窑火体验款"],
  ["YAO72-A1", "黑瓷香插"],
  ["YAO72-A2", "黑瓷杯托"],
  ["YAO72-A3", "首饰收纳盘"],
  ["YAO72-A4", "迷你烛台"],
]);

const codeForm = document.querySelector(".code-form");
const codeInput = document.querySelector("#redemption-code");
const codeError = document.querySelector("#code-error");
const flash = document.querySelector(".kiln-flash");
const flashGlow = document.querySelector(".kiln-flash-glow");
const flashCanvas = document.querySelector(".flash-embers");
const resultLayer = document.querySelector(".result-layer");
const resultCanvas = document.querySelector(".result-canvas");
const resultProduct = document.querySelector(".result-product");
const resultTip = document.querySelector(".result-tip");
let lastResult = null;
let returnFocusTo = null;
let photoFocusTo = null;

const spiritVariants = [
  { name: "乌金守火罐", detail: "沉稳守着一炉余温", color: "#75603d", src: "assets/glazes/ember-keeper.svg" },
  { name: "赤焰灵杯", detail: "把窑火捧成一盏暖光", color: "#a54b2b", src: "assets/glazes/kiln-flame-cup.svg" },
  { name: "窑青小盘仙", detail: "青釉里藏着山野清风", color: "#47715a", src: "assets/glazes/jade-kiln-dish.svg" },
];
const spiritImages = spiritVariants.map((spirit) => {
  const image = new Image();
  image.addEventListener("load", () => {
    if (lastResult) renderGlaze(resultCanvas, lastResult);
  });
  image.src = spirit.src;
  return image;
});

const realVesselPhoto = new Image();
realVesselPhoto.addEventListener("load", () => {
  if (lastResult) renderGlaze(resultCanvas, lastResult);
});
realVesselPhoto.src = "assets/photos/blackware-vase.webp";

document.querySelector(".fill-demo-code").addEventListener("click", () => {
  const randomSuffix = Math.random().toString(36).slice(2, 7).toUpperCase();
  codeInput.value = `YAO72-${randomSuffix}`;
  codeInput.focus();
  codeError.textContent = "";
});

codeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const code = codeInput.value.trim().toUpperCase();
  const product = redemptionCodes.get(code) || (code ? "专属窑火体验款" : null);

  if (!product) {
    codeError.textContent = "先输入体验码，或点击「随机体验一窑」。";
    if (!reducedMotion) {
      gsap.fromTo(codeInput, { x: -5 }, { x: 0, repeat: 3, yoyo: true, duration: 0.055 });
    }
    codeInput.focus();
    return;
  }

  codeError.textContent = "";
  const submitButton = codeForm.querySelector(".code-submit");
  submitButton.disabled = true;
  submitButton.querySelector("span").textContent = "窑火升温";
  returnFocusTo = submitButton;

  flash.classList.add("is-active");
  gsap.killTweensOf([flash, flashGlow]);
  gsap.set(flash, { autoAlpha: 0 });
  gsap.set(flashGlow, { scale: 0.18 });
  const firing = startKilnEmbers(flashCanvas);
  const readout = document.querySelector(".kiln-readout");
  const meter = document.querySelector(".kiln-meter i");
  const temperature = document.querySelector(".kiln-temp");
  const kilnState = document.querySelector(".kiln-state");
  gsap.set(meter, { width: "0%" });
  temperature.textContent = "26";
  kilnState.textContent = "窑门开启 · 正在升温";
  gsap.to(meter, {
    width: "100%",
    duration: reducedMotion ? 0.08 : 1.65,
    ease: "power1.inOut",
    onUpdate() {
      const progress = Math.min(1, meter.getBoundingClientRect().width / readout.querySelector(".kiln-meter").clientWidth);
      temperature.textContent = String(Math.round(26 + 1274 * progress));
    },
  });

  gsap.timeline({
    onComplete() {
      firing.stop();
      const seed = seedFromString(code);
      lastResult = { code, product, variantIndex: seed % spiritVariants.length, seed };
      renderSpiritSelection(lastResult.variantIndex);
      renderGlaze(resultCanvas, lastResult);
      resultProduct.textContent = `${product} · ${spiritVariants[lastResult.variantIndex].name} · 编号 ${seed.toString(16).slice(-6).toUpperCase()}`;
      resultTip.textContent = "一码一炉：同一体验码总会烧出同一位窑灵。";
      resultLayer.hidden = false;
      gsap.fromTo(
        ".result-panel",
        { autoAlpha: 0, y: reducedMotion ? 0 : 18, scale: reducedMotion ? 1 : 0.98 },
        { autoAlpha: 1, y: 0, scale: 1, duration: reducedMotion ? 0.01 : 0.38, ease },
      );
      resultLayer.querySelector(".result-close").focus();
      flash.classList.remove("is-active");
      temperature.textContent = "1300";
      kilnState.textContent = "开窑 · 窑变已成";
      submitButton.disabled = false;
      submitButton.querySelector("span").textContent = "点火";
    },
  })
    .to(flash, { autoAlpha: 1, duration: reducedMotion ? 0.01 : 0.24 })
    .to(flashGlow, { scale: 2.8, duration: reducedMotion ? 0.05 : 1.15, ease: "power2.inOut" }, 0)
    .to(".kiln-flash-text", { opacity: 0.45, duration: reducedMotion ? 0.01 : 0.4, yoyo: true, repeat: 1 }, 0.15)
    .to(flash, { autoAlpha: 0, duration: reducedMotion ? 0.01 : 0.32 }, ">-0.18");
});

document.querySelectorAll("[data-close-result]").forEach((button) => {
  button.addEventListener("click", closeResult);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !photoViewer.hidden) closePhotoViewer();
  else if (event.key === "Escape" && !resultLayer.hidden) closeResult();
  else if (event.key === "ArrowLeft" && !photoViewer.hidden) showPhoto(photoIndex - 1);
  else if (event.key === "ArrowRight" && !photoViewer.hidden) showPhoto(photoIndex + 1);
});

function closeResult() {
  resultLayer.hidden = true;
  returnFocusTo?.focus();
}

function renderSpiritSelection(index) {
  const spirit = spiritVariants[index];
  const image = document.querySelector(".spirit-result-image");
  image.src = spirit.src;
  image.alt = `${spirit.name}，${spirit.detail}。原创 Q 版数字插画`;
  document.querySelector(".spirit-result-name").textContent = spirit.name;
  document.querySelector(".spirit-result-detail").textContent = spirit.detail;
}

const photoEntries = [
  { key: "gate", src: "assets/photos/village-gate.webp", title: "村口与老窑墙", alt: "尧头窑村口实拍", caption: "砖土墙、旧门与墙上的陶质构件，留下村落与制陶生活相连的现场痕迹。" },
  { key: "village", src: "assets/photos/old-village.webp", title: "老村里的窑址", alt: "尧头窑老村与窑址实拍", caption: "走近遗址看砖石、窑口和周边地形；这张实拍保留了尧头窑的真实环境肌理。" },
  { key: "wheel", src: "assets/photos/potter-wheel.webp", title: "转盘上的坯体", alt: "陶艺师在转盘上塑造坯体", caption: "转盘旋转时，陶土随手势逐渐立起；器壁厚薄与轮廓都在手上调整。" },
  { key: "hands", src: "assets/photos/potter-hands.webp", title: "指尖修坯", alt: "陶艺师双手整理坯体", caption: "近看手与泥的接触，揉、扶、收口这些细微动作，决定坯体的形态。" },
  { key: "kiln", src: "assets/photos/kiln-chamber.webp", title: "窑洞内部", alt: "尧头窑窑洞内部实拍", caption: "抬头看窑室的拱顶与烧成空间，火路和窑体结构都能从现场照片里读到。" },
  { key: "kiln-wall", src: "assets/photos/kiln-wall.webp", title: "窑墙留下的时间", alt: "尧头窑窑墙实拍", caption: "近距离观察窑墙的砖土层次，斑驳表面是窑址长期使用与风化留下的真实质感。" },
  { key: "ware", src: "assets/photos/blackware-vase.webp", title: "一件真实黑瓷", alt: "尧头窑黑瓷器物实拍", caption: "这件黑瓷的器型、釉面反光与刻饰均来自你的实拍图；下面的色谱只是数字预览。" },
  { key: "courtyard", src: "assets/photos/village-courtyard.webp", title: "古村院落", alt: "尧头窑古村落实拍", caption: "院落与旧建筑构成了到访时可以慢慢看的村落空间，开放情况请以景区信息为准。" },
];
const photoViewer = document.querySelector(".photo-viewer");
const photoViewerImage = document.querySelector(".photo-viewer-image");
let photoIndex = 0;

function showPhoto(index) {
  photoIndex = (index + photoEntries.length) % photoEntries.length;
  const photo = photoEntries[photoIndex];
  photoViewerImage.src = photo.src;
  photoViewerImage.alt = photo.alt;
  document.querySelector("#photo-title").textContent = photo.title;
  document.querySelector(".photo-viewer-caption").textContent = photo.caption;
  document.querySelector(".photo-viewer-count").textContent = `${String(photoIndex + 1).padStart(2, "0")} / ${String(photoEntries.length).padStart(2, "0")}`;
}

document.querySelectorAll("[data-photo]").forEach((button) => {
  button.addEventListener("click", () => {
    photoFocusTo = button;
    showPhoto(photoEntries.findIndex((photo) => photo.key === button.dataset.photo));
    photoViewer.hidden = false;
    photoViewer.querySelector(".photo-viewer-close").focus();
  });
});

document.querySelector("[data-photo-prev]").addEventListener("click", () => showPhoto(photoIndex - 1));
document.querySelector("[data-photo-next]").addEventListener("click", () => showPhoto(photoIndex + 1));
document.querySelectorAll("[data-close-photo]").forEach((button) => {
  button.addEventListener("click", closePhotoViewer);
});

function closePhotoViewer() {
  photoViewer.hidden = true;
  photoFocusTo?.focus();
}

document.querySelector(".ticket-copy").addEventListener("click", async () => {
  const attraction = "尧头窑文化旅游生态园区";
  try {
    await navigator.clipboard.writeText(attraction);
    document.querySelector(".ticket-copy").textContent = "已复制景区名称";
  } catch {
    document.querySelector(".ticket-copy").textContent = attraction;
  }
});

document.querySelectorAll("[data-save-result]").forEach((button) => {
  button.addEventListener("click", () => {
    if (lastResult) document.querySelector(".result-save").click();
    else storySwiper.slideTo(5);
  });
});

document.querySelector("[data-restart]").addEventListener("click", () => {
  codeInput.value = "";
  storySwiper.slideTo(0);
});

function seedFromString(text) {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash = Math.imul(hash ^ text.charCodeAt(index), 16777619);
  }
  return hash >>> 0;
}

function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value += 0x6d2b79f5;
    let result = value;
    result = Math.imul(result ^ (result >>> 15), result | 1);
    result ^= result + Math.imul(result ^ (result >>> 7), result | 61);
    return ((result ^ (result >>> 14)) >>> 0) / 4294967296;
  };
}

function startKilnEmbers(canvas) {
  const context = canvas.getContext("2d");
  const bounds = canvas.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 1.6);
  canvas.width = Math.round(bounds.width * ratio);
  canvas.height = Math.round(bounds.height * ratio);
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  const width = bounds.width;
  const height = bounds.height;
  let running = true;
  const embers = Array.from({ length: 68 }, () => ({
    x: width * (0.15 + Math.random() * 0.7),
    y: height * (0.48 + Math.random() * 0.56),
    radius: 1 + Math.random() * 3,
    speed: 0.5 + Math.random() * 2,
    drift: (Math.random() - 0.5) * 0.9,
    phase: Math.random() * Math.PI * 2,
  }));
  let frame = 0;

  function draw(time) {
    if (!running) return;
    context.clearRect(0, 0, width, height);
    context.globalCompositeOperation = "lighter";

    const glow = context.createRadialGradient(width * 0.5, height * 0.79, 0, width * 0.5, height * 0.79, width * 0.62);
    glow.addColorStop(0, "rgba(255,154,65,.4)");
    glow.addColorStop(0.35, "rgba(225,74,25,.2)");
    glow.addColorStop(1, "rgba(128,28,8,0)");
    context.fillStyle = glow;
    context.fillRect(0, 0, width, height);

    for (let tongue = 0; tongue < 8; tongue += 1) {
      const center = width * (0.2 + tongue * 0.085);
      const wave = Math.sin(time / 160 + tongue * 2.4) * width * 0.025;
      const tipY = height * (0.37 + 0.1 * Math.sin(time / 420 + tongue));
      const flame = context.createLinearGradient(0, height, 0, tipY);
      flame.addColorStop(0, "rgba(255,102,25,.68)");
      flame.addColorStop(0.46, "rgba(255,177,70,.36)");
      flame.addColorStop(1, "rgba(245,207,138,0)");
      context.fillStyle = flame;
      context.beginPath();
      context.moveTo(center - width * 0.075, height);
      context.bezierCurveTo(center - width * 0.12 + wave, height * 0.74, center + width * 0.09 - wave, height * 0.57, center + wave, tipY);
      context.bezierCurveTo(center + width * 0.1 + wave, height * 0.59, center + width * 0.04, height * 0.82, center + width * 0.075, height);
      context.closePath();
      context.fill();
    }

    for (const ember of embers) {
      ember.y -= ember.speed;
      ember.x += ember.drift + Math.sin(time / 350 + ember.phase) * 0.55;
      if (ember.y < height * 0.28) {
        ember.x = width * (0.12 + Math.random() * 0.76);
        ember.y = height * (0.88 + Math.random() * 0.18);
      }
      const opacity = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(time / 170 + ember.phase));
      context.beginPath();
      context.arc(ember.x, ember.y, ember.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(255, ${140 + Math.round(80 * opacity)}, 75, ${opacity})`;
      context.shadowBlur = 12;
      context.shadowColor = "#f36a24";
      context.fill();
      context.shadowBlur = 0;
    }

    context.globalCompositeOperation = "source-over";
    frame = requestAnimationFrame(draw);
  }

  frame = requestAnimationFrame(draw);
  return {
    stop() {
      running = false;
      cancelAnimationFrame(frame);
      context.clearRect(0, 0, width, height);
    },
  };
}

function renderGlaze(canvas, result) {
  const context = canvas.getContext("2d");
  const { seed, code, product, variantIndex } = result;
  const random = seededRandom(seed);
  const width = canvas.width;
  const height = canvas.height;
  const spirit = spiritVariants[variantIndex];
  const artwork = spiritImages[variantIndex];

  context.clearRect(0, 0, width, height);
  context.fillStyle = "#eee5d5";
  context.fillRect(0, 0, width, height);

  const paper = context.createRadialGradient(width * 0.35, height * 0.18, 30, width * 0.48, height * 0.5, height);
  paper.addColorStop(0, "#faf5eb");
  paper.addColorStop(1, "#dacbb3");
  context.fillStyle = paper;
  context.fillRect(0, 0, width, height);

  for (let index = 0; index < 3200; index += 1) {
    const opacity = random() * 0.055;
    context.fillStyle = `rgba(87,66,42,${opacity})`;
    context.fillRect(random() * width, random() * height, 1 + random() * 1.5, 1 + random() * 1.5);
  }

  context.strokeStyle = "rgba(78,57,34,.36)";
  context.lineWidth = 2;
  context.strokeRect(48, 48, width - 96, height - 96);
  context.strokeStyle = "rgba(156,116,64,.28)";
  context.lineWidth = 1;
  context.strokeRect(64, 64, width - 128, height - 128);

  context.textAlign = "left";
  context.fillStyle = "#33251a";
  context.font = '700 58px "Noto Serif SC", "Songti SC", serif';
  context.fillText("72", 92, 152);
  context.font = '500 35px "Noto Serif SC", "Songti SC", serif';
  context.fillText("道窑火", 178, 150);
  context.fillStyle = "#856740";
  context.font = '22px "PingFang SC", "Microsoft YaHei", sans-serif';
  context.fillText("窑火有信 · 专属窑灵", 94, 194);

  const cardX = 104;
  const cardY = 230;
  const cardWidth = 872;
  const cardHeight = 850;
  context.fillStyle = "#fffaf0";
  context.strokeStyle = spirit.color;
  context.lineWidth = 4;
  context.fillRect(cardX, cardY, cardWidth, cardHeight);
  context.strokeRect(cardX + 2, cardY + 2, cardWidth - 4, cardHeight - 4);
  context.fillStyle = spirit.color;
  context.font = '600 22px "PingFang SC", "Microsoft YaHei", sans-serif';
  context.textAlign = "left";
  context.fillText("本次出窑", cardX + 34, cardY + 46);
  context.textAlign = "right";
  context.fillStyle = "#846c4d";
  context.font = '18px "PingFang SC", "Microsoft YaHei", sans-serif';
  context.fillText("专属编号 · " + seed.toString(16).slice(-6).toUpperCase(), cardX + cardWidth - 34, cardY + 46);

  const artworkBox = { x: 202, y: cardY + 72, width: 676, height: 640 };
  const artworkInset = 28;
  if (artwork.complete && artwork.naturalWidth) {
    const scale = Math.min(
      (artworkBox.width - artworkInset * 2) / artwork.naturalWidth,
      (artworkBox.height - artworkInset * 2) / artwork.naturalHeight,
    );
    const imageWidth = artwork.naturalWidth * scale;
    const imageHeight = artwork.naturalHeight * scale;
    context.drawImage(
      artwork,
      artworkBox.x + (artworkBox.width - imageWidth) / 2,
      artworkBox.y + (artworkBox.height - imageHeight) / 2,
      imageWidth,
      imageHeight,
    );
  } else {
    context.fillStyle = "#e9decd";
    context.fillRect(artworkBox.x, artworkBox.y, artworkBox.width, artworkBox.height);
    context.fillStyle = "#73624a";
    context.font = '26px "PingFang SC", "Microsoft YaHei", sans-serif';
    context.textAlign = "center";
    context.fillText("窑灵正在赶来…", width / 2, artworkBox.y + artworkBox.height / 2);
  }

  context.textAlign = "center";
  context.fillStyle = "#302418";
  context.font = '600 40px "Noto Serif SC", "Songti SC", serif';
  context.fillText(spirit.name, width / 2, cardY + 755);
  context.fillStyle = "#6e604e";
  context.font = '23px "PingFang SC", "Microsoft YaHei", sans-serif';
  context.fillText(spirit.detail + " · 原创 Q 版插画", width / 2, cardY + 800);

  const referenceX = 94;
  const referenceY = 1050;
  context.fillStyle = "#f4ecdf";
  context.fillRect(referenceX, referenceY, 892, 214);
  context.strokeStyle = "rgba(113,84,48,.35)";
  context.lineWidth = 2;
  context.strokeRect(referenceX, referenceY, 892, 214);
  if (realVesselPhoto.complete && realVesselPhoto.naturalWidth) {
    const photoWidth = 138;
    const photoHeight = 184;
    context.save();
    context.beginPath();
    context.rect(referenceX + 14, referenceY + 14, photoWidth, photoHeight);
    context.clip();
    const scale = Math.max(photoWidth / realVesselPhoto.naturalWidth, photoHeight / realVesselPhoto.naturalHeight);
    const drawWidth = realVesselPhoto.naturalWidth * scale;
    const drawHeight = realVesselPhoto.naturalHeight * scale;
    context.drawImage(
      realVesselPhoto,
      referenceX + 14 + (photoWidth - drawWidth) / 2,
      referenceY + 14 + (photoHeight - drawHeight) / 2,
      drawWidth,
      drawHeight,
    );
    context.restore();
  }
  context.textAlign = "left";
  context.fillStyle = "#6b5334";
  context.font = '600 18px "PingFang SC", "Microsoft YaHei", sans-serif';
  context.fillText("灵感来自你的实拍黑瓷", referenceX + 177, referenceY + 65);
  context.fillStyle = "#463729";
  context.font = '22px "PingFang SC", "Microsoft YaHei", sans-serif';
  context.fillText("真实器物的釉光与刻饰，点亮这位窑火小伙伴。", referenceX + 177, referenceY + 110);
  context.fillStyle = "#806d54";
  context.font = '17px "PingFang SC", "Microsoft YaHei", sans-serif';
  context.fillText(`体验款：${product}　·　编号 ${seed.toString(16).slice(-6).toUpperCase()}`, referenceX + 177, referenceY + 153);

  context.textAlign = "left";
  context.fillStyle = "#7a6a55";
  context.font = '17px "PingFang SC", "Microsoft YaHei", sans-serif';
  context.fillText(`本次仅出窑一位窑灵 · 原创 Q 版概念插画　·　兑换码 ${code.slice(0, 16)}`, 94, 1312);
  context.fillStyle = "#96774f";
  context.font = '15px "PingFang SC", "Microsoft YaHei", sans-serif';
  context.fillText("YAO TOU KILN  ·  72 FIRES", 94, 1370);

  context.save();
  context.translate(947, 138);
  context.fillStyle = "rgba(91,53,35,.76)";
  context.strokeStyle = "rgba(91,53,35,.68)";
  context.lineWidth = 3;
  context.strokeRect(-42, -42, 84, 84);
  context.font = '600 35px "Noto Serif SC", "Songti SC", serif';
  context.textAlign = "center";
  context.fillText("尧", 0, -2);
  context.fillText("头", 0, 35);
  context.restore();
}

async function getResultFile() {
  const blob = await new Promise((resolve) => resultCanvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("无法生成窑变图片。");
  const suffix = lastResult.seed.toString(16).slice(-6);
  return new File([blob], `yaotou-kiln-${suffix}.png`, { type: "image/png" });
}

document.querySelector(".result-save").addEventListener("click", async () => {
  const file = await getResultFile();
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  resultTip.textContent = "窑变图已保存，欢迎分享这枚专属纹样。";
});

document.querySelector(".result-share").addEventListener("click", async () => {
  const file = await getResultFile();
  const shareData = {
    title: "我的专属窑变 · 72道窑火",
    text: `我在尧头窑烧出专属 Q 版窑灵「${spiritVariants[lastResult.variantIndex].name}」。`,
    files: [file],
  };

  if (navigator.canShare?.({ files: [file] })) {
    await navigator.share(shareData);
    resultTip.textContent = "分享完成，让更多人看见尧头窑的黑瓷之美。";
    return;
  }

  if (navigator.share) {
    await navigator.share({ title: shareData.title, text: shareData.text });
    resultTip.textContent = "已打开系统分享菜单；也可以先保存图片再分享。";
    return;
  }

  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  resultTip.textContent = "当前浏览器不支持直接分享，窑变图已下载到设备。";
});
