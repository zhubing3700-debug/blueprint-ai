/**
 * 智能图纸检索与修改成本评估工作台 - 核心逻辑
 */

// ============ 模拟图纸数据库 ============
const blueprintDB = [
    {
        id: 'GB-2024-001',
        name: '行星减速齿轮箱',
        description: '三级行星齿轮减速结构，适用于中等负载工业应用，传动比 1:50',
        category: '传动系统',
        tags: ['齿轮箱', '减速器', '行星齿轮', '工业传动'],
        matchScore: 96,
        specs: {
            '传动比': '1:50',
            '额定扭矩': '200 N·m',
            '输入转速': '3000 rpm',
            '齿轮材料': '20CrMnTi',
            '箱体材料': 'HT250灰铸铁',
            '润滑方式': '飞溅润滑',
            '重量': '35 kg'
        },
        bom: [
            { name: '太阳轮', material: '20CrMnTi', qty: 3, unitCost: 180 },
            { name: '行星轮', material: '20CrMnTi', qty: 9, unitCost: 120 },
            { name: '齿圈', material: '42CrMo', qty: 3, unitCost: 350 },
            { name: '行星架', material: '45钢', qty: 3, unitCost: 280 },
            { name: '箱体', material: 'HT250', qty: 1, unitCost: 650 },
            { name: '箱盖', material: 'HT250', qty: 1, unitCost: 420 },
            { name: '输入轴', material: '40Cr', qty: 1, unitCost: 190 },
            { name: '输出轴', material: '40Cr', qty: 1, unitCost: 210 },
            { name: '深沟球轴承', material: 'GCr15', qty: 6, unitCost: 45 },
            { name: '油封', material: '氟橡胶', qty: 4, unitCost: 15 },
            { name: '紧固件套装', material: '8.8级', qty: 1, unitCost: 85 }
        ],
        laborHours: 32,
        laborRate: 120
    },
    {
        id: 'GB-2024-002',
        name: '蜗轮蜗杆减速器',
        description: '自锁式蜗轮蜗杆减速结构，适用于需要自锁的场景，传动比 1:40',
        category: '传动系统',
        tags: ['蜗轮蜗杆', '减速器', '自锁', '低速传动'],
        matchScore: 82,
        specs: {
            '传动比': '1:40',
            '额定扭矩': '150 N·m',
            '输入转速': '1500 rpm',
            '蜗杆材料': '45钢',
            '蜗轮材料': 'ZCuSn10P1',
            '润滑方式': '油池润滑',
            '重量': '28 kg'
        },
        bom: [
            { name: '蜗杆', material: '45钢', qty: 1, unitCost: 380 },
            { name: '蜗轮', material: 'ZCuSn10P1', qty: 1, unitCost: 520 },
            { name: '箱体', material: 'HT200', qty: 1, unitCost: 550 },
            { name: '箱盖', material: 'HT200', qty: 1, unitCost: 360 },
            { name: '输入轴', material: '40Cr', qty: 1, unitCost: 170 },
            { name: '输出轴', material: '40Cr', qty: 1, unitCost: 200 },
            { name: '圆锥滚子轴承', material: 'GCr15', qty: 4, unitCost: 65 },
            { name: '油封', material: '氟橡胶', qty: 3, unitCost: 15 },
            { name: '紧固件套装', material: '8.8级', qty: 1, unitCost: 70 }
        ],
        laborHours: 24,
        laborRate: 120
    },
    {
        id: 'GB-2024-003',
        name: '直齿圆柱齿轮减速箱',
        description: '两级直齿圆柱齿轮减速结构，经济实用，适合一般工业场景',
        category: '传动系统',
        tags: ['直齿轮', '减速箱', '圆柱齿轮', '经济型'],
        matchScore: 88,
        specs: {
            '传动比': '1:25',
            '额定扭矩': '300 N·m',
            '输入转速': '2000 rpm',
            '齿轮材料': '45钢',
            '箱体材料': 'HT250灰铸铁',
            '润滑方式': '飞溅润滑',
            '重量': '42 kg'
        },
        bom: [
            { name: '高速小齿轮', material: '45钢', qty: 1, unitCost: 150 },
            { name: '高速大齿轮', material: '45钢', qty: 1, unitCost: 280 },
            { name: '低速小齿轮', material: '45钢', qty: 1, unitCost: 170 },
            { name: '低速大齿轮', material: '45钢', qty: 1, unitCost: 350 },
            { name: '箱体', material: 'HT250', qty: 1, unitCost: 720 },
            { name: '箱盖', material: 'HT250', qty: 1, unitCost: 480 },
            { name: '高速轴', material: '40Cr', qty: 1, unitCost: 160 },
            { name: '中间轴', material: '40Cr', qty: 1, unitCost: 180 },
            { name: '低速轴', material: '40Cr', qty: 1, unitCost: 220 },
            { name: '深沟球轴承', material: 'GCr15', qty: 6, unitCost: 45 },
            { name: '油封', material: '氟橡胶', qty: 4, unitCost: 15 },
            { name: '紧固件套装', material: '8.8级', qty: 1, unitCost: 90 }
        ],
        laborHours: 28,
        laborRate: 120
    },
    {
        id: 'HX-2024-001',
        name: '板式换热器模块',
        description: '不锈钢板式换热器，适用于化工流体换热，换热面积8㎡',
        category: '换热系统',
        tags: ['换热器', '板式', '不锈钢', '化工'],
        matchScore: 45,
        specs: {
            '换热面积': '8 ㎡',
            '设计压力': '1.6 MPa',
            '板片材料': '316L不锈钢',
            '密封垫材料': 'EPDM',
            '接口尺寸': 'DN50',
            '重量': '120 kg'
        },
        bom: [
            { name: '换热板片', material: '316L', qty: 40, unitCost: 180 },
            { name: '密封垫片', material: 'EPDM', qty: 40, unitCost: 35 },
            { name: '前端板', material: 'Q235B', qty: 1, unitCost: 1200 },
            { name: '后端板', material: 'Q235B', qty: 1, unitCost: 800 },
            { name: '紧固螺栓', material: '35CrMo', qty: 8, unitCost: 120 },
            { name: '接管', material: '316L', qty: 4, unitCost: 150 }
        ],
        laborHours: 16,
        laborRate: 150
    },
    {
        id: 'DJ-2024-001',
        name: '三相异步电机支架总成',
        description: '电机安装支架与底座总成，适配Y系列电机，可调节对中',
        category: '电机系统',
        tags: ['电机', '支架', '底座', '安装'],
        matchScore: 35,
        specs: {
            '适配电机': 'Y系列 0.55-7.5kW',
            '底座材料': 'Q235B',
            '调节范围': '±3mm',
            '安装方式': '地脚螺栓',
            '表面处理': '喷塑',
            '重量': '18 kg'
        },
        bom: [
            { name: '底板', material: 'Q235B-12mm', qty: 1, unitCost: 120 },
            { name: '支撑板', material: 'Q235B-10mm', qty: 2, unitCost: 85 },
            { name: '加强筋', material: 'Q235B-8mm', qty: 4, unitCost: 25 },
            { name: '调节螺栓', material: '45钢', qty: 4, unitCost: 18 },
            { name: '地脚螺栓', material: '8.8级', qty: 4, unitCost: 12 }
        ],
        laborHours: 8,
        laborRate: 100
    }
];

