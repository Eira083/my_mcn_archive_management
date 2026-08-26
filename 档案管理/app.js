const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const authGate = $("#authGate");
const archiveApp = $("#archiveApp");
const archiveContent = $("#archiveContent");
const archiveNav = $("#archiveTabs");
const authForm = $("#authForm");
const authCode = $("#authCode");
const sendAuthCode = $("#sendAuthCode");
const authError = $("#authError");
const securityState = $("#securityState");
const archiveStatus = $("#archiveStatus");
const editArchive = $("#editArchive");
const cancelEdit = $("#cancelEdit");
const submitChanges = $("#submitChanges");
const changeBanner = $("#changeBanner");
const changeCount = $("#changeCount");
const imageModal = $("#imagePreviewDialog");
const imageModalPreview = $("#imagePreviewContent");
const imageModalTitle = $("#imagePreviewTitle");
const imageModalMeta = $("#imagePreviewMeta");
const pdfPreviewFrame = $("#pdfPreviewFrame");
const mockDocumentPreview = $("#mockDocumentPreview");
const confirmModal = $("#confirmDialog");
const confirmTitle = $("#confirmTitle");
const confirmMessage = $("#confirmText");
const confirmOk = $("#confirmAction");

const requiredScopes = ["互联网信息内容多渠道分发服务"];
const categories = [
  ["cooperation", "合作类型", "确认业务合作方向"],
  ["qualification", "资质认证", "企业主体与法人资料"],
  ["bank", "银行账户", "对公收款账户信息"],
  ["operator", "运营负责人", "日常业务对接信息"],
  ["business", "经营情况", "运营能力与证明材料"]
];
const cooperationOptions = [
  ["直播业务", "主播签约、直播运营与内容管理"],
  ["视频业务", "短视频投稿、账号孵化与内容分发"]
];
const cooperationIcon = `<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="2"/><path d="m10 9 5 3-5 3zM8 2v3m8-3v3"/></svg>`;
const tabLabels = Object.fromEntries(categories.map(item => [item[0], item[1]]));
const countryOptions = [
  ["+86", "中国大陆 +86"], ["+852", "中国香港 +852"], ["+853", "中国澳门 +853"],
  ["+886", "中国台湾 +886"], ["+65", "新加坡 +65"], ["+1", "美国/加拿大 +1"]
];
const provinces = {
  "湖北省": { "武汉市": ["洪山区", "武昌区", "江岸区", "东西湖区"], "宜昌市": ["西陵区", "伍家岗区"] },
  "广东省": { "深圳市": ["南山区", "福田区", "宝安区"], "广州市": ["天河区", "海珠区"] },
  "浙江省": { "杭州市": ["滨江区", "西湖区", "余杭区"] }
};
const branches = {
  "武汉分行东湖支行": "103521011012", "武汉武钢支行": "103521011029",
  "武汉东西湖支行": "103521011037", "武汉金银湖支行": "103521011045",
  "武汉新华路支行": "103521011053", "武汉金融港支行": "103521011061",
  "武汉分行青山支行": "103521011078"
};
const templateFiles = {
  securityPolicy: "assets/templates/经纪公司内部内容安全管理规范（备案）.docx",
  bankAccountChange: "assets/templates/银行账户变更通知函.docx"
};
const pathLabels = {
  "cooperation.types": "合作类型",
  "qualification.businessLicense": "营业执照扫描件",
  "qualification.licenseStampDate": "营业执照盖章时间",
  "qualification.companyName": "企业名称",
  "qualification.registeredAddress": "注册地址",
  "qualification.businessScope": "经营范围",
  "qualification.companyChangeDocuments.registrationNotice": "工商局准予变更登记通知书",
  "qualification.companyChangeDocuments.companyNotice": "公司名称变更通知函",
  "qualification.companyChangeDocuments.bankNotice": "银行账户变更通知函",
  "qualification.performanceLicense": "营业性演出许可证",
  "qualification.performanceLicenseFile": "许可证扫描件",
  "qualification.performanceLicenseName": "许可证名称",
  "qualification.performanceLicenseExpiry": "许可证有效期",
  "qualification.legalIdFront": "身份证人像面",
  "qualification.legalIdBack": "身份证国徽面",
  "qualification.legalIdHandheld": "手持身份证人像面",
  "qualification.legalName": "法人姓名",
  "qualification.legalIdNumber": "法人身份证号",
  "qualification.legalPhone": "法人手机号",
  "qualification.legalEmail": "法人邮箱",
  "qualification.legalRegion": "法人联系地区",
  "qualification.legalAddress": "法人详细地址",
  "qualification.registerRegion": "注册地",
  "qualification.taxpayerType": "纳税人身份",
  "qualification.taxRate": "增值税发票税率",
  "qualification.registeredCapital": "注册资本",
  "bank.accountType": "账户类型",
  "bank.bankAccount": "银行账号",
  "bank.bankName": "开户银行",
  "bank.bankRegion": "开户地区",
  "bank.branchName": "开户支行",
  "bank.bankCode": "银行编号",
  "bank.basicAccountCode": "基本存款账户编号",
  "bank.basicAccountFile": "基本存款账户证明",
  "operator.name": "运营负责人姓名",
  "operator.phone": "运营负责人手机号",
  "operator.wechat": "常用微信",
  "operator.qq": "常用 QQ",
  "operator.region": "负责人所在地区",
  "operator.address": "负责人详细地址",
  "business.securityPolicyFile": "内容安全管理规范",
  "business.companyIntro": "供应商介绍",
  "business.operationAdvantage": "运营优势",
  "business.liveRoomDecoration": "直播间装修图片",
  "business.monthlyRevenue": "月流水",
  "business.evidence.revenue": "流水凭证",
  "business.evidence.contract": "外站运营情况",
  "business.evidence.other": "优质主播介绍"
};

const nowDate = new Date().toISOString().slice(0, 10);
const previewSvg = (label, color = "#e9f0ff") => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="480"><rect width="100%" height="100%" fill="${color}"/><rect x="34" y="34" width="652" height="412" rx="16" fill="#fff" stroke="#b8c7e5" stroke-width="3"/><text x="360" y="218" text-anchor="middle" font-family="Microsoft YaHei" font-size="34" fill="#244c91">${label}</text><text x="360" y="274" text-anchor="middle" font-family="Microsoft YaHei" font-size="20" fill="#71809a">审核通过资料示例</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};
const imageFile = (name, label, size = "1.2 MB") => ({ name, size, type: "image/jpeg", src: previewSvg(label) });
const docFile = (name, size) => ({
  name,
  size,
  type: name.toLowerCase().endsWith(".pdf")
    ? "application/pdf"
    : name.toLowerCase().endsWith(".xlsx")
      ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      : "application/octet-stream"
});

const approvedSeed = {
  cooperation: { types: cooperationOptions.map(([type]) => type) },
  qualification: {
    creditCode: "91420100MA49Q6BM7U",
    businessLicense: imageFile("营业执照扫描件.jpg", "营业执照"),
    licenseStampDate: "2024-03-18",
    companyName: "武汉星海互娱文化传媒有限公司",
    registeredAddress: "武汉市东湖新技术开发区光谷大道 77 号金融港 A3 栋 8 层",
    businessScope: "互联网信息内容多渠道分发服务；文化娱乐经纪人服务；组织文化艺术交流活动；广告设计与发布",
    companyChangeDocuments: {
      registrationNotice: null,
      companyNotice: null,
      bankNotice: null
    },
    performanceLicense: "yes",
    performanceLicenseFile: imageFile("营业性演出许可证.jpg", "营业性演出许可证"),
    performanceLicenseName: "武汉星海互娱文化传媒有限公司",
    performanceLicenseExpiry: "2028-06-30",
    legalIdFront: imageFile("法人身份证人像面.jpg", "身份证人像面", "0.7 MB"),
    legalIdBack: imageFile("法人身份证国徽面.jpg", "身份证国徽面", "0.6 MB"),
    legalIdHandheld: imageFile("法人手持身份证.jpg", "手持身份证人像面", "0.8 MB"),
    legalName: "陈嘉宁",
    legalIdNumber: "420106199107162814",
    legalCountryCode: "+86",
    legalPhone: "13871062741",
    legalEmail: "legal@xinghai-mcn.cn",
    legalRegion: { province: "湖北省", city: "武汉市", district: "洪山区" },
    legalAddress: "关山大道 332 号保利国际中心 18 层",
    registerRegion: { province: "湖北省", city: "武汉市" },
    taxpayerType: "general",
    taxRate: "6%",
    registeredCapital: "500"
  },
  bank: {
    accountType: "basic",
    bankAccount: "42001888150052500123",
    bankName: "招商银行",
    bankRegion: { province: "湖北省", city: "武汉市" },
    branchName: "武汉金融港支行",
    bankCode: "103521011061",
    basicAccountCode: "J5210039417802",
    basicAccountFile: imageFile("基本存款账户证明.jpg", "基本存款账户证明")
  },
  operator: {
    name: "周予安",
    countryCode: "+86",
    phone: "18627051983",
    wechat: "zhouyuan_2026",
    qq: "284615739",
    region: { province: "湖北省", city: "武汉市", district: "洪山区" },
    address: "光谷软件园 F2 栋 5 层"
  },
  business: {
    securityPolicyFile: docFile("内容安全管理规范_盖章版.pdf", "3.7 MB"),
    companyIntro: "专注泛娱乐直播与短视频内容运营，建立了从主播招募、培训、内容策划到商业化运营的完整团队体系。",
    operationAdvantage: "具备成熟的内容审核机制和数据运营能力，核心团队拥有多年直播行业经验，可持续输出优质内容。",
    liveRoomDecoration: null,
    monthlyRevenue: "186",
    evidence: {
      revenue: [imageFile("近三月流水凭证_1.jpg", "流水凭证 1"), imageFile("近三月流水凭证_2.jpg", "流水凭证 2")],
      contract: [docFile("平台合作协议.pdf", "5.4 MB")],
      other: [docFile("主播矩阵清单.xlsx", "128 KB")]
    }
  }
};

const clone = value => JSON.parse(JSON.stringify(value));
const initialState = {
  approved: clone(approvedSeed),
  draft: null,
  submitted: null,
  mode: "view",
  tab: "cooperation",
  reviewStatus: null,
  rejectReason: "",
  verifiedCompany: clone(approvedSeed.qualification),
  phoneCodes: { legal: false, operator: false },
  changeDetection: { companyChanged: false, legalChanged: false, requiresReverify: false },
  businessLicenseReuploaded: false,
  pendingVerificationScenario: "valid"
};

