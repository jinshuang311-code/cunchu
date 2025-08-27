// 社交媒体链接配置
const socialLinks = {
    douyin: "http://douyin.com/user/MS4wLjABAAAAWMwNGQEE7dyXJCRjvppEd0wwdQ_GezUiVJuQUoElplI?from_tab_name=main",
    xiaohongshu: "https://www.xiaohongshu.com/user/profile/6712e628000000001d032b97?xsec_token=ABUbyeFHLKWTApxOTRtBGyk7_0840wWLE_TNBGWaAHIzs%3D&xsec_source=pc_search",
    wechat: "#"
};

// 设置社交媒体链接
document.addEventListener('DOMContentLoaded', function() {
    const socialNavLinks = document.querySelectorAll('.social-nav-link');
    
    socialNavLinks.forEach(link => {
        const platform = link.getAttribute('data-platform');
        
        if (platform === 'wechat') {
            // 微信按钮点击显示弹窗
            link.addEventListener('click', function(e) {
                e.preventDefault();
                document.getElementById('wechatModal').style.display = 'block';
            });
        } else {
            // 其他平台在新标签页打开
            link.href = socialLinks[platform];
            link.addEventListener('click', function(e) {
                e.preventDefault();
                window.open(socialLinks[platform], '_blank');
            });
        }
    });

    // 关闭弹窗功能
    const modal = document.getElementById('wechatModal');
    const closeBtn = document.querySelector('.close-modal');
    
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // 点击弹窗外部关闭
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// 鼠标移动光效
document.addEventListener('mousemove', function(e) {
    const x = e.clientX;
    const y = e.clientY;
    
    // 更新CSS变量
    document.documentElement.style.setProperty('--mouse-x', x + 'px');
    document.documentElement.style.setProperty('--mouse-y', y + 'px');
    
    // 创建光线粒子效果
    createLightParticle(x, y);
});

// 创建光线粒子
function createLightParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'light-particle';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    
    // 随机大小和颜色
    const size = Math.random() * 3 + 1;
    const hue = Math.random() * 60 + 320; // 粉色系范围
    
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.background = `hsl(${hue}, 100%, 70%)`;
    particle.style.boxShadow = `0 0 ${size * 2}px hsl(${hue}, 100%, 70%)`;
    
    document.body.appendChild(particle);
    
    // 移除粒子
    setTimeout(() => {
        particle.remove();
    }, 1000);
}

// 文字光线流动效果
const textSegments = document.querySelectorAll('.text-segment');
textSegments.forEach((segment, index) => {
    segment.style.setProperty('--delay', index);
    
    // 添加鼠标悬停效果
    segment.addEventListener('mouseenter', () => {
        segment.style.animation = 'textFlow 0.5s ease-in-out';
    });
    
    segment.addEventListener('mouseleave', () => {
        segment.style.animation = `textFlow 2s ease-in-out infinite ${index * 0.1}s`;
    });
});

// 自动光线流动效果
function createAutoLightTrail() {
    setInterval(() => {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        createLightParticle(x, y);
    }, 300);
}

// 初始化
window.addEventListener('load', () => {
    createAutoLightTrail();
    
    // 添加CSS样式
    const style = document.createElement('style');
    style.textContent = `
        .light-particle {
            position: fixed;
            pointer-events: none;
            border-radius: 50%;
            animation: particleFade 1s ease-in-out forwards;
            z-index: 9998;
        }
        
        @keyframes particleFade {
            0% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
            100% {
                opacity: 0;
                transform: translate(
                    calc(-50% + ${Math.random() * 100 - 50}px),
                    calc(-50% + ${Math.random() * 100 - 50}px)
                ) scale(0);
            }
        }
    `;
    document.head.appendChild(style);
});