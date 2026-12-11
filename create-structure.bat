@echo off
setlocal

set ROOT=jts-multi-engineering

mkdir "%ROOT%"
cd "%ROOT%"

:: Root files
type nul > index.html
type nul > .gitignore
type nul > README.md
type nul > LICENSE

:: pages
mkdir pages
cd pages
type nul > about.html
type nul > capabilities.html
type nul > products.html
type nul > industries.html
type nul > quality.html
type nul > infrastructure.html
type nul > request-rfq.html
cd ..

:: assets/css
mkdir assets\css\base
mkdir assets\css\components
mkdir assets\css\sections
mkdir assets\css\responsive
type nul > assets\css\main.css
type nul > assets\css\base\reset.css
type nul > assets\css\base\typography.css
type nul > assets\css\base\accessibility.css
type nul > assets\css\components\buttons.css
type nul > assets\css\components\navbar.css
type nul > assets\css\components\cards.css
type nul > assets\css\components\badges.css
type nul > assets\css\components\forms.css
type nul > assets\css\components\footer.css
type nul > assets\css\sections\hero.css
type nul > assets\css\sections\capabilities.css
type nul > assets\css\sections\industries.css
type nul > assets\css\sections\products.css
type nul > assets\css\sections\quality.css
type nul > assets\css\sections\leadership.css
type nul > assets\css\sections\rfq.css
type nul > assets\css\responsive\tablet.css
type nul > assets\css\responsive\desktop.css

:: assets/js
mkdir assets\js\config
mkdir assets\js\components
mkdir assets\js\animations
mkdir assets\js\forms
mkdir assets\js\utils
mkdir assets\js\pages
type nul > assets\js\app.js
type nul > assets\js\config\site-config.js
type nul > assets\js\components\navbar.js
type nul > assets\js\components\mobile-menu.js
type nul > assets\js\components\swiper-init.js
type nul > assets\js\components\counters.js
type nul > assets\js\animations\scroll-reveal.js
type nul > assets\js\animations\hero-animation.js
type nul > assets\js\animations\reduced-motion.js
type nul > assets\js\forms\rfq-form.js
type nul > assets\js\forms\form-validation.js
type nul > assets\js\utils\dom.js
type nul > assets\js\utils\debounce.js
type nul > assets\js\utils\helpers.js
type nul > assets\js\pages\home.js
type nul > assets\js\pages\capabilities.js
type nul > assets\js\pages\rfq.js

:: assets/images
mkdir assets\images\logo
mkdir assets\images\hero
mkdir assets\images\company
mkdir assets\images\capabilities
mkdir assets\images\industries
mkdir assets\images\products
type nul > assets\images\logo\jts-logo.svg
type nul > assets\images\logo\jts-logo-white.svg
type nul > assets\images\hero\hero-cnc.webp
type nul > assets\images\hero\hero-cnc-mobile.webp
type nul > assets\images\company\facility.webp
type nul > assets\images\company\promoter.webp
type nul > assets\images\capabilities\cnc-machining.webp
type nul > assets\images\capabilities\jig-boring.webp
type nul > assets\images\capabilities\die-casting.webp
type nul > assets\images\capabilities\tool-room.webp
type nul > assets\images\capabilities\metrology.webp
type nul > assets\images\industries\aerospace.webp
type nul > assets\images\industries\defence.webp
type nul > assets\images\industries\ev.webp
type nul > assets\images\industries\automation.webp
type nul > assets\images\industries\machine-tools.webp
type nul > assets\images\industries\heavy-industry.webp
type nul > assets\images\products\motor-housing.webp
type nul > assets\images\products\battery-housing.webp
type nul > assets\images\products\automation-component.webp
type nul > assets\images\products\precision-part.webp
type nul > assets\images\products\tooling.webp
type nul > assets\images\products\press-tool.webp

:: assets/fonts
mkdir assets\fonts

:: vendor
mkdir vendor\bootstrap
mkdir vendor\swiper
mkdir vendor\aos

:: favicon
mkdir favicon
type nul > favicon\favicon.ico
type nul > favicon\favicon-16x16.png
type nul > favicon\favicon-32x32.png
type nul > favicon\apple-touch-icon.png

cd ..
echo Done! Folder structure created at %ROOT%
endlocal