let state = restoreState();
let pendingConfirm = null;
let authTimer = null;

function restoreState() {
  try {
    const saved = JSON.parse(localStorage.getItem("supplierArchiveV2") || "null");
    const restored = saved ? {
      ...clone(initialState),
      ...saved,
      phoneCodes: { legal: false, operator: false },
      changeDetection: { ...initialState.changeDetection, ...saved.changeDetection },
      businessLicenseReuploaded: Boolean(saved.businessLicenseReuploaded),
      pendingVerificationScenario: saved.pendingVerificationScenario || "valid"
    } : clone(initialState);
    migrateCooperationTypes(restored);
    migrateChangeFields(restored);
    return restored;
  } catch (error) {
    console.warn("供应商档案本地状态读取失败，已恢复默认数据。", error);
    return clone(initialState);
  }
}

function migrateChangeFields(targetState) {
  [targetState.approved, targetState.draft, targetState.submitted?.data].filter(Boolean).forEach(data => {
    data.qualification.companyChangeDocuments ||= {
      registrationNotice: null,
      companyNotice: null,
      bankNotice: null
    };
    data.qualification.registerRegion = {
      province: data.qualification.registerRegion?.province || "",
      city: data.qualification.registerRegion?.city || ""
    };
    if (!Object.hasOwn(data.business, "liveRoomDecoration")) data.business.liveRoomDecoration = null;
  });
}

function migrateCooperationTypes(targetState) {
  const allowed = new Set(cooperationOptions.map(([type]) => type));
  [targetState.approved, targetState.draft, targetState.submitted?.data].filter(Boolean).forEach(data => {
    if (!Array.isArray(data.cooperation?.types) || data.cooperation.types.some(type => !allowed.has(type))) {
      data.cooperation.types = cooperationOptions.map(([type]) => type);
    }
  });
}

function persistState() {
  const clean = clone(state);
  clean.phoneCodes = { legal: false, operator: false };
  stripBlobUrls(clean);
  localStorage.setItem("supplierArchiveV2", JSON.stringify(clean));
}

function stripBlobUrls(value) {
  if (!value || typeof value !== "object") return;
  if (typeof value.src === "string" && value.src.startsWith("blob:")) delete value.src;
  Object.values(value).forEach(stripBlobUrls);
}

function revokePreview(value) {
  if (Array.isArray(value)) return value.forEach(revokePreview);
  if (value?.src?.startsWith("blob:")) URL.revokeObjectURL(value.src);
}

function esc(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
}

function getAt(object, path) {
  return path.split(".").reduce((current, key) => current?.[key], object);
}

function setAt(object, path, value) {
  const keys = path.split(".");
  const last = keys.pop();
  const target = keys.reduce((current, key) => current[key] ??= {}, object);
  target[last] = value;
}

function currentData() {
  return state.mode === "edit" ? state.draft : state.approved;
}

function normalize(value) {
  if (Array.isArray(value)) return value.map(normalize);
  if (value && typeof value === "object") {
    const entries = Object.entries(value)
      .filter(([key]) => key !== "src" && key !== "url")
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, item]) => [key, normalize(item)]);
    return Object.fromEntries(entries);
  }
  return value ?? "";
}

function sameValue(a, b) {
  return JSON.stringify(normalize(a)) === JSON.stringify(normalize(b));
}

function changedPaths() {
  if (!state.draft) return [];
  return Object.keys(pathLabels).filter(path => !sameValue(getAt(state.approved, path), getAt(state.draft, path)));
}

function formatValue(value) {
  if (value == null || value === "") return "未填写";
  if (Array.isArray(value)) return value.map(item => item?.name || item).join("、") || "未上传";
  if (typeof value === "object") {
    if (value.name) return value.name;
    return [value.province, value.city, value.district].filter(Boolean).join(" / ");
  }
  const values = {
    yes: "已持有", no: "未持有", basic: "基本存款账户", general: "一般存款账户",
    generalTaxpayer: "一般纳税人", smallTaxpayer: "小规模纳税人",
    general: "一般纳税人", small: "小规模纳税人"
  };
  return values[value] || String(value);
}

function showToast(message, type = "success") {
  const region = $("#toastRegion");
  const toast = document.createElement("div");
  toast.className = `toast is-${type === "error" ? "error" : "success"}`;
  toast.innerHTML = `<span class="toast-mark">${type === "error" ? "×" : "✓"}</span><div><strong>${esc(message)}</strong><small>${type === "error" ? "请检查后重试" : "操作已完成"}</small></div>`;
  region.append(toast);
  setTimeout(() => toast.remove(), 2800);
}

function setStatus() {
  const map = {
    view: ["资料已生效", "is-approved"],
    edit: ["修改中", "is-editing"]
  };
  let config = map[state.mode];
  if (state.reviewStatus === "waiting") config = ["等待平台审核", "is-waiting"];
  if (state.reviewStatus === "rejected") config = ["审核不通过", "is-rejected"];
  archiveStatus.textContent = config[0];
  archiveStatus.className = `archive-status ${config[1]}`;
  archiveApp.dataset.mode = state.mode;
  editArchive.hidden = state.mode !== "view" || state.reviewStatus === "waiting";
  cancelEdit.hidden = state.mode !== "edit";
  submitChanges.hidden = state.mode !== "edit";
  changeBanner.hidden = state.mode !== "edit";
}

function renderNav() {
  archiveNav.innerHTML = categories.map(([key, label, detail], index) => `<li class="${state.tab === key ? "is-current" : ""}">
    <button type="button" data-tab="${key}" ${state.reviewStatus ? "disabled" : ""}>
      <span class="step-index">${index + 1}</span>
      <span><b>${label}</b><small>${detail}</small></span>
      ${state.mode === "edit" ? `<span class="step-check is-next" aria-hidden="true"></span>` : ""}
    </button></li>`).join("");
}

function render() {
  setStatus();
  renderNav();
  if (state.reviewStatus) {
    renderReview();
  } else if (state.mode === "edit") {
    renderEdit();
    updateChangeBanner();
  } else {
    renderView();
  }
  bindContentEvents();
  persistState();
}

function sectionHeader(title, description) {
  return `<div class="form-header"><div><span class="eyebrow">${esc(tabLabels[state.tab])}</span><h2>${esc(title)}</h2><p>${esc(description)}</p></div></div>`;
}

function moduleBlock(title, description, body, extraClass = "") {
  return `<section class="form-block ${extraClass}"><div class="block-heading"><div><h3>${esc(title)}</h3><p>${esc(description)}</p></div></div>${body}</section>`;
}

function templateDownloadRow(title, description, href, fileName) {
  return `<div class="template-download-row">
    <span><strong>${esc(title)}</strong><small>${esc(description)}</small></span>
    <a class="secondary-button" href="${esc(href)}" download="${esc(fileName)}">下载模板</a>
  </div>`;
}

function viewField(label, value, options = {}) {
  const className = `view-field ${options.span ? "span-2" : ""}`;
  const lock = options.lock ? `<span class="lock-mark">不可修改</span>` : "";
  return `<div class="${className}"><dt>${esc(label)}</dt><dd class="${options.lock ? "is-locked" : ""}">${lock}${esc(formatValue(value))}</dd></div>`;
}

function viewImage(label, file, span = false) {
  return `<div class="view-field ${span ? "span-2" : ""}"><dt>${esc(label)}</dt><dd class="archive-image">
    <button type="button" data-preview-src="${esc(file?.src || previewSvg(label))}" data-preview-title="${esc(label)}" data-preview-meta="${esc(file?.name || "已审核文件")}">
      <img src="${esc(file?.src || previewSvg(label))}" alt="${esc(label)}缩略图">
    </button>
    <span><strong>${esc(file?.name || "未上传")}</strong><small>${esc(file?.size || "")}</small><small>点击缩略图查看大图</small></span>
  </dd></div>`;
}

function fileExtension(file) {
  return file?.name?.split(".").pop()?.toLowerCase() || "";
}

function fileCapability(file) {
  const extension = fileExtension(file);
  if (file?.type?.startsWith("image/") || ["jpg", "jpeg", "png"].includes(extension)) return "image";
  if (file?.type === "application/pdf" || extension === "pdf") return "pdf";
  return "download";
}

function fileActionButton(file, label, content, className = "") {
  const capability = fileCapability(file);
  const source = capability === "image" ? (file?.src || previewSvg(label)) : (file?.src || "");
  const actionLabel = capability === "download" ? `下载 ${file?.name || label}` : `查看 ${file?.name || label}`;
  return `<button type="button" class="${className}" data-file-action="${capability}" data-file-src="${esc(source)}" data-file-name="${esc(file?.name || label)}" data-file-type="${esc(file?.type || "")}" data-file-title="${esc(label)}" aria-label="${esc(actionLabel)}">${content}</button>`;
}

function truncateFileName(name, maxLength = 10) {
  const characters = [...String(name || "")];
  return characters.length > maxLength ? `${characters.slice(0, maxLength).join("")}…` : characters.join("");
}

function isFileValue(value) {
  const items = Array.isArray(value) ? value : [value];
  return items.some(item => item && typeof item === "object" && typeof item.name === "string");
}

function renderDiffFile(file, label) {
  const extension = fileExtension(file).toUpperCase() || "FILE";
  const isImage = fileCapability(file) === "image";
  const source = isImage ? (file.src || previewSvg(label)) : (file.src || "");
  const action = isImage ? "image" : "download";
  const actionText = isImage ? "查看大图" : "点击下载";
  const content = isImage
    ? `<img src="${esc(source)}" alt="${esc(file.name)}缩略图"><span title="${esc(file.name)}">${esc(truncateFileName(file.name, 14))}</span>`
    : `<span class="diff-file-kind">${esc(extension)}</span><span><strong title="${esc(file.name)}">${esc(truncateFileName(file.name, 18))}</strong><small>${actionText}</small></span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v9m0 0 3-3m-3 3L7 9M4 14v2h12v-2"/></svg>`;
  return `<button type="button" class="${isImage ? "diff-image-file" : "diff-download-file"}" data-file-action="${action}" data-file-src="${esc(source)}" data-file-name="${esc(file.name)}" data-file-type="${esc(file.type || "")}" data-file-title="${esc(label)}" aria-label="${actionText} ${esc(file.name)}">${content}</button>`;
}