// ============ 修改指令模板 ============
const modifyTemplates = {
    '扭矩': {
        changes: [
            { type: 'modify', part: '太阳轮', field: '材料', old: '20CrMnTi', new: '20CrNi2Mo', reason: '提升承载能力' },
            { type: 'modify', part: '行星轮', field: '材料', old: '20CrMnTi', new: '20CrNi2Mo', reason: '匹配扭矩提升' },
            { type: 'modify', part: '齿圈', field: '齿宽', old: '30mm', new: '38mm', reason: '增加齿面接触面积' },
            { type: 'modify', part: '输出轴', field: '直径', old: 'Φ45', new: 'Φ55', reason: '满足更高扭矩传递需求' },
            { type: 'add', part: '强化轴承座', field: '', old: '', new: '42CrMo', reason: '增加轴承支撑刚度' }
        ],
        costDelta: { material: 1.35, labor: 1.2 }
    },
    '铝合金': {
        changes: [
            { type: 'modify', part: '箱体', field: '材料', old: 'HT250灰铸铁', new: 'ZL101A铝合金', reason: '轻量化需求' },
            { type: 'modify', part: '箱盖', field: '材料', old: 'HT250灰铸铁', new: 'ZL101A铝合金', reason: '轻量化需求' },
            { type: 'add', part: '加强筋结构', field: '', old: '', new: '一体铸造', reason: '补偿铝合金刚度不足' },
            { type: 'modify', part: '整机重量', field: '重量', old: '35kg', new: '22kg', reason: '减重约37%' }
        ],
        costDelta: { material: 1.6, labor: 1.15 }
    },
    '防水': {
        changes: [
            { type: 'modify', part: '油封', field: '规格', old: '标准油封', new: 'IP67防水油封', reason: '提升防护等级' },
            { type: 'add', part: '防水呼吸器', field: '', old: '', new: 'M12防水透气阀', reason: '平衡内外气压防止进水' },
            { type: 'modify', part: '箱体', field: '密封面', old: '平面密封', new: 'O型圈槽密封', reason: '提升密封可靠性' },
            { type: 'add', part: '防腐涂层', field: '', old: '', new: '环氧富锌底漆', reason: '增强防腐蚀能力' },
            { type: 'modify', part: '紧固件', field: '材质', old: '8.8级', new: '不锈钢A4-80', reason: '防止紧固件锈蚀' }
        ],
        costDelta: { material: 1.25, labor: 1.3 }
    },
    '传动比': {
        changes: [
            { type: 'modify', part: '行星齿轮组', field: '级数', old: '三级', new: '四级', reason: '达到更高传动比' },
            { type: 'add', part: '第四级行星架', field: '', old: '', new: '45钢', reason: '新增传动级' },
            { type: 'add', part: '第四级太阳轮', field: '', old: '', new: '20CrMnTi', reason: '新增传动级' },
            { type: 'add', part: '第四级行星轮×3', field: '', old: '', new: '20CrMnTi', reason: '新增传动级' },
            { type: 'modify', part: '箱体', field: '长度', old: '280mm', new: '350mm', reason: '容纳新增传动级' }
        ],
        costDelta: { material: 1.45, labor: 1.35 }
    },
    '默认': {
        changes: [
            { type: 'modify', part: '齿轮精度', field: '等级', old: '7级', new: '6级', reason: '提升传动精度' },
            { type: 'modify', part: '齿面处理', field: '工艺', old: '调质处理', new: '渗碳淬火', reason: '提升齿面硬度' },
            { type: 'add', part: '噪声检测报告', field: '', old: '', new: '含振动频谱分析', reason: '质量保证' }
        ],
        costDelta: { material: 1.15, labor: 1.1 }
    }
};

