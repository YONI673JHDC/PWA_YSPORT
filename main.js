// --------------------- INICIO - REGISTRO DE SERVICE WORKER ---------------------
if ('serviceWorker' in navigator) {

    window.addEventListener('load', () => {

        console.log('✅ Service Workers disponibles en este navegador.');

        navigator.serviceWorker.register('/PWA/sw.js', { scope: '/PWA/' })
            .then(reg => {
                console.log('🎉 Service Worker registrado correctamente:', reg);

                // Mostrar botón de instalación cuando esté disponible
                window.addEventListener('beforeinstallprompt', (e) => {
                    e.preventDefault();
                    window.deferredPrompt = e;

                    // Mostrar el botón personalizado
                    const btn = document.getElementById("btnInstalar");
                    if (btn) btn.style.display = "block";

                    btn.addEventListener("click", async () => {
                        btn.style.display = "none";
                        window.deferredPrompt.prompt();

                        const choice = await window.deferredPrompt.userChoice;
                        console.log("Instalación: ", choice.outcome);

                        window.deferredPrompt = null;
                    });
                });

            })
            .catch(err => console.error('❌ Error al registrar el Service Worker:', err));
    });

} else {
    console.log('⚠️ Este navegador no soporta Service Workers.');
}
// --------------------- FIN - REGISTRO DE SERVICE WORKER ---------------------



// --------------------- INICIO SCROLL SUAVIZADO ---------------------
$(document).ready(function () {

    $("#menu a").click(function (e) {
        e.preventDefault();
        $("html, body").animate({
            scrollTop: $($(this).attr('href')).offset().top
        }, 600);
    });

});
// --------------------- FIN SCROLL SUAVIZADO ---------------------
