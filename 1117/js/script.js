// 打字机效果
const typewriter = document.querySelector('.typewriter');
if (typewriter) {
    const text = typewriter.textContent;
    typewriter.textContent = '';
    let index = 0;

    function typeEffect() {
        if (index < text.length) {
            typewriter.textContent += text.charAt(index);
            index++;
            setTimeout(typeEffect, 100);
        }
    }

    typeEffect();
}

// 镜像切换逻辑
const leverSwitch = document.querySelector('#lever-switch');
if (leverSwitch) {
    leverSwitch.addEventListener('change', (event) => {
        const isChecked = event.target.checked;
        const gridItems = document.querySelectorAll('.grid-item');

        gridItems.forEach(item => {
            if (isChecked) {
                item.classList.add('hidden');
                item.classList.remove('visible');
            } else {
                item.classList.add('visible');
                item.classList.remove('hidden');
            }
        });
    });
}

const illustrations = [
    {
        id: "001",
        title: "八股韵墨",
        year: "2024",
        concept: "新中式美学与色彩的表达...",
        path: "nfu-practices-pages-personal-profile-main-c1/assets/illustration/001.png"
    },
    {
        id: "002",
        title: "蜂蛇青毒",
        year: "2024",
        concept: "新中式美学与色彩的表达...",
        path: "nfu-practices-pages-personal-profile-main-c1/assets/illustration/002.jpg"
    },
    {
        id: "003",
        title: "八股韵墨-现代形象插画",
        year: "2024",
        concept: "日式美学为基底，描绘出角色在画面中的立体表达...",
        path: "nfu-practices-pages-personal-profile-main-c1/assets/illustration/003.png"
    },
    {
        id: "004",
        title: "中世纪骑士",
        year: "2024",
        concept: "以古典欧洲为背景，描绘出骑士在战斗中的英勇形象...",
        path: "nfu-practices-pages-personal-profile-main-c1/assets/illustration/004.jpg"
    },
    {
        id: "005",
        title: "铸造坊手提灯",
        year: "2025",
        concept: "以古典欧洲为背景，描绘出手提灯的细节和质感...",
        path: "nfu-practices-pages-personal-profile-main-c1/assets/illustration/005.jpg"
    },
    {
        id: "006",
        title: "昏暗的黑夜下",
        year: "2025",
        concept: "以古典欧洲为背景，描绘出黑云压城，皇城山脚下的村庄...",
        path: "nfu-practices-pages-personal-profile-main-c1/assets/illustration/006.jpg"
    },
    {
        id: "007",
        title: "六人摇滚乐队",
        year: "2025",
        concept: "打造一支六人摇滚乐队的系列化三头身Q版IP形象...",
        path: "nfu-practices-pages-personal-profile-main-c1/assets/illustration/007.jpg"
    }
];

const products = [
    {
        id: "p001",
        name: "卫衣",
        category: "周边衍生",
        desc: "乐队卫衣，以暗夜星辰为主题...",
        specs: "材质：棉质",
        path: "nfu-practices-pages-personal-profile-main-c1/assets/product/002.png"
    },
    {
        id: "p002",
        name: "海报",
        category: "周边衍生",
        desc: "以乐队为主题，融入哥特摇滚与赛博朋克元素...",
        specs: "材质：纸张",
        path: "nfu-practices-pages-personal-profile-main-c1/assets/product/003.png"
    },
    {
        id: "p003",
        name: "贴纸",
        category: "周边衍生",
        desc: "以乐队为主题，融入哥特摇滚与赛博朋克元素...",
        specs: "材质：纸质",
        path: "nfu-practices-pages-personal-profile-main-c1/assets/product/004.png"
    },
    {
        id: "p004",
        name: "硬色纸cd",
        category: "周边衍生",
        desc: "以乐队为主题，融入哥特摇滚与赛博朋克元素...",
        specs: "材质：纸质",
        path: "nfu-practices-pages-personal-profile-main-c1/assets/product/cd.png"
    }
];

function renderIllustrations() {
    const container = document.getElementById('illustration-grid');
    illustrations.forEach(illustration => {
        const figure = document.createElement('figure');
        const img = document.createElement('img');
        img.src = illustration.path;
        img.alt = illustration.concept;

        const caption = document.createElement('figcaption');
        caption.textContent = `${illustration.title} (${illustration.year}) - ${illustration.concept}`;

        figure.appendChild(img);
        figure.appendChild(caption);
        container.appendChild(figure);
    });
}

function renderProducts() {
    const container = document.getElementById('product-grid');
    products.forEach(product => {
        const div = document.createElement('div');
        div.className = 'product-card';

        const img = document.createElement('img');
        img.src = product.path;
        img.alt = product.desc;

        const name = document.createElement('h2');
        name.textContent = product.name;

        const desc = document.createElement('p');
        desc.textContent = product.desc;

        const specs = document.createElement('p');
        specs.textContent = product.specs;

        div.appendChild(img);
        div.appendChild(name);
        div.appendChild(desc);
        div.appendChild(specs);
        container.appendChild(div);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('illustration-grid')) {
        renderIllustrations();
    }
    if (document.getElementById('product-grid')) {
        renderProducts();
    }
});