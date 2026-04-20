# MMM-LocalImageFrame

📸 MagicMirror module hiển thị slideshow ảnh từ thư mục local với hiệu ứng chuyển ảnh mượt mà (blur + fade).

---

## ✨ Tính năng

* Tự động quét ảnh trong thư mục
* Hỗ trợ định dạng: `.jpg`, `.jpeg`, `.png`, `.gif`
* Sắp xếp ảnh:

  * `random`
  * `name`
  * `date` (theo thời gian file)
* Hiệu ứng chuyển ảnh:

  * Blur + Fade Out (ảnh cũ)
  * Blur → Clear (ảnh mới)
* Không méo ảnh (giữ tỉ lệ gốc)
* Tùy chỉnh khung ảnh:

  * Bo góc
  * Viền
  * Shadow
* Tùy chỉnh thời gian chuyển ảnh

---

## 📦 Cài đặt

```bash
cd ~/MagicMirror/modules
git clone https://github.com/your-repo/MMM-LocalImageFrame.git
```

---

## 📁 Cấu trúc thư mục

```
MMM-LocalImageFrame/
│
├── MMM-LocalImageFrame.js
├── node_helper.js
├── MMM-LocalImageFrame.css
└── images/
    ├── 1.jpg
    ├── 2.jpg
    └── ...
```

---

## ⚙️ Cấu hình

Thêm vào `config/config.js`:

```js
{
    module: "MMM-LocalImageFrame",
    position: "top_right",
    config: {
        path: "modules/MMM-LocalImageFrame/images/",
        interval: 5000,
        transitionTime: 1200,
        sortMode: "random",

        width: "320px",
        borderRadius: "22px",
        border: "3px solid rgba(255,255,255,0.8)",
        boxShadow: "0 10px 30px rgba(0,0,0,0.6)"
    }
}
```

---

## 🧠 Giải thích cấu hình

| Thuộc tính       | Mô tả                              |
| ---------------- | ---------------------------------- |
| `path`           | Thư mục chứa ảnh                   |
| `interval`       | Thời gian đổi ảnh (ms)             |
| `transitionTime` | Thời gian hiệu ứng chuyển ảnh (ms) |
| `sortMode`       | `random`, `name`, `date`           |
| `width`          | Chiều rộng ảnh                     |
| `borderRadius`   | Bo góc                             |
| `border`         | Viền ảnh                           |
| `boxShadow`      | Đổ bóng                            |

---

## 🎬 Hiệu ứng chuyển ảnh

Module sử dụng:

* CSS transition
* Blur + Fade Out
* Preload ảnh trước khi hiển thị

👉 Giúp chuyển ảnh mượt, không giật.

---

## 📐 Lưu ý về hiển thị ảnh

* Module giữ nguyên tỉ lệ ảnh
* Không bị méo ảnh
* Chiều cao tự động theo ảnh (`height: auto`)

---

## 🧩 Tùy chỉnh nâng cao

### 1. Làm ảnh thành nền (background layer)

```css
.MMM-LocalImageFrame {
    position: fixed;
    inset: 0;
    z-index: -1;
}
```

---

### 2. Tắt hiệu ứng blur

```css
.frame-image {
    filter: none !important;
}
```

---

### 3. Tăng độ mượt

```js
transitionTime: 1500
```

---

## ⚠️ Lỗi thường gặp

### ❌ Không hiển thị ảnh

* Sai đường dẫn `path`
* Thư mục không có ảnh
* Thiếu dấu `/` đầu đường dẫn

---

### ❌ Ảnh không load

* Sai định dạng file (phân biệt `.jpg` vs `.JPG`)
* Quyền file (permission)

---

### ❌ Module không load

* Lỗi syntax JS (thiếu dấu `,`)
* Kiểm tra log để biết chi tiết

---

## 🚀 Gợi ý nâng cấp

* Crossfade 2 lớp (không flicker)
* Blur background toàn màn hình
* Hiệu ứng Ken Burns (zoom/pan)
* Preload nhiều ảnh

---

## ❤️ Credits

Developed for MagicMirror²

---

## 📄 License

MIT
