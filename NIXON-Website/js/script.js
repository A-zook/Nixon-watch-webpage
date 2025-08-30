$(document).ready(function() {
    let currentSlide = 0;
    const totalSlides = 4;
    let autoPlayInterval;
    let cartCount = 0;
    let cartItems = [];
    let cartTotal = 0;

    // Initialize carousel
    initCarousel();
    startAutoPlay();

    // Carousel navigation
    $('.dot').click(function() {
        const slideIndex = parseInt($(this).data('slide'));
        goToSlide(slideIndex);
    });

    $('.prev-btn').click(function() {
        goToSlide(currentSlide - 1);
    });

    $('.next-btn').click(function() {
        goToSlide(currentSlide + 1);
    });

    // Size selection
    $('.size-btn').click(function() {
        $(this).addClass('active').siblings().removeClass('active');
        
        // Add selection animation
        $(this).addClass('pulse');
        setTimeout(() => {
            $(this).removeClass('pulse');
        }, 300);
    });

    // Add to cart functionality
    $('.add-to-cart').click(function() {
        const watchSlide = $(this).closest('.watch-slide');
        const watchIndex = watchSlide.data('watch');
        const watchName = $(`.watch-info[data-watch="${watchIndex}"] .watch-name`).text();
        const watchPrice = $(this).siblings('.price').text();
        const watchImage = watchSlide.find('img').attr('src');
        const selectedSize = $(`.watch-info[data-watch="${watchIndex}"] .size-btn.active`).text();
        
        const item = {
            id: Date.now(),
            name: watchName,
            price: watchPrice,
            image: watchImage,
            size: selectedSize
        };
        
        cartItems.push(item);
        cartCount++;
        updateCartUI();
        
        // Add cart animation
        $(this).addClass('added');
        $(this).text('ADDED!');
        
        // Cart icon animation
        $('.cart-btn').addClass('bounce');
        
        setTimeout(() => {
            $(this).removeClass('added');
            $(this).text('ADD TO CART');
            $('.cart-btn').removeClass('bounce');
        }, 2000);
        
        // Show success message
        showNotification('Watch added to cart!');
    });

    // Category filtering
    $('[data-category]').click(function(e) {
        e.preventDefault();
        const category = $(this).data('category');
        filterWatches(category);
    });

    // Search functionality
    $('.search-btn').click(function() {
        $('.search-overlay').fadeIn();
    });

    // Keyboard navigation
    $(document).keydown(function(e) {
        if (e.keyCode === 37) { // Left arrow
            goToSlide(currentSlide - 1);
        } else if (e.keyCode === 39) { // Right arrow
            goToSlide(currentSlide + 1);
        }
    });

    // Touch/swipe support
    let startX = 0;
    let endX = 0;

    $('.watch-carousel').on('touchstart', function(e) {
        startX = e.originalEvent.touches[0].clientX;
    });

    $('.watch-carousel').on('touchend', function(e) {
        endX = e.originalEvent.changedTouches[0].clientX;
        handleSwipe();
    });

    function handleSwipe() {
        const threshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                goToSlide(currentSlide + 1); // Swipe left - next slide
            } else {
                goToSlide(currentSlide - 1); // Swipe right - previous slide
            }
        }
    }

    // Pause auto-play on hover
    $('.carousel-container').hover(
        function() {
            stopAutoPlay();
        },
        function() {
            startAutoPlay();
        }
    );

    function initCarousel() {
        $('.watch-slide').removeClass('active');
        $('.watch-info').removeClass('active');
        $('.dot').removeClass('active');
        
        $(`.watch-slide[data-watch="${currentSlide}"]`).addClass('active');
        $(`.watch-info[data-watch="${currentSlide}"]`).addClass('active');
        $(`.dot[data-slide="${currentSlide}"]`).addClass('active');
    }

    function goToSlide(slideIndex) {
        // Handle wrap-around
        if (slideIndex >= totalSlides) {
            slideIndex = 0;
        } else if (slideIndex < 0) {
            slideIndex = totalSlides - 1;
        }

        currentSlide = slideIndex;
        
        // Add transition effects
        $('.watch-slide.active').addClass('slide-out');
        $('.watch-info.active').addClass('fade-out');
        
        setTimeout(() => {
            $('.watch-slide').removeClass('active slide-out');
            $('.watch-info').removeClass('active fade-out');
            $('.dot').removeClass('active');
            
            $(`.watch-slide[data-watch="${currentSlide}"]`).addClass('active');
            $(`.watch-info[data-watch="${currentSlide}"]`).addClass('active');
            $(`.dot[data-slide="${currentSlide}"]`).addClass('active');
            
            // Reset progress bar
            $('.progress-bar').css('animation', 'none');
            setTimeout(() => {
                $('.progress-bar').css('animation', 'progress 5s linear infinite');
            }, 50);
        }, 300);

        // Restart auto-play
        stopAutoPlay();
        startAutoPlay();
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            goToSlide(currentSlide + 1);
        }, 5000);
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    function filterWatches(category) {
        // Add filter animation
        $('.watch-slide.active').addClass('filter-out');
        $('.watch-info.active').addClass('filter-out');
        
        setTimeout(() => {
            // Filter logic based on category
            let targetSlide = 0;
            switch(category) {
                case 'mens':
                    targetSlide = 0;
                    break;
                case 'sport':
                    targetSlide = 1;
                    break;
                case 'womens':
                    targetSlide = 2;
                    break;
                case 'luxury':
                    targetSlide = 3;
                    break;
            }
            
            $('.watch-slide, .watch-info').removeClass('filter-out');
            goToSlide(targetSlide);
        }, 300);
    }

    function showNotification(message) {
        const notification = $(`
            <div class="notification">
                <i class="fas fa-check-circle"></i>
                <span>${message}</span>
            </div>
        `);
        
        $('body').append(notification);
        
        setTimeout(() => {
            notification.addClass('show');
        }, 100);
        
        setTimeout(() => {
            notification.removeClass('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // Parallax effect for background elements
    $(window).scroll(function() {
        const scrolled = $(window).scrollTop();
        const parallax = scrolled * 0.5;
        
        $('.floating-element').css('transform', `translateY(${parallax}px)`);
    });

    // Loading animation
    $(window).on('load', function() {
        $('.wrapper').addClass('loaded');
    });

    // Add dynamic glow effect to watch images
    $('.watch-image').hover(
        function() {
            $(this).find('.watch-glow').addClass('hover-glow');
        },
        function() {
            $(this).find('.watch-glow').removeClass('hover-glow');
        }
    );

    // Cart modal functionality
    $('.cart-btn').click(function() {
        $('#cartModal').addClass('active');
    });
    
    $('#closeCart').click(function() {
        $('#cartModal').removeClass('active');
    });
    
    // Login modal functionality
    $('.login-btn').click(function() {
        $('#loginModal').addClass('active');
    });
    
    $('#closeLogin').click(function() {
        $('#loginModal').removeClass('active');
    });
    
    // Close modals on outside click
    $('.cart-modal, .login-modal').click(function(e) {
        if (e.target === this) {
            $(this).removeClass('active');
        }
    });
    
    // Login form submission
    $('#loginForm').submit(function(e) {
        e.preventDefault();
        const email = $('#email').val();
        const password = $('#password').val();
        
        // Simulate login
        showNotification('Login successful!');
        $('#loginModal').removeClass('active');
        $('.login-btn').text('WELCOME');
        
        // Reset form
        $('#loginForm')[0].reset();
    });
    
    // Checkout functionality
    $('#checkoutBtn').click(function() {
        if (cartItems.length > 0) {
            showNotification('Redirecting to checkout...');
            // Simulate checkout process
            setTimeout(() => {
                cartItems = [];
                cartCount = 0;
                updateCartUI();
                $('#cartModal').removeClass('active');
                showNotification('Order placed successfully!');
            }, 2000);
        }
    });
    
    function updateCartUI() {
        $('.cart-count').text(cartCount);
        
        if (cartItems.length === 0) {
            $('#cartItems').html(`
                <div class="empty-cart">
                    <i class="fas fa-shopping-bag"></i>
                    <p>Your cart is empty</p>
                    <span>Add some watches to get started</span>
                </div>
            `);
            cartTotal = 0;
        } else {
            let cartHTML = '';
            cartTotal = 0;
            
            cartItems.forEach(item => {
                const price = parseFloat(item.price.replace('$', ''));
                cartTotal += price;
                
                cartHTML += `
                    <div class="cart-item" data-id="${item.id}">
                        <div class="cart-item-image">
                            <img src="${item.image}" alt="${item.name}">
                        </div>
                        <div class="cart-item-details">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-size">Size: ${item.size}</div>
                        </div>
                        <div class="cart-item-price">${item.price}</div>
                        <button class="remove-item" data-id="${item.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                `;
            });
            
            $('#cartItems').html(cartHTML);
        }
        
        $('#cartTotal').text(`$${cartTotal.toFixed(2)}`);
    }
    
    // Remove item from cart
    $(document).on('click', '.remove-item', function() {
        const itemId = parseInt($(this).data('id'));
        cartItems = cartItems.filter(item => item.id !== itemId);
        cartCount--;
        updateCartUI();
        showNotification('Item removed from cart');
    });
    
    // Smooth scroll for navigation
    $('a[href^="#"]').click(function(e) {
        e.preventDefault();
        const target = $($(this).attr('href'));
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 80
            }, 800);
        }
    });
});