function renderDiffCell(value, className, label, treatAsFile) {
  if (!treatAsFile) return `<span class="${className}">${esc(formatValue(value))}</span>`;
  const files = (Array.isArray(value) ? value : value ? [value] : []).filter(item => item?.name);
  if (!files.length) return `<span class="${className} diff-file-empty">未上传</span>`;
  return `<div class="${className} diff-file-list">${files.map(file => renderDiffFile(file, label)).join("")}</div>`;
}

function viewDocument(label, file, span = false) {
  const capability = fileCapability(file);
  const actionText = capability === "download" ? "下载文件" : "当前页查看";
  const content = `<span class="document-type">${esc(fileExtension(file).toUpperCase() || "FILE")}</span><span><strong>${esc(file?.name || "未上传")}</strong><small>${esc(file?.size || "")}</small></span><span class="document-action">${actionText}</span>`;
  return `<div class="view-field ${span ? "span-2" : ""}"><dt>${esc(label)}</dt><dd class="document-view">${fileActionButton(file, label, content, "document-open-button")}</dd></div>`;
}

function viewFiles(label, files) {
  return `<div class="evidence-view-row"><span><strong>${esc(label)}</strong><small>${files.length} 个文件</small></span><div class="file-chips">${files.map(file => {
    const capability = fileCapability(file);
    const actionText = capability === "download" ? "下载" : "查看";
    const content = `<span class="file-kind">${esc(fileExtension(file).toUpperCase() || "FILE")}</span><span>${esc(file.name)}</span><small>${actionText}</small>`;
    return fileActionButton(file, label, content, "file-chip file-chip-action");
  }).join("") || "未上传"}</div></div>`;
}

function renderView() {
  const data = state.approved;
  const renderers = {
    cooperation: () => sectionHeader("合作类型", "查看当前审核生效的业务合作方向") +
      moduleBlock("供应商合作方向", "入驻时选择的业务类型，可在修改模式中申请调整。", `<div class="choice-grid">${cooperationOptions.map(([type, description]) => `<div class="choice-card ${data.cooperation.types.includes(type) ? "is-selected" : ""} is-readonly"><span class="choice-icon" aria-hidden="true">${cooperationIcon}</span><span><strong>${esc(type)}</strong><small>${esc(description)}</small></span></div>`).join("")}</div>`),
    qualification: () => sectionHeader("资质认证", "查看当前生效的企业资质、许可证及法人信息") +
      moduleBlock("营业执照信息", "统一社会信用代码审核通过后永久锁定", `<dl class="view-grid">${viewImage("营业执照扫描件", data.qualification.businessLicense)}${viewField("统一社会信用代码", data.qualification.creditCode, { lock: true })}${viewField("企业名称", data.qualification.companyName)}${viewField("营业执照盖章时间", data.qualification.licenseStampDate)}${viewField("注册地", data.qualification.registerRegion)}${viewField("注册资本", `${data.qualification.registeredCapital} 万元`)}${viewField("注册地址", data.qualification.registeredAddress, { span: true })}${viewField("经营范围", data.qualification.businessScope, { span: true })}</dl>`) +
      (Object.values(data.qualification.companyChangeDocuments || {}).some(Boolean)
        ? moduleBlock("企业名称变更证明", "最近一次企业名称变更审核通过的盖章文件", `<dl class="view-grid">${viewDocument("工商局准予变更登记通知书", data.qualification.companyChangeDocuments.registrationNotice)}${viewDocument("公司名称变更通知函", data.qualification.companyChangeDocuments.companyNotice)}${viewDocument("银行账户变更通知函", data.qualification.companyChangeDocuments.bankNotice)}</dl>`)
        : "") +
      moduleBlock("营业性演出许可证", "许可证名称须与企业名称完全一致", `<dl class="view-grid">${viewField("持有情况", data.qualification.performanceLicense)}${viewImage("许可证扫描件", data.qualification.performanceLicenseFile)}${viewField("许可证名称", data.qualification.performanceLicenseName)}${viewField("许可证有效期", data.qualification.performanceLicenseExpiry)}</dl>`) +
      moduleBlock("法定代表人信息", "已通过身份信息一致性审核", `<dl class="view-grid">${viewImage("身份证人像面", data.qualification.legalIdFront)}${viewImage("身份证国徽面", data.qualification.legalIdBack)}${viewImage("手持身份证人像面", data.qualification.legalIdHandheld)}${viewField("法人姓名", data.qualification.legalName)}${viewField("身份证号", data.qualification.legalIdNumber)}${viewField("法人手机号", `${data.qualification.legalCountryCode} ${data.qualification.legalPhone}`)}${viewField("法人邮箱", data.qualification.legalEmail)}${viewField("联系地区", data.qualification.legalRegion)}${viewField("详细地址", data.qualification.legalAddress, { span: true })}</dl>`, "legal-layout") +
      moduleBlock("纳税信息", "企业开票基础资料", `<dl class="view-grid">${viewField("纳税人身份", data.qualification.taxpayerType)}${viewField("增值税发票税率", data.qualification.taxRate)}</dl>`),
    bank: () => sectionHeader("银行账户", "查看平台结算使用的对公账户") +
      moduleBlock("对公账户信息", "账户持有人须与营业执照企业主体一致", `<dl class="view-grid">${viewField("账户类型", data.bank.accountType)}${viewField("银行账号", data.bank.bankAccount)}${viewField("开户银行", data.bank.bankName)}${viewField("开户地区", data.bank.bankRegion)}${viewField("开户支行", data.bank.branchName)}${viewField("银行编号", data.bank.bankCode)}</dl>`) +
      moduleBlock("基本存款账户", "开户证明已加盖公司公章", `<dl class="view-grid">${viewField("基本存款账户编号", data.bank.basicAccountCode)}${viewImage("基本存款账户证明", data.bank.basicAccountFile)}</dl>`),
    operator: () => sectionHeader("运营负责人", "查看平台日常业务对接人信息") +
      moduleBlock("负责人信息", "手机号、微信和 QQ 均为必填", `<dl class="view-grid">${viewField("负责人姓名", data.operator.name)}${viewField("负责人手机号", `${data.operator.countryCode} ${data.operator.phone}`)}${viewField("常用微信", data.operator.wechat)}${viewField("常用 QQ", data.operator.qq)}${viewField("所在地区", data.operator.region)}${viewField("详细地址", data.operator.address, { span: true })}</dl>`, "operator-layout"),
    business: () => sectionHeader("经营情况", "查看供应商经营能力与审核证明材料") +
      moduleBlock("内容安全管理规范", "平台留存的盖章 PDF 文件", `${templateDownloadRow("经纪公司内部内容安全管理规范（备案）", "下载 DOCX 模板，填写并加盖公司公章后上传 PDF 扫描件", templateFiles.securityPolicy, "经纪公司内部内容安全管理规范（备案）.docx")}<dl class="view-grid">${viewDocument("规范文件", data.business.securityPolicyFile, true)}</dl>`) +
      moduleBlock("供应商经营介绍", "用于平台评估服务与运营能力", `<dl class="view-grid">${viewField("供应商介绍", data.business.companyIntro, { span: true })}${viewField("运营优势", data.business.operationAdvantage, { span: true })}${data.business.liveRoomDecoration ? viewImage("直播间装修图片", data.business.liveRoomDecoration, true) : viewField("直播间装修图片", "未上传", { span: true })}</dl>`) +
      moduleBlock("补充证明材料", "月流水及以下三类材料均为选填，评定为优质供应商可获得更多资源扶持", `<dl class="view-grid evidence-revenue">${viewField("外站主营平台月流水", data.business.monthlyRevenue ? `${data.business.monthlyRevenue} 万元` : "未填写", { span: true })}</dl><div class="evidence-view">${viewFiles("流水凭证", data.business.evidence.revenue)}${viewFiles("外站运营情况", data.business.evidence.contract)}${viewFiles("优质主播介绍", data.business.evidence.other)}</div>`)
  };
  archiveContent.innerHTML = renderers[state.tab]();
}

function inputField(path, label, options = {}) {
  const value = getAt(state.draft, path) ?? "";
  const tag = options.textarea ? "textarea" : "input";
  const type = options.type || "text";
  const attrs = [
    `data-path="${path}"`,
    `name="${path.replaceAll(".", "_")}"`,
    options.textarea ? "" : `type="${type}"`,
    options.placeholder ? `placeholder="${esc(options.placeholder)}"` : "",
    options.readonly ? "readonly" : "",
    options.min ? `min="${options.min}"` : "",
    options.max ? `max="${options.max}"` : "",
    options.step ? `step="${options.step}"` : "",
    options.maxlength ? `maxlength="${options.maxlength}"` : ""
  ].join(" ");
  const control = tag === "textarea" ? `<textarea ${attrs}>${esc(value)}</textarea>` : `<input ${attrs} value="${esc(value)}">`;
  const renderedControl = options.suffix ? `<div class="suffix-input">${control}<span>${esc(options.suffix)}</span></div>` : control;
  return `<div class="field ${options.span ? "field-wide" : ""}"><label>${options.required === false ? "" : "<em>*</em>"}${esc(label)}</label>${renderedControl}<p class="field-error" data-error-for="${path}"></p>${options.hint ? `<p class="field-hint">${esc(options.hint)}</p>` : ""}</div>`;
}

function selectField(path, label, choices, options = {}) {
  const value = getAt(state.draft, path) ?? "";
  return `<div class="field ${options.span ? "field-wide" : ""}"><label><em>*</em>${esc(label)}</label><select data-path="${path}">${choices.map(([key, text]) => `<option value="${esc(key)}" ${value === key ? "selected" : ""}>${esc(text)}</option>`).join("")}</select><p class="field-error" data-error-for="${path}"></p></div>`;
}

function radioField(path, label, choices, options = {}) {
  const value = getAt(state.draft, path);
  return `<div class="field ${options.span ? "field-wide" : ""}"><label><em>*</em>${esc(label)}</label><div class="radio-group">${choices.map(([key, text]) => `<label><input type="radio" name="${path.replaceAll(".", "_")}" data-path="${path}" value="${esc(key)}" ${value === key ? "checked" : ""}><span>${esc(text)}</span></label>`).join("")}</div><p class="field-error" data-error-for="${path}"></p></div>`;
}