// ============ 状态管理 ============
let currentStep = 1;
let selectedBlueprint = null;
let currentChanges = null;

// ============ DOM 元素 ============
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const quickPrompts = document.getElementById('quickPrompts');
const searchResults = document.getElementById('searchResults');
const searchCount = document.getElementById('searchCount');
const modifyContent = document.getElementById('modifyContent');
const costContent = document.getElementById('costContent');
const chatStatus = document.getElementById('chatStatus');

// ============ 初始化 ============
document.addEventListener('DOMContentLoaded', () => {
    initQuickPrompts();
    addAssistantMessage('👋 您好！我是智能图纸助手。请告诉我您需要什么类型的图纸，我会从资产库中为您检索最匹配的方案。\n\n您可以这样描述：\n• 我需要一个减速齿轮箱\n• 帮我找一个适合化工场景的换热器图纸\n• 查找电机安装支架的设计方案');
    bindEvents();
});

function initQuickPrompts() {
    const prompts = [
        '减速齿轮箱',
        '换热器图纸',
        '电机支架设计',
        '高扭矩传动方案'
    ];
    quickPrompts.innerHTML = prompts.map(p =>
        `<button class="quick-prompt" data-text="${p}">${p}</button>`
    ).join('');
}

function bindEvents() {
    sendBtn.addEventListener('click', handleSend);
    chatInput.addEventListener('keydown', e => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    });
    chatInput.addEventListener('input', () => {
        chatInput.style.height = 'auto';
        chatInput.style.height = Math.min(chatInput.scrollHeight, 120) + 'px';
    });
    quickPrompts.addEventListener('click', e => {
        const btn = e.target.closest('.quick-prompt');
        if (btn) {
            chatInput.value = btn.dataset.text;
            handleSend();
        }
    });
    document.getElementById('backToSearch').addEventListener('click', () => {
        goToStep(1);
        addAssistantMessage('已返回检索阶段，您可以重新描述需求或选择其他图纸。');
    });
    document.getElementById('backToModify').addEventListener('click', () => {
        goToStep(2);
        addAssistantMessage('已返回修改阶段，您可以继续描述修改需求。');
    });
}

