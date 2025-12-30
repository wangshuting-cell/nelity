// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 1. 作品集分类筛选功能
    initFilter();
    // 2. 返回顶部按钮显示/隐藏
    initBackToTop();
    // 3. 联系表单验证
    initFormValidate();
});

// 1. 作品集筛选功能
function initFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioCards = document.querySelectorAll('.portfolio-card');

    if (!filterBtns.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            portfolioCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (filterValue === 'all' || filterValue === cardCategory) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// 2. 返回顶部按钮逻辑
function initBackToTop() {
    const backToTopBtn = document.querySelector('.back-to-top');
    if (!backToTopBtn) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.pointerEvents = 'auto';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.pointerEvents = 'none';
        }
    });

    backToTopBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 3. 联系表单验证
function initFormValidate() {
    const contactForm = document.querySelector('.contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const tel = document.getElementById('tel').value.trim();
        const message = document.getElementById('message').value.trim();

        let isValid = true;
        let tips = '';

        if (!name) {
            isValid = false;
            tips = '请输入您的姓名';
        } else if (!/^[\w-]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
            isValid = false;
            tips = '请输入正确的邮箱格式';
        } else if (tel && !/^[0-9]{11}$/.test(tel)) {
            isValid = false;
            tips = '手机号请输入11位数字';
        } else if (!message) {
            isValid = false;
            tips = '请输入留言内容';
        }

        if (isValid) {
            alert('留言提交成功！感谢您的联系');
            contactForm.reset();
        } else {
            alert(tips);
        }
    });
}