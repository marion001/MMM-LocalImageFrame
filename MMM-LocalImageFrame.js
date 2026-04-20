Module.register("MMM-LocalImageFrame", {

    defaults: {
        path: "modules/MMM-LocalImageFrame/images/",
        interval: 5000,
        transitionTime: 1200,
        sortMode: "random", // name | date | random
        width: "320px",
        borderRadius: "22px",
        border: "3px solid rgba(255,255,255,0.8)",
        boxShadow: "0 10px 30px rgba(0,0,0,0.6)"
    },

    start: function() {
        this.images = [];
        this.currentIndex = 0;
        this.currentImage = null;
        this.timer = null;

        //console.log("[LocalImageFrame] start module");

        this.sendSocketNotification("GET_IMAGES", this.config);
    },

    socketNotificationReceived: function(notification, payload) {

        if (notification === "IMAGES_LIST") {

            //console.log("[LocalImageFrame] images received:", payload);

            this.images = payload || [];

            if (this.images.length === 0) {
                console.log("[LocalImageFrame] no images found");
                return;
            }

            this.currentIndex = 0;
            this.currentImage = this.images[0];

            this.updateDom();

            this.startSlideshow();
        }
    },

    startSlideshow: function() {

        if (this.timer) clearInterval(this.timer);

        this.timer = setInterval(() => {
            this.nextImage();
        }, this.config.interval);
    },

    nextImage: function() {

        if (!this.images.length) return;

        let next = this.getNext();
        const duration = this.config.transitionTime;

        const img = new Image();

        img.onload = () => {

            const imgEl = document.querySelector(".frame-image");

            if (!imgEl) {
                this.currentImage = next;
                this.updateDom();
                return;
            }

            // fade out ảnh cũ
            imgEl.classList.add("fade-out");

            setTimeout(() => {

                this.currentImage = next;
                this.updateDom();

                setTimeout(() => {

                    const newImg = document.querySelector(".frame-image");

                    if (newImg) {
                        newImg.classList.remove("fade-out", "fade-in");
                        void newImg.offsetWidth;
                        newImg.classList.add("fade-in");

                        setTimeout(() => {
                            newImg.classList.remove("fade-in");
                        }, duration);
                    }

                }, 50);

            }, duration);

        };

        img.src = "/" + this.config.path + next;
    },

    getNext: function() {

        if (this.config.sortMode === "random") {
            return this.images[Math.floor(Math.random() * this.images.length)];
        }

        if (this.config.sortMode === "name") {
            this.images.sort();
        }

        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        return this.images[this.currentIndex];
    },

    getStyles: function() {
        return ["MMM-LocalImageFrame.css"];
    },

    getDom: function() {

        const wrapper = document.createElement("div");

        wrapper.className = "frame-wrapper";

        if (!this.currentImage) {
            wrapper.innerHTML = "Loading images...";
            return wrapper;
        }

        const img = document.createElement("img");

        img.src = "/" + this.config.path + this.currentImage;

        img.className = "frame-image";

        wrapper.appendChild(img);
        return wrapper;
    }
});