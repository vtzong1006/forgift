const bookContainer = document.querySelector('.book-container');
const pages = document.querySelectorAll('.page');

pages.forEach((page, index) => {
    // 初始化 z-index：第一頁最高 (例如 8)，最後一頁最低 (1)
    page.style.zIndex = pages.length - index;

    page.addEventListener('click', () => {
        // 開關書本位移效果
        if (index === 0 && !page.classList.contains('flipped')) {
            bookContainer.classList.add('book-open');
        } else if (index === 0 && page.classList.contains('flipped')) {
            bookContainer.classList.remove('book-open');
        }

        // 翻頁邏輯
        if (page.classList.contains('flipped')) {
            // 往回翻
            page.classList.remove('flipped');
            setTimeout(() => {
                page.style.zIndex = pages.length - index;
            }, 300); // 等翻到一半再換層級，視覺才自然
        } else {
            // 往前翻
            page.classList.add('flipped');
            setTimeout(() => {
                page.style.zIndex = index + 1;
            }, 300);
        }
    });
});

// 初始化層級
pages.forEach((page, index) => {
    page.style.zIndex = pages.length - index;
});