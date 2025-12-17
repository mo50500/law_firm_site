// Initialize Yandex Map when the page is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Wait for Yandex Maps API to be fully loaded
    ymaps.ready(init);

    function init() {
        // Create map instance
        var myMap = new ymaps.Map('map', {
            center: [55.7558, 37.6173], // Moscow coordinates
            zoom: 12,
            controls: ['zoomControl', 'typeSelector', 'fullscreenControl']
        });

        // Add a placemark for the office location
        var myPlacemark = new ymaps.Placemark([55.7558, 37.6173], {
            hintContent: 'Офис Вектор Права',
            balloonContent: 'Вектор Права<br>Москва, ул. Тверская, 12'
        }, {
            // Options
            iconLayout: 'default#image',
            iconImageHref: 'assets/icons/map-marker.png',
            iconImageSize: [40, 40],
            iconImageOffset: [-20, -40]
        });

        // Add placemark to the map
        myMap.geoObjects.add(myPlacemark);

        // Add a search control
        var searchControl = new ymaps.control.SearchControl({
            options: {
                provider: 'yandex#search',
                noPlacemark: true,
                results: 5
            }
        });

        myMap.controls.add(searchControl);

        // Add route control
        var routeButton = new ymaps.control.Button({
            data: {
                content: 'Проложить маршрут',
                title: 'Проложить маршрут'
            },
            options: {
                selectOnClick: false
            }
        });

        routeButton.events.add('click', function() {
            // Open Yandex Maps with route to the office
            window.open('https://yandex.ru/maps/?rtext=~55.7558,37.6173&rtt=auto');
        });

        myMap.controls.add(routeButton, { float: 'right' });

        // Add a scale line
        myMap.controls.add(new ymaps.control.ScaleLine());
    }
});
