// 穿搭数据
const outfits = {
    all: [], // 将由下面的分类自动汇总
    daily: [
        { icons: ['👕', '👖', '👟'], name: '白色T恤 + 蓝色牛仔裤 + 小白鞋', tag: '🍃 经典日常，怎么穿都不会错' },
        { icons: ['🧶', '👖', '👟'], name: '灰色卫衣 + 束脚裤 + 运动鞋', tag: '🏠 舒适居家，也适合出门买菜' },
        { icons: ['👕', '👖', '👟'], name: '格子衬衫 + 黑色长裤 + 帆布鞋', tag: '📖 学院风，适合日常上课/通勤' },
        { icons: ['👕', '🩳', '👟'], name: '纯色POLO衫 + 藏青短裤 + 乐福鞋', tag: '☀️ 清爽夏日，适合周末散步' },
        { icons: ['🧶', '👖', '👟'], name: '米色针织衫 + 深灰休闲裤 + 板鞋', tag: '☕ 温柔质感，适合安静的午后' },
        { icons: ['👕', '👖', '👟'], name: '条纹长袖 + 军绿工装裤 + 踢不烂', tag: '🧱 潮流工装，日常出行很有型' },
        { icons: ['🧥', '👖', '👟'], name: '薄款教练夹克 + 黑色牛仔裤 + 运动鞋', tag: '🛹 街头运动风，少年感十足' }
    ],
    work: [
        { icons: ['👔', '👖', '👞'], name: '深蓝西装 + 同色西裤 + 棕色皮鞋', tag: '💼 专业正式，职场精英范' },
        { icons: ['👔', '👖', '👞'], name: '白衬衫 + 灰色西裤 + 黑皮鞋', tag: '📝 沉稳低调，适合面试/会议' },
        { icons: ['🧥', '👖', '👞'], name: '深色风衣 + 休闲西裤 + 皮鞋', tag: '🕵️ 职场干练，秋冬职场首选' },
        { icons: ['👔', '👖', '👞'], name: '浅蓝衬衫 + 深色休闲裤 + 乐福鞋', tag: '💼 Business Casual，轻松职场风' },
        { icons: ['🧥', '👔', '👞'], name: '灰色西装马甲 + 白衬衫 + 西裤', tag: '🤵 精致绅士，适合重要商务场合' },
        { icons: ['🧥', '👖', '👞'], name: '立领夹克 + 深色直筒裤 + 德比鞋', tag: '📏 极简商务，干净利落' }
    ],
    date: [
        { icons: ['🧥', '👖', '👞'], name: '皮夹克 + 黑色紧身裤 + 马丁靴', tag: '🎸 酷帅有型，约会吸睛首选' },
        { icons: ['🧶', '👖', '👟'], name: '粉色卫衣 + 白色长裤 + 板鞋', tag: '💖 甜系男孩，约会倍显温柔' },
        { icons: ['🧥', '👖', '👟'], name: '牛仔外套 + 卡其裤 + 复古运动鞋', tag: '🎬 阳光大方，适合看电影/聚餐' },
        { icons: ['🧥', '👖', '👞'], name: '驼色大衣 + 高领毛衣 + 西裤', tag: '❄️ 暖男风格，冬季浪漫约会' },
        { icons: ['👕', '👖', '👞'], name: '印花衬衫 + 九分裤 + 帆船鞋', tag: '🏖️ 假日度假风，适合户外约会' },
        { icons: ['🧥', '👖', '👟'], name: '棒球服 + 灰色运动裤 + 乔丹鞋', tag: '🏀 运动活力，带她去游乐园吧' }
    ],
    mine: [] // 用户的个人衣橱
};

// 自动汇总所有穿搭到 all 类别
function updateAllOutfits() {
    outfits.all = [...outfits.daily, ...outfits.work, ...outfits.date, ...outfits.mine];
}

// 从本地存储加载用户单品
function loadUserItems() {
    const saved = localStorage.getItem('userOutfits');
    if (saved) {
        outfits.mine = JSON.parse(saved);
    }
    updateAllOutfits();
}