function regionField(path, label, district = true, span = true) {
  const value = getAt(state.draft, path) || {};
  const cities = Object.keys(provinces[value.province] || {});
  const districts = provinces[value.province]?.[value.city] || [];
  return `<div class="field ${span ? "field-wide" : ""}"><label><em>*</em>${esc(label)}</label><div class="region-selects ${district ? "" : "two"}">
    <select data-region-path="${path}" data-region-key="province"><option value="">请选择省份</option>${Object.keys(provinces).map(item => `<option ${value.province === item ? "selected" : ""}>${item}</option>`).join("")}</select>
    <select data-region-path="${path}" data-region-key="city"><option value="">请选择城市</option>${cities.map(item => `<option ${value.city === item ? "selected" : ""}>${item}</option>`).join("")}</select>
    ${district ? `<select data-region-path="${path}" data-region-key="district"><option value="">请选择区县</option>${districts.map(item => `<option ${value.district === item ? "selected" : ""}>${item}</option>`).join("")}</select>` : ""}
  </div><p class="field-error" data-error-for="${path}"></p></div>`;
}

function phoneField(prefix, label) {
  const isLegal = prefix === "qualification.legal";
  const codePath = isLegal ? "qualification.legalCountryCode" : "operator.countryCode";
  const phonePath = isLegal ? "qualification.legalPhone" : "operator.phone";
  const verificationKey = isLegal ? "legal" : "operator";
  const originalCode = getAt(state.approved, codePath);
  const originalPhone = getAt(state.approved, phonePath);
  const changed = originalCode !== getAt(state.draft, codePath)
    || originalPhone !== getAt(state.draft, phonePath)
    || (isLegal && state.changeDetection.legalChanged);
  return `<div class="field"><label><em>*</em>${esc(label)}</label><div class="phone-input"><select data-path="${codePath}">${countryOptions.map(([key, text]) => `<option value="${key}" ${getAt(state.draft, codePath) === key ? "selected" : ""}>${text}</option>`).join("")}</select><input type="tel" data-path="${phonePath}" value="${esc(getAt(state.draft, phonePath))}" placeholder="请输入手机号"></div><p class="field-error" data-error-for="${phonePath}"></p></div>
    <div class="field phone-verification ${state.phoneCodes[verificationKey] ? "is-verified" : ""}" data-phone-verification="${verificationKey}" ${changed ? "" : "hidden"}><label><em>*</em>短信验证码</label><div class="code-input"><input type="text" data-phone-code="${verificationKey}" maxlength="6" placeholder="请输入验证码"><button type="button" data-send-phone-code="${verificationKey}">获取验证码</button></div><p class="field-error" data-error-for="${verificationKey}Code"></p><p class="field-hint">${state.phoneCodes[verificationKey] ? "手机号已完成验证" : "手机号变更后必须完成验证，原型验证码为 123456"}</p></div>`;
}

function uploadField(path, label, accept, maxMb, hint, options = {}) {
  const file = getAt(state.draft, path);
  const multiple = Boolean(options.multiple);
  const required = options.required !== false;
  const files = multiple ? (file || []) : file ? [file] : [];
  const previews = multiple ? `<div class="file-chips">${files.map((item, index) => {
    const capability = fileCapability(item);
    const content = `<span class="file-kind">${esc(fileExtension(item).toUpperCase() || "FILE")}</span><span class="file-name" title="${esc(item.name)}">${esc(truncateFileName(item.name))}</span><small>${capability === "download" ? "下载" : "查看"}</small>`;
    return `<span class="file-chip edit-file-chip">${fileActionButton(item, label, content, "file-chip-action")}<button type="button" class="file-chip-delete" data-delete-file="${path}" data-file-index="${index}" aria-label="删除 ${esc(item.name)}">×</button></span>`;
  }).join("")}</div>` : files.map(item => {
    const image = item.type?.startsWith("image/") || /\.(jpe?g|png)$/i.test(item.name);
    const preview = image
      ? fileActionButton(item, label, `<img src="${esc(item.src || previewSvg(label))}" alt="${esc(label)}缩略图">`, "edit-file-thumb")
      : fileActionButton(item, label, `<span class="upload-icon">${esc(fileExtension(item).toUpperCase() || "FILE")}</span>`, "edit-file-thumb");
    return `<div class="edit-file-preview">${preview}<span><strong>${esc(item.name)}</strong><small>${esc(item.size || "")}</small></span><div class="file-actions"><button type="button" data-reupload="${path}">重新上传</button><button type="button" class="is-danger" data-delete-file="${path}">删除</button></div></div>`;
  }).join("");
  const uploadZone = files.length && !multiple ? "" : `<label class="upload-zone" for="file-${path.replaceAll(".", "-")}"><span class="upload-icon">↑</span><strong>点击上传</strong><small>${esc(hint)}</small></label>`;
  return `<div class="field ${options.span ? "field-wide" : ""} edit-file"><label>${required ? "<em>*</em>" : ""}${esc(label)}</label>${previews}${uploadZone}<input id="file-${path.replaceAll(".", "-")}" class="sr-only" type="file" data-file-path="${path}" accept="${accept}" data-max-mb="${maxMb}" ${multiple ? "multiple" : ""}><p class="field-error" data-error-for="${path}"></p></div>`;
}

function changeImpactNotice() {
  const { companyChanged, legalChanged, requiresReverify } = state.changeDetection;
  if (!companyChanged && !legalChanged) return "";
  let title = "法定代表人发生变更";
  let summary = "企业名称未变化，但法定代表人已变更。请公会管理员补充新法人的其余资料。";
  let items = ["法人姓名已由企业验真回填；三张身份证照片、身份证号、手机号、邮箱、联系地区和详细地址已置空。"];
  const licenseItem = state.businessLicenseReuploaded && !requiresReverify
    ? "新营业执照已上传并完成重新验真。"
    : "营业执照已置空，请上传新营业执照并重新验真。";
  if (companyChanged && legalChanged) {
    title = "企业名称与法定代表人同时变更";
    summary = "请公会管理员同时更新企业名称变更材料、营业执照、基本账户资料及新法人的其余资料。";
    items = [
      licenseItem,
      "请提交三份加盖要求公章的企业名称变更 PDF 文件。",
      "基本存款账户编号及证明已置空，请重新填写和上传。",
      "法人姓名已由企业验真回填；其余法定代表人信息已置空，请按新法人信息重新填写。"
    ];
  } else if (companyChanged) {
    title = "企业名称变更，法定代表人未变更";
    summary = "请公会管理员更新企业名称相关资料；原法定代表人资料继续保留。";
    items = [
      licenseItem,
      "请提交三份加盖要求公章的企业名称变更 PDF 文件。",
      "基本存款账户编号及证明已置空，请重新填写和上传。"
    ];
  }
  if (requiresReverify) items.unshift("当前验真尚未完成，补充新营业执照后请再次点击重新验真。");
  return `<div class="change-impact-notice" role="status">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.8 20h18.4L12 3Z"/><path d="M12 9v5m0 3h.01"/></svg>
    <div><strong>${esc(title)}</strong><p>${esc(summary)}</p><ul>${items.map(item => `<li>${esc(item)}</li>`).join("")}</ul></div>
  </div>`;
}

function companyChangeDocumentsEdit() {
  if (!state.changeDetection.companyChanged) return "";
  return moduleBlock("企业名称变更证明", "以下三份文件均须为 PDF，单文件不超过 20MB", `
    ${templateDownloadRow("银行账户变更通知函", "下载 DOCX 模板，填写并加盖新公司公章后上传 PDF", templateFiles.bankAccountChange, "银行账户变更通知函.docx")}
    <div class="field-grid">
      ${uploadField("qualification.companyChangeDocuments.registrationNotice", "工商局准予变更登记通知书", ".pdf", 20, "扫描后加盖新公司公章；仅支持 PDF，文件不超过 20MB")}
      ${uploadField("qualification.companyChangeDocuments.companyNotice", "公司名称变更通知函", ".pdf", 20, "由公司自行出具，加盖新旧公司公章；仅支持 PDF，文件不超过 20MB")}
      ${uploadField("qualification.companyChangeDocuments.bankNotice", "银行账户变更通知函", ".pdf", 20, "下载平台模板，加盖新公司公章；仅支持 PDF，文件不超过 20MB", { span: true })}
    </div>`);
}

function cooperationEdit() {
  return sectionHeader("合作类型", "修改供应商与平台的业务合作方向") +
    moduleBlock("供应商合作方向", "入驻时选择的业务类型，可在修改模式中申请调整。", `<div class="choice-grid">${cooperationOptions.map(([type, description]) => `<label class="choice-card ${state.draft.cooperation.types.includes(type) ? "is-selected" : ""}"><input type="checkbox" data-cooperation-type value="${esc(type)}" ${state.draft.cooperation.types.includes(type) ? "checked" : ""}><span class="choice-icon" aria-hidden="true">${cooperationIcon}</span><span><strong>${esc(type)}</strong><small>${esc(description)}</small></span></label>`).join("")}</div><p class="field-error" data-error-for="cooperation.types"></p>`);
}

