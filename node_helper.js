const NodeHelper = require("node_helper");
const fs = require("fs");
const path = require("path");

module.exports = NodeHelper.create({

    start: function () {
        console.log("[LocalImageFrame] node_helper started");
    },

    socketNotificationReceived: function (notification, config) {

        if (notification === "GET_IMAGES") {
            this.scan(config);
        }
    },

    scan: function (config) {

        try {

            const dir = path.resolve(__dirname, "../../", config.path);

            //console.log("[LocalImageFrame] scanning:", dir);

            let files = fs.readdirSync(dir);

            files = files.filter(f => {
                const ext = f.toLowerCase();
                return ext.endsWith(".jpg") ||
                       ext.endsWith(".jpeg") ||
                       ext.endsWith(".png") ||
                       ext.endsWith(".gif");
            });

            //console.log("[LocalImageFrame] raw images:", files);

            if (config.sortMode === "name") {
                files.sort();
            }

            if (config.sortMode === "random") {
                files = this.shuffle(files);
            }

            this.sendSocketNotification("IMAGES_LIST", files);

        } catch (e) {
            console.error("[LocalImageFrame ERROR]", e);
            this.sendSocketNotification("IMAGES_LIST", []);
        }
    },

    shuffle: function (arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }
});