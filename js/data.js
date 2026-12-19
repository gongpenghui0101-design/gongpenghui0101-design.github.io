// =========================================
// 作品数据 —— 在这里添加/修改你的产品作品
// =========================================
//
// 【怎么添加一个新产品】
// 1. 在 images/ 下新建一个文件夹，比如 images/my-product/
// 2. 把这个产品的所有设计图放进去，按顺序命名：01.jpg, 02.jpg, 03.jpg ...
//    （亚马逊产品建议：01=主图 02起=A+页面；独立站产品：01=首屏，之后依次是各页面）
// 3. 在下面 PROJECTS 数组里复制一条记录，改成你的产品信息
// 4. 告诉助手重新部署即可
//
// 字段说明：
//   type: 'amazon'（亚马逊）或 'independent'（独立站）
//   title: 产品名称
//   subtitle: 一句话副标题（类目/卖点）
//   desc: 项目描述（详情页里展示）
//   tags: 标签数组
//   images: 图片数组，可以是字符串（自动编号），也可以是 {src, cap} 带说明文字
//     第一张会自动作为卡片封面
//
// 【仅亚马逊产品】额外字段（可选）：
//   mainCount: 前几张是主图（默认 1），其余的自动归入 A+ 长图区
//   bullets: 模拟亚马逊页面的五点描述（英文卖点，可选）
//   price: 模拟价格数字（可选，默认 99）
//   aplusTitle: A+ 区块标题（可选，默认 'Product Description'）
//
// 【主页文案】在线编辑器「主页文案」面板修改后导出，部署时会覆盖这里
// 【工作经历】结构化简历数据，每条包含 company / period / role / desc
// 在编辑器「工作经历」面板可添加/编辑/删除
const EXPERIENCES = [
    {
        company: '熹杨科技有限公司',
        period: '2025.4-至今',
        role: '视觉设计师',
        desc: '1. 负责激光雕刻机产品全流程视觉设计，独立完成新品从立项到上线的全部图片输出，包括官网（独立站）首页 KV、产品详情页、卖点模块、应用场景、广告 Banner、营销海报及社媒宣传素材等，确保产品视觉风格统一及高质量交付。\n2. 主导产品视觉方案策划，围绕金属彩雕、水晶内雕、玻璃雕刻、木材深雕、亚克力切割等核心应用场景，完成卖点梳理、创意构思、场景搭建、3D 渲染、后期合成及页面展示设计，全面支撑新品上市及海外营销推广。\n3. 与产品、研发、运营及摄影团队协同推进项目，根据产品定位及市场需求持续优化产品展示方式，结合实拍视频、渲染、AI 场景等多种素材整合，提升产品视觉表现力及品牌专业形象。\n4. 运用 AI 辅助完成产品概念图、场景搭建及营销视觉方案探索，提升创意效率并缩短设计交付周期。'
    },
    {
        company: '盖亚拓扑网路科技',
        period: '2023.5-2025.3',
        role: '亚马逊设计师',
        desc: '1.负责亚马逊产品上市前的视觉策划与设计方案制定，围绕产品定位、竞品分析及用户需求，规划产品主视觉、卖点呈现及整体页面视觉风格。\n独立完成加热杯垫、毛球修剪器、桌面风扇等小家电产品的 主图、A+ 页面\n2.负责亚马逊品牌店铺整体视觉设计与迭代，包括首页、活动专题页及品牌展示页面'
    },
    {
        company: '英普利科技',
        period: '2022.2-2023.3',
        role: '淘宝美工',
        desc: '1、新品渲染，及前期详情规划（冲牙器，电动牙刷，雾化洗眼仪器）\n1、天猫，京东，小米,小米有品日常店铺图片及推广图制作\n3、日常活动，大促页面制作，店铺装修'
    },
    {
        company: '麦虫科技有限公司',
        period: '2019.5-2021.11',
        role: '淘宝设计',
        desc: '1、 行车记录仪和3C类产品建模渲染\n2、 商品详情页主图制作\n3、 日常直通车图优化，活动图制作'
    }
];