function qualificationEdit() {
  const q = state.draft.qualification;
  const scopeValid = requiredScopes.every(scope => q.businessScope.includes(scope));
  const verifyState = state.verifiedCompany ? (scopeValid ? "is-success" : "is-error") : "";
  const verifyText = !state.verifiedCompany
    ? state.changeDetection.requiresReverify
      ? "已检测到工商变更，请上传新的营业执照后再次验真"
      : "上传新的营业执照后重新验真"
    : scopeValid
      ? `企业验真通过，经营范围包含“${requiredScopes[0]}”`
      : `企业验真通过，但经营范围缺少“${requiredScopes[0]}”，不可提交`;
  return sectionHeader("资质认证", "修改企业资质时，主体字段必须通过营业执照重新验真") +
    moduleBlock("营业执照信息", "统一社会信用代码不可修改；企业名称、法人或经营范围变更时请重新验真", `
      <div class="field-grid qualification-license-grid">
      ${uploadField("qualification.businessLicense", "营业执照扫描件", ".jpg,.jpeg,.png", 10, "支持 JPG、PNG 或 JPEG，文件不超过 10MB")}
      <div class="field-grid-spacer" aria-hidden="true"></div>
      <div class="field field-wide company-verification">
        <label><em>*</em>统一社会信用代码</label>
        <div class="credit-verification-control">
          <span class="credit-lock-tag">不可修改</span>
          <strong>${esc(q.creditCode)}</strong>
          <button type="button" class="verify-button" data-reverify>
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2v3m0 10v3M2 10h3m10 0h3M4.3 4.3l2.1 2.1m7.2 7.2 2.1 2.1m0-11.4-2.1 2.1m-7.2 7.2-2.1 2.1"/></svg>
            <span>重新验真</span>
          </button>
        </div>
        <div class="verification-result-line ${verifyState}" role="status" aria-live="polite">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="${scopeValid && state.verifiedCompany ? "m5 10 3 3 7-7" : state.verifiedCompany ? "m6 6 8 8m0-8-8 8" : "M10 6v5m0 3h.01"}"/></svg>
          <span>${esc(verifyText)}</span>
        </div>
        <div class="prototype-tools">
          <span><strong>原型模拟</strong><small>正式环境不显示此区域</small></span>
          <button type="button" class="secondary-button" data-verify-scenario="valid">模拟验真通过</button>
          <button type="button" class="secondary-button" data-verify-scenario="invalid">模拟范围不符</button>
          <button type="button" class="secondary-button" data-verify-scenario="companyAndLegal">名称＋法人变更</button>
          <button type="button" class="secondary-button" data-verify-scenario="companyOnly">仅名称变更</button>
          <button type="button" class="secondary-button" data-verify-scenario="legalOnly">仅法人变更</button>
        </div>
      </div>
      ${changeImpactNotice()}
      ${inputField("qualification.companyName", "企业名称", { readonly: true, hint: "由企业验真结果回填" })}
      ${inputField("qualification.licenseStampDate", "营业执照盖章时间", { type: "date", max: nowDate })}
      ${regionField("qualification.registerRegion", "注册地", false, false)}
      ${inputField("qualification.registeredCapital", "注册资本", { type: "number", suffix: "万元", min: "0.01", step: "0.01", placeholder: "请输入注册资本" })}
      ${inputField("qualification.registeredAddress", "注册地址", { readonly: true, span: true })}
      ${inputField("qualification.businessScope", "经营范围", { textarea: true, readonly: true, span: true })}</div>`) +
    companyChangeDocumentsEdit() +
    moduleBlock("营业性演出许可证", "许可证名称须与企业名称完全一致", `<div class="field-grid">
      ${radioField("qualification.performanceLicense", "持有情况", [["yes", "已持有"], ["no", "未持有"]])}
      ${q.performanceLicense === "yes" ? `${uploadField("qualification.performanceLicenseFile", "许可证扫描件", ".jpg,.jpeg,.png", 10, "支持 JPG、PNG 或 JPEG，文件不超过 10MB")}${inputField("qualification.performanceLicenseName", "许可证名称", { placeholder: "请填写许可证上的企业名称", hint: "请填写许可证上的企业名称，并与营业执照名称保持一致" })}${inputField("qualification.performanceLicenseExpiry", "许可证有效期", { type: "date", min: nowDate })}` : ""}</div>`) +
    moduleBlock("法定代表人信息", "身份证照片清晰完整、无遮挡，单张不超过 1MB", `<div class="field-grid">
      ${uploadField("qualification.legalIdFront", "身份证人像面", ".jpg,.jpeg,.png", 1, "清晰完整，无遮挡；支持 JPG、PNG 或 JPEG，文件不超过 1MB")}
      ${uploadField("qualification.legalIdBack", "身份证国徽面", ".jpg,.jpeg,.png", 1, "清晰完整，无遮挡；支持 JPG、PNG 或 JPEG，文件不超过 1MB")}
      ${uploadField("qualification.legalIdHandheld", "手持身份证人像面", ".jpg,.jpeg,.png", 1, "清晰完整，无遮挡；支持 JPG、PNG 或 JPEG，文件不超过 1MB")}
      <div class="field-grid-spacer" aria-hidden="true"></div>
      ${inputField("qualification.legalName", "法人姓名", { readonly: true, hint: "由企业验真结果回填，不可人工修改" })}
      ${inputField("qualification.legalIdNumber", "身份证号", { maxlength: 18 })}
      ${phoneField("qualification.legal", "法人手机号")}
      ${inputField("qualification.legalEmail", "法人邮箱", { type: "email" })}
      ${regionField("qualification.legalRegion", "联系地区")}
      ${inputField("qualification.legalAddress", "详细地址", { span: true, placeholder: "请输入街道、门牌号等详细地址" })}
    </div>`, "legal-layout") +
    moduleBlock("纳税信息", "纳税信息用于平台结算及开票", `<div class="field-grid">
      ${radioField("qualification.taxpayerType", "纳税人身份", [["general", "一般纳税人"], ["small", "小规模纳税人"]])}
      ${radioField("qualification.taxRate", "增值税发票税率", q.taxpayerType === "general" ? [["6%", "6%"]] : [["3%", "3%"], ["1%", "1%"]])}
    </div>`);
}

function bankEdit() {
  const b = state.draft.bank;
  return sectionHeader("银行账户", "修改供应商对公结算账户") +
    moduleBlock("对公账户信息", "支行选择后自动回填银行编号", `<div class="field-grid">
      ${radioField("bank.accountType", "账户类型", [["basic", "基本存款账户"], ["general", "一般存款账户"]], { span: true })}
      ${inputField("bank.bankAccount", "银行账号", { maxlength: 32 })}
      ${selectField("bank.bankName", "开户银行", [["", "请选择开户银行"], ["招商银行", "招商银行"], ["中国工商银行", "中国工商银行"], ["中国建设银行", "中国建设银行"]])}
      ${regionField("bank.bankRegion", "开户地区", false)}
      ${selectField("bank.branchName", "开户支行", [["", "请选择开户支行"], ...Object.keys(branches).map(item => [item, item])])}
      ${inputField("bank.bankCode", "银行编号", { readonly: true, hint: "选择支行后自动显示" })}
    </div>`) +
    (b.accountType === "basic" ? moduleBlock("基本存款账户", "开户证明需加盖公司公章", `<div class="field-grid">${inputField("bank.basicAccountCode", "基本存款账户编号")}${uploadField("bank.basicAccountFile", "基本存款账户证明上传", ".jpg,.jpeg,.png", 10, "开户证明需加盖公司公章；支持 JPG、PNG 或 JPEG，文件不超过 10MB")}</div>`) : "");
}

function operatorEdit() {
  return sectionHeader("运营负责人", "修改日常业务对接人信息；手机号变更后必须验证") +
    moduleBlock("负责人信息", "手机号、微信和 QQ 均为必填项", `<div class="field-grid">
      ${inputField("operator.name", "负责人姓名")}
      <div class="field-grid-spacer" aria-hidden="true"></div>
      ${phoneField("operator", "负责人手机号")}
      ${inputField("operator.wechat", "常用微信")}
      ${inputField("operator.qq", "常用 QQ", { maxlength: 12 })}
      ${regionField("operator.region", "所在地区")}
      ${inputField("operator.address", "详细地址", { span: true })}
    </div>`, "operator-layout");
}

function businessEdit() {
  return sectionHeader("经营情况", "修改供应商经营能力与证明资料") +
    moduleBlock("内容安全管理规范", "请使用平台模板并加盖公司公章", `${templateDownloadRow("经纪公司内部内容安全管理规范（备案）", "下载 DOCX 模板，填写并加盖公司公章后上传 PDF 扫描件", templateFiles.securityPolicy, "经纪公司内部内容安全管理规范（备案）.docx")}<div class="field-grid">${uploadField("business.securityPolicyFile", "管理规范扫描件", ".pdf", 20, "仅支持 PDF 格式，文件不超过 20MB", { span: true })}</div>`) +
    moduleBlock("供应商经营介绍", "请如实描述当前经营与运营能力", `<div class="field-grid">
      ${inputField("business.companyIntro", "供应商介绍", { textarea: true, span: true, maxlength: 500 })}
      ${inputField("business.operationAdvantage", "运营优势", { textarea: true, span: true, maxlength: 500 })}
      ${uploadField("business.liveRoomDecoration", "直播间装修图片", ".jpg,.jpeg,.png", 1, "非必填；支持 JPG、JPEG、PNG，单文件不超过 1MB", { span: true, required: false })}
    </div>`) +
    moduleBlock("补充证明材料", "以下内容为选填，支持上传多个文件；评定为优质供应商可获得更多资源扶持", `<div class="field-grid">
      ${inputField("business.monthlyRevenue", "外站主营平台月流水", { type: "number", suffix: "万元", required: false, span: true })}
      ${uploadField("business.evidence.revenue", "流水凭证", ".doc,.docx,.xlsx,.xls,.pdf,.jpg,.jpeg,.png", 20, "支持 doc、docx、xlsx、xls、pdf、jpg、jpeg、png 格式，单个文件大小不超过 20M", { multiple: true, span: true, required: false })}
      ${uploadField("business.evidence.contract", "外站运营情况", ".doc,.docx,.xlsx,.xls,.pdf,.jpg,.jpeg,.png", 20, "支持多文件上传，单个文件大小不超过 20M", { multiple: true, span: true, required: false })}
      ${uploadField("business.evidence.other", "优质主播介绍", ".doc,.docx,.xlsx,.xls,.pdf,.jpg,.jpeg,.png", 20, "支持多文件上传，单个文件大小不超过 20M", { multiple: true, span: true, required: false })}
    </div>`);
}

function renderEdit() {
  const renderers = {
    cooperation: cooperationEdit,
    qualification: qualificationEdit,
    bank: bankEdit,
    operator: operatorEdit,
    business: businessEdit
  };
  archiveContent.innerHTML = renderers[state.tab]();
}