// Additional CSS for animations (injected via JavaScript)
const additionalStyles = `
    <style>
        .pulse {
            animation: pulse-btn 0.3s ease;
        }
        
        @keyframes pulse-btn {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
        
        .added {
            background: #28a745 !important;
            transform: scale(1.05);
        }
        
        .bounce {
            animation: bounce 0.6s ease;
        }
        
        @keyframes bounce {
            0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
            40% { transform: translateY(-10px); }
            60% { transform: translateY(-5px); }
        }
        
        .slide-out {
            transform: scale(0.8) rotateY(-45deg) !important;
            opacity: 0 !important;
        }
        
        .fade-out {
            transform: translateX(-50px) !important;
            opacity: 0 !important;
        }
        
        .filter-out {
            transform: scale(0.9) !important;
            opacity: 0 !important;
        }
        
        .hover-glow {
            transform: translate(-50%, -50%) scale(1.5) !important;
            opacity: 1 !important;
        }
        
        .notification {
            position: fixed;
            top: 100px;
            right: -300px;
            background: rgba(40, 167, 69, 0.9);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 25px;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            z-index: 10000;
            transition: all 0.3s ease;
            backdrop-filter: blur(10px);
        }
        
        .notification.show {
            right: 20px;
        }
        
        .loaded {
            animation: fadeInUp 1s ease;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    </style>
`;

$('head').append(additionalStyles);