const POSTERS = [
    {
        title: 'Prime Day Deals Week',
        cat: '',
        src: 'images/posters/01.jpg',
        w: 1600,
        h: 640
    },
    {
        title: '手持焊机海报',
        cat: '',
        src: 'images/posters/02.jpg',
        w: 1600,
        h: 900
    },
    {
        title: '跨年海报',
        cat: '',
        src: 'images/posters/03.jpg',
        w: 1600,
        h: 640
    },
    {
        title: '亚马逊产品海报',
        cat: '',
        src: 'images/posters/04.jpg',
        w: 1600,
        h: 855
    },
    {
        title: '激光雕刻机产品海报',
        cat: '',
        src: 'images/posters/05.jpg',
        w: 1600,
        h: 900
    },
    {
        title: '加热杯垫海报',
        cat: '',
        src: 'images/posters/06.jpg',
        w: 1600,
        h: 820
    },
    {
        title: '暖手宝海报',
        cat: '',
        src: 'images/posters/07.jpg',
        w: 1600,
        h: 656
    },
    {
        title: '雕刻作品展示',
        cat: '',
        src: 'images/posters/08.jpg',
        w: 1600,
        h: 842
    },
    {
        title: '雕刻作品展示',
        cat: '',
        src: 'images/posters/09.jpg',
        w: 1600,
        h: 842
    },
    {
        title: '手持焊机海报',
        cat: '',
        src: 'images/posters/10.jpg',
        w: 1600,
        h: 900
    },
    {
        title: '手持焊机海报',
        cat: '',
        src: 'images/posters/11.jpg',
        w: 1600,
        h: 900
    },
    {
        title: '手持焊机海报',
        cat: '',
        src: 'images/posters/12.jpg',
        w: 1600,
        h: 900
    },
    {
        title: '框架机海报',
        cat: '',
        src: 'images/posters/13.jpg',
        w: 1600,
        h: 686
    },
    {
        title: '框架机海报',
        cat: '',
        src: 'images/posters/14.jpg',
        w: 1600,
        h: 667
    },
    {
        title: '手持焊机海报',
        cat: '',
        src: 'images/posters/15.jpg',
        w: 1600,
        h: 900
    },
    {
        title: '手持焊机海报',
        cat: '',
        src: 'images/posters/16.jpg',
        w: 1600,
        h: 900
    },
    {
        title: 'ai场景应用',
        cat: '',
        src: 'images/posters/17.jpg',
        w: 1600,
        h: 899
    },
    {
        title: 'ai场景应用',
        cat: '',
        src: 'images/posters/18.jpg',
        w: 1600,
        h: 667
    },
    {
        title: '',
        cat: '',
        src: 'images/posters/19.jpg',
        w: 1600,
        h: 842
    },
    {
        title: 'icube海报',
        cat: '',
        src: 'images/posters/20.jpg',
        w: 1600,
        h: 900
    },
    {
        title: 'icube海报',
        cat: '',
        src: 'images/posters/21.jpg',
        w: 1500,
        h: 900
    },
    {
        title: '',
        cat: '',
        src: 'images/posters/01.jpg',
        w: 1600,
        h: 643
    },
    {
        title: '',
        cat: '',
        src: 'images/posters/02.jpg',
        w: 1600,
        h: 640
    }
];

const SITE_TEXT = {
    heroNameEn: '龚鹏辉',
    heroNameCn: '视觉设计师',
    heroTagline: '拥有7年视觉设计经验、亚马逊及独立站视觉设计经验\n熟练使用 Photoshop、C4D、Octane Render 等设计软件，并将 AI 工具融入创意概念、场景搭建及广告视觉设计，有效提升创意效率与视觉品质。',
    heroLocation: '📍 Shenzhen · 中国',
    heroYears: '7+ Years',
    aboutLead: '拥有7年视觉设计经验，专注于亚马逊产品视觉与独立站品牌设计。从产品主图到 A+ Content，从品牌首页到全站页面，用视觉语言构建产品价值。善用模块化思维拆解设计任务，让每个页面都为转化服务；深耕家居、3C、美妆、服饰等多个类目，理解不同平台的视觉语言差异。',
    contactTitle: '15879072762',
    contactText: '无论是亚马逊视觉还是独立站项目，欢迎随时联系，期待与你合作。',
    contactEmail: '2641552019@qq.com',
    contactWechat: 'gph1999GGG',
    contactLocation: '深圳 · 中国',
};

