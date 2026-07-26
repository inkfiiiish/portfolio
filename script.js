// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 导航栏滚动效果
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.scrollY;
    
    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
    }
    
    lastScroll = currentScroll;
});

// 视频弹窗
function openVideoModal(videoName) {
    const modal = document.getElementById('videoModal');
    const videoPlayer = document.getElementById('videoPlayer');
    
    // 根据视频名称设置视频源
    const videoFiles = {
        '水晶囚笼': 'videos/水晶囚笼白盒演示视频.mp4',
        '龙躯绪行': 'videos/龙躯绪行关卡流程解说(人声版).mp4'
    };
    
    const videoSrc = videoFiles[videoName];
    if (videoSrc) {
        videoPlayer.src = videoSrc;
        videoPlayer.load();
    }
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // 自动播放
    setTimeout(() => {
        videoPlayer.play().catch(e => console.log('Auto-play prevented'));
    }, 100);
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const videoPlayer = document.getElementById('videoPlayer');
    
    videoPlayer.pause();
    videoPlayer.src = '';
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// 图片弹窗
function openImageModal(src) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    modalImg.src = src;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeImageModal() {
    const modal = document.getElementById('imageModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// 点击弹窗外部关闭
window.onclick = function(event) {
    const videoModal = document.getElementById('videoModal');
    const imageModal = document.getElementById('imageModal');
    if (event.target === videoModal) {
        closeVideoModal();
    }
    if (event.target === imageModal) {
        closeImageModal();
    }
}

// ESC键关闭弹窗
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeVideoModal();
        closeImageModal();
    }
});

// 动态加载画廊图片
function loadGallery() {
    const gallery = document.getElementById('gallery-container');
    
    // 尝试加载 images 文件夹中的图片
    const imageNames = [
        '建筑作品1.jpg', '建筑作品2.jpg', '建筑作品3.jpg',
        '绘画作品1.jpg', '绘画作品2.jpg', '绘画作品3.jpg'
    ];
    
    let hasImages = false;
    
    imageNames.forEach(name => {
        const img = new Image();
        img.onload = function() {
            hasImages = true;
            const div = document.createElement('div');
            div.className = 'gallery-item';
            div.innerHTML = `<img src="images/${name}" alt="${name}" onclick="openImageModal('images/${name}')">`;
            gallery.appendChild(div);
        };
        img.onerror = function() {
            // 图片不存在，不处理
        };
        img.src = `images/${name}`;
    });
    
    // 如果没有图片，显示占位符
    setTimeout(() => {
        if (!hasImages) {
            const placeholders = [
                { icon: '🏛️', text: '建筑设计作品' },
                { icon: '🎨', text: '个人绘画作品' },
                { icon: '📐', text: '其他设计作品' }
            ];
            
            placeholders.forEach(item => {
                const div = document.createElement('div');
                div.className = 'gallery-placeholder';
                div.innerHTML = `<div style="text-align:center;"><div style="font-size:3rem;margin-bottom:12px;">${item.icon}</div><div>${item.text}</div><div style="font-size:0.8rem;margin-top:8px;opacity:0.7;">请放入 images 文件夹</div></div>`;
                gallery.appendChild(div);
            });
        }
    }, 500);
}

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', () => {
    loadGallery();
    
    // 检查个人照片
    const profilePhoto = document.getElementById('profile-photo');
    profilePhoto.onerror = function() {
        // 如果没有抠图版本，尝试使用原图
        this.src = 'images/photo.jpg';
        this.onerror = function() {
            // 如果还是没有，显示占位符
            this.style.display = 'none';
            this.parentElement.innerHTML = `
                <div style="width:100%;height:100%;background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);border-radius:30px;display:flex;align-items:center;justify-content:center;color:white;text-align:center;padding:20px;">
                    <div>
                        <div style="font-size:4rem;margin-bottom:16px;">👤</div>
                        <div>请放入照片</div>
                        <div style="font-size:0.9rem;opacity:0.8;margin-top:8px;">images/photo.png<br>或 photo.jpg</div>
                    </div>
                </div>
            `;
        };
    };
});

// 添加滚动动画
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 观察需要动画的元素
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.work-card, .game-card, .skill-category, .timeline-item, .gallery-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// 数字计数动画
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function update() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start) + '+';
            requestAnimationFrame(update);
        } else {
            element.textContent = target + '+';
        }
    }
    
    update();
}

// 当统计区域进入视口时触发动画
document.addEventListener('DOMContentLoaded', () => {
    const statsSection = document.querySelector('.stats-bar');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counters = entry.target.querySelectorAll('.stat-number');
                    counters.forEach(counter => {
                        const text = counter.textContent;
                        const num = parseInt(text);
                        // 跳过 985（本硕背景），不做动画
                        if (!isNaN(num) && num > 10 && num !== 985) {
                            counter.textContent = '0';
                            animateCounter(counter, num);
                        }
                    });
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statsObserver.observe(statsSection);
    }
});
