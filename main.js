// DOM 操作示例和交互功能

// 主题切换功能
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function updateThemeIcon(theme) {
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    
    // 添加切换动画效果
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    
    // 显示切换提示
    showThemeToggleMessage(newTheme);
}

function showThemeToggleMessage(theme) {
    const message = theme === 'dark' ? '已切换到深色模式' : '已切换到浅色模式';
    showNotification(message, 'success');
}

function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `theme-notification theme-${type}`;
    notification.textContent = message;
    
    // 添加样式
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--accent-color);
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px var(--shadow-medium);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        font-size: 14px;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    // 显示动画
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // 自动隐藏
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 初始化主题
    initTheme();
    // 导航栏功能
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // 汉堡菜单切换
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // 点击导航链接关闭菜单
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // 滚动时添加导航栏阴影效果
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
        } else {
            navbar.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
        }
    });

    // 平滑滚动到指定部分
    window.scrollToSection = function(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    // 技能进度条动画（已优化，使用IntersectionObserver实现）
    function animateSkills() {
        // 这个函数现在由下面的IntersectionObserver处理
        // 保留空函数以避免调用错误
    }

    // 时间线和成就动画
    function animateTimeline() {
        const timelineItems = document.querySelectorAll('.timeline-item, .achievement-item');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }
            });
        }, { threshold: 0.3 });

        timelineItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-30px)';
            item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(item);
        });
    }

    // 技能标签点击效果
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.addEventListener('click', function() {
            // 添加点击动画效果
            this.style.transform = 'scale(1.05)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);

            // 显示技能详情（可以扩展）
            const skillName = this.querySelector('.skill-name').textContent;
            console.log(`点击了技能: ${skillName}`);
        });
    });

    // 成就项目点击效果
    const achievementItems = document.querySelectorAll('.achievement-item');
    achievementItems.forEach(item => {
        item.addEventListener('click', function() {
            // 添加点击动画
            this.style.transform = 'translateX(10px) scale(1.02)';
            setTimeout(() => {
                this.style.transform = 'translateX(5px) scale(1)';
            }, 200);

            // 可以添加更多交互，比如显示详细信息
            const title = this.querySelector('h4').textContent;
            console.log(`查看成就: ${title}`);
        });
    });

    // 时间线项目点击效果
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        item.addEventListener('click', function() {
            // 高亮当前项目
            timelineItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');

            // 添加点击动画
            this.style.transform = 'scale(1.02)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });

    // 项目卡片悬停效果增强
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const img = this.querySelector('.project-image img');
            if (img) {
                img.style.transform = 'scale(1.1)';
            }
        });

        card.addEventListener('mouseleave', function() {
            const img = this.querySelector('.project-image img');
            if (img) {
                img.style.transform = 'scale(1)';
            }
        });
    });

    // 联系表单功能
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactSubmit(this);
        });

        // 实时表单验证
        const formInputs = contactForm.querySelectorAll('input[required], textarea[required]');
        formInputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });

            input.addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    validateField(this);
                }
            });
        });
    }

    // 社交媒体链接交互
    const socialLinks = document.querySelectorAll('.social-link-vertical');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(8px) scale(1.02)';
        });

        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(5px) scale(1)';
        });

        // 添加点击提示
        link.addEventListener('click', function(e) {
            if (this.href.includes('mailto:')) {
                e.preventDefault();
                const email = this.querySelector('small').textContent;
                if (confirm(`是否打开邮箱客户端发送邮件到 ${email}？`)) {
                    window.location.href = this.href;
                }
            }
        });
    });

    // 页脚社交媒体链接
    const footerSocialLinks = document.querySelectorAll('.footer .social-link');
    footerSocialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.href.includes('mailto:')) {
                e.preventDefault();
                const email = '12110592xx@qq.com';
                if (confirm(`是否打开邮箱客户端发送邮件到 ${email}？`)) {
                    window.location.href = this.href;
                }
            }
        });
    });

    // 初始化动画
    animateSkills();
    animateTimeline();

    // 添加键盘导航支持
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            // 为表单元素添加焦点样式
            const focusedElement = document.activeElement;
            if (focusedElement.tagName === 'INPUT' || focusedElement.tagName === 'TEXTAREA') {
                focusedElement.style.outline = '2px solid #3498db';
                focusedElement.style.outlineOffset = '2px';
            }
        }
    });

    // 移除焦点时的轮廓
    document.addEventListener('blur', function(e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            e.target.style.outline = 'none';
        }
    }, true);

    // 添加页面加载动画
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    // 页面加载完成后显示内容
    window.addEventListener('load', function() {
        sections.forEach((section, index) => {
            setTimeout(() => {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }, index * 100);
        });
    });
});