function renderReview() {
  const diff = (state.submitted?.changes || []).map(item => {
    const label = pathLabels[item.path] || item.path;
    const fileChange = isFileValue(item.oldValue) || isFileValue(item.newValue);
    return `<tr><td>${esc(label)}</td><td>${renderDiffCell(item.oldValue, "diff-old", label, fileChange)}</td><td>${renderDiffCell(item.newValue, "diff-new", label, fileChange)}</td></tr>`;
  }).join("");
  const statuses = {
    waiting: ["等待平台审核", "资料已提交，预计 2 至 3 个工作日完成审核。审核期间当前生效资料不受影响。"],
    rejected: ["审核不通过", "平台未通过本次档案修改。继续修改时将回填本次提交内容；放弃修改则恢复当前生效资料。"],
    approved: ["审核通过", "本次修改已审核通过，变更内容已更新为供应商当前生效档案。"]
  };
  const [title, description] = statuses[state.reviewStatus];
  archiveContent.innerHTML = `<div class="review-container">
    <div class="review-summary">
      <div class="review-demo-bar"><strong>原型审核状态演示</strong><div class="review-status-control">${["waiting", "rejected", "approved"].map(key => `<button type="button" data-review-status="${key}" class="${state.reviewStatus === key ? "is-active" : ""}">${statuses[key][0]}</button>`).join("")}</div></div>
      <div class="result-card ${state.reviewStatus === "rejected" ? "is-error" : state.reviewStatus === "approved" ? "is-success" : ""}">
        <div class="result-head"><span class="result-icon">${state.reviewStatus === "rejected" ? "×" : state.reviewStatus === "approved" ? "✓" : "⌛"}</span><div><h2>${title}</h2><p>${description}</p></div><span class="result-time">${esc(state.submitted?.submittedAt || "")}</span></div>
      </div>
      ${state.reviewStatus === "rejected" ? `<div class="review-reason"><strong>不通过原因</strong><p>基本存款账户证明未清晰显示公司公章，请重新上传完整扫描件后提交。</p></div>` : ""}
      <section class="form-block"><div class="block-heading"><div><h3>本次提交变更</h3><p>审核后台仅接收以下 ${state.submitted?.changes.length || 0} 项差异</p></div></div><div class="diff-table-wrap"><table class="diff-table"><thead><tr><th>字段</th><th>原生效内容</th><th>本次提交内容</th></tr></thead><tbody>${diff}</tbody></table></div></section>
      <div class="review-actions">
        ${state.reviewStatus === "rejected" ? `<button type="button" class="primary-button" data-continue-edit>继续修改</button><button type="button" class="secondary-button" data-abandon>放弃本次修改</button>` : ""}
        ${state.reviewStatus === "approved" ? `<button type="button" class="primary-button" data-apply-approved>查看最新生效档案</button>` : ""}
      </div>
    </div>
  </div>`;
}

function bindContentEvents() {
  $$("[data-tab]").forEach(button => button.addEventListener("click", () => {
    state.tab = button.dataset.tab;
    render();
  }));
  $$("[data-preview-src]").forEach(button => button.addEventListener("click", () => openImage(button.dataset)));
  $$("[data-file-action]").forEach(button => button.addEventListener("click", () => handleFileAction(button.dataset)));
  if (state.mode !== "edit") {
    bindReviewEvents();
    return;
  }
  $$("[data-path]").forEach(input => {
    const eventName = input.type === "radio" || input.tagName === "SELECT" ? "change" : "input";
    input.addEventListener(eventName, () => {
      const path = input.dataset.path;
      setAt(state.draft, path, input.value);
      clearError(path);
      const rerenderPaths = [
        "qualification.performanceLicense", "qualification.taxpayerType",
        "bank.accountType", "bank.branchName"
      ];
      if (path === "qualification.taxpayerType") {
        state.draft.qualification.taxRate = input.value === "general" ? "6%" : "3%";
      }
      if (path === "bank.branchName") state.draft.bank.bankCode = branches[input.value] || "";
      if (["qualification.legalCountryCode", "qualification.legalPhone"].includes(path)) updatePhoneVerification("legal");
      if (["operator.countryCode", "operator.phone"].includes(path)) updatePhoneVerification("operator");
      if (rerenderPaths.includes(path)) render();
      else updateChangeBanner();
    });
    input.addEventListener("blur", () => validatePath(input.dataset.path, true));
  });
  $$("[data-region-path]").forEach(select => select.addEventListener("change", () => {
    const path = select.dataset.regionPath;
    const region = getAt(state.draft, path);
    region[select.dataset.regionKey] = select.value;
    if (select.dataset.regionKey === "province") {
      region.city = "";
      region.district = "";
    }
    if (select.dataset.regionKey === "city") region.district = "";
    render();
  }));
  $$("[data-cooperation-type]").forEach(checkbox => checkbox.addEventListener("change", () => {
    const selected = new Set(state.draft.cooperation.types);
    checkbox.checked ? selected.add(checkbox.value) : selected.delete(checkbox.value);
    state.draft.cooperation.types = [...selected];
    render();
  }));
  $$("[data-file-path]").forEach(input => input.addEventListener("change", () => handleFiles(input)));
  $$("[data-delete-file]").forEach(button => button.addEventListener("click", () => {
    const path = button.dataset.deleteFile;
    const current = getAt(state.draft, path);
    if (Array.isArray(current)) {
      const [removed] = current.splice(Number(button.dataset.fileIndex), 1);
      revokePreview(removed);
    } else {
      revokePreview(current);
      setAt(state.draft, path, null);
    }
    if (path === "qualification.businessLicense") {
      state.verifiedCompany = null;
      state.businessLicenseReuploaded = false;
      state.changeDetection.requiresReverify = state.changeDetection.companyChanged;
    }
    render();
  }));
  $$("[data-reupload]").forEach(button => button.addEventListener("click", () => $(`#file-${button.dataset.reupload.replaceAll(".", "-")}`)?.click()));
  $$("[data-verify-scenario]").forEach(button => button.addEventListener("click", () => verifyCompany(button.dataset.verifyScenario)));
  $("[data-reverify]")?.addEventListener("click", () => verifyCompany(state.pendingVerificationScenario || "valid"));
  $$("[data-send-phone-code]").forEach(button => button.addEventListener("click", () => countdown(button, "验证码已发送，原型验证码为 123456")));
  $$("[data-phone-code]").forEach(input => {
    input.addEventListener("blur", () => {
      const key = input.dataset.phoneCode;
      state.phoneCodes[key] = input.value === "123456";
      setError(`${key}Code`, state.phoneCodes[key] ? "" : "请输入正确的 6 位验证码");
      const panel = input.closest(".phone-verification");
      panel?.classList.toggle("is-verified", state.phoneCodes[key]);
      const hint = panel?.querySelector(".field-hint");
      if (hint) hint.textContent = state.phoneCodes[key] ? "手机号已完成验证" : "手机号变更后必须完成验证，原型验证码为 123456";
    });
  });
}

function updatePhoneVerification(key) {
  const isLegal = key === "legal";
  const codePath = isLegal ? "qualification.legalCountryCode" : "operator.countryCode";
  const phonePath = isLegal ? "qualification.legalPhone" : "operator.phone";
  const changed = !sameValue(getAt(state.approved, codePath), getAt(state.draft, codePath))
    || !sameValue(getAt(state.approved, phonePath), getAt(state.draft, phonePath))
    || (key === "legal" && state.changeDetection.legalChanged);
  const panel = $(`[data-phone-verification="${key}"]`);
  if (panel) panel.hidden = !changed;
  state.phoneCodes[key] = false;
  const codeInput = panel?.querySelector("[data-phone-code]");
  if (codeInput) codeInput.value = "";
  panel?.classList.remove("is-verified");
  const hint = panel?.querySelector(".field-hint");
  if (hint) hint.textContent = "手机号变更后必须完成验证，原型验证码为 123456";
}

function bindReviewEvents() {
  $$("[data-review-status]").forEach(button => button.addEventListener("click", () => {
    state.reviewStatus = button.dataset.reviewStatus;
    render();
  }));
  $("[data-continue-edit]")?.addEventListener("click", () => {
    state.draft = clone(state.submitted.data);
    state.mode = "edit";
    state.reviewStatus = null;
    state.phoneCodes = { legal: false, operator: false };
    syncChangeDetectionFromDraft();
    render();
  });
  $("[data-abandon]")?.addEventListener("click", () => askConfirm("放弃本次修改", "放弃后将返回上一次审核通过的生效档案，本次提交内容不会保留。", () => {
    state.draft = null;
    state.submitted = null;
    state.reviewStatus = null;
    state.mode = "view";
    state.changeDetection = { companyChanged: false, legalChanged: false, requiresReverify: false };
    state.businessLicenseReuploaded = false;
    state.pendingVerificationScenario = "valid";
    render();
    showToast("已恢复上一次审核通过的档案");
  }));
  $("[data-apply-approved]")?.addEventListener("click", () => {
    state.approved = clone(state.submitted.data);
    state.draft = null;
    state.submitted = null;
    state.reviewStatus = null;
    state.mode = "view";
    state.changeDetection = { companyChanged: false, legalChanged: false, requiresReverify: false };
    state.businessLicenseReuploaded = false;
    state.pendingVerificationScenario = "valid";
    render();
    showToast("修改内容已更新为生效档案");
  });
}

function updateChangeBanner() {
  const count = changedPaths().length;
  if (!changeBanner) return;
  changeBanner.querySelector("small").textContent = `未修改字段不会进入审核任务，已修改 ${count} 项`;
  changeCount.textContent = `${count} 项变更`;
}

function handleFiles(input) {
  const files = [...input.files];
  if (!files.length) return;
  const maxBytes = Number(input.dataset.maxMb) * 1024 * 1024;
  const allowed = input.accept.split(",").map(item => item.trim().toLowerCase());
  const invalid = files.find(file => !allowed.some(rule => rule.startsWith(".") ? file.name.toLowerCase().endsWith(rule) : file.type === rule));
  if (invalid) {
    setError(input.dataset.filePath, `文件格式不支持：${invalid.name}`);
    return;
  }
  const oversized = files.find(file => file.size > maxBytes);
  if (oversized) {
    setError(input.dataset.filePath, `${oversized.name} 超过 ${input.dataset.maxMb}MB`);
    return;
  }
  const prepared = files.map(file => ({
    name: file.name,
    size: formatBytes(file.size),
    type: file.type,
    src: URL.createObjectURL(file)
  }));
  if (input.multiple) {
    const current = getAt(state.draft, input.dataset.filePath) || [];
    setAt(state.draft, input.dataset.filePath, [...current, ...prepared]);
  } else {
    revokePreview(getAt(state.draft, input.dataset.filePath));
    setAt(state.draft, input.dataset.filePath, prepared[0]);
  }
  if (input.dataset.filePath === "qualification.businessLicense") state.verifiedCompany = null;
  if (input.dataset.filePath === "qualification.businessLicense") {
    state.businessLicenseReuploaded = true;
    state.changeDetection.requiresReverify = state.changeDetection.companyChanged;
  }
  clearError(input.dataset.filePath);
  render();
}

function clearLegalRepresentative() {
  const q = state.draft.qualification;
  ["legalIdFront", "legalIdBack", "legalIdHandheld"].forEach(key => {
    revokePreview(q[key]);
    q[key] = null;
  });
  q.legalIdNumber = "";
  q.legalCountryCode = "+86";
  q.legalPhone = "";
  q.legalEmail = "";
  q.legalRegion = { province: "", city: "", district: "" };
  q.legalAddress = "";
  state.phoneCodes.legal = false;
}

