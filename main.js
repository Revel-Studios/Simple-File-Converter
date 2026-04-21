// Simple File Converter Logic

const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const processingView = document.getElementById('processing-view');
const resultView = document.getElementById('result-view');
const filenameEl = document.getElementById('filename');
const filesizeEl = document.getElementById('filesize');
const formatSelect = document.getElementById('format-select');
const convertBtn = document.getElementById('convert-btn');
const downloadLink = document.getElementById('download-link');
const resetBtn = document.getElementById('reset-btn');
const startOverBtn = document.getElementById('start-over-btn');

let currentFile = null;

// Initialize events
['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, preventDefaults, false);
});

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

['dragenter', 'dragover'].forEach(eventName => {
    dropZone.addEventListener(eventName, () => dropZone.classList.add('drag-over'), false);
});

['dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, () => dropZone.classList.remove('drag-over'), false);
});

dropZone.addEventListener('drop', (e) => {
    const files = e.dataTransfer.files;
    if (files.length) handleFile(files[0]);
});

fileInput.addEventListener('change', (e) => {
    if (e.target.files.length) handleFile(e.target.files[0]);
});

function handleFile(file) {
    currentFile = file;
    filenameEl.textContent = file.name;
    filesizeEl.textContent = `${(file.size / 1024).toFixed(1)} KB`;
    
    // UI Transitions
    dropZone.classList.add('hidden');
    processingView.classList.remove('hidden');
    resultView.classList.add('hidden');
}

convertBtn.addEventListener('click', async () => {
    if (!currentFile) return;

    convertBtn.textContent = 'Processing...';
    convertBtn.disabled = true;

    try {
        const targetFormat = formatSelect.value;
        const resultBlob = await convertImage(currentFile, targetFormat);
        
        const url = URL.createObjectURL(resultBlob);
        downloadLink.href = url;
        downloadLink.download = `converted-${currentFile.name.split('.')[0]}.${targetFormat}`;
        
        processingView.classList.add('hidden');
        resultView.classList.remove('hidden');
    } catch (err) {
        alert('Error converting file: ' + err.message);
    } finally {
        convertBtn.textContent = 'Convert Now';
        convertBtn.disabled = false;
    }
});

function convertImage(file, format) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                canvas.width = img.width;
                canvas.height = img.height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0);
                
                canvas.toBlob((blob) => {
                    if (blob) resolve(blob);
                    else reject(new Error('Canvas toBlob failed'));
                }, `image/${format}`, 0.9);
            };
            img.onerror = () => reject(new Error('Failed to load image'));
            img.src = e.target.result;
        };
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsDataURL(file);
    });
}

function reset() {
    currentFile = null;
    fileInput.value = '';
    dropZone.classList.remove('hidden');
    processingView.classList.add('hidden');
    resultView.classList.add('hidden');
}

resetBtn.addEventListener('click', reset);
startOverBtn.addEventListener('click', reset);
dropZone.addEventListener('click', () => fileInput.click());
