// ======= Prikupi sve DOM elemente =======
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");
const clearBtn = document.getElementById("clearBtn");
const saveBtn = document.getElementById("saveBtn");
const eraserBtn = document.getElementById("eraserBtn");

// ======= Početne postavke =======
let drawing = false;
let currentColor = colorPicker.value;
let isErasing = false;

// ======= Funkcije crtanja =======
function startDraw(e) {
    drawing = true;
    draw(e);
}

function endDraw() {
    drawing = false;
    ctx.beginPath();
}

function draw(e) {
    if (!drawing) return;

    const rect = canvas.getBoundingClientRect();

    // Prilagodite polozaj misa velicini ploce
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const clientX = e.clientX || e.touches[0].clientX;
    const clientY = e.clientY || e.touches[0].clientY;

    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.lineWidth = brushSize.value;
    ctx.lineCap = "round";
    ctx.strokeStyle = isErasing ? "#FFFFFF" : currentColor;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
}

// ======= Mouse Events =======
canvas.addEventListener("mousedown", startDraw);
canvas.addEventListener("mouseup", endDraw);
canvas.addEventListener("mousemove", draw);

// ======= Touch Events (mobile/tablet) =======
canvas.addEventListener("touchstart", startDraw);
canvas.addEventListener("touchmove", (e) => {
    draw(e);
    e.preventDefault();
});
canvas.addEventListener("touchend", endDraw);

// ======= Toolbar Logic =======
colorPicker.addEventListener("input", () => {
    currentColor = colorPicker.value;
    isErasing = false;
});

eraserBtn.addEventListener("click", () => {
    isErasing = !isErasing;
    eraserBtn.textContent = isErasing ? "Piši" : "Briši";
});

clearBtn.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});

saveBtn.addEventListener("click", () => {
    const image = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = image;
    link.download = "moj_crtez.png";
    link.click();
});

document.getElementById("pdfBtn").addEventListener("click", () => {
    const board = document.querySelector(".board");

    html2canvas(board).then(canvas => {
        const imgData = canvas.toDataURL("image/png");
        const { jsPDF } = window.jspdf;

        const pdf = new jsPDF("l", "mm", "a4");
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 10, pdfWidth, pdfHeight);
        pdf.save("whiteboard.pdf");
    });
});

const emailBtn = document.getElementById("emailBtn");
const emailModal = document.getElementById("emailModal");
const sendEmail = document.getElementById("sendEmail");
const cancelEmail = document.getElementById("cancelEmail");

emailBtn.addEventListener("click", () => {
    emailModal.style.display = "flex";
});

cancelEmail.addEventListener("click", () => {
    emailModal.style.display = "none";
});

sendEmail.addEventListener("click", () => {
    const email = document.getElementById("emailInput").value;
    if (!email) {
        alert("Unesite email adresu!");
        return;
    }

    let content = "";
    document.querySelectorAll(".column").forEach(col => {
        content += col.querySelector("h2").innerText + ":\n";
        col.querySelectorAll(".task").forEach(task => {
            content += "- " + task.innerText + "\n";
        });
        content += "\n";
    });

    const subject = encodeURIComponent("Kanban ploča");
    const body = encodeURIComponent(content);

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    emailModal.style.display = "none";
});