function clearCompanyDependencies() {
  const q = state.draft.qualification;
  if (!state.businessLicenseReuploaded) {
    revokePreview(q.businessLicense);
    q.businessLicense = null;
  }
  Object.values(q.companyChangeDocuments || {}).forEach(revokePreview);
  q.companyChangeDocuments = {
    registrationNotice: null,
    companyNotice: null,
    bankNotice: null
  };
  if (state.draft.bank.accountType === "basic") {
    state.draft.bank.basicAccountCode = "";
    revokePreview(state.draft.bank.basicAccountFile);
    state.draft.bank.basicAccountFile = null;
  }
}

function syncChangeDetectionFromDraft() {
  const q = state.draft.qualification;
  const companyChanged = !sameValue(q.companyName, state.approved.qualification.companyName);
  const legalChanged = !sameValue(q.legalName, state.approved.qualification.legalName);
  state.changeDetection = {
    companyChanged,
    legalChanged,
    requiresReverify: false
  };
  state.pendingVerificationScenario = companyChanged && legalChanged
    ? "companyAndLegal"
    : companyChanged
      ? "companyOnly"
      : legalChanged
        ? "legalOnly"
        : "valid";
  state.businessLicenseReuploaded = !sameValue(q.businessLicense, state.approved.qualification.businessLicense);
  state.verifiedCompany = {
    companyName: q.companyName,
    registeredAddress: q.registeredAddress,
    businessScope: q.businessScope,
    legalName: q.legalName
  };
}

function verifyCompany(scenario) {
  if (!state.draft.qualification.businessLicense) {
    setError("qualification.businessLicense", "请先上传营业执照扫描件");
    showToast("验真未开始，请先上传营业执照扫描件", "error");
    return;
  }
  const button = $("[data-reverify]");
  if (button?.disabled) return;
  button.disabled = true;
  button.classList.add("is-loading");
  button.setAttribute("aria-busy", "true");
  button.querySelector("span").textContent = "正在验真";

  window.setTimeout(() => {
    const scenarios = {
      valid: {
        companyName: "武汉星海互娱文化传媒有限公司",
        registeredAddress: "武汉市东湖新技术开发区光谷大道 77 号金融港 A3 栋 8 层",
        businessScope: "互联网信息内容多渠道分发服务；文化娱乐经纪人服务；组织文化艺术交流活动；广告设计与发布",
        legalName: "陈嘉宁"
      },
      invalid: {
        companyName: "武汉星海互娱文化传媒有限公司",
        registeredAddress: "武汉市东湖新技术开发区光谷大道 77 号金融港 A3 栋 8 层",
        businessScope: "文化娱乐经纪人服务；组织文化艺术交流活动；广告制作与发布",
        legalName: "陈嘉宁"
      },
      companyAndLegal: {
        companyName: "武汉星海数娱文化传媒有限公司",
        registeredAddress: "武汉市江汉区建设大道 568 号新世界国贸大厦 32 层",
        businessScope: "互联网信息内容多渠道分发服务；文化娱乐经纪人服务；组织文化艺术交流活动",
        legalName: "林书雅"
      },
      companyOnly: {
        companyName: "武汉星海数娱文化传媒有限公司",
        registeredAddress: "武汉市江汉区建设大道 568 号新世界国贸大厦 32 层",
        businessScope: "互联网信息内容多渠道分发服务；文化娱乐经纪人服务；组织文化艺术交流活动",
        legalName: "陈嘉宁"
      },
      legalOnly: {
        companyName: "武汉星海互娱文化传媒有限公司",
        registeredAddress: "武汉市东湖新技术开发区光谷大道 77 号金融港 A3 栋 8 层",
        businessScope: "互联网信息内容多渠道分发服务；文化娱乐经纪人服务；组织文化艺术交流活动；广告设计与发布",
        legalName: "林书雅"
      }
    };
    const company = scenarios[scenario] || scenarios.valid;
    state.pendingVerificationScenario = scenario;
    const companyChanged = company.companyName !== state.approved.qualification.companyName;
    const legalChanged = company.legalName !== state.approved.qualification.legalName;
    const firstCompanyDetection = companyChanged && !state.changeDetection.companyChanged;
    const firstLegalDetection = legalChanged && !state.changeDetection.legalChanged;
    ["companyName", "registeredAddress", "businessScope"].forEach(key => {
      state.draft.qualification[key] = company[key];
    });
    if (firstCompanyDetection) clearCompanyDependencies();
    if (firstLegalDetection) clearLegalRepresentative();
    state.draft.qualification.legalName = company.legalName;
    const requiresReverify = companyChanged && !state.businessLicenseReuploaded;
    state.changeDetection = { companyChanged, legalChanged, requiresReverify };
    state.verifiedCompany = requiresReverify ? null : clone(company);
    render();
    const scopeValid = requiredScopes.every(scope => company.businessScope.includes(scope));
    if (requiresReverify) {
      showToast("检测到企业名称变更，请上传新营业执照后再次验真", "error");
    } else if (!scopeValid) {
      showToast("企业验真通过，但经营范围不符合准入要求", "error");
    } else if (companyChanged || legalChanged) {
      showToast("已识别工商变更，请按提醒更新对应资料");
    } else {
      showToast("企业验真通过，主体信息已回填");
    }
  }, 900);
}