// 联系表单提交处理函数
function handleContactSubmit(form) {
    const submitButton = form.querySelector('.submit-button');
    const originalButtonText = submitButton.textContent;
    
    // 验证所有必填字段
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showMessage('请填写所有必填字段', 'error');
        return;
    }
    
    // 显示加载状态
    submitButton.textContent = '发送中...';
    submitButton.classList.add('loading');
    submitButton.disabled = true;
    
    // 模拟发送过程
    setTimeout(() => {
        // 获取表单数据
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        console.log('联系表单数据:', data);
        
        // 模拟成功响应
        submitButton.textContent = '发送成功！';
        submitButton.classList.remove('loading');
        submitButton.classList.add('success');
        
        showMessage('消息发送成功！我会尽快回复您。', 'success');
        
        // 重置表单
        form.reset();
        
        // 恢复按钮状态
        setTimeout(() => {
            submitButton.textContent = originalButtonText;
            submitButton.classList.remove('success');
            submitButton.disabled = false;
        }, 3000);
        
    }, 2000);
}

// 表单字段验证函数
function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';
    
    // 清除之前的验证状态
    field.classList.remove('error', 'success');
    removeErrorMessage(field);
    
    // 必填验证
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = '此字段为必填项';
    }
    
    // 邮箱格式验证
    if (fieldName === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = '请输入有效的邮箱地址';
        }
    }
    
    // 姓名长度验证
    if (fieldName === 'name' && value) {
        if (value.length < 2) {
            isValid = false;
            errorMessage = '姓名至少需要2个字符';
        } else if (value.length > 50) {
            isValid = false;
            errorMessage = '姓名不能超过50个字符';
        }
    }
    
    // 留言长度验证
    if (fieldName === 'message' && value) {
        if (value.length < 10) {
            isValid = false;
            errorMessage = '留言内容至少需要10个字符';
        } else if (value.length > 1000) {
            isValid = false;
            errorMessage = '留言内容不能超过1000个字符';
        }
    }
    
    // 应用验证状态
    if (!isValid) {
        field.classList.add('error');
        showErrorMessage(field, errorMessage);
    } else if (value) {
        field.classList.add('success');
    }
    
    return isValid;
}

// 显示错误消息
function showErrorMessage(field, message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    field.parentNode.appendChild(errorDiv);
}

