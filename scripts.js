
$(document).ready(function() {
    var texts = [
        "Explora nuestro menú",
        "Disfruta nuestros mejores combos",
        "Adquiere las delicias exclusivas",
    ];
    var currentTextIndex = 0;

    // Función para animar el texto
    function animateText() {
        $('#animated-text').fadeOut(1000, function() {
            currentTextIndex = (currentTextIndex + 1) % texts.length;
            $(this).text(texts[currentTextIndex]).fadeIn(1000);
        });
    }

    // Iniciar la animación de texto cada 5 segundos
    setInterval(animateText, 5000);

    // Banner animado (carrusel de imágenes)
    var bannerImages = $('.banner-img');
    var currentImageIndex = 0;

    function nextImage() {
        $(bannerImages[currentImageIndex]).removeClass('active');
        currentImageIndex = (currentImageIndex + 1) % bannerImages.length;
        $(bannerImages[currentImageIndex]).addClass('active');
    }

    // Iniciar el carrusel de imágenes cada 3 segundos
    setInterval(nextImage, 3000);

    // Activar la primera imagen al cargar
    $(bannerImages[currentImageIndex]).addClass('active');
});