let currentStyle = 'daily';
let currentOutfit = null; // 记录当前显示的穿搭对象

// 初始化页面
document.addEventListener('DOMContentLoaded', () => {
    loadUserItems();

    // 处理登录逻辑
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // 模拟登录成功
            window.location.href = 'index.html';
        });
    }

    // 弹窗逻辑
    const modal = document.getElementById('uploadModal');
    const openBtn = document.getElementById('openUploadBtn');
    const closeBtn = document.querySelector('.close');

    const wardrobeModal = document.getElementById('wardrobeModal');
    const wardrobeClose = document.querySelector('.wardrobe-close');

    if (openBtn) {
        openBtn.onclick = () => modal.style.display = "block";
    }
    if (closeBtn) {
        closeBtn.onclick = () => modal.style.display = "none";
    }
    if (wardrobeClose) {
        wardrobeClose.onclick = () => wardrobeModal.style.display = "none";
    }
    window.onclick = (event) => {
        if (event.target == modal) modal.style.display = "none";
        if (event.target == wardrobeModal) wardrobeModal.style.display = "none";
    }

    // 上传表单逻辑
    const uploadForm = document.getElementById('uploadForm');
    if (uploadForm) {
        uploadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('itemName').value;
            const style = document.getElementById('itemStyle').value;
            const partIndex = parseInt(document.getElementById('itemPart').value);
            const tag = document.getElementById('itemTag').value;
            const emoji = document.querySelector('input[name="emoji"]:checked').value;

            // 构造图标数组：只在选中的部位放入图标，其他部位留空 [上衣, 下装, 鞋子, 配饰]
            const icons = ['', '', '', ''];
            icons[partIndex] = emoji;

            // 构造新的穿搭项
            const newItem = {
                id: Date.now(),
                icons: icons,
                name: name, // 直接使用单品名称
                tag: `${tag}`,
                style: style,
                isUserItem: true
            };

            // 保存到我的衣橱
            outfits.mine.push(newItem);
            localStorage.setItem('userOutfits', JSON.stringify(outfits.mine));
            
            // 更新汇总并提示
            updateAllOutfits();
            alert('添加成功！已放入“我的衣橱”');
            uploadForm.reset();
            modal.style.display = "none";
            
            // 如果衣橱弹窗开着，刷新它
            if (wardrobeModal.style.display === 'block') {
                renderWardrobeList();
            }
        });
    }

    // 处理删除逻辑
    const deleteBtn = document.getElementById('deleteItemBtn');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', () => {
            if (currentOutfit && currentOutfit.isUserItem) {
                if (confirm('确定要删除这件单品吗？')) {
                    deleteUserItem(currentOutfit.id);
                    // 重新生成一个
                    generateOutfit();
                }
            }
        });
    }

    // 处理生成逻辑
    const generateBtn = document.getElementById('generateBtn');
    if (generateBtn) {
        generateBtn.addEventListener('click', () => {
            generateOutfit();
        });
    }

    // 处理筛选逻辑
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const style = btn.dataset.style;
            
            if (style === 'mine') {
                // 如果点击“我的衣橱”，显示列表弹窗
                renderWardrobeList();
                wardrobeModal.style.display = 'block';
                return; // 不切换主页面的 generate 状态
            }

            // 切换激活状态
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // 更新当前风格并生成
            currentStyle = style;
            generateOutfit();
        });
    });

    // 初始生成一次
    generateOutfit();
});

function deleteUserItem(id) {
    // 从 mine 中删除
    outfits.mine = outfits.mine.filter(item => item.id !== id);
    localStorage.setItem('userOutfits', JSON.stringify(outfits.mine));
    
    // 更新汇总
    updateAllOutfits();
}