// 移除错误消息
function removeErrorMessage(field) {
    const errorMessage = field.parentNode.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

// 显示全局消息
function showMessage(message, type) {
    // 移除现有的消息
    const existingMessage = document.querySelector('.global-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // 创建消息元素
    const messageDiv = document.createElement('div');
    messageDiv.className = `global-message ${type}`;
    messageDiv.textContent = message;
    
    // 添加样式
    messageDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        max-width: 300px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        transform: translateX(100%);
        transition: transform 0.3s ease;
        ${type === 'success' ? 'background-color: #2ecc71;' : 'background-color: #e74c3c;'}
    `;
    
    document.body.appendChild(messageDiv);
    
    // 显示动画
    setTimeout(() => {
        messageDiv.style.transform = 'translateX(0)';
    }, 100);
    
    // 自动隐藏
    setTimeout(() => {
        messageDiv.style.transform = 'translateX(100%)';
        setTimeout(() => {
            messageDiv.remove();
        }, 300);
    }, 3000);
}

// 处理旧的联系表单提交（向后兼容）
function handleSubmit(event) {
    event.preventDefault();
    const form = event.target;
    handleContactSubmit(form);
}

// 翻译数据
const translations = {
    zh: {
        'nav.home': '首页',
        'nav.about': '关于我',
        'nav.projects': '项目',
        'nav.contact': '联系我',
        'hero.title': '罗晋嘉',
        'hero.subtitle': 'Python Developer',
        'hero.description': '专注于消息中间件、分布式系统和云原生应用开发',
        'hero.cta': '查看我的作品',
        'about.title': '关于我',
        'about.intro': '个人简介',
        'about.intro': '我是一名Python开发者，专注于消息中间件、分布式系统和云原生应用开发。我热爱编程，享受解决复杂问题的过程，致力于构建高效、可扩展的系统。',
        'about.hobbies': '在业余时间，我喜欢阅读技术书籍、参与开源项目、学习新技术，也热衷于分享技术心得。',
        'about.hobbies': '兴趣爱好：',
        'about.hobbies': '动漫、音乐、游戏',
        'about.skills': '技能专长',
        'about.python': 'Python',
        'about.mongodb': 'MongoDB',
        'about.nextjs': 'Next.js',
        'about.docker': 'Docker',
        'about.experience': '专业经历',
        'about.edu2010': '清华大学',
        'about.edu2010': '计算机科学与技术 本科',
        'about.edu2014': '清华大学',
        'about.edu2014': '计算机科学与技术 硕士',
        'about.work2017': '腾讯科技',
        'about.work2017': '高级软件工程师',
        'about.work2020': '字节跳动',
        'about.work2020': '技术专家',
        'about.work2023': '自由职业',
        'about.work2023': '全栈开发工程师',
        'about.achievements': '个人成就',
        'about.achievement1': '清华大学优秀毕业生',
        'about.achievement1': '2014年获得校级优秀毕业生称号',
        'about.achievement2': 'ACM程序设计竞赛亚洲区金牌',
        'about.achievement2': '2013年获得亚洲区金牌',
        'about.achievement3': '开源项目贡献者',
        'about.achievement3': 'GitHub上获得5k+ Stars的开源项目',
        'about.achievement4': '技术博客作者',
        'about.achievement4': '技术博客阅读量超过10万次',
        'profile_image_alt': '个人照片',
        'projects.title': '我的项目',
        'projects.ecommerce': '电商平台',
        'projects.ecommerce.desc': '基于微服务架构的电商平台，支持高并发访问和分布式事务处理',
        'projects.view': '查看项目',
        'projects.task': '智能任务管理',
        'projects.task.desc': 'AI驱动的任务管理系统，支持智能分类和优先级排序',
        'projects.dataviz': '数据可视化平台',
        'projects.dataviz.desc': '企业级数据可视化解决方案，支持多种图表类型和实时数据更新',
        'contact.title': '联系我',
        'contact.social': '联系方式',
        'contact.desc': '欢迎与我联系，我会尽快回复您的消息',
        'contact.name': '姓名',
        'contact.name.placeholder': '请输入您的姓名',
        'contact.email': '邮箱',
        'contact.email.placeholder': '请输入您的邮箱地址',
        'contact.message': '留言',
        'contact.message.placeholder': '请输入您的留言内容',
        'contact.submit': '发送消息',
        'contact.hours': '工作时间',
        'contact.timezone': '时区：UTC+8 (北京时间)',
        'contact.response': '回复时间：24小时内',
        'contact.availability': '工作日：周一至周五',
        'footer.copyright': '© 2024 罗晋嘉. 保留所有权利.'
    },
    en: {
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.projects': 'Projects',
        'nav.contact': 'Contact',
        'hero.title': 'Luo Jinjia',
        'hero.subtitle': 'Python Developer',
        'hero.description': 'Specializing in message middleware, distributed systems, and cloud-native application development',
        'hero.cta': 'View My Work',
        'about.title': 'About Me',
        'about.intro': 'Personal Profile',
        'about.intro': 'I am a Python developer specializing in message middleware, distributed systems, and cloud-native application development. I love programming, enjoy solving complex problems, and am committed to building efficient and scalable systems.',
        'about.hobbies': 'In my spare time, I enjoy reading technical books, contributing to open source projects, learning new technologies, and sharing technical insights.',
        'about.hobbies': 'Interests:',
        'about.hobbies': 'Anime, Music, Games',
        'about.skills': 'Skills',
        'about.python': 'Python',
        'about.mongodb': 'MongoDB',
        'about.nextjs': 'Next.js',
        'about.docker': 'Docker',
        'about.experience': 'Professional Experience',
        'about.edu2010': 'Tsinghua University',
        'about.edu2010': 'Computer Science and Technology, Bachelor',
        'about.edu2014': 'Tsinghua University',
        'about.edu2014': 'Computer Science and Technology, Master',
        'about.work2017': 'Tencent Technology',
        'about.work2017': 'Senior Software Engineer',
        'about.work2020': 'ByteDance',
        'about.work2020': 'Technical Expert',
        'about.work2023': 'Freelance',
        'about.work2023': 'Full Stack Developer',
        'about.achievements': 'Achievements',
        'about.achievement1': 'Outstanding Graduate of Tsinghua University',
        'about.achievement1': 'Received the Outstanding Graduate Award in 2014',
        'about.achievement2': 'ACM Programming Contest Asia Regional Gold Medal',
        'about.achievement2': 'Won the Asia Regional Gold Medal in 2013',
        'about.achievement3': 'Open Source Contributor',
        'about.achievement3': 'Open source projects with 5k+ Stars on GitHub',
        'about.achievement4': 'Technical Blog Author',
        'about.achievement4': 'Technical blog with over 100k views',
        'profile_image_alt': 'Profile Photo',
        'projects.title': 'My Projects',
        'projects.ecommerce': 'E-commerce Platform',
        'projects.ecommerce.desc': 'Microservices-based e-commerce platform supporting high concurrent access and distributed transaction processing',
        'projects.view': 'View Project',
        'projects.task': 'Smart Task Management',
        'projects.task.desc': 'AI-powered task management system with intelligent categorization and priority sorting',
        'projects.dataviz': 'Data Visualization Platform',
        'projects.dataviz.desc': 'Enterprise-level data visualization solution supporting multiple chart types and real-time data updates',
        'contact.title': 'Contact Me',
        'contact.social': 'Contact Info',
        'contact.desc': 'Feel free to reach out to me, I will reply as soon as possible',
        'contact.name': 'Name',
        'contact.name.placeholder': 'Please enter your name',
        'contact.email': 'Email',
        'contact.email.placeholder': 'Please enter your email address',
        'contact.message': 'Message',
        'contact.message.placeholder': 'Please enter your message',
        'contact.submit': 'Send Message',
        'contact.hours': 'Working Hours',
        'contact.timezone': 'Timezone: UTC+8 (Beijing Time)',
        'contact.response': 'Response Time: Within 24 hours',
        'contact.availability': 'Available: Monday to Friday',
        'footer.copyright': '© 2024 Luo Jinjia. All rights reserved.'
    }
};

// 当前语言
let currentLang = localStorage.getItem('language') || 'zh';

// 切换语言函数
function switchLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    
    // 更新按钮状态
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });
    
    // 更新页面语言属性
    document.documentElement.lang = lang === 'zh' ? 'zh' : 'en';
    
    // 翻译页面内容
    translatePage();
}

// 翻译页面函数
function translatePage() {
    // 翻译所有带有 data-i18n 属性的元素
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            element.textContent = translations[currentLang][key];
        }
    });
    
    // 翻译带有 data-i18n-placeholder 属性的输入框
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        if (translations[currentLang][key]) {
            element.placeholder = translations[currentLang][key];
        }
    });
}

// DOM加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 初始化语言
    switchLanguage(currentLang);
    
    // 语言切换按钮事件
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            switchLanguage(lang);
        });
    });
    
    // 导航栏功能
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');
    
    // 汉堡菜单切换
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // 导航链接点击事件
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // 滚动时添加导航栏阴影
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // 平滑滚动到指定部分
    window.scrollToSection = function(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    };
    
    // 技能进度条动画 - 优化版本
    function initSkillAnimations() {
        const observerOptions = {
            threshold: 0.3,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const skillObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // 获取所有技能条
                    const skillBars = entry.target.querySelectorAll('.skill-bar');
                    
                    // 为每个技能条添加动画延迟
                    skillBars.forEach((bar, index) => {
                        const originalWidth = bar.style.width;
                        bar.style.width = '0%';
                        
                        // 清除之前的过渡效果
                        bar.style.transition = 'none';
                        
                        // 强制重绘
                        bar.offsetHeight;
                        
                        // 添加延迟动画
                        setTimeout(() => {
                            bar.style.transition = 'width 1.5s ease-out';
                            bar.style.width = originalWidth;
                        }, index * 200 + 300); // 延迟300ms开始，每个条之间200ms间隔
                    });
                    
                    // 停止观察这个部分，避免重复动画
                    skillObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // 观察技能部分
        const skillsSection = document.querySelector('.skills-section');
        if (skillsSection) {
            skillObserver.observe(skillsSection);
        }
        
        // 也观察关于部分（包含技能）
        const aboutSection = document.querySelector('#about');
        if (aboutSection) {
            skillObserver.observe(aboutSection);
        }
    }
    
    // 初始化技能动画
    initSkillAnimations();
    
    // 时间线动画
    const timelineObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const items = entry.target.querySelectorAll('.timeline-item');
                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, index * 200);
                });
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    });
    
    const timelineSection = document.querySelector('.timeline-section');
    if (timelineSection) {
        timelineObserver.observe(timelineSection);
    }
    
    // 成就项目点击效果
    const achievementItems = document.querySelectorAll('.achievement-item');
    achievementItems.forEach(item => {
        item.addEventListener('click', function() {
            this.classList.toggle('active');
        });
    });
    
    // 技能标签点击效果
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.addEventListener('click', function() {
            this.classList.toggle('active');
        });
    });
    
    // 时间线项目点击效果
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        item.addEventListener('click', function() {
            this.classList.toggle('active');
        });
    });
    
    // 项目卡片悬停效果
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // 联系表单功能
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            const submitBtn = contactForm.querySelector('.submit-btn');
            
            // 表单验证
            if (!name || !email || !message) {
                alert(currentLang === 'zh' ? '请填写所有必填字段' : 'Please fill in all required fields');
                return;
            }
            
            if (!isValidEmail(email)) {
                alert(currentLang === 'zh' ? '请输入有效的邮箱地址' : 'Please enter a valid email address');
                return;
            }
            
            if (message.length < 10) {
                alert(currentLang === 'zh' ? '留言内容至少需要10个字符' : 'Message must be at least 10 characters');
                return;
            }
            
            // 显示加载状态
            submitBtn.disabled = true;
            submitBtn.textContent = currentLang === 'zh' ? '发送中...' : 'Sending...';
            
            // 模拟提交延迟
            setTimeout(() => {
                // 显示成功消息
                alert(currentLang === 'zh' ? '消息发送成功！我会尽快回复您。' : 'Message sent successfully! I will reply to you soon.');
                
                // 重置表单
                contactForm.reset();
                
                // 恢复按钮状态
                submitBtn.disabled = false;
                submitBtn.textContent = currentLang === 'zh' ? '发送消息' : 'Send Message';
            }, 1500);
        });
    }
    
    // 社交媒体链接交互
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
        
        link.addEventListener('click', function(e) {
            if (this.href.includes('mailto:')) {
                e.preventDefault();
                const email = this.href.replace('mailto:', '');
                if (confirm(currentLang === 'zh' ? `是否打开邮箱客户端发送邮件到 ${email}？` : `Open email client to send email to ${email}?`)) {
                    window.location.href = this.href;
                }
            }
        });
    });
    
    // 键盘导航支持
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
    
    // 添加额外的CSS样式
    const additionalStyles = `
        .keyboard-navigation *:focus {
            outline: 2px solid #4CAF50 !important;
            outline-offset: 2px !important;
        }
        
        .timeline-item {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .achievement-item.active {
            background-color: rgba(76, 175, 80, 0.1);
            border-left-color: #4CAF50;
        }
        
        .skill-item.active {
            background-color: rgba(76, 175, 80, 0.1);
        }
        
        .timeline-item.active {
            background-color: rgba(76, 175, 80, 0.1);
        }
        
        .navbar.scrolled {
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        
        .submit-btn:disabled {
            opacity: 0.7;
            cursor: not-allowed;
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = additionalStyles;
    document.head.appendChild(styleSheet);
    
    // 主题切换按钮事件监听
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }
});

// 邮箱验证函数
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}