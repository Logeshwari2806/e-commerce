document.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    const container = document.getElementById('product-container');
    const loader = document.getElementById('loader');
    const errorContainer = document.getElementById('error-container');

    if (!productId) {
        loader.classList.add('hidden');
        errorContainer.textContent = 'Product ID not found in URL.';
        errorContainer.classList.remove('hidden');
        return;
    }

    try {
        const product = await api.getProduct(productId);
        loader.classList.add('hidden');
        container.classList.remove('hidden');

        document.getElementById('product-img').src = product.imageUrl;
        document.getElementById('product-img').alt = product.title;
        document.getElementById('product-title').textContent = product.title;
        document.getElementById('product-category').textContent = product.category;
        document.getElementById('product-price').textContent = `$${product.price.toFixed(2)}`;
        document.getElementById('product-desc').textContent = product.description;
        
        const stockEl = document.getElementById('product-stock');
        if (product.stock > 0) {
            stockEl.textContent = `In Stock: ${product.stock}`;
            stockEl.style.color = 'var(--success)';
        } else {
            stockEl.textContent = 'Out of Stock';
            stockEl.style.color = 'var(--danger)';
            document.getElementById('add-to-cart-btn').disabled = true;
        }

        const user = JSON.parse(localStorage.getItem('user'));
        const likeBtn = document.getElementById('product-like-btn');
        let isLiked = false;

        if (user && product.likes && product.likes.includes(user._id)) {
            isLiked = true;
            likeBtn.classList.add('liked');
            likeBtn.textContent = '❤️';
        }

        likeBtn.addEventListener('click', async () => {
            if (!user) {
                window.location.href = 'login.html';
                return;
            }
            try {
                const res = await api.toggleLike(productId);
                if (res.message.includes('liked') && !res.message.includes('unliked')) {
                    likeBtn.classList.add('liked');
                    likeBtn.textContent = '❤️';
                } else {
                    likeBtn.classList.remove('liked');
                    likeBtn.textContent = '🤍';
                }
            } catch (err) {
                alert('Error toggling like: ' + err.message);
            }
        });

        // Add to cart functionality
        const addToCartBtn = document.getElementById('add-to-cart-btn');
        const buyNowBtn = document.getElementById('buy-now-btn');

        const handleAddToCart = async (isDirectBuy = false) => {
            const user = localStorage.getItem('user');
            if (!user) {
                window.location.href = '/login.html';
                return;
            }

            const qty = document.getElementById('product-qty').value;
            const targetBtn = isDirectBuy ? buyNowBtn : addToCartBtn;
            const origText = targetBtn.textContent;

            targetBtn.disabled = true;
            targetBtn.textContent = 'Processing...';

            try {
                await api.addToCart(productId, qty);
                if (isDirectBuy) {
                    window.location.href = 'checkout.html';
                } else {
                    const msg = document.getElementById('cart-msg');
                    msg.classList.remove('hidden');
                    setTimeout(() => msg.classList.add('hidden'), 3000);
                }
            } catch (err) {
                alert(err.message);
            } finally {
                targetBtn.disabled = false;
                targetBtn.textContent = origText;
            }
        };

        addToCartBtn.addEventListener('click', () => handleAddToCart(false));
        if (buyNowBtn) {
            buyNowBtn.addEventListener('click', () => handleAddToCart(true));
        }

    } catch (err) {
        loader.classList.add('hidden');
        errorContainer.textContent = 'Failed to load product details: ' + err.message;
        errorContainer.classList.remove('hidden');
    }
});