// ============ 消息处理 ============
function handleSend() {
    const text = chatInput.value.trim();
    if (!text) return;

    addUserMessage(text);
    chatInput.value = '';
    chatInput.style.height = 'auto';

    // 根据当前阶段处理
    switch (currentStep) {
        case 1: handleSearchQuery(text); break;
        case 2: handleModifyQuery(text); break;
        case 3: handleCostQuery(text); break;
    }
}

function addUserMessage(text) {
    const msg = document.createElement('div');
    msg.className = 'message user';
    msg.innerHTML = `
    <div class="message-avatar">李</div>
    <div class="message-bubble">${escapeHtml(text)}</div>
  `;
    chatMessages.appendChild(msg);
    scrollChat();
}

function addAssistantMessage(text) {
    const msg = document.createElement('div');
    msg.className = 'message assistant';
    msg.innerHTML = `
    <div class="message-avatar">AI</div>
    <div class="message-bubble">${text.replace(/\n/g, '<br>')}</div>
  `;
    chatMessages.appendChild(msg);
    scrollChat();
}

function showTyping() {
    const msg = document.createElement('div');
    msg.className = 'message assistant';
    msg.id = 'typingMsg';
    msg.innerHTML = `
    <div class="message-avatar">AI</div>
    <div class="message-bubble">
      <div class="typing-indicator"><span></span><span></span><span></span></div>
    </div>
  `;
    chatMessages.appendChild(msg);
    scrollChat();
}

function hideTyping() {
    const el = document.getElementById('typingMsg');
    if (el) el.remove();
}