function validatePath(path, show = false) {
  const value = getAt(state.draft, path);
  let message = "";
  const required = [
    "qualification.businessLicense", "qualification.licenseStampDate", "qualification.companyName",
    "qualification.registeredAddress", "qualification.businessScope", "qualification.legalIdFront",
    "qualification.legalIdBack", "qualification.legalIdHandheld", "qualification.legalName",
    "qualification.legalIdNumber", "qualification.legalPhone", "qualification.legalEmail",
    "qualification.legalAddress", "qualification.taxpayerType", "qualification.taxRate",
    "qualification.registeredCapital", "bank.accountType", "bank.bankAccount", "bank.bankName",
    "bank.branchName", "operator.name", "operator.phone", "operator.wechat", "operator.qq",
    "operator.address", "business.securityPolicyFile", "business.companyIntro", "business.operationAdvantage"
  ];
  if (required.includes(path) && (!value || (Array.isArray(value) && !value.length))) message = "该项为必填项";
  if (!message && path.endsWith("licenseStampDate") && value > nowDate) message = "营业执照盖章时间不得晚于今天";
  if (!message && path.endsWith("businessScope") && !requiredScopes.every(scope => value.includes(scope))) message = `经营范围必须包含：${requiredScopes.join("、")}`;
  if (!message && path.endsWith("performanceLicenseName") && value !== state.draft.qualification.companyName) message = "许可证名称须与企业名称完全一致";
  if (!message && path.endsWith("performanceLicenseExpiry") && (!value || new Date(`${value}T23:59:59`) <= new Date())) message = "请选择晚于今天的许可证到期日期";
  if (!message && path.endsWith("legalName") && state.verifiedCompany?.legalName && value !== state.verifiedCompany.legalName) message = "法人姓名须与企业验真结果一致";
  if (!message && path === "qualification.registeredCapital" && (Number(value) <= 0 || !/^\d+(\.\d{1,2})?$/.test(String(value)))) message = "请输入大于 0、最多两位小数的注册资本";
  if (!message && path.endsWith("legalIdNumber") && !/^\d{17}[\dXx]$/.test(value)) message = "请输入正确的 18 位身份证号";
  if (!message && (path.endsWith("legalPhone") || path === "operator.phone")) {
    const codePath = path.endsWith("legalPhone") ? "qualification.legalCountryCode" : "operator.countryCode";
    if (!validPhone(value, getAt(state.draft, codePath))) message = "请输入与国家或地区匹配的手机号";
  }
  if (!message && path.endsWith("legalEmail") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = "请输入正确的邮箱地址";
  if (!message && path === "bank.bankAccount" && !/^\d{12,32}$/.test(String(value).replace(/\s/g, ""))) message = "请输入 12 至 32 位对公银行账号";
  if (!message && path === "operator.name" && value.length < 2) message = "请输入负责人真实姓名";
  if (!message && path === "operator.wechat" && !(/^[a-zA-Z][-_a-zA-Z0-9]{5,19}$/.test(value) || /^1[3-9]\d{9}$/.test(value))) message = "请输入正确的微信号";
  if (!message && path === "operator.qq" && !/^[1-9]\d{4,11}$/.test(value)) message = "请输入正确的 QQ 号";
  if (!message && path === "qualification.taxRate") {
    const allowedRates = state.draft.qualification.taxpayerType === "general" ? ["6%"] : ["3%", "1%"];
    if (!allowedRates.includes(value)) message = state.draft.qualification.taxpayerType === "general"
      ? "一般纳税人的增值税发票税率必须为 6%"
      : "小规模纳税人的增值税发票税率仅支持 3% 或 1%";
  }
  if (!message && ["qualification.legalAddress", "operator.address"].includes(path) && value.length < 5) message = "请填写完整的详细地址";
  if (!message && ["business.companyIntro", "business.operationAdvantage"].includes(path) && value.length < 20) message = `${path.endsWith("companyIntro") ? "供应商介绍" : "运营优势"}至少填写 20 个字`;
  if (!message && path === "business.monthlyRevenue" && value !== "" && (Number(value) < 0 || !/^\d+(\.\d{1,2})?$/.test(String(value)))) message = "请输入大于或等于 0、最多两位小数的月流水金额";
  if (show) setError(path, message);
  return !message;
}

function validateAll() {
  const paths = Object.keys(pathLabels);
  const errors = [];
  if (!state.draft.cooperation.types.length) errors.push(["cooperation.types", "请至少选择一项合作类型", "cooperation"]);
  paths.forEach(path => {
    if (path.startsWith("qualification.performanceLicense") && state.draft.qualification.performanceLicense !== "yes") return;
    if (path.startsWith("bank.basicAccount") && state.draft.bank.accountType !== "basic") return;
    if (!validatePath(path, false)) {
      const message = path === "qualification.businessScope"
        ? `经营范围必须包含：${requiredScopes.join("、")}`
        : `${pathLabels[path] || "该字段"}填写有误`;
      errors.push([path, message, path.split(".")[0]]);
    }
  });
  ["qualification.legalRegion", "qualification.registerRegion", "bank.bankRegion", "operator.region"].forEach(path => {
    const region = getAt(state.draft, path);
    const needsDistrict = !["bank.bankRegion", "qualification.registerRegion"].includes(path);
    if (!region?.province || !region?.city || (needsDistrict && !region?.district)) errors.push([path, "请选择完整地区", path.split(".")[0]]);
  });
  if (!state.verifiedCompany) errors.push(["qualification.businessLicense", "请完成企业主体验真", "qualification"]);
  if (!requiredScopes.every(scope => state.draft.qualification.businessScope.includes(scope))) errors.push(["qualification.businessScope", `经营范围必须包含：${requiredScopes.join("、")}`, "qualification"]);
  if (state.draft.qualification.performanceLicense === "yes") {
    if (!state.draft.qualification.performanceLicenseFile) errors.push(["qualification.performanceLicenseFile", "请上传许可证扫描件", "qualification"]);
    if (!state.draft.qualification.performanceLicenseName) errors.push(["qualification.performanceLicenseName", "请输入许可证名称", "qualification"]);
  }
  if (state.draft.bank.accountType === "basic") {
    if (!state.draft.bank.basicAccountCode) errors.push(["bank.basicAccountCode", "请输入基本存款账户编号", "bank"]);
    if (!state.draft.bank.basicAccountFile) errors.push(["bank.basicAccountFile", "请上传基本存款账户证明", "bank"]);
  }
  if (state.changeDetection.companyChanged) {
    const documents = state.draft.qualification.companyChangeDocuments;
    if (!documents.registrationNotice) errors.push(["qualification.companyChangeDocuments.registrationNotice", "请上传工商局准予变更登记通知书", "qualification"]);
    if (!documents.companyNotice) errors.push(["qualification.companyChangeDocuments.companyNotice", "请上传公司名称变更通知函", "qualification"]);
    if (!documents.bankNotice) errors.push(["qualification.companyChangeDocuments.bankNotice", "请上传银行账户变更通知函", "qualification"]);
    if (!state.businessLicenseReuploaded) errors.push(["qualification.businessLicense", "企业名称变更后必须重新上传营业执照", "qualification"]);
  }
  const legalChanged = state.changeDetection.legalChanged
    || !sameValue(state.approved.qualification.legalCountryCode, state.draft.qualification.legalCountryCode)
    || !sameValue(state.approved.qualification.legalPhone, state.draft.qualification.legalPhone);
  const operatorChanged = !sameValue(state.approved.operator.countryCode, state.draft.operator.countryCode) || !sameValue(state.approved.operator.phone, state.draft.operator.phone);
  if (legalChanged && !state.phoneCodes.legal) errors.push(["legalCode", "请完成法人手机号短信验证", "qualification"]);
  if (operatorChanged && !state.phoneCodes.operator) errors.push(["operatorCode", "请完成运营负责人手机号短信验证", "operator"]);
  const unique = errors.filter((item, index, all) => all.findIndex(other => other[0] === item[0]) === index);
  if (unique.length) {
    const [path, message, tab] = unique[0];
    state.tab = tab;
    render();
    setError(path, message);
    requestAnimationFrame(() => $(`[data-error-for="${path}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" }));
    showToast("请先修正表单中的问题", "error");
    return false;
  }
  return true;
}

function validPhone(value, code) {
  const rules = {
    "+86": /^1[3-9]\d{9}$/, "+852": /^\d{8}$/, "+853": /^\d{8}$/,
    "+886": /^9\d{8}$/, "+65": /^[689]\d{7}$/, "+1": /^\d{10}$/
  };
  return (rules[code] || /^\d{6,15}$/).test(String(value).replace(/\s/g, ""));
}

function setError(path, message) {
  const target = $(`[data-error-for="${path}"]`);
  if (!target) return;
  target.textContent = message;
  target.closest(".field")?.classList.toggle("has-error", Boolean(message));
}

function clearError(path) {
  setError(path, "");
}

function formatBytes(bytes) {
  return bytes < 1024 * 1024 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function openImage(dataset) {
  openFilePreview("image", dataset.previewSrc, dataset.previewTitle, dataset.previewMeta);
}

function handleFileAction(dataset) {
  if (dataset.fileAction === "download") {
    downloadFile(dataset);
    return;
  }
  openFilePreview(dataset.fileAction, dataset.fileSrc, dataset.fileTitle, dataset.fileName);
}

function openFilePreview(kind, source, title, meta) {
  imageModalTitle.textContent = title || "查看文件";
  imageModalMeta.textContent = meta || "";
  imageModalPreview.hidden = true;
  pdfPreviewFrame.hidden = true;
  mockDocumentPreview.hidden = true;
  imageModalPreview.removeAttribute("src");
  pdfPreviewFrame.removeAttribute("src");
  mockDocumentPreview.replaceChildren();

  if (kind === "image") {
    imageModalPreview.src = source;
    imageModalPreview.alt = title || meta || "图片预览";
    imageModalPreview.hidden = false;
  } else if (source) {
    pdfPreviewFrame.src = `${source}#toolbar=1&navpanes=0&view=FitH`;
    pdfPreviewFrame.hidden = false;
  } else {
    mockDocumentPreview.innerHTML = createMockPdfPages(meta || title);
    mockDocumentPreview.hidden = false;
  }
  imageModal.showModal();
}

function createMockPdfPages(fileName) {
  const safeName = esc(fileName);
  return [1, 2, 3].map(page => `<article class="mock-pdf-page"><header><strong>${safeName}</strong><span>第 ${page} 页 / 共 3 页</span></header><h3>${page === 1 ? "经纪公司内部内容安全管理规范" : page === 2 ? "内容审核与风险处置流程" : "人员责任与记录留存"}</h3><p>本页为原型中的 PDF 当前页预览示例，用于展示文件阅读、页内滚动和关闭返回能力。</p><div class="mock-pdf-lines">${Array.from({ length: 12 }, (_, index) => `<i style="--line-width:${92 - (index % 4) * 9}%"></i>`).join("")}</div></article>`).join("");
}

function downloadFile(dataset) {
  let href = dataset.fileSrc;
  let temporaryUrl = false;
  if (!href) {
    href = URL.createObjectURL(new Blob([`原型下载文件：${dataset.fileName}`], { type: dataset.fileType || "application/octet-stream" }));
    temporaryUrl = true;
  }
  const anchor = document.createElement("a");
  anchor.href = href;
  anchor.download = dataset.fileName || "供应商档案文件";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  if (temporaryUrl) setTimeout(() => URL.revokeObjectURL(href), 0);
  showToast(`已开始下载 ${dataset.fileName}`);
}

function closeModal(modal) {
  if (modal.open) modal.close();
}

function askConfirm(title, message, callback) {
  pendingConfirm = callback;
  confirmTitle.textContent = title;
  confirmMessage.textContent = message;
  confirmModal.showModal();
}

function countdown(button, message) {
  let remaining = 60;
  button.disabled = true;
  button.textContent = `${remaining}s 后重发`;
  showToast(message);
  const timer = setInterval(() => {
    remaining -= 1;
    button.textContent = `${remaining}s 后重发`;
    if (remaining <= 0) {
      clearInterval(timer);
      button.disabled = false;
      button.textContent = "获取验证码";
    }
  }, 1000);
}

sendAuthCode.addEventListener("click", () => {
  clearInterval(authTimer);
  let remaining = 60;
  sendAuthCode.disabled = true;
  sendAuthCode.textContent = `${remaining}s 后重发`;
  authCode.focus();
  showToast("验证码已发送，原型验证码为 123456");
  authTimer = setInterval(() => {
    remaining -= 1;
    sendAuthCode.textContent = `${remaining}s 后重发`;
    if (remaining <= 0) {
      clearInterval(authTimer);
      sendAuthCode.disabled = false;
      sendAuthCode.textContent = "获取验证码";
    }
  }, 1000);
});

authCode.addEventListener("blur", () => {
  authError.textContent = authCode.value && authCode.value !== "123456" ? "验证码不正确，请输入 123456" : "";
});

authForm.addEventListener("submit", event => {
  event.preventDefault();
  if (authCode.value !== "123456") {
    authError.textContent = "验证码不正确，请输入 123456";
    return;
  }
  authGate.hidden = true;
  archiveApp.hidden = false;
  securityState.textContent = "身份已验证";
  securityState.classList.add("is-verified");
  render();
});

editArchive.addEventListener("click", () => {
  state.draft = clone(state.reviewStatus === "rejected" && state.submitted ? state.submitted.data : state.approved);
  state.mode = "edit";
  state.reviewStatus = null;
  syncChangeDetectionFromDraft();
  state.phoneCodes = { legal: false, operator: false };
  render();
});

cancelEdit.addEventListener("click", () => askConfirm("取消本次编辑", "尚未提交的修改将被清除，并返回当前审核通过的生效档案。", () => {
  state.draft = null;
  state.mode = "view";
  state.tab = "cooperation";
  state.changeDetection = { companyChanged: false, legalChanged: false, requiresReverify: false };
  state.businessLicenseReuploaded = false;
  state.pendingVerificationScenario = "valid";
  render();
  showToast("已取消本次编辑");
}));

submitChanges.addEventListener("click", () => {
  const changes = changedPaths();
  if (!changes.length) {
    showToast("尚未修改任何档案内容", "error");
    return;
  }
  if (!validateAll()) return;
  askConfirm("提交档案修改", `本次仅提交 ${changes.length} 项变更至审核后台。\n提交后预计 2 至 3 个工作日完成审核。`, () => {
    state.submitted = {
      data: clone(state.draft),
      submittedAt: new Date().toLocaleString("zh-CN", { hour12: false }),
      changes: changes.map(path => ({ path, oldValue: clone(getAt(state.approved, path)), newValue: clone(getAt(state.draft, path)) }))
    };
    state.mode = "view";
    state.reviewStatus = "waiting";
    state.tab = "cooperation";
    render();
    showToast("档案修改已提交平台审核");
  });
});

$("#closeImagePreview")?.addEventListener("click", () => closeModal(imageModal));
$("#confirmCancel")?.addEventListener("click", () => closeModal(confirmModal));
confirmOk?.addEventListener("click", () => {
  closeModal(confirmModal);
  const callback = pendingConfirm;
  pendingConfirm = null;
  callback?.();
});
[imageModal, confirmModal].filter(Boolean).forEach(modal => modal.addEventListener("click", event => {
  if (event.target === modal) closeModal(modal);
}));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal(imageModal);
    closeModal(confirmModal);
  }
});
window.addEventListener("beforeunload", () => revokePreview(state.draft));
$("#logoutButton")?.addEventListener("click", () => {
  archiveApp.hidden = true;
  authGate.hidden = false;
  authCode.value = "";
  authError.textContent = "";
  securityState.textContent = "身份待验证";
  securityState.classList.remove("is-verified");
  authCode.focus();
});