function renderWardrobeList() {
    const listContainer = document.getElementById('wardrobeList');
    const emptyMsg = document.getElementById('wardrobeEmpty');
    
    listContainer.innerHTML = '';
    
    if (outfits.mine.length === 0) {
        emptyMsg.style.display = 'block';
        return;
    }
    
    emptyMsg.style.display = 'none';
    
    outfits.mine.forEach(item => {
        const icon = item.icons.find(i => i !== '') || '❓';
        const styleName = {
            daily: '日常',
            work: '职场',
            date: '约会'
        }[item.style] || '其他';

        const itemEl = document.createElement('div');
        itemEl.className = 'wardrobe-item';
        itemEl.innerHTML = `
            <span class="item-delete" data-id="${item.id}">&times;</span>
            <span class="item-icon">${icon}</span>
            <span class="item-name">${item.name}</span>
            <span class="item-style-tag">${styleName}</span>
        `;
        
        // 点击删除
        itemEl.querySelector('.item-delete').onclick = (e) => {
            e.stopPropagation();
            if (confirm(`确定要删除“${item.name}”吗？`)) {
                deleteUserItem(item.id);
                renderWardrobeList();
                
                // 如果主页面正好显示这个，刷新一下
                if (currentOutfit && currentOutfit.id === item.id) {
                    generateOutfit();
                }
            }
        };

        // 点击项目可以在主页面显示（可选功能，让用户更方便查看）
        itemEl.onclick = () => {
            currentOutfit = item;
            displayOutfit(item);
            document.getElementById('wardrobeModal').style.display = 'none';
            
            // 同时也把筛选状态切到“我的衣橱”虽然不常用
            const filterBtns = document.querySelectorAll('.filter-btn');
            filterBtns.forEach(b => {
                b.classList.remove('active');
                if (b.dataset.style === 'mine') b.classList.add('active');
            });
            currentStyle = 'mine';
        };

        listContainer.appendChild(itemEl);
    });
}

function displayOutfit(outfit) {
    const topIcon = document.getElementById('topIcon');
    const bottomIcon = document.getElementById('bottomIcon');
    const shoeIcon = document.getElementById('shoeIcon');
    const accIcon = document.getElementById('accIcon');
    const outfitName = document.getElementById('outfitName');
    const tagText = document.getElementById('tagText');
    const deleteContainer = document.getElementById('deleteContainer');

    if (topIcon && outfit) {
        // 添加动画效果
        const displayArea = document.querySelector('.display-area');
        displayArea.style.opacity = '0';
        
        setTimeout(() => {
            topIcon.textContent = outfit.icons[0] || '';
            bottomIcon.textContent = outfit.icons[1] || '';
            shoeIcon.textContent = outfit.icons[2] || '';
            accIcon.textContent = outfit.icons[3] || '';
            
            // 隐藏没有图标的元素
            topIcon.style.display = outfit.icons[0] ? 'inline' : 'none';
            bottomIcon.style.display = outfit.icons[1] ? 'inline' : 'none';
            shoeIcon.style.display = outfit.icons[2] ? 'inline' : 'none';
            accIcon.style.display = outfit.icons[3] ? 'inline' : 'none';

            outfitName.textContent = outfit.name;
            tagText.textContent = outfit.isUserItem ? `🏠 我的单品: ${outfit.tag}` : outfit.tag;
            
            // 如果是用户上传的单品，显示删除按钮
            if (outfit.isUserItem) {
                deleteContainer.style.display = 'block';
            } else {
                deleteContainer.style.display = 'none';
            }
            
            displayArea.style.opacity = '1';
        }, 200);
    }
}

function generateOutfit() {
    const list = outfits[currentStyle];
    
    // 如果“我的衣橱”为空
    if (list.length === 0 && currentStyle === 'mine') {
        document.getElementById('deleteContainer').style.display = 'none';
        // 不再弹出 alert，因为现在点击“我的衣橱”会显示空列表
        return;
    }

    const randomIndex = Math.floor(Math.random() * list.length);
    const outfit = list[randomIndex];
    currentOutfit = outfit; // 记录当前穿搭
    displayOutfit(outfit);
}

// 样式：添加简单的淡入淡出动画
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .display-area {
            transition: opacity 0.3s ease-in-out;
        }
    </style>
`);