function scrollChat() {
    requestAnimationFrame(() => {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    });
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// ============ 阶段 1：检索图纸 ============
function handleSearchQuery(query) {
    showTyping();
    chatStatus.textContent = '检索中...';

    // 显示加载状态
    searchResults.innerHTML = `
    <div class="loading-state">
      <div class="loading-spinner"></div>
      <span class="loading-text">正在从图纸资产库中检索匹配方案...</span>
    </div>
  `;

    setTimeout(() => {
        hideTyping();
        chatStatus.textContent = '在线';

        // 模拟匹配
        const results = searchBlueprints(query);

        if (results.length === 0) {
            addAssistantMessage('抱歉，未找到匹配的图纸。请尝试用不同的关键词描述您的需求。');
            searchResults.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </div>
          <h3>未找到匹配结果</h3>
          <p>请尝试修改搜索条件</p>
        </div>
      `;
            return;
        }

        addAssistantMessage(`为您找到 <strong>${results.length}</strong> 个匹配图纸。请查看右侧结果，选择一个图纸后可以进入修改阶段。`);
        searchCount.textContent = `共 ${results.length} 个结果`;
        renderSearchResults(results);
        updateQuickPrompts('search');
    }, 1500);
}

function searchBlueprints(query) {
    const q = query.toLowerCase();
    return blueprintDB
        .map(bp => {
            let score = 0;
            // 名称匹配
            if (bp.name.toLowerCase().includes(q)) score += 50;
            // 标签匹配
            bp.tags.forEach(tag => {
                if (q.includes(tag) || tag.includes(q)) score += 20;
            });
            // 类别匹配
            if (bp.category.toLowerCase().includes(q)) score += 15;
            // 描述匹配
            if (bp.description.toLowerCase().includes(q)) score += 10;
            // 部分关键字匹配
            const keywords = q.split(/[\s，,、]+/);
            keywords.forEach(kw => {
                if (kw.length >= 2) {
                    if (bp.name.includes(kw)) score += 15;
                    bp.tags.forEach(tag => { if (tag.includes(kw)) score += 10; });
                    if (bp.description.includes(kw)) score += 5;
                }
            });
            return { ...bp, searchScore: score };
        })
        .filter(bp => bp.searchScore > 0)
        .sort((a, b) => b.searchScore - a.searchScore);
}

function renderSearchResults(results) {
    const emptyEl = document.getElementById('emptyState');
    if (emptyEl) emptyEl.style.display = 'none';

    const grid = document.createElement('div');
    grid.className = 'blueprint-grid';

    results.forEach((bp, idx) => {
        const matchClass = bp.matchScore >= 90 ? 'high' : bp.matchScore >= 75 ? 'medium' : 'low';
        const card = document.createElement('div');
        card.className = 'blueprint-card';
        card.style.animationDelay = `${idx * 0.1}s`;
        card.innerHTML = `
      <div class="card-preview">
        <div class="card-preview-placeholder">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
            <line x1="8" y1="21" x2="16" y2="21"/>
            <line x1="12" y1="17" x2="12" y2="21"/>
          </svg>
          <span>工程图纸预览</span>
        </div>
        <div class="card-match ${matchClass}">${bp.matchScore}%</div>
      </div>
      <div class="card-content">
        <div class="card-title-row">
          <span class="card-name">${bp.name}</span>
          <span class="card-id">${bp.id}</span>
        </div>
        <p class="card-desc">${bp.description}</p>
        <div class="card-tags">
          ${bp.tags.map(t => `<span class="card-tag">${t}</span>`).join('')}
        </div>
        <div class="card-footer">
          <button class="card-btn card-btn-primary select-bp-btn" data-id="${bp.id}">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
            选择并修改
          </button>
          <button class="card-btn card-btn-secondary detail-bp-btn" data-id="${bp.id}">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
            详情
          </button>
        </div>
      </div>
    `;
        grid.appendChild(card);
    });

    searchResults.innerHTML = '';
    searchResults.appendChild(grid);

    // 绑定按钮事件
    grid.querySelectorAll('.select-bp-btn').forEach(btn => {
        btn.addEventListener('click', e => {
            e.stopPropagation();
            const id = btn.dataset.id;
            selectBlueprint(id);
        });
    });

    grid.querySelectorAll('.detail-bp-btn').forEach(btn => {
        btn.addEventListener('click', e => {
            e.stopPropagation();
            const id = btn.dataset.id;
            const bp = blueprintDB.find(b => b.id === id);
            if (bp) {
                const specsStr = Object.entries(bp.specs).map(([k, v]) => `• ${k}：${v}`).join('\n');
                addAssistantMessage(`📋 <strong>${bp.name}</strong> 详细参数：\n${specsStr}`);
            }
        });
    });
}

function selectBlueprint(id) {
    selectedBlueprint = blueprintDB.find(b => b.id === id);
    if (!selectedBlueprint) return;

    addAssistantMessage(`✅ 已选择图纸：<strong>${selectedBlueprint.name}</strong>\n\n现在请描述您想对这张图纸做的修改，例如：\n• 把扭矩提升到300 N·m\n• 箱体改用铝合金材料\n• 增加防水密封设计\n• 提高传动比到1:80`);

    goToStep(2);
    renderModifyView();
    updateQuickPrompts('modify');
}

// ============ 阶段 2：修改图纸 ============
function handleModifyQuery(query) {
    showTyping();
    chatStatus.textContent = '分析修改需求...';

    setTimeout(() => {
        hideTyping();
        chatStatus.textContent = '在线';

        // 匹配修改模板
        const matchKey = findModifyTemplate(query);
        currentChanges = modifyTemplates[matchKey];

        addAssistantMessage(`🔧 已分析您的修改需求，生成了 <strong>${currentChanges.changes.length}</strong> 项变更。请在右侧查看详细的修改对比，确认后将进入成本评估阶段。`);

        renderChangesList(currentChanges.changes);
        updateQuickPrompts('confirm');
    }, 1800);
}

function findModifyTemplate(query) {
    const q = query.toLowerCase();
    if (q.includes('扭矩') || q.includes('承载') || q.includes('负载')) return '扭矩';
    if (q.includes('铝') || q.includes('轻量') || q.includes('减重')) return '铝合金';
    if (q.includes('防水') || q.includes('密封') || q.includes('防护')) return '防水';
    if (q.includes('传动比') || q.includes('转速') || q.includes('速比')) return '传动比';
    return '默认';
}

function renderModifyView() {
    modifyContent.innerHTML = `
    <div class="modify-container">
      <div class="selected-blueprint">
        <div class="selected-thumb">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
            <line x1="8" y1="21" x2="16" y2="21"/>
            <line x1="12" y1="17" x2="12" y2="21"/>
          </svg>
        </div>
        <div class="selected-info">
          <h3>${selectedBlueprint.name}</h3>
          <p>${selectedBlueprint.id} · ${selectedBlueprint.description}</p>
        </div>
      </div>
      <div class="changes-section" id="changesSection">
        <div class="changes-header">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
          变更清单
          <span style="color: var(--text-tertiary); font-weight: 400; font-size: 12px; margin-left: auto;">在左侧描述修改需求</span>
        </div>
        <div id="changesListContainer" style="padding: 30px; text-align: center; color: var(--text-tertiary); font-size: 13px;">
          等待您描述修改需求...
        </div>
      </div>
    </div>
  `;
}

function renderChangesList(changes) {
    const container = document.getElementById('changesListContainer');
    if (!container) return;

    container.innerHTML = '';
    const list = document.createElement('ul');
    list.className = 'changes-list';

    changes.forEach((change, idx) => {
        const item = document.createElement('li');
        item.className = 'change-item';
        item.style.animationDelay = `${idx * 0.1}s`;

        const iconClass = change.type === 'add' ? 'add' : change.type === 'remove' ? 'remove' : 'modify';
        const iconText = change.type === 'add' ? '+' : change.type === 'remove' ? '−' : '✎';

        let valuesHtml = '';
        if (change.old && change.new) {
            valuesHtml = `
        <div class="change-values">
          <span class="change-old">${change.old}</span>
          <span class="change-arrow">→</span>
          <span class="change-new">${change.new}</span>
        </div>
      `;
        } else if (change.new) {
            valuesHtml = `
        <div class="change-values">
          <span class="change-new">+ ${change.new}</span>
        </div>
      `;
        }

        item.innerHTML = `
      <div class="change-icon ${iconClass}">${iconText}</div>
      <div class="change-detail">
        <div class="change-title">${change.part}${change.field ? ' · ' + change.field : ''}</div>
        <div class="change-desc">${change.reason}</div>
        ${valuesHtml}
      </div>
    `;
        list.appendChild(item);
    });

    container.appendChild(list);

    // 添加操作按钮
    const actions = document.createElement('div');
    actions.className = 'modify-actions';
    actions.innerHTML = `
    <button class="modify-btn modify-btn-confirm" id="confirmChanges">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
      确认修改，进入成本评估
    </button>
    <button class="modify-btn modify-btn-cancel" id="addMoreChanges">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="12" y1="5" x2="12" y2="19"/>
        <line x1="5" y1="12" x2="19" y2="12"/>
      </svg>
      继续修改
    </button>
  `;
    container.appendChild(actions);

    document.getElementById('confirmChanges').addEventListener('click', () => {
        confirmAndEvaluateCost();
    });

    document.getElementById('addMoreChanges').addEventListener('click', () => {
        addAssistantMessage('请继续描述您的修改需求，我会把新的变更添加到清单中。');
        chatInput.focus();
    });
}

// ============ 阶段 3：成本评估 ============
function confirmAndEvaluateCost() {
    addAssistantMessage('⏳ 正在基于修改方案计算成本变化...');
    showTyping();
    chatStatus.textContent = '计算成本...';

    goToStep(3);

    setTimeout(() => {
        hideTyping();
        chatStatus.textContent = '在线';
        renderCostReport();
        addAssistantMessage('📊 成本评估报告已生成，请在右侧查看详细信息。\n\n主要变化：\n• 材料成本有所调整\n• 工时因设计变更增加\n• 查看条形图了解各项对比\n\n您可以导出报告或继续调整方案。');
        updateQuickPrompts('cost');
    }, 2000);
}

function handleCostQuery(query) {
    const q = query.toLowerCase();
    if (q.includes('导出') || q.includes('报告')) {
        addAssistantMessage('📄 报告已生成，即将下载为 PDF 格式...\n\n（演示环境暂不支持实际下载）');
    } else if (q.includes('重新') || q.includes('返回')) {
        goToStep(1);
        addAssistantMessage('已返回检索阶段，请重新描述您的需求。');
    } else {
        addAssistantMessage('当前已完成成本评估。您可以：\n• 输入「导出报告」下载 PDF\n• 输入「返回检索」重新选择图纸\n• 或点击左上方步骤进行导航');
    }
}

function renderCostReport() {
    if (!selectedBlueprint || !currentChanges) return;

    const originalBom = selectedBlueprint.bom;
    const originalMaterialCost = originalBom.reduce((sum, item) => sum + item.qty * item.unitCost, 0);
    const originalLaborCost = selectedBlueprint.laborHours * selectedBlueprint.laborRate;
    const originalTotal = originalMaterialCost + originalLaborCost;

    const newMaterialCost = Math.round(originalMaterialCost * currentChanges.costDelta.material);
    const newLaborHours = Math.round(selectedBlueprint.laborHours * currentChanges.costDelta.labor);
    const newLaborCost = newLaborHours * selectedBlueprint.laborRate;
    const newTotal = newMaterialCost + newLaborCost;

    const materialDelta = newMaterialCost - originalMaterialCost;
    const laborDelta = newLaborCost - originalLaborCost;
    const totalDelta = newTotal - originalTotal;
    const totalDeltaPct = ((totalDelta / originalTotal) * 100).toFixed(1);

    costContent.innerHTML = `
    <div class="cost-container">
      <!-- 概览统计 -->
      <div class="cost-overview">
        <div class="cost-stat">
          <div class="cost-stat-label">原始总成本</div>
          <div class="cost-stat-value">¥${originalTotal.toLocaleString()}</div>
          <div class="cost-stat-change" style="color: var(--text-tertiary)">基准价格</div>
        </div>
        <div class="cost-stat">
          <div class="cost-stat-label">修改后总成本</div>
          <div class="cost-stat-value highlight">¥${newTotal.toLocaleString()}</div>
          <div class="cost-stat-change ${totalDelta >= 0 ? 'up' : 'down'}">
            ${totalDelta >= 0 ? '↑' : '↓'} ${totalDelta >= 0 ? '+' : ''}${totalDeltaPct}%
          </div>
        </div>
        <div class="cost-stat">
          <div class="cost-stat-label">成本变化</div>
          <div class="cost-stat-value ${totalDelta >= 0 ? '' : ''}" style="color: ${totalDelta >= 0 ? 'var(--error)' : 'var(--success)'}">
            ${totalDelta >= 0 ? '+' : ''}¥${totalDelta.toLocaleString()}
          </div>
          <div class="cost-stat-change" style="color: var(--text-tertiary)">
            工时 ${selectedBlueprint.laborHours}h → ${newLaborHours}h
          </div>
        </div>
      </div>

      <!-- 成本对比条形图 -->
      <div class="cost-section">
        <div class="cost-section-header">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="20" x2="18" y2="10"/>
            <line x1="12" y1="20" x2="12" y2="4"/>
            <line x1="6" y1="20" x2="6" y2="14"/>
          </svg>
          成本对比
        </div>
        <div class="cost-bar-container">
          <div class="cost-bar-item">
            <div class="cost-bar-label">原始材料</div>
            <div class="cost-bar-track">
              <div class="cost-bar-fill original" id="barOriginalMat" style="width: 0%"></div>
            </div>
            <div class="cost-bar-amount">¥${originalMaterialCost.toLocaleString()}</div>
          </div>
          <div class="cost-bar-item">
            <div class="cost-bar-label">修改后材料</div>
            <div class="cost-bar-track">
              <div class="cost-bar-fill modified" id="barNewMat" style="width: 0%"></div>
            </div>
            <div class="cost-bar-amount">¥${newMaterialCost.toLocaleString()}</div>
          </div>
          <div class="cost-bar-item">
            <div class="cost-bar-label">原始工时</div>
            <div class="cost-bar-track">
              <div class="cost-bar-fill original" id="barOriginalLabor" style="width: 0%"></div>
            </div>
            <div class="cost-bar-amount">¥${originalLaborCost.toLocaleString()}</div>
          </div>
          <div class="cost-bar-item">
            <div class="cost-bar-label">修改后工时</div>
            <div class="cost-bar-track">
              <div class="cost-bar-fill modified" id="barNewLabor" style="width: 0%"></div>
            </div>
            <div class="cost-bar-amount">¥${newLaborCost.toLocaleString()}</div>
          </div>
        </div>
      </div>

      <!-- BOM 明细表 -->
      <div class="cost-section">
        <div class="cost-section-header">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
          BOM 材料明细
        </div>
        <table class="cost-table">
          <thead>
            <tr>
              <th>零件名称</th>
              <th>材料</th>
              <th>数量</th>
              <th>单价</th>
              <th>小计</th>
              <th>状态</th>
            </tr>
          </thead>
          <tbody>
            ${renderBomRows(originalBom, currentChanges.changes)}
          </tbody>
        </table>
      </div>

      <!-- 操作按钮 -->
      <div class="cost-actions">
        <button class="cost-action-btn primary" id="exportReport">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          导出成本报告
        </button>
        <button class="cost-action-btn secondary" id="restartFlow">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="1 4 1 10 7 10"/>
            <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
          </svg>
          重新开始
        </button>
      </div>
    </div>
  `;

    // 条形图动画
    const maxVal = Math.max(originalMaterialCost, newMaterialCost, originalLaborCost, newLaborCost);
    setTimeout(() => {
        document.getElementById('barOriginalMat').style.width = `${(originalMaterialCost / maxVal) * 100}%`;
        document.getElementById('barNewMat').style.width = `${(newMaterialCost / maxVal) * 100}%`;
        document.getElementById('barOriginalLabor').style.width = `${(originalLaborCost / maxVal) * 100}%`;
        document.getElementById('barNewLabor').style.width = `${(newLaborCost / maxVal) * 100}%`;
    }, 300);

    // 绑定事件
    document.getElementById('exportReport').addEventListener('click', () => {
        addAssistantMessage('📄 成本报告已导出！\n\n（演示环境，实际产品将生成PDF文件）');
    });

    document.getElementById('restartFlow').addEventListener('click', () => {
        selectedBlueprint = null;
        currentChanges = null;
        goToStep(1);
        searchResults.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
            <line x1="8" y1="21" x2="16" y2="21"/>
            <line x1="12" y1="17" x2="12" y2="21"/>
          </svg>
        </div>
        <h3>在左侧输入您的需求</h3>
        <p>用自然语言描述您需要的图纸类型，智能助手将为您检索匹配方案</p>
      </div>
    `;
        searchCount.textContent = '';
        addAssistantMessage('🔄 已重置。请重新描述您需要的图纸类型。');
        updateQuickPrompts('init');
    });
}

function renderBomRows(bom, changes) {
    let rows = bom.map(item => {
        const changeInfo = changes.find(c => item.name.includes(c.part) || c.part.includes(item.name));
        const rowClass = changeInfo ? 'changed-row' : '';
        const statusText = changeInfo ? '已变更' : '—';
        return `
      <tr class="${rowClass}">
        <td>${item.name}</td>
        <td>${changeInfo && changeInfo.new && changeInfo.field === '材料' ? changeInfo.new : item.material}</td>
        <td>${item.qty}</td>
        <td>¥${item.unitCost}</td>
        <td>¥${(item.qty * item.unitCost).toLocaleString()}</td>
        <td>${statusText}</td>
      </tr>
    `;
    });

    // 新增零件
    const addedParts = changes.filter(c => c.type === 'add');
    addedParts.forEach(part => {
        const alreadyInBom = bom.some(item => item.name.includes(part.part) || part.part.includes(item.name));
        if (!alreadyInBom) {
            rows.push(`
        <tr class="new-row">
          <td>${part.part}</td>
          <td>${part.new}</td>
          <td>1</td>
          <td>¥—</td>
          <td>—</td>
          <td>新增</td>
        </tr>
      `);
        }
    });

    return rows.join('');
}

// ============ 步骤切换 ============
function goToStep(step) {
    currentStep = step;

    // 更新步骤指示器
    document.querySelectorAll('.step').forEach(el => {
        const s = parseInt(el.dataset.step);
        el.classList.remove('active', 'completed');
        if (s === step) el.classList.add('active');
        else if (s < step) el.classList.add('completed');
    });

    // 更新连接线
    document.querySelectorAll('.step-connector').forEach((el, idx) => {
        if (idx < step - 1) {
            el.classList.add('completed');
        } else {
            el.classList.remove('completed');
        }
    });

    // 切换内容视图
    const views = { 1: 'searchView', 2: 'modifyView', 3: 'costView' };
    document.querySelectorAll('.content-view').forEach(v => v.classList.remove('active'));
    document.getElementById(views[step]).classList.add('active');

    // 更新输入框占位符
    const placeholders = {
        1: '描述您的需求，例如：我需要一个减速齿轮箱的图纸...',
        2: '描述修改需求，例如：把扭矩提高到300N·m...',
        3: '输入"导出报告"或"返回检索"...'
    };
    chatInput.placeholder = placeholders[step];
}

function updateQuickPrompts(phase) {
    const promptSets = {
        init: ['减速齿轮箱', '换热器图纸', '电机支架设计', '高扭矩传动方案'],
        search: ['查看第一个图纸的详情', '选择匹配度最高的', '还有其他类型吗'],
        modify: ['提升扭矩到300N·m', '箱体改用铝合金', '增加防水密封', '提高传动比'],
        confirm: ['确认修改', '我还想改其他地方', '取消修改'],
        cost: ['导出报告', '返回修改', '重新开始']
    };

    const prompts = promptSets[phase] || promptSets.init;
    quickPrompts.innerHTML = prompts.map(p =>
        `<button class="quick-prompt" data-text="${p}">${p}</button>`
    ).join('');
}
