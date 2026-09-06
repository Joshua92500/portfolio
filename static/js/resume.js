document.addEventListener("DOMContentLoaded", () => {
    const viewer = document.getElementById("resumeViewer");
    if (!viewer || typeof pdfjsLib === "undefined") return;

    pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

    const pdfUrl = "static/documents/resume.pdf";
    const loading = document.getElementById("resumeLoading");
    const error = document.getElementById("resumeError");

    (async () => {
        try {
            const pdf = await pdfjsLib.getDocument(pdfUrl).promise;
            if (loading) loading.remove();

            for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
                const page = await pdf.getPage(pageNum);
                const viewport = page.getViewport({ scale: 1.5 });

                const canvas = document.createElement("canvas");
                canvas.className = "resume-canvas";
                canvas.width = viewport.width;
                canvas.height = viewport.height;

                await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
                viewer.appendChild(canvas);
            }
        } catch (err) {
            if (loading) loading.style.display = "none";
            if (error) error.hidden = false;
            console.error("Error loading resume PDF:", err);
        }
    })();
});
