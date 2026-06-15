const express = require('express');
const multer = require('multer');
const CloudConvert = require('@cloudconvert/cloudconvert-node');
const fs = require('fs');
const path = require('path');

const app = express();
const upload = multer({ dest: 'uploads/' });

// Initialize the CloudConvert API securely
const cloudConvert = new CloudConvert(process.env.CLOUDCONVERT_API_KEY || 'YOUR_API_KEY');

// Serve frontend static assets
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Main API Route for File Conversion
app.post('/api/convert', upload.single('document'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded.' });
        }

        const inputFormat = req.body.inputFormat;
        const outputFormat = req.body.outputFormat;
        const originalName = req.file.originalname;
        const tempPath = req.file.path;

        // Create conversion job
        const job = await cloudConvert.jobs.create({
            tasks: {
                'upload-task': { operation: 'import/upload' },
                'convert-task': {
                    operation: 'convert',
                    input: 'upload-task',
                    output_format: outputFormat,
                    engine: 'office'
                },
                'export-task': { operation: 'export/url', input: 'convert-task' }
            }
        });

        // Upload file
        const uploadTask = job.tasks.find(task => task.name === 'upload-task');
        await cloudConvert.tasks.upload(uploadTask, fs.createReadStream(tempPath), originalName);

        // Wait for completion
        const completedJob = await cloudConvert.jobs.wait(job.id);
        
        // Get download URL
        const exportTask = completedJob.tasks.find(task => task.name === 'export-task');
        const downloadableFileUrl = exportTask.result.files[0].url;

        // Cleanup
        fs.unlinkSync(tempPath);

        res.json({ success: true, downloadUrl: downloadableFileUrl });

    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'File conversion failed.' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));