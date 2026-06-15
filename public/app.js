const routeMatrix = {
    docx: ['pdf', 'pptx', 'xlsx'],
    pptx: ['pdf', 'docx', 'xlsx'],
    xlsx: ['pdf', 'docx', 'pptx'],
    pdf: ['docx', 'pptx', 'xlsx', 'png', 'jpg']
};

function updateTargets() {
    const src = document.getElementById('inputFormat').value;
    const targetDropdown = document.getElementById('outputFormat');
    targetDropdown.innerHTML = '';
    routeMatrix[src].forEach(fmt => {
        let opt = document.createElement('option');
        opt.value = fmt;
        opt.innerText = fmt.toUpperCase();
        targetDropdown.appendChild(opt);
    });
}

function fileQueued() {
    const file = document.getElementById('fileInput').files[0];
    if (file) {
        document.getElementById('promptText').innerHTML = `Queued: <span style="color: var(--neon-glow);">${file.name}</span>`;
        document.getElementById('submitBtn').disabled = false;
    }
}

async function uploadAndConvert() {
    const fileInput = document.getElementById('fileInput');
    const file = fileInput.files[0];
    if (!file) return;

    const inputFormat = document.getElementById('inputFormat').value;
    const outputFormat = document.getElementById('outputFormat').value;
    const statusUI = document.getElementById('statusUI');
    const submitBtn = document.getElementById('submitBtn');

    submitBtn.disabled = true;
    statusUI.style.display = 'block';
    statusUI.innerText = "🚀 INJECTING DATA MATRIX TO PIPELINE SERVER...";

    const formData = new FormData();
    formData.append('document', file);
    formData.append('inputFormat', inputFormat);
    formData.append('outputFormat', outputFormat);

    try {
        const response = await fetch('/api/convert', { method: 'POST', body: formData });
        const result = await response.json();

        if (result.success && result.downloadUrl) {
            statusUI.innerText = "✅ CONVERSION COMPLETE! DISPATCHING FILE STREAM...";
            
            const downloadAnchor = document.createElement('a');
            downloadAnchor.href = result.downloadUrl;
            downloadAnchor.download = `converted-${file.name.split('.')[0]}.${outputFormat}`;
            document.body.appendChild(downloadAnchor);
            downloadAnchor.click();
            document.body.removeChild(downloadAnchor);
        } else {
            statusUI.innerText = "❌ PIPELINE REJECTION: " + (result.error || "Execution fault.");
        }
    } catch (err) {
        statusUI.innerText = "❌ ERROR REACHING LIVE SERVER PIPELINE WORKER NODES.";
    } finally {
        submitBtn.disabled = false;
    }
}

updateTargets();