const PROJECTS = [

    {
        id: 'demo-amazon-2',
        type: 'amazon',
        title: '毛球修剪器',
        subtitle: '3C数码 · 主图 + A+ 全套设计',
        mainCount: 6,
        images: [
            { src: 'images/demo-amazon-2/01.jpg', cap: '主图' },
            { src: 'images/demo-amazon-2/02.jpg', cap: '主图' },
            { src: 'images/demo-amazon-2/03.jpg', cap: '主图' },
            { src: 'images/demo-amazon-2/04.jpg', cap: '主图' },
            { src: 'images/demo-amazon-2/05.jpg', cap: '主图' },
            { src: 'images/demo-amazon-2/06.jpg', cap: '主图' },
            { src: 'images/demo-amazon-2/07.jpg', cap: 'A+ Content' },
            { src: 'images/demo-amazon-2/08.jpg', cap: 'A+ Content' },
            { src: 'images/demo-amazon-2/09.jpg', cap: 'A+ Content' },
            { src: 'images/demo-amazon-2/10.jpg', cap: 'A+ Content' },
            { src: 'images/demo-amazon-2/11.jpg', cap: 'A+ Content' },
            { src: 'images/demo-amazon-2/12.jpg', cap: 'A+ Content' },
            { src: 'images/demo-amazon-2/13.jpg', cap: 'A+ Content' },
            { src: 'images/demo-amazon-2/14.jpg', cap: 'A+ Content' },
            { src: 'images/demo-amazon-2/15.jpg', cap: 'A+ Content' },
            { src: 'images/demo-amazon-2/16.jpg', cap: 'A+ Content' }
        ]
    },

    {
        id: 'demo-web-1',
        type: 'independent',
        title: 'E1激光雕刻机',
        subtitle: '品牌 · 产品页面设计',
        mainCount: 19,
        url: 'https://www.sculpfun.com/products/sculpfun-e1-enclosed-dual-laser-engraving-machine?variant=47494654427314',
        tags: ['独立站', '产品页面设计'],
        pageBlocks: [{ label: '整页长图', count: 7 }],
        images: [
            { src: 'images/demo-web-1/01.jpg', cap: '主图' },
            { src: 'images/demo-web-1/02.jpg', cap: '主图' },
            { src: 'images/demo-web-1/03.jpg', cap: '主图' },
            { src: 'images/demo-web-1/04.jpg', cap: '主图' },
            { src: 'images/demo-web-1/05.jpg', cap: '主图' },
            { src: 'images/demo-web-1/06.jpg', cap: '主图' },
            { src: 'images/demo-web-1/07.jpg', cap: '主图' },
            { src: 'images/demo-web-1/08.jpg', cap: '主图' },
            { src: 'images/demo-web-1/09.jpg', cap: '主图' },
            { src: 'images/demo-web-1/10.jpg', cap: '主图' },
            { src: 'images/demo-web-1/11.jpg', cap: '主图' },
            { src: 'images/demo-web-1/12.jpg', cap: '主图' },
            { src: 'images/demo-web-1/13.jpg', cap: '主图' },
            { src: 'images/demo-web-1/14.jpg', cap: '主图' },
            { src: 'images/demo-web-1/15.jpg', cap: '主图' },
            { src: 'images/demo-web-1/16.jpg', cap: '主图' },
            { src: 'images/demo-web-1/17.jpg', cap: '主图' },
            { src: 'images/demo-web-1/18.jpg', cap: '主图' },
            { src: 'images/demo-web-1/19.jpg', cap: '主图' },
            { src: 'images/demo-web-1/20.jpg', cap: '整页长图' },
            { src: 'images/demo-web-1/21.jpg', cap: '整页长图' },
            { src: 'images/demo-web-1/22.jpg', cap: '整页长图' },
            { src: 'images/demo-web-1/23.jpg', cap: '整页长图' },
            { src: 'images/demo-web-1/24.jpg', cap: '整页长图' },
            { src: 'images/demo-web-1/25.jpg', cap: '整页长图' },
            { src: 'images/demo-web-1/26.jpg', cap: '整页长图' },
        ]
    },

    {
        id: 'p_mt2de2t2lzeb',
        type: 'amazon',
        title: '加热杯垫',
        subtitle: '3C数码 · 主图 + A+ 全套设计',
        mainCount: 6,
        images: [
            { src: 'images/p_mt2de2t2lzeb/01.jpg', cap: '主图' },
            { src: 'images/p_mt2de2t2lzeb/02.jpg', cap: '主图' },
            { src: 'images/p_mt2de2t2lzeb/03.jpg', cap: '主图' },
            { src: 'images/p_mt2de2t2lzeb/04.jpg', cap: '主图' },
            { src: 'images/p_mt2de2t2lzeb/05.jpg', cap: '主图' },
            { src: 'images/p_mt2de2t2lzeb/06.jpg', cap: '主图' },
            { src: 'images/p_mt2de2t2lzeb/07.jpg', cap: 'A+ Content' },
            { src: 'images/p_mt2de2t2lzeb/08.jpg', cap: 'A+ Content' },
            { src: 'images/p_mt2de2t2lzeb/09.jpg', cap: 'A+ Content' },
            { src: 'images/p_mt2de2t2lzeb/10.jpg', cap: 'A+ Content' },
            { src: 'images/p_mt2de2t2lzeb/11.jpg', cap: 'A+ Content' },
            { src: 'images/p_mt2de2t2lzeb/12.jpg', cap: 'A+ Content' },
            { src: 'images/p_mt2de2t2lzeb/13.jpg', cap: 'A+ Content' },
            { src: 'images/p_mt2de2t2lzeb/14.jpg', cap: 'A+ Content' },
            { src: 'images/p_mt2de2t2lzeb/15.jpg', cap: 'A+ Content' },
            { src: 'images/p_mt2de2t2lzeb/16.jpg', cap: 'A+ Content' }
        ]
    },

    {
        id: 'p_mt2e1w2c75vn',
        type: 'amazon',
        title: '猫爪加热杯垫',
        subtitle: '3C数码 · 主图',
        mainCount: 6,
        images: [
            { src: 'images/p_mt2e1w2c75vn/01.jpg', cap: '主图' },
            { src: 'images/p_mt2e1w2c75vn/02.jpg', cap: '主图' },
            { src: 'images/p_mt2e1w2c75vn/03.jpg', cap: '主图' },
            { src: 'images/p_mt2e1w2c75vn/04.jpg', cap: '主图' },
            { src: 'images/p_mt2e1w2c75vn/05.jpg', cap: '主图' },
            { src: 'images/p_mt2e1w2c75vn/06.jpg', cap: '主图' }
        ]
    },

    {
        id: 'p_mt2elfpnkh14',
        type: 'amazon',
        title: '吸尘器',
        subtitle: '3C数码 · 主图',
        mainCount: 7,
        images: [
            { src: 'images/p_mt2elfpnkh14/01.jpg', cap: '主图' },
            { src: 'images/p_mt2elfpnkh14/02.jpg', cap: '主图' },
            { src: 'images/p_mt2elfpnkh14/03.jpg', cap: '主图' },
            { src: 'images/p_mt2elfpnkh14/04.jpg', cap: '主图' },
            { src: 'images/p_mt2elfpnkh14/05.jpg', cap: '主图' },
            { src: 'images/p_mt2elfpnkh14/06.jpg', cap: '主图' },
            { src: 'images/p_mt2elfpnkh14/07.jpg', cap: '主图' }
        ]
    },

    {
        id: 'p_mtjs1n63gmbn',
        type: 'independent',
        title: 'V12紫光雕刻机',
        subtitle: '品牌 · 产品页面设计',
        mainCount: 17,
        url: 'https://www.sculpfun.com/products/sculpfun-v12?variant=47960126685362',
        pageBlocks: [{ label: '', count: 10 }],
        images: [
            { src: 'images/p_mtjs1n63gmbn/01.jpg', cap: '主图' },
            { src: 'images/p_mtjs1n63gmbn/02.jpg', cap: '主图' },
            { src: 'images/p_mtjs1n63gmbn/03.jpg', cap: '主图' },
            { src: 'images/p_mtjs1n63gmbn/04.jpg', cap: '主图' },
            { src: 'images/p_mtjs1n63gmbn/05.jpg', cap: '主图' },
            { src: 'images/p_mtjs1n63gmbn/06.jpg', cap: '主图' },
            { src: 'images/p_mtjs1n63gmbn/07.jpg', cap: '主图' },
            { src: 'images/p_mtjs1n63gmbn/08.jpg', cap: '主图' },
            { src: 'images/p_mtjs1n63gmbn/09.jpg', cap: '主图' },
            { src: 'images/p_mtjs1n63gmbn/10.jpg', cap: '主图' },
            { src: 'images/p_mtjs1n63gmbn/11.jpg', cap: '主图' },
            { src: 'images/p_mtjs1n63gmbn/12.jpg', cap: '主图' },
            { src: 'images/p_mtjs1n63gmbn/13.jpg', cap: '主图' },
            { src: 'images/p_mtjs1n63gmbn/14.jpg', cap: '主图' },
            { src: 'images/p_mtjs1n63gmbn/15.jpg', cap: '主图' },
            { src: 'images/p_mtjs1n63gmbn/16.jpg', cap: '主图' },
            { src: 'images/p_mtjs1n63gmbn/17.jpg', cap: '主图' },
            { src: 'images/p_mtjs1n63gmbn/18.jpg', cap: '整页长图' },
            { src: 'images/p_mtjs1n63gmbn/19.jpg', cap: '整页长图' },
            { src: 'images/p_mtjs1n63gmbn/20.jpg', cap: '整页长图' },
            { src: 'images/p_mtjs1n63gmbn/21.jpg', cap: '整页长图' },
            { src: 'images/p_mtjs1n63gmbn/22.jpg', cap: '整页长图' },
            { src: 'images/p_mtjs1n63gmbn/23.jpg', cap: '整页长图' },
            { src: 'images/p_mtjs1n63gmbn/24.jpg', cap: '整页长图' },
            { src: 'images/p_mtjs1n63gmbn/25.jpg', cap: '整页长图' },
            { src: 'images/p_mtjs1n63gmbn/26.jpg', cap: '整页长图' },
            { src: 'images/p_mtjs1n63gmbn/27.jpg', cap: '整页长图' },
        ]
    },

    {
        id: 'p_mxenxrfwgz47',
        type: 'independent',
        title: '手持激光焊机',
        subtitle: '品牌 · 产品页面设计',
        mainCount: 17,
        url: 'https://www.sculpfun.com/products/sculpfun-relilaser?variant=67680665600178',
        pageBlocks: [{ label: '', count: 1 }],
        images: [
            { src: 'images/p_mxenxrfwgz47/01.jpg', cap: '主图' },
            { src: 'images/p_mxenxrfwgz47/02.jpg', cap: '主图' },
            { src: 'images/p_mxenxrfwgz47/03.jpg', cap: '主图' },
            { src: 'images/p_mxenxrfwgz47/04.jpg', cap: '主图' },
            { src: 'images/p_mxenxrfwgz47/05.jpg', cap: '主图' },
            { src: 'images/p_mxenxrfwgz47/06.jpg', cap: '主图' },
            { src: 'images/p_mxenxrfwgz47/07.jpg', cap: '主图' },
            { src: 'images/p_mxenxrfwgz47/08.jpg', cap: '主图' },
            { src: 'images/p_mxenxrfwgz47/09.jpg', cap: '主图' },
            { src: 'images/p_mxenxrfwgz47/10.jpg', cap: '主图' },
            { src: 'images/p_mxenxrfwgz47/11.jpg', cap: '主图' },
            { src: 'images/p_mxenxrfwgz47/12.jpg', cap: '主图' },
            { src: 'images/p_mxenxrfwgz47/13.jpg', cap: '主图' },
            { src: 'images/p_mxenxrfwgz47/14.jpg', cap: '主图' },
            { src: 'images/p_mxenxrfwgz47/15.jpg', cap: '主图' },
            { src: 'images/p_mxenxrfwgz47/16.jpg', cap: '主图' },
            { src: 'images/p_mxenxrfwgz47/17.jpg', cap: '主图' },
            { src: 'images/p_mxenxrfwgz47/18.jpg', cap: '整页长图' }
        ]
    }

];
