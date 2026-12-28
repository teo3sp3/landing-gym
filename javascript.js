
const billingButtons = document.querySelectorAll(".toggle-btn");
const priceElements = document.querySelectorAll(".plan-price");
const formatCOP = (value) => "$" + value.toLocaleString("es-CO");

billingButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
    billingButtons.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    const mode = btn.dataset.billing;

    priceElements.forEach((el) => {
    const monthly = Number(el.dataset.monthly);
    if (mode === "trimestral") {
        const discounted = Math.round((monthly * 0.85) / 1000) * 1000;
        el.innerHTML = `${formatCOP(discounted)} <span>COP / mes (trimestral)</span>`;
    } else {
        el.innerHTML = `${formatCOP(monthly)} <span>COP / mes</span>`;
}
    });
});
});


const sedesData = {
    norte: {
    title: "Sede Norte · Sector de referencia",
    desc: "Racks olímpicos, plataformas de levantamiento y sauna seco.",
    mapQuery: "https://www.google.com/maps/search/?api=1&query=Gimnasio+Bogota+Norte",
    lv: "5:00 a. m. – 10:30 p. m.",
    sab: "6:30 a. m. – 6:00 p. m.",
    dom: "8:00 a. m. – 2:00 p. m.",
    clase: "Sábados · 10:00 a. m.",
},

sur: {
    title: "Sede Sur · Zona de referencia",
    desc: "Mancuernas hasta 60 kg, pista de trineo y área de movilidad.",
    mapQuery: "https://www.google.com/maps/search/?api=1&query=Gimnasio+Soacha+Centro",
    lv: "5:30 a. m. – 10:00 p. m.",
    sab: "7:00 a. m. – 5:00 p. m.",
    dom: "8:00 a. m. – 1:30 p. m.",
    clase: "Sábados · 11:30 a. m.",

},
};

const sedeTabs = document.querySelectorAll(".sede-tab");
const sedeInfo = document.getElementById("sedeInfo");
const sedeMapLink = document.getElementById("sedeMapLink");

sedeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
    sedeTabs.forEach((t) => t.classList.remove("is-active"));
    tab.classList.add("is-active");

    const data = sedesData[tab.dataset.sede];
    sedeInfo.querySelector("h3").textContent = data.title;
    sedeInfo.querySelector("p").textContent = data.desc;
    sedeMapLink.href = data.mapQuery;

    document.getElementById("t-lv").textContent = data.lv;
    document.getElementById("t-sab").textContent = data.sab;
    document.getElementById("t-dom").textContent = data.dom;
    document.getElementById("t-clase").textContent = data.clase;

});
});


const modal = document.getElementById("bookingModal");
const openModalButtons = document.querySelectorAll("[data-open-modal]");
const closeModalBtn = document.getElementById("closeModal");
const selectedPlanInput = document.getElementById("selectedPlan");
const bookingForm = document.getElementById("bookingForm");
const formFeedback = document.getElementById("formFeedback");
const userNameInput = document.getElementById("userName");
const userContactInput = document.getElementById("userContact");
const nameError = document.getElementById("nameError");
const contactError = document.getElementById("contactError");

function scrubInputs() {
    userNameInput.value = "";
    userContactInput.value = "";
    bookingForm.reset();
}

function setError(inputEl, errorEl, msg) {
    inputEl.classList.toggle("is-invalid", Boolean(msg));
    errorEl.textContent = msg ? `⚠ ${msg}` : "";
    errorEl.classList.toggle("is-visible", Boolean(msg));
}

function clearValidation() {
    setError(userNameInput, nameError, "");
    setError(userContactInput, contactError, "");
    formFeedback.textContent = "";
    formFeedback.className = "form-feedback";
}

function validateName(raw) {
    const value = raw.trim().replace(/\s+/g, " ");
    if (value.length < 3) return "Ingresa tu nombre (mínimo 3 letras).";
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/.test(value)) return "Usa solo letras y espacios.";
    if (/(.)\1{3,}/i.test(value)) return "Ingresa un nombre válido.";
    return "";
}

function validateContact(raw) {
    const value = raw.trim();
    const digits = value.replace(/[\s\-()+]/g, "");
    const isPhone = /^(57)?3\d{9}$/.test(digits);
    const isEmail = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(value);
    if (!value) return "Ingresa un WhatsApp de 10 dígitos o un correo.";
    if (!isPhone && !isEmail) return "Formato inválido (ej. 300 123 4567 o correo@ejemplo.com).";
    return "";
}

userNameInput.addEventListener("input", () => {
    if (userNameInput.classList.contains("is-invalid")) {
    setError(userNameInput, nameError, validateName(userNameInput.value));

}
});

userContactInput.addEventListener("input", () => {
if (userContactInput.classList.contains("is-invalid")) {
    setError(userContactInput, contactError, validateContact(userContactInput.value));

}
});

openModalButtons.forEach((btn) => {
btn.addEventListener("click", () => {
    scrubInputs();
    selectedPlanInput.value = btn.dataset.openModal;
    clearValidation();
    modal.showModal();

});
});

function closeModal() {
    scrubInputs();
    clearValidation();
    modal.close();

}

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("cancel", (e) => { e.preventDefault(); closeModal(); });
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameMsg = validateName(userNameInput.value);
    const contactMsg = validateContact(userContactInput.value);
    setError(userNameInput, nameError, nameMsg);
    setError(userContactInput, contactError, contactMsg);

if (nameMsg || contactMsg) {
    formFeedback.textContent = "Corrige los campos marcados antes de continuar.";
    formFeedback.className = "form-feedback is-error";
    (nameMsg ? userNameInput : userContactInput).focus();
    return;

}

    const nombre = userNameInput.value.trim();
    const plan = selectedPlanInput.value;
    scrubInputs();
    selectedPlanInput.value = plan;
    formFeedback.textContent = `Demo local: solicitud simulada para "${plan}" (${nombre}). Nada fue guardado.`;
    formFeedback.className = "form-feedback is-success";
    
});