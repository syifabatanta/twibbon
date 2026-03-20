const canvas = new fabric.Canvas('mainCanvas');
const wrapper = document.getElementById('wrapper');
let currentFrame = null;
let userImage = null;

// Fungsi untuk menyesuaikan ukuran canvas agar responsive di layar
function resizeCanvas(width, height) {
    const maxWidth = wrapper.clientWidth;
    const ratio = width / height;
    
    canvas.setDimensions({
        width: maxWidth,
        height: maxWidth / ratio
    });
}

// 1. Fungsi Ganti Frame
function changeFrame(url, w, h) {
    resizeCanvas(w, h);
    
    fabric.Image.fromURL(url, function(img) {
        if (currentFrame) canvas.remove(currentFrame);
        
        img.set({
            selectable: false,
            evented: false,
            scaleX: canvas.width / img.width,
            scaleY: canvas.height / img.height
        });
        
        currentFrame = img;
        canvas.add(img);
        img.bringToFront(); // Frame harus selalu di depan foto
        canvas.renderAll();
    });
}

// 2. Unggah Foto User
document.getElementById('uploadPhoto').addEventListener('change', function(e) {
    const file = e.target.files[0];
    const reader = new FileReader();
    
    reader.onload = function(f) {
        fabric.Image.fromURL(f.target.result, function(img) {
            if (userImage) canvas.remove(userImage);
            
            img.set({
                left: 0,
                top: 0,
                cornerColor: 'blue',
                cornerSize: 10,
                transparentCorners: false
            });
            
            img.scaleToWidth(canvas.width);
            userImage = img;
            canvas.add(img);
            canvas.sendToBack(img); // Foto di belakang frame
            canvas.setActiveObject(img);
        });
    };
    reader.readAsDataURL(file);
});

// 3. Zoom Slider
document.getElementById('zoomSlider').addEventListener('input', function(e) {
    if (userImage) {
        userImage.scale(parseFloat(e.target.value)).setCoords();
        canvas.renderAll();
    }
});

// 4. Download Hasil
document.getElementById('downloadBtn').addEventListener('click', function() {
    const dataURL = canvas.toDataURL({
        format: 'png',
        quality: 1,
        multiplier: 2 // Agar hasil download tajam (HD)
    });
    
    const link = document.createElement('a');
    link.download = 'twibbon-saya.png';
    link.href = dataURL;
    link.click();
});

// 5. Share Function (Web Share API)
document.getElementById('shareBtn').addEventListener('click', async () => {
    if (navigator.share) {
        try {
            await navigator.share({
                title: 'Twibbon Sekolah',
                text: 'Yuk pakai twibbon keren ini!',
                url: window.location.href,
            });
        } catch (err) { console.log('Batal share'); }
    } else {
        alert("Gunakan browser Chrome/Safari di HP untuk fitur share");
    }
});

// Set default frame saat pertama kali dibuka
window.onload = () => changeFrame('frames/square.png', 1080, 1080);