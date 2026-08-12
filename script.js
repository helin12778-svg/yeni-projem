document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       MÜZİK
    ========================= */

    const music =
        document.getElementById("music");

    const musicButton =
        document.getElementById("musicButton");


    musicButton.addEventListener("click", function () {

        if (music.paused) {

            music.play()
                .then(function () {

                    musicButton.innerHTML = "❚❚";

                })
                .catch(function () {

                    alert(
                        "Müzik başlatılamadı. " +
                        "MP3 dosyasının adının " +
                        "'ala-gozlu-pirim.mp3' olduğundan emin ol."
                    );

                });

        } else {

            music.pause();

            musicButton.innerHTML = "▶";

        }

    });


    /* =========================
       PARÇACIKLAR
    ========================= */

    const particles =
        document.getElementById("particles");


    function createParticle() {

        const particle =
            document.createElement("span");


        particle.classList.add("particle");


        /* Rastgele yatay konum */

        particle.style.left =
            Math.random() * 100 + "%";


        /* Rastgele boyut */

        const size =
            Math.random() * 4 + 2;

        particle.style.width =
            size + "px";

        particle.style.height =
            size + "px";


        /* Rastgele animasyon süresi */

        const duration =
            Math.random() * 6 + 5;

        particle.style.animationDuration =
            duration + "s";


        /* Gecikme */

        particle.style.animationDelay =
            Math.random() * 5 + "s";


        particles.appendChild(particle);


        /* Eski parçacığı temizle */

        setTimeout(function () {

            particle.remove();

        }, (duration + 5) * 1000);

    }


    /* İlk parçacıkları oluştur */

    for (let i = 0; i < 35; i++) {

        createParticle();

    }


    /* Sürekli yeni parçacık */

    setInterval(function () {

        createParticle();

    }, 350);


});