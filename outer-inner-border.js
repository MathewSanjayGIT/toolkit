function generateCard() {

const file = document.getElementById("imageInput").files[0];

if (!file) {

alert("Select an image");

return;
}

const preset = document.getElementById("qualityPreset").value;

const [TARGET_WIDTH, TARGET_HEIGHT] = preset.split(",").map(Number);

const INNER_BORDER= parseInt(document.getElementById("innerBorder").value);

const OUTER_BORDER = parseInt(document.getElementById("outerBorder").value);

const GAP = parseInt(document.getElementById("gap").value);

const BG_COLOR = document.getElementById("bgColor").value;

const BORDER_COLOR = document.getElementById("borderColor").value;

const TARGET_SIZE_KB = parseInt(document.getElementById("targetSize").value) || 300;

const reader = new FileReader();

reader.onload = function (e) {

const img = new Image();

img.onload = function () {
	
const canvas = document.getElementById("canvas");

const ctx = canvas.getContext("2d");

canvas.width = TARGET_WIDTH;

canvas.height = TARGET_HEIGHT;

ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";

const canvasWidth = TARGET_WIDTH - OUTER_BORDER * 2;

const canvasHeight = TARGET_HEIGHT - OUTER_BORDER * 2;

const maxImgWidth = canvasWidth - GAP * 2 - INNER_BORDER * 2;

const maxImgHeight = canvasHeight - GAP * 2 - INNER_BORDER * 2;

const ratio = Math.min( maxImgWidth/img.width, maxImgHeight/img.height,);

const imgWidth = img.width * ratio;

const imgHeight = img.height * ratio;

// OUTER BORDER

ctx.fillStyle = BORDER_COLOR;

ctx.fillRect(0, 0, TARGET_WIDTH, TARGET_HEIGHT);

//CARD BACKGROUND

ctx.fillStyle = BG_COLOR;

ctx.fillRect(OUTER_BORDER, OUTER_BORDER, canvasWidth, canvasHeight);

const imageX=

OUTER_BORDER + (canvasWidth - (imgWidth + INNER_BORDER * 2)) / 2;

const imageY = OUTER_BORDER + (canvasHeight - (imgHeight + INNER_BORDER * 2)) / 2;

// INNER BORDER

ctx.fillStyle = BORDER_COLOR;

ctx.fillRect( imageX, imageY, imgWidth + INNER_BORDER * 2, imgHeight + INNER_BORDER * 2, );

// IMAGE

ctx.drawImage( img, imageX + INNER_BORDER, imageY+ INNER_BORDER, imgWidth, imgHeight, );

};

img.src = e.target.result; };

reader.readAsDataURL (file);

}

function downloadImage() {

const canvas = document.getElementById("canvas");

const compressImage = document.getElementById("enableCompression").checked;

// Download original image if compression is disabled
if (!compressImage) {
const link = document.createElement("a");
link.download = "output.png";
link.href = canvas.toDataURL("image/png");
link.click();
return;
}
const targetKB = parseInt(document.getElementById("targetSize").value) [| 300;
let quality = 0.95;
let dataUrl;
let sizeKB;
do {
dataUrl = canvas.toDataURL("image/jpeg", quality);
const base64 = dataUrl.split(",")[1];
sizeKB = (base64.length * 0.75) / 1024;
quality -= 0.05;
} while (sizeKB > targetKB && quality > 0.1);

const link = document.createElement("a");

link.download = "output.jpg";

link.href = dataUrl;

link.click();

}
alert(
`Image downloaded.\nSize: ${Math.round(sizeKB)} KB\nQuality: ${Math.round(
(quality + 0.05) * 100,
)}%`,
	);
}
document
	.getElementById("enableCompression")
    .addEventListener("change", function () {
document.getElementById("compressionOptions").style.display = this.checked
? "block"
: "none";
	});
