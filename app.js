const ADMIN_MAIL = "nastasia.kecili@kaeser.com";

const gamme = [
  { 
      name: "Compresseurs à vis", 
      image: "./img/compresseurs.png",
      sub: [
          { 
              name: "SC2 (Vis)", 
              image: "./img/compresseurs.png", 
              sub: [
                  { name: "Gamme SX", image: "./img/compresseurs.png", files: compVisSC2_SX_List, source: "COMP_VIS_SC2" },
                  { name: "Gamme SM", image: "./img/compresseurs.png", files: compVisSC2_SM_List, source: "COMP_VIS_SC2" },
                  { name: "Gamme SK", image: "./img/compresseurs.png", files: compVisSC2_SK_List, source: "COMP_VIS_SC2" },
                  { name: "Gamme ASD", image: "./img/compresseurs.png", files: compVisSC2_ASD_List, source: "COMP_VIS_SC2" },
                  { name: "Gamme ASK", image: "./img/compresseurs.png", files: compVisSC2_ASK_List, source: "COMP_VIS_SC2" },
                  { name: "Gamme BSD", image: "./img/compresseurs.png", files: compVisSC2_BSD_List, source: "COMP_VIS_SC2" },
                  { name: "Gamme CSD", image: "./img/compresseurs.png", files: compVisSC2_CSD_List, source: "COMP_VIS_SC2" },
                  { name: "Gamme CSDX", image: "./img/compresseurs.png", files: compVisSC2_CSDX_List, source: "COMP_VIS_SC2" },
                  { name: "Gamme DSD", image: "./img/compresseurs.png", files: compVisSC2_DSD_List, source: "COMP_VIS_SC2" },
                  { name: "Gamme DSDX", image: "./img/compresseurs.png", files: compVisSC2_DSDX_List, source: "COMP_VIS_SC2" },
                  { name: "Gamme ESD", image: "./img/compresseurs.png", files: compVisSC2_ESD_List, source: "COMP_VIS_SC2" },
                  { name: "Gamme FSD", image: "./img/compresseurs.png", files: compVisSC2_FSD_List, source: "COMP_VIS_SC2" },
                  { name: "Gamme HSD", image: "./img/compresseurs.png", files: compVisSC2_HSD_List, source: "COMP_VIS_SC2" }
              ]
          },
          { 
              name: "SC3 (Vis)", 
              image: "./img/compresseurs.png", 
              sub: [
                  { name: "Gamme ASK", image: "./img/compresseurs.png", files: compVisSC3_ASK_List, source: "COMP_VIS_SC3" },
                  { name: "Gamme CSD", image: "./img/compresseurs.png", files: compVisSC3_CSD_List, source: "COMP_VIS_SC3" },
                  { name: "Gamme CSDX", image: "./img/compresseurs.png", files: compVisSC3_CSDX_List, source: "COMP_VIS_SC3" }
              ]
          },
          { name: "Informations techniques", image: "./img/info.png", isCompVisInfosMenu: true }
      ]
  },
  { name: "Vis sèche", image: "./img/vis seche.png", isVisSecheMenu: true },
  { name: "Surpresseur à vis", image: "./img/surpresseurs.png", isSurpresseurMenu: true },
  { name: "Mobilair", image: "./img/mobilair.png", isMobilairMenu: true },
  { name: "Piston", image: "./img/piston.png", isPistonMenu: true },
  { 
      name: "Traitement d'air", 
      image: "./img/traitement-air.png", 
      sub: [
          { name: "Sécheur frigorifique", image: "./img/secheur frig.png", isSecheurFrigMenu: true },
          { name: "Sécheur adsorption", image: "./img/secheur dc.png", isSecheurAdsoMenu: true },
          { name: "Sécheur à membrane", image: "./img/membrane.png", isMembraneMenu: true },
          { name: "Filtration", image: "./img/filtration.png", files: [] },
          { name: "Vanne DHS", image: "./img/vanne dhs.png", isDHSMenu: true },
          { name: "AQUAMAT", image: "./img/condensats.png", isAquamatMenu: true },
          { name: "Purgeur", image: "./img/purgeur.png", isPurgeurMenu: true }
      ]
  },
  { 
      name: "Sigma Control",
      image: "./img/sc2-panel.png.png", 
      sub: [
          { name: "SCB", image: "./img/scb-machine.jpg", isSCBMenu: true },
          { name: "SC1", image: "./img/sc1-machine.jpg", isSC1Menu: true },
          { name: "SC2", image: "./img/sc2-machine.jpg", isSC2Menu: true },
          { name: "SC3", image: "./img/sc3-machine.jpg", isSC3Menu: true },
          { name: "SCM", image: "./img/scm.png", isSCMMenu: true }
      ]
  },
  { name: "SAM 4.0", image: "./img/sam.png", isSAMMenu: true },
  { name: "Variateur", image: "./img/variateur.png", isVariateurMenu: true },
  { name: "Instruments", image: "./img/instruments.png", isInstrumentsMenu: true },
  { name: "Huile", image: "./img/huile.png", files: [] },
  { name: "ADA", desc: "Sécheurs par adsorption", image: "./img/ada.png", files: ["ADA.pdf", "3-ADA DL10_2_Notice.pdf", "ADA2 pour KESS4.0.pdf", "ADA2_Débit.pdf", "Consigne pour pose mesure ADA.pdf", "Notice pose mesure ADA Wattmètre.pdf", "Pince ampèremétrique_Mise en place.pdf"] },
  { name: "BELIMO", image: "./img/belimo.png", isBelimoMenu: true }
];

let scrollPos = 0;
let currentUser = "";
let currentGarantieType = "";

// --- NAVIGATION HUB ---
function showHub() {
    document.getElementById('main-hub').style.display = 'grid';
    document.getElementById('support-section').style.display = 'none';
    document.getElementById('help-btn-section').style.display = 'none';
    updateBackButton(null);

    const adminBtn = document.getElementById('admin-nav-btn');
    const userBtn = document.getElementById('user-requests-btn');
    
    if (currentUser === ADMIN_MAIL) {
        if(adminBtn) adminBtn.style.display = 'inline-block';
        if(userBtn) userBtn.style.display = 'none';
    } else if (currentUser !== "") {
        if(adminBtn) adminBtn.style.display = 'none';
        if(userBtn) userBtn.style.display = 'inline-block';
    }
}

function showSupportHome() {
    document.getElementById('main-hub').style.display = 'none';
    document.getElementById('support-section').style.display = 'block';
    document.getElementById('search-wrapper').style.display = 'block';
    updateBackButton("showHub()");
    const mgr = document.getElementById('view-manager');
    mgr.className = "grille-produits";
    mgr.innerHTML = gamme.map(p => `
        <div class="card-produit" onclick="handleSelect('${p.name.replace(/'/g, "\\'")}')">
            ${p.image ? `<img src="${p.image}">` : `<div class="card-icon-wrapper">⚙️</div>`}
            <h3>${p.name}</h3>
        </div>`).join('');
}

// --- AUTHENTIFICATION ---
function handleLogin() {
    const email = document.getElementById('email').value.toLowerCase().trim();
    const pass = document.getElementById('pass').value;
    const stored = localStorage.getItem('kaeser_user_' + email);
    if(stored === pass) {
        currentUser = email;
        document.getElementById('page-login').style.display = 'none';
        document.getElementById('page-app').style.display = 'block';
        showHub();
    } else { alert("Erreur d'identifiants"); }
}

function handleRegister() {
    const email = document.getElementById('reg-email').value.toLowerCase().trim();
    const pass = document.getElementById('reg-pass').value;
    const passConfirm = document.getElementById('reg-pass-confirm').value;
    
    if(!email || !pass) {
        alert("Veuillez remplir tous les champs.");
        return;
    }
    if(pass !== passConfirm) {
        alert("Les mots de passe ne correspondent pas.");
        return;
    }
    
    localStorage.setItem('kaeser_user_' + email, pass);
    alert("Compte créé !");
    toggleAuth(false);
}

function toggleAuth(isReg) {
    if (isReg) {
        document.getElementById('login-form-div').style.display = 'none';
        document.getElementById('register-form-div').style.display = 'block';
    } else {
        document.getElementById('login-form-div').style.display = 'block';
        document.getElementById('register-form-div').style.display = 'none';
    }
}

function toggleMachineFields(show) {
    const displayValue = show ? '' : 'none';
    
    const blockMachine = document.getElementById('req-machine').closest('.form-group-help');
    if(blockMachine) { blockMachine.style.display = displayValue; document.getElementById('req-machine').required = show; }
    
    const blockSerie = document.getElementById('req-serie').closest('.form-group-help');
    if(blockSerie) { blockSerie.style.display = displayValue; document.getElementById('req-serie').required = show; }
    
    const blockRef = document.getElementById('req-ref').closest('.form-group-help');
    if(blockRef) { blockRef.style.display = displayValue; document.getElementById('req-ref').required = show; }
}

// --- GARANTIE ---
function showGarantieMenu() {
    document.getElementById('main-hub').style.display = 'none';
    document.getElementById('support-section').style.display = 'block';
    document.getElementById('search-wrapper').style.display = 'none';
    updateBackButton("showHub()");
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;"><h2 style="color:#001e3e; font-weight:800; font-size: 28px;">Service Garantie</h2></div>
        <div class="choice-row" onclick="openFormGarantie('enregistrement')">Enregistrement de la machine ➜</div>
        <div class="choice-row" onclick="openFormGarantie('demande')">Demande de Garantie ➜</div>
    `;
}

function openFormGarantie(type) {
    currentGarantieType = type;
    document.getElementById('request-modal').style.display = 'flex';
    document.getElementById('req-service').value = "Garantie";
    document.getElementById('req-service').disabled = true;
    toggleMachineFields(true);

    const clientFinalDiv = document.getElementById('client-final-group');
    const adressePostaleDiv = document.getElementById('adresse-postale-group');

    if(clientFinalDiv) clientFinalDiv.style.display = 'block';
    if(adressePostaleDiv) adressePostaleDiv.style.display = 'block';

    if(type === 'enregistrement') {
        document.getElementById('modal-title').innerText = "Enregistrement Machine";
        if(document.getElementById('label-pj1')) document.getElementById('label-pj1').innerText = "fiche mise en route";
        if(document.getElementById('label-pj2')) document.getElementById('label-pj2').innerText = "PHOTOS D'INSTALLATION";
        
        if(document.getElementById('file-section-1')) document.getElementById('file-section-1').style.display = 'block';
        if(document.getElementById('file-section-2')) document.getElementById('file-section-2').style.display = 'block';
        if(document.getElementById('file-section-3')) document.getElementById('file-section-3').style.display = 'none'; 
    } else {
        document.getElementById('modal-title').innerText = "Demande de Garantie";
        if(document.getElementById('file-section-1')) document.getElementById('file-section-1').style.display = 'none';
        
        if(document.getElementById('file-section-2')) document.getElementById('file-section-2').style.display = 'block';
        if(document.getElementById('label-pj2')) document.getElementById('label-pj2').innerText = "PHOTOS D'INSTALLATION";
        
        if(document.getElementById('file-section-3')) document.getElementById('file-section-3').style.display = 'block'; 
        if(document.getElementById('label-pj3')) document.getElementById('label-pj3').innerText = "DATA BACKUP (Sauvegarde)";
    }
}

// --- MENU PIÈCES DÉTACHÉES ---
function showPiecesMenu() {
    document.getElementById('main-hub').style.display = 'none';
    document.getElementById('support-section').style.display = 'block';
    document.getElementById('search-wrapper').style.display = 'none';
    updateBackButton("showHub()");
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;"><h2 style="color:#001e3e; font-weight:800; font-size: 28px;">Pièces Détachées</h2></div>
        <div class="choice-row" onclick="openFormPieces()">Demande d'informations/Prix ➜</div>
    `;
}

function openFormPieces() {
    currentGarantieType = "pieces"; 
    document.getElementById('request-modal').style.display = 'flex';
    document.getElementById('modal-title').innerText = "Demande d'informations / Prix";
    document.getElementById('req-service').value = "Pièces Détachées";
    document.getElementById('req-service').disabled = true;
    toggleMachineFields(true);

    const clientFinalDiv = document.getElementById('client-final-group');
    const adressePostaleDiv = document.getElementById('adresse-postale-group');
    if(clientFinalDiv) clientFinalDiv.style.display = 'none';
    if(adressePostaleDiv) adressePostaleDiv.style.display = 'none';

    if(document.getElementById('label-pj1')) document.getElementById('label-pj1').innerText = "pieces jointes";
    if(document.getElementById('file-section-1')) document.getElementById('file-section-1').style.display = 'block';
    if(document.getElementById('file-section-2')) document.getElementById('file-section-2').style.display = 'none';
    if(document.getElementById('file-section-3')) document.getElementById('file-section-3').style.display = 'none';
}

// --- MENU FORMATION ---
function showFormationMenu() {
    document.getElementById('main-hub').style.display = 'none';
    document.getElementById('support-section').style.display = 'block';
    document.getElementById('search-wrapper').style.display = 'none';
    updateBackButton("showHub()");
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;"><h2 style="color:#001e3e; font-weight:800; font-size: 28px;">Formation</h2></div>
        <div class="choice-row" onclick="openFormFormation()">Demande d'informations/Prix ➜</div>
    `;
}

function openFormFormation() {
    currentGarantieType = "formation"; 
    document.getElementById('request-modal').style.display = 'flex';
    document.getElementById('modal-title').innerText = "Demande d'informations / Prix";
    document.getElementById('req-service').value = "Formation";
    document.getElementById('req-service').disabled = true;

    toggleMachineFields(false);

    const clientFinalDiv = document.getElementById('client-final-group');
    const adressePostaleDiv = document.getElementById('adresse-postale-group');
    if(clientFinalDiv) clientFinalDiv.style.display = 'none';
    if(adressePostaleDiv) adressePostaleDiv.style.display = 'none';

    if(document.getElementById('file-section-1')) document.getElementById('file-section-1').style.display = 'none';
    if(document.getElementById('file-section-2')) document.getElementById('file-section-2').style.display = 'none';
    if(document.getElementById('file-section-3')) document.getElementById('file-section-3').style.display = 'none';
}

// --- LOGIQUE DEMANDES ---
function openRequestModal() { 
    currentGarantieType = "";
    document.getElementById('request-modal').style.display = 'flex';
    document.getElementById('modal-title').innerText = "Nouvelle Demande d'Expertise";
    document.getElementById('req-service').value = "Support Technique";
    document.getElementById('req-service').disabled = false;
    toggleMachineFields(true);
    if(document.getElementById('label-pj1')) document.getElementById('label-pj1').innerText = "PIÈCE JOINTE (Optionnel)";
    
    const clientFinalDiv = document.getElementById('client-final-group');
    const adressePostaleDiv = document.getElementById('adresse-postale-group');
    if(clientFinalDiv) clientFinalDiv.style.display = 'none';
    if(adressePostaleDiv) adressePostaleDiv.style.display = 'none';

    if(document.getElementById('file-section-1')) document.getElementById('file-section-1').style.display = 'block';
    if(document.getElementById('file-section-2')) document.getElementById('file-section-2').style.display = 'none';
    if(document.getElementById('file-section-3')) document.getElementById('file-section-3').style.display = 'none';
}

function closeRequestModal() { 
    document.getElementById('request-modal').style.display = 'none'; 
    document.querySelectorAll('.help-drawer').forEach(d => d.style.display = 'none');
}

function handleSendRequest(e) {
    e.preventDefault();
    const file1 = document.getElementById('req-file').files[0];
    const file2 = document.getElementById('req-file-2').files[0];
    const file3 = document.getElementById('req-file-3').files[0];

    const finaliserEnvoi = (pj1 = "", pj2 = "", pj3 = "") => {
        const nom = document.getElementById('req-nom').value.toUpperCase();
        const prenom = document.getElementById('req-prenom').value;
        const machine = document.getElementById('req-machine').value;
        const ref = document.getElementById('req-ref').value;
        const serie = document.getElementById('req-serie').value;
        const messageClient = document.getElementById('req-msg').value;
        
        const clientFinalEl = document.getElementById('req-client-final');
        const adressePostaleEl = document.getElementById('req-adresse-postale');
        const clientFinal = clientFinalEl ? clientFinalEl.value : "";
        const adressePostale = adressePostaleEl ? adressePostaleEl.value : "";

        let serviceTxt = document.getElementById('req-service').value;
        let prefixe = "";
        if(currentGarantieType && currentGarantieType === "enregistrement") { prefixe = "[ENREGISTREMENT] "; serviceTxt = "Garantie"; }
        else if(currentGarantieType === "demande") { prefixe = "[DEMANDE GARANTIE] "; serviceTxt = "Garantie"; }
        else if(currentGarantieType === "pieces") { prefixe = "[PIÈCES] "; serviceTxt = "Pièces Détachées"; }
        else if(currentGarantieType === "formation") { prefixe = "[FORMATION] "; serviceTxt = "Formation"; }

        const req = {
            id: Date.now(),
            sender: currentUser,
            nom: nom + " " + prenom,
            clientFinal: clientFinal,
            adressePostale: adressePostale,
            machine, serie, ref, message: messageClient,
            date: new Date().toLocaleString(),
            reponse: "",
            service: serviceTxt,
            pj1: pj1, pj2: pj2, pj3: pj3
        };
        let all = JSON.parse(localStorage.getItem('kaeser_requests') || "[]");
        all.push(req);
        localStorage.setItem('kaeser_requests', JSON.stringify(all));

        const baseURL = "https://docs.google.com/forms/d/e/1FAIpQLScmDQuBqsagwg1SL7t_RvdKFZEUHht6t9jP_V1gXHKpIOyiYg/viewform?usp=pp_url";
        let extraInfo = "";
        if (clientFinal) extraInfo += `[CLIENT FINAL: ${clientFinal}] `;
        if (adressePostale) extraInfo += `[ADRESSE: ${adressePostale}] `;

        const prefilledURL = baseURL + 
            "&entry.1365711207=" + encodeURIComponent(nom + " " + prenom) +
            "&entry.592683861=" + encodeURIComponent(machine) +
            "&entry.902720963=" + encodeURIComponent(ref) +
            "&entry.1369530804=" + encodeURIComponent(serie) +
            "&entry.288880941=" + encodeURIComponent(extraInfo + prefixe + messageClient);

        alert("Demande enregistrée.");
        window.open(prefilledURL, '_blank');
        document.getElementById('expert-form').reset();
        closeRequestModal();
    };

    let d1 = "", d2 = "", d3 = "";
    let readersCount = 0;
    let totalToRead = (file1 ? 1 : 0) + (file2 ? 1 : 0) + (file3 ? 1 : 0);
    if (totalToRead === 0) { finaliserEnvoi(); return; }
    const checkDone = () => { if(++readersCount === totalToRead) finaliserEnvoi(d1, d2, d3); };
    if (file1) { let r1 = new FileReader(); r1.onload = (e) => { d1 = e.target.result; checkDone(); }; r1.readAsDataURL(file1); }
    if (file2) { let r2 = new FileReader(); r2.onload = (e) => { d2 = e.target.result; checkDone(); }; r2.readAsDataURL(file2); }
    if (file3) { let r3 = new FileReader(); r3.onload = (e) => { d3 = e.target.result; checkDone(); }; r3.readAsDataURL(file3); }
}

// --- PANEL ADMIN ---
function showAdminPanel() {
    document.getElementById('main-hub').style.display = 'none';
    document.getElementById('support-section').style.display = 'block';
    document.getElementById('help-btn-section').style.display = 'none';
    updateBackButton("showHub()");
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    let all = JSON.parse(localStorage.getItem('kaeser_requests') || "[]");
    let html = `<h2>ADMINISTRATION - RÉPONSES</h2>`;
    
    all.slice().reverse().forEach(r => {
        const btn1 = r.pj1 ? `<button onclick="ouvrirPJDirect('${r.pj1}')" style="background:#28a745; color:white; border:none; padding:8px; border-radius:5px; cursor:pointer; margin-top:10px;">📄 Fiche/PJ</button>` : "";
        const btn2 = r.pj2 ? `<button onclick="ouvrirPJDirect('${r.pj2}')" style="background:#007bff; color:white; border:none; padding:8px; border-radius:5px; cursor:pointer; margin-top:10px; margin-left:5px;">📷 Photo</button>` : "";
        const btn3 = r.pj3 ? `<button onclick="ouvrirPJDirect('${r.pj3}')" style="background:#7f8c8d; color:white; border:none; padding:8px; border-radius:5px; cursor:pointer; margin-top:10px; margin-left:5px;">📦 Backup</button>` : "";
        
        let clientInfo = r.clientFinal ? `<p><b>Client Final:</b> ${r.clientFinal}</p>` : "";
        if (r.adressePostale) clientInfo += `<p><b>Adresse Postale:</b> ${r.adressePostale}</p>`;
        
        html += `<div class="admin-card" style="background:white; padding:15px; border-radius:8px; margin-bottom:15px; border:1px solid #ddd;">
            <b>DE: ${r.nom} [${r.service || 'Expertise'}] (${r.date})</b><br>
            ${clientInfo}
            <p><b>Machine:</b> ${r.machine}</p>
            <p><b>Message:</b> ${r.message}</p>
            
            <div style="margin-top:12px; margin-bottom:10px;">
                ${btn1} ${btn2} ${btn3}
            </div>
            
            <textarea id="reply-to-${r.id}" class="reply-area" style="width:100%; height:60px; margin-top:10px; border-radius:5px; border:1px solid #ccc; padding:5px; box-sizing:border-box;">${r.reponse || ""}</textarea><br>
            <button onclick="saveReply(${r.id})" class="btn-send-reply" style="background:#001e3e; color:white; border:none; padding:8px 15px; border-radius:5px; cursor:pointer; margin-top:5px;">RÉPONDRE</button>
        </div>`;
    });
    mgr.innerHTML = html || "<p>Aucune demande.</p>";
}

function saveReply(id) {
    let all = JSON.parse(localStorage.getItem('kaeser_requests') || "[]");
    const replyText = document.getElementById(`reply-to-${id}`).value;
    const index = all.findIndex(r => r.id === id);
    if(index !== -1) {
        all[index].reponse = replyText;
        localStorage.setItem('kaeser_requests', JSON.stringify(all));
        alert("Réponse enregistrée !");
    }
}

function ouvrirPJDirect(base64) {
    const win = window.open();
    if (win) {
        win.document.write(`
            <html>
            <head>
                <title>Visualisation Pièce Jointe</title>
                <style>
                    body, html { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: #1a1a1a; display: flex; justify-content: center; align-items: center; } 
                    iframe, img { border: none; width: 100% !important; height: 100% !important; object-fit: contain !important; }
                </style>
            </head>
            <body>
                ${base64.startsWith('data:image') ? `<img src="${base64}">` : `<iframe src="${base64}" allowfullscreen></iframe>`}
            </body>
            </html>
        `);
        win.document.close();
    } else { alert("Veuillez autoriser les fenêtres pop-up."); }
}

function showUserRequests() {
    document.getElementById('main-hub').style.display = 'none';
    document.getElementById('support-section').style.display = 'block';
    document.getElementById('help-btn-section').style.display = 'none';
    updateBackButton("showHub()");
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    let all = JSON.parse(localStorage.getItem('kaeser_requests') || "[]");
    let mine = all.filter(r => r.sender === currentUser);
    let html = `<h2>Mes Demandes</h2>`;
    mine.forEach(r => {
        html += `<div class="file-row" style="flex-direction:column; align-items:flex-start;">
            <b>Demande du ${r.date} (Service: ${r.service || 'Expertise'})</b>
            <p><i>Mon message : ${r.message}</i></p>
            <div style="margin-top:10px; padding:10px; background:#fff9e6; border-radius:5px; width:100%;">
                <b>Réponse Kaeser :</b><br>
                ${r.reponse ? `<span>${r.reponse}</span>` : `<span style="color:red;">En cours de traitement...</span>`}
            </div>
        </div>`;
    });
    mgr.innerHTML = html || "<p>Aucun historique.</p>";
}

// --- LISEUSE DE PDF MULTI-PAGES ---
function openSecurePdf(fileName) {
    const fileURL = encodeURI(`pdfs/${fileName}`);
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const isDownloadable = !fileName.toLowerCase().endsWith('.pdf');
    
    if (isMobile || isDownloadable) {
        window.open(fileURL, '_blank');
    } else {
        const modal = document.getElementById('pdf-modal');
        const container = document.getElementById('pdf-container');
        scrollPos = 0; 
        
        const oldCloseBtn = document.querySelector('.btn-close-pdf') || document.getElementById('close-pdf-btn') || document.querySelector('[onclick="closePdf()"]');
        if (oldCloseBtn && oldCloseBtn.parentNode !== container) {
            oldCloseBtn.style.display = 'none';
        }
        
        container.innerHTML = `
            <div style="position:relative; width:90%; height:92vh; background:#1a1a1a; border-radius:12px; overflow:hidden; display:flex; justify-content: flex-start; align-items: stretch;">
                
                <div style="width:110px; background:#111; display:flex; flex-direction:column; gap:20px; padding:15px; justify-content:center; align-items:center; border-right:2px solid #ffcc00; z-index:10010; flex-shrink: 0;">
                    <button onclick="scrollManual(0, true)" style="background:#fff; border:none; width:65px; height:50px; font-size:10px; cursor:pointer; border-radius:8px; font-weight:bold;">DEBUT</button>
                    <button onclick="scrollManual(-600)" style="background:#ffcc00; border:none; width:65px; height:65px; font-size:30px; cursor:pointer; border-radius:50%; font-weight:bold;">▲</button>
                    <button onclick="scrollManual(600)" style="background:#ffcc00; border:none; width:65px; height:65px; font-size:30px; cursor:pointer; border-radius:50%; font-weight:bold;">▼</button>
                    <hr style="width:100%; border:1px solid #333; margin:5px 0;">
                    <button onclick="closePdf()" style="background:#ff4d4d; color:white; border:none; width:65px; height:50px; font-size:11px; cursor:pointer; border-radius:8px; font-weight:bold;">FERMER</button>
                </div>
                
                <div style="flex:1; position:relative; overflow:hidden; background:white; width:100%; height:100%;">
                    <div style="position:absolute; top:0; left:0; width:100%; height:100%; z-index:9999; background:transparent;"></div>
                    
                    <div id="pdf-mover" style="position:absolute; top:0; left:0; width:100%; height:100%; overflow-y:auto; transition: all 0.3s ease-out;">
                        <iframe id="secure-iframe" src="${fileURL}#toolbar=0&navpanes=0" width="100%" height="4000%" style="border:none; display: block; min-width: 100%;"></iframe>
                    </div>
                </div>
            </div>`;
            
        modal.style.display = 'block';
    }
}

function scrollManual(amount, reset = false) {
    const mover = document.getElementById('pdf-mover');
    if (!mover) return;
    if (reset) {
        scrollPos = 0;
    } else {
        scrollPos += amount;
    }
    if (scrollPos < 0) scrollPos = 0;
    
    mover.scrollTo({
        top: scrollPos,
        behavior: 'smooth'
    });
}

function openSecureSimulator(base64Link) {
    const modal = document.getElementById('pdf-modal');
    const container = document.getElementById('pdf-container');
    const url = atob(base64Link);
    scrollPos = 0;
    
    const oldCloseBtn = document.querySelector('.btn-close-pdf') || document.getElementById('close-pdf-btn') || document.querySelector('[onclick="closePdf()"]');
    if (oldCloseBtn && oldCloseBtn.parentNode !== container) {
        oldCloseBtn.style.display = 'none';
    }
    
    container.innerHTML = `
        <div style="position:relative; width:90%; height:92vh; background:#1a1a1a; border-radius:12px; overflow:hidden; display:flex; justify-content: flex-start; align-items: stretch;">
            <div style="width:110px; background:#111; display:flex; flex-direction:column; gap:20px; padding:15px; justify-content:center; align-items:center; border-right:2px solid #ffcc00; z-index:10010; flex-shrink: 0;">
                <button onclick="closePdf()" style="background:#ff4d4d; color:white; border:none; width:65px; height:50px; font-size:11px; cursor:pointer; border-radius:8px; font-weight:bold;">FERMER</button>
            </div>
            <div style="flex:1; position:relative; overflow:hidden; background:white; width:100%; height:100%;">
                <div style="position:absolute; top:0; left:0; width:100%; height:100%; z-index:9999; background:transparent; pointer-events:none;"></div>
                <iframe src="${url}" width="100%" height="100%" style="border:none; display: block; width:100%; height:100%;"></iframe>
            </div>
        </div>`;
        
    modal.style.display = 'block';
}

function closePdf() { 
    document.getElementById('pdf-modal').style.display = 'none'; 
    document.getElementById('pdf-container').innerHTML = ''; 
    const oldCloseBtn = document.querySelector('.btn-close-pdf') || document.getElementById('close-pdf-btn') || document.querySelector('[onclick="closePdf()"]');
    if (oldCloseBtn) oldCloseBtn.style.display = '';
}

function updateBackButton(cb) { document.getElementById('back-button-container').innerHTML = cb ? `<button class="btn-back" onclick="${cb}">← Retour</button>` : ""; }

function handleSelect(name) {
    const item = findDeepItem(name);
    if (!item) return;
    
    if (item.name === "Mobilair") showMobilairMenu();
    else if (item.isSurpresseurMenu) showSurpresseurMenu();
    else if (item.isPistonMenu) showPistonMenu(); 
    else if (item.isInstrumentsMenu) showInstrumentsMenu();
    else if (item.isVariateurMenu) showVariateurMenu();
    else if (item.isSAMMenu) showSAMMenu();
    else if (item.isVisSecheMenu) showVisSecheMenu(); 
    else if (item.isBelimoMenu) showBelimoMenu(); 
    else if (item.isCompVisInfosMenu) showCompVisInfosMenu();
    else if (item.sub) showSub(item);
    else showFiles(item.name, item.files, item.source);
}

// PROTECTION SECURITE
window.addEventListener('contextmenu', e => e.preventDefault());
window.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 's') e.preventDefault(); });

// --- BASES DE DONNÉES DES FICHIERS STATIQUES ---
function getStaticFilesForSection(title) {
    if (title === 'Notices d’utilisation') {
        return ['Notice SC1_BUB82_X.pdf', 'Notice_SC1_BUB 06.pdf', 'Notice_SC1_BUB80_X.pdf'];
    }
    if (title === 'Interface COM Profibus') {
        return ['7_7000_PADP_05E_Fluid.pdf', '7_7055_PADP_04E_Vis sèche.pdf', 'L2DP Daten072.ZIP', 'L2DP-Daten061.ZIP', 'L2DP-Daten071.ZIP', 'L2DP-Daten080.zip', 'SIEM8059.GSD'];
    }
    if (title === 'Interface COM Modbus RTU') {
        return ['7_7000_PAMOD_04E.pdf'];
    }
    return [];
}

function getStaticFilesForSectionSC3(title) {
    if (title === 'Notices d’utilisation') {
        return ['Notice SC3 - 902490.00 F.pdf'];
    }
    if (title === 'Mise à jour') {
        return ['sc3_fluid_1.1.0.swu', 'sc3_fluid_1.1.2.swu', 'sc3_fluid_1.1.4.swu'];
    }
    if (title === 'Instructions techniques') {
        return ['IT_Primary Secondary_ SC3_SC2.pdf', 'IT_Primary Secondary_ SC3_SC3.pdf'];
    }
    if (title === 'Interface COM Profibus') {
        return ['SigmaControl3_Profibus.zip'];
    }
    if (title === 'Interface COM Profinet') {
        return ['SigmaControl3_ProfiNet.zip'];
    }
    if (title === 'Interface COM Ethernet') {
        return ['SigmaControl3_EtherNetIP.zip'];
    }
    if (title === 'Process Map') {
        return ['Notice_Module_Com_SC3_7_5250_02610_00F.pdf', 'Process_Map_700700_PA_00E.pdf'];
    }
    return [];
}

function getStaticFilesForSectionSCB(title) {
    if (title === 'Notices d’utilisation') {
        return ['Manuel Monteur SCB.pdf'];
    }
    if (title === 'Codes défauts') {
        return [
            'Défaut 1 - Arrêt d_urgence, interrupteur de porte, refroidissement.pdf',
            'Défaut 2 - Moteur ou variateur en défaut - SCB.pdf',
            'Défaut 3 - Sens de rotation, de contre-pression, défaut contacteur - SCB.pdf',
            'Défaut 4 - Probléme de température.pdf',
            'Défaut 5 - Défaut de réfrigération.pdf',
            'Défaut 6 - Défaut de capteur.pdf',
            'Défaut 8 - SCB.pdf',
            'Défaut 8 - SXC équipée du kit de chauffe.pdf',
            'SXC - Monte en pression, ne s’arrête pas.doc.pdf'
        ];
    }
    if (title === 'Informations techniques') {
        return [
            '06-38_Centrales avec Sigma Control Basic – temps de marche à vide .pdf',
            '16-24_FR Signalisation de défaut Contre-pression stop.pdf',
            'PROCEDURE POUR REMETTRE LES HEURES.pdf',
            'Contrôle et  programmation du Sigma  control BASIC.pdf',
            'Puce commande à distance.pdf',
            'TI 12-29_FR SIGMA CONTROL BASIC - Nouveau logiciel SBS0231.pdf'
        ];
    }
    return [];
}

function getStaticFilesForSectionBelimo(title) {
    if (title === 'Schémas de raccordement moteurs Belimo') {
        return [
            'Alimentation _Helipac - 230V et SRE1G.pdf',
            'Alimentation 1 moteur_24VAC-DC_info moteur tourne SC1.pdf',
            'Alimentation 1 moteur_24VAC-DC_info moteur tourne SC2.pdf',
            'Alimentation 1 moteur_sur info ventilateur_DOR.pdf',
            'Alimentation 2  moteurs_Registre Eté - Hiver_24VAC-DC.pdf',
            'Alimentation 2 moteurs_Registre Eté - Hiver_230V_externe.pdf',
            'Alimentation 2 moteurs_Registre Eté - Hiver_230V.pdf',
            'Alimentation 4 moteurs_Registre Eté - Hiver_230V_externe_thermostat SRE1G.pdf',
            'Alimentation moteur progressif BELIMO 1 moteur.pdf',
            'Alimentation moteur progressif BELIMO_LMC24A-SR - SIEMENS RDG400.pdf',
            'Alimentation moteur progressif BELIMO-WRF04 LCD.pdf',
            'Alimentation moteur progressif SIEMENS  transfo KAESER.pdf',
            'Alimentation moteurs progressifs SIEMENS.pdf',
            'Schéma de raccordement sonde et variateur France air.pdf',
            'Câblage vanne BELIMO',
            'Notice_Thermostat_Siemens_RDG400.pdf'
        ];
    }
    return [];
}

function findDeepItem(name) { 
    let res = gamme.find(i => i.name === name); 
    if(res) return res; 
    gamme.forEach(p => { if(p.sub) { let s = p.sub.find(sub => sub.name === name); if(s) res = s; } }); 
    return res; 
}

function showSub(parent) {
    document.getElementById('help-btn-section').style.display = 'none';
    
    if (parent.name === "SC2 (Vis)" || parent.name === "SC3 (Vis)") {
        updateBackButton("handleSelect('Compresseurs à vis')");
    } else {
        updateBackButton("showSupportHome()");
    }
    
    const mgr = document.getElementById('view-manager');
    mgr.className = "grille-produits";
    document.getElementById('search-wrapper').style.display = "none";
    
    mgr.innerHTML = parent.sub.map(s => {
        let action = `handleSelect('${s.name.replace(/'/g, "\\'")}')`;
        if (s.isSC2Menu) action = `showSC2Menu()`;
        else if (s.isSC1Menu) action = `showSC1Menu()`;
        else if (s.isSC3Menu) action = `showSC3Menu()`;
        else if (s.isSCBMenu) action = `showSCBMenu()`;
        else if (s.isSCMMenu) action = `showSCMMenu()`;
        else if (s.isMembraneMenu) action = `showMembraneMenu()`;
        else if (s.isDHSMenu) action = `showDHSMenu()`;
        else if (s.isSurpresseurMenu) action = `showSurpresseurMenu()`;
        else if (s.isSecheurFrigMenu) action = `showSecheurFrigMenu()`;
        else if (s.isSecheurAdsoMenu) action = `showSecheurAdsoMenu()`;
        else if (s.isPurgeurMenu) action = `showPurgeurMenu()`;
        else if (s.isAquamatMenu) action = `showAquamatMenu()`;
        else if (s.isCompVisInfosMenu) action = `showCompVisInfosMenu()`;
        
        return `<div class="card-produit" onclick="${action}">${s.image ? `<img src="${s.image}">` : `<div class="card-icon-wrapper">⚙️</div>`}<h3>${s.name}</h3></div>`;
    }).join('');
}

// --- CONFIGURATION MENUS DEROULANTS SIGMA CONTROL ---
function showSC1Menu() {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    updateBackButton("handleSelect('Sigma Control')");
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color:#001e3e; font-weight:800; font-size: 28px;">Sigma Control 1</h2>
        </div>
        <div class="choice-row" onclick="showFiles('Notices d’utilisation', getStaticFilesForSection('Notices d’utilisation'), 'SC1')">
            Notices d'utilisation ➜
        </div>
        <div class="choice-row" onclick="toggleAcc('com-menu-sc1')">
            Interface COM / Process Map ▼
        </div>
        <div id="com-menu-sc1" style="display:none; padding-left:20px; border-left: 2px solid #ffcc00; margin-bottom:10px;">
            <div class="choice-row" onclick="showFiles('Interface COM Profibus', getStaticFilesForSection('Interface COM Profibus'), 'SC1')">
                Interface COM Profibus ➜
            </div>
            <div class="choice-row" onclick="showFiles('Interface COM Modbus RTU', getStaticFilesForSection('Interface COM Modbus RTU'), 'SC1')">
                Interface COM Modbus RTU ➜
            </div>
        </div>
    `;
}

function showSC2Menu() {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    updateBackButton("handleSelect('Sigma Control')");
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    const linkSC2 = "https://i0070916-p50100-c1-hc3fe5i5e5rdxznzctpjng5mx4sqx66dr.webdirect.mdex.de/index.html";
    
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color:#001e3e; font-weight:800; font-size: 28px;">Sigma Control 2</h2>
        </div>
        <div class="choice-row" onclick="openSecureSimulator(btoa('${linkSC2}'))" style="background: #e6f2ff; border-left: 4px solid #007bff; font-weight: bold; cursor: pointer;">
            🎮 Ouvrir le Simulateur SC2 (Sécurisé) ➜
        </div>
        <div class="choice-row" onclick="showFiles('Notices d’utilisation', ['Notice_SC2_901897_22_Piston.pdf', 'Notice_SC2_9_9450_21F_Fluid.pdf', 'Notice_SC2_901700_09F_Blower.pdf', 'Notice_SC2_901700_20F_Omega.pdf', 'Notice SC2 BOOSTER.pdf', 'Notice SC2 MCSIO_Fluid.pdf'], 'SC2')">Notices d'utilisation ➜</div>
        <div class="choice-row" onclick="showFiles('Mise à jour', ['dry_5.1.1.tgz', 'fluid_6.5.4.tgz', 'piston_3.4.2.zip', 'dry-2_1.1.4.tgz', 'dry-2_1.1.7.tgz', 'dry-2_1.1.8.tgz', 'dry-2_1.2.1.tgz', 'fluid_2.0.1.zip', 'fluid_3_0_0.zip', 'fluid_4.0.1.tgz', 'fluid_6.3.3.tgz', 'fluid_6.4.1.tgz', 'fluid_6.4.2.tgz', 'fluid_6.5.1.tgz', 'fluid_6.5.3.tgz', 'vac_6.3.2.tgz', 'vac_6.4.1.tgz', 'vac_6.5.4.tgz', 'piston_3.3.0.tgz', 'piston_3.4.1.zip'], 'SC2')">Mise à jour ➜</div>
        <div class="choice-row" onclick="toggleAcc('com-menu')">Interface COM / Process Map ▼</div>
        <div id="com-menu" style="display:none; padding-left:20px; border-left: 2px solid #ffcc00; margin-bottom:10px;">
            <div class="choice-row" onclick="showFiles('Interface COM DeviceNet', ['DeviceNet EDS File.zip', 'Devicenet_7_5250_01910_03F.pdf'], 'SC2')">Interface COM DeviceNet ➜</div>
            <div class="choice-row" onclick="showFiles('Interface COM Profibus', ['Profibus_7_5250_01880_06F.pdf', 'KAES0CEC.GSD'], 'SC2')">Interface COM Profibus ➜</div>
            <div class="choice-row" onclick="showFiles('Interface COM Profinet', ['Profinet_7_5250_01920_08F.pdf', 'GSDML-V2.25-Kaeser-SC2-20120203.xml'], 'SC2')">Interface COM Profinet ➜</div>
            <div class="choice-row" onclick="showFiles('Interface COM Modbus RTU', ['Modbus_RTU_7_5250_01900_06F.pdf'], 'SC2')">Interface COM Modbus RTU ➜</div>
            <div class="choice-row" onclick="showFiles('Interface COM Modbus TCP', ['Modbus_TCP_7_5250_01950_08F.pdf'], 'SC2')">Interface COM Modbus TCP ➜</div>
            <div class="choice-row" onclick="showFiles('Interface COM Ethernet', ['7_5250_02090_01F.pdf', 'SC2 - EtherNet IP EDS File.zip'], 'SC2')">Interface COM Ethernet ➜</div>
            <div class="choice-row" onclick="showFiles('Process Map', ['7_7601_BLOW_PA_14E.pdf', '7_7601_BOOSTER_PA_03E.pdf', '7_7601_DRY_PA_06E.pdf', '7_7601_FLUID_PA_26E.pdf', '7_7601_FLUID_VAC_22E.pdf', '7_7601_PISTON_PA_02E.pdf'], 'SC2')">Process Map ➜</div>
        </div>
        <div class="choice-row" onclick="showFiles('Codes défauts', ['Fluide_0410.pdf', 'Fluide 0001 A Sens de rotation.pdf', '0008 Température finale de compression TFC.pdf', '0013 Surintensité moteur compresseur.pdf', '0019 Défaut pression interne PI.pdf', '0245 (S) Moteur de compresseur FU.pdf', 'Fluide 0001 Hardware watchdog reset.pdf', 'Fluide_0410.pdf', 'Fluide 0002 Internal Software Error.pdf', '0008 et 0024 Message de diagnostic collectif.pdf', '0010 Protection décharge.pdf', '0011 Surintensité du ventilateur principal.pdf', '0012 Portes d_accès.pdf', '0015 A Défaut BUSS.pdf', '0017 Arrêt automatique TFC Power.pdf', '0018 SC2 MCS T haute.pdf', '0021 Défaut sécheur frigorifique.pdf', '0027 Power Off On .pdf', '0034 Le contacteur colle.pdf', '0038 (W) Protection décharge.pdf', '0040 Le contacteur de ligne ne colle pas.pdf', '0041 Tension secteur.pdf', '0042 Contre-pression arrêt.pdf', '0043 Température final de compression dT - dt.pdf', '0044 Pas de montée en pression.pdf', '0047 Pas de montée en pression.pdf', '0056 RD défaut sur Eco Drain.pdf', '0058 SC2 Erreur de communication SC2.pdf', '0059 Contre-pression marche.pdf', '0061 Compresseur T ↓.pdf', '0062 Défaut pression gaz sur Sécheur P.pdf', '0068 Purgeur de condensats x.pdf', '0070 (W) Refrigeration dryer T ↑.pdf', '0072 (W) KT Purge de condensat.pdf', '0098 T basse du compresseur.pdf', '0106 Arrêt de sécurité pi Power OFF.pdf', '0200 compresseur moteur USS -1.pdf', '0202 Défaut moteur du compresseur USS.pdf', '0206 compressor moteur USS -1.pdf', '0208 compressor moteur USS -1.pdf', '0231 Compressor motor FC Alarm 0.pdf', '0240 Moteur compresseur alarme USS.pdf', '0242 Moteur compresseur USS -1.pdf', '0243 A Cf du moteur compresseur défaut 30024.pdf', '0245 (S) Moteur de compresseur FU.pdf', '0246 Vitesse SF inf. -n mini.pdf', '0247 Moteur compresseur FC inactive.pdf', '0248 Compressor motor FC off.pdf', '0251 et 0255 Moto refroidisseur Alarme USS.pdf', '0282\u00A0Ventilateur refroidisseur huile air USS erreur.pdf', '0287 Ventilateur refroidisseur huile FC inactive.pdf', '0300 Erreur écriture carte SD.pdf', '0305 Moto ventilateur USS error.pdf', '0330 (A) Ventilateur refroidisseur huile Défaut USS.pdf', '0332 Défaut com USS Sinamics.pdf', '0337 Ventilateur refroidisseur huile FC inactive.pdf', '0338 Ventilateur refroidisseur huile FC arrêté.pdf', '0450 (A) Oil-air cooler fan Modbus.pdf', '0500 Coupure de sécurité IOM.pdf', '0801 Slot1 IOM type error.pdf', '0850 IOSlot1 bus error.pdf', '0853 IOSlot\u00A0 Défaut alimentation.pdf', '0856 IOSlot1 court-circuit.pdf', '0859 IOSlot 1 Erreur température.pdf', '0860 (D) IOSlot_d voltage error.pdf', '0890 Dc AIR 1.00 Court-circuit.pdf', '0902 AIR 1.02 Court-circuit.pdf', '0910 D Coupure sonde AIR1.03.pdf', '1000 Erreur RFID.pdf', '1006 DOT 1.00 Surchauffe.pdf'], 'SC2')">Codes défauts ➜</div>
        <div class="choice-row" onclick="showFiles('Instructions techniques', ['IT_ Maitre Esclave + Programmation à distance.pdf', 'KAESER_CONNECT.pdf', 'Master-slave SC2_via_réseau_Ethernet.pdf', 'Paramétrage marche arrêt à distance.pdf', 'Remplacement_SC2_avec récupération des données_SIP-30003982_01F.pdf', 'Sauvegarde des données sur carte SD fluid_5.1.1.pdf', 'SC2_Réglage capteur de pression externe.pdf'], 'SC2')">Instructions techniques ➜</div>
    `;
}

function showSC3Menu() {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    updateBackButton("handleSelect('Sigma Control')");
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    const securedLinkSC3 = "aHR0cHM6Ly9pMDE5MDYwNi1ndWFjYW1vbGUuZGlyZWN0Lm1kZXguZGUvZ3VhY2Ftb2xlLyMv";
    
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color:#001e3e; font-weight:800; font-size: 28px;">Sigma Control 3</h2>
        </div>
        <div class="choice-row" onclick="openSecureSimulator('${securedLinkSC3}')" style="background: #e6f2ff; border-left: 4px solid #007bff; font-weight: bold; cursor: pointer;">
            🎮 Ouvrir le Simulateur SC3 (Sécurisé) ➜
        </div>
        <div class="choice-row" onclick="showFiles('Notices d’utilisation', getStaticFilesForSectionSC3('Notices d’utilisation'), 'SC3')">Notices d'utilisation ➜</div>
        <div class="choice-row" onclick="showFiles('Mise à jour', getStaticFilesForSectionSC3('Mise à jour'), 'SC3')">Mise à jour ➜</div>
        <div class="choice-row" onclick="toggleAcc('com-menu-sc3')">Interface COM / Process Map ▼</div>
        <div id="com-menu-sc3" style="display:none; padding-left:20px; border-left: 2px solid #ffcc00; margin-bottom:10px;">
            <div class="choice-row" onclick="showFiles('Interface COM Profibus', getStaticFilesForSectionSC3('Interface COM Profibus'), 'SC3')">Interface COM Profibus ➜</div>
            <div class="choice-row" onclick="showFiles('Interface COM Profinet', getStaticFilesForSectionSC3('Interface COM Profinet'), 'SC3')">Interface COM Profinet ➜</div>
            <div class="choice-row" onclick="showFiles('Interface COM Ethernet', getStaticFilesForSectionSC3('Interface COM Ethernet'), 'SC3')">Interface COM Ethernet ➜</div>
            <div class="choice-row" onclick="showFiles('Process Map', getStaticFilesForSectionSC3('Process Map'), 'SC3')">Process Map ➜</div>
        </div>
        <div class="choice-row" onclick="showFiles('Instructions techniques', getStaticFilesForSectionSC3('Instructions techniques'), 'SC3')">Instructions techniques ➜</div>
    `;
}

function showSCBMenu() {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    updateBackButton("handleSelect('Sigma Control')");
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color:#001e3e; font-weight:800; font-size: 28px;">Sigma Control Basic</h2>
        </div>
        <div class="choice-row" onclick="showFiles('Notices d’utilisation', getStaticFilesForSectionSCB('Notices d’utilisation'), 'SCB')">
            Notices d'utilisation ➜
        </div>
        <div class="choice-row" onclick="showFiles('Codes défauts', getStaticFilesForSectionSCB('Codes défauts'), 'SCB')">
            Codes défauts ➜
        </div>
        <div class="choice-row" onclick="showFiles('Informations techniques', getStaticFilesForSectionSCB('Informations techniques'), 'SCB')">
            Informations techniques ➜
        </div>
    `;
}

function showBelimoMenu() {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    updateBackButton("showSupportHome()");
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color:#001e3e; font-weight:800; font-size: 28px;">Belimo</h2>
        </div>
        <div class="choice-row" onclick="showFiles('Schémas de raccordement moteurs Belimo', getStaticFilesForSectionBelimo('Schémas de raccordement moteurs Belimo'), 'BELIMO')">
            Schémas de raccordement moteurs Belimo ➜
        </div>
    `;
}

// --- SOUS-MENU MOBILAIR ---
const mobilairNoticesList = [
    "Notice M12.pdf", "Notice M12E.pdf", "Notice M13-M17.pdf", "Notice M13E.pdf",
    "Notice M20.pdf", "Notice M21-24H.PDF", "Notice M22.pdf", "Notice M25.PDF",
    "Notice M26.pdf", "Notice M27.pdf", "Notice M27E.pdf", "Notice M28.pdf",
    "Notice M30 après 2021.pdf", "Notice M30 avant 2021.pdf", "Notice M31 ancien.pdf",
    "Notice M31 génératrice.pdf", "Notice M31.pdf", "Notice M31E.pdf", "Notice M32.pdf",
    "Notice M34E ancien.pdf", "Notice M36-G.pdf", "Notice M37.pdf", "Notice M38.pdf",
    "Notice M42.pdf", "Notice M43 ancien.pdf", "Notice M44.pdf", "Notice M45.pdf",
    "Notice M46E.PDF", "Notice M47.pdf", "Notice M50E.pdf", "Notice M50 ancien.pdf",
    "Notice M50.pdf", "Notice M51.pdf", "Notice M52.pdf", "Notice M56.pdf",
    "Notice M57.pdf", "Notice M58 Utility.pdf", "Notice M59.pdf", "Notice M64.pdf",
    "Notice M65.pdf", "Notice M70.pdf", "Notice M76.PDF", "Notice M80.pdf",
    "Notice M81 avant 2025.pdf", "Notice M82.pdf", "Notice M100 de 2013.pdf",
    "Notice M100.pdf", "Notice M114.pdf", "Notice M115.pdf", "Notice M118.pdf",
    "Notice M120 Algérie.pdf", "Notice M120T.pdf", "Notice M121.pdf", "Notice M122.pdf",
    "Notice M123.1C.pdf", "Notice M125  SCM2 Loxam.pdf", "Notice M125 SCM2.pdf",
    "Notice M130.pdf", "Notice M135 SC Mobil.pdf", "Notice M135 SC Smart.pdf",
    "Notice M170.pdf", "Notice M171 SCM2.pdf", "Notice M200.pdf", "Notice M210.pdf",
    "Notice M220.pdf", "Notice M235.pdf", "Notice M250.pdf", "Notice M255 Loxam.pdf",
    "Notice M255.pdf", "Notice M255E.pdf", "Notice M260.pdf", "Notice M270.pdf",
    "Notice M350.pdf", "Notice M450.pdf", "Notice M500 SCM2.pdf", "Notice M500.pdf",
    "Notice graissage de ligne.pdf", "Notice essieu 510 - 1300 Kg.pdf",
    "Notice Essieu 1600 - 4000.pdf", "Notice Essieu M59.pdf"
];

const mobilairSchemasList = [
    "Schéma électrique M20 ancien.pdf",
    "Schéma électrique M34 E ancien- 1.9943.30100 - 1009.pdf",
    "Schéma électrique M59 Loxam.pdf",
    "Schéma électrique M122.pdf",
    "Schéma électrique M123 EMR 3583286.pdf",
    "Schéma électrique M125.pdf",
    "Schéma électrique M171.pdf",
    "Schéma électrique M13.pdf",
    "Schéma électrique M27-31.pdf",
    "Schéma électrique M31.pdf",
    "Schéma électrique M43.pdf",
    "Schéma électrique M50.pdf",
    "schéma électrique M59.pdf",
    "Schéma électrique M82.pdf",
    "Schéma électrique M100.pdf",
    "Schéma électrique M118.pdf",
    "Schéma électrique M130.pdf",
    "Schéma électrique M250.pdf",
    "Schéma électrique M255.pdf"
];

function showMobilairMenu() {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    updateBackButton("showSupportHome()");
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color:#001e3e; font-weight:800; font-size: 28px;">Mobilair</h2>
        </div>
        <div class="choice-row" onclick="showFiles('Notices', mobilairNoticesList, 'MOBILAIR')">
            Notices ➜
        </div>
        <div class="choice-row" onclick="showFiles('Schémas électriques', mobilairSchemasList, 'MOBILAIR')">
            Schémas électriques ➜
        </div>
    `;
}

// --- LOGIQUE D'AFFICHAGE DES DOCUMENTS ---
function showFiles(title, files, source) {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    
    let retourCallback = "showSupportHome()";
    if (source === 'SC2') retourCallback = "showSC2Menu()";
    else if (source === 'SC1') retourCallback = "showSC1Menu()";
    else if (source === 'SC3') retourCallback = "showSC3Menu()";
    else if (source === 'SCB') retourCallback = "showSCBMenu()";
    else if (source === 'SCM') retourCallback = "showSCMMenu()";
    else if (source === 'MOBILAIR') retourCallback = "showMobilairMenu()";
    else if (source === 'MEMBRANE') retourCallback = "showMembraneMenu()"; 
    else if (source === 'BELIMO') retourCallback = "showBelimoMenu()";
    else if (source === 'DHS') retourCallback = "showDHSMenu()";
    else if (source === 'SURPRESSEUR') retourCallback = "showSurpresseurMenu()";
    else if (source === 'PISTON') retourCallback = "showPistonMenu()";
    else if (source === 'INSTRUMENTS') retourCallback = "showInstrumentsMenu()";
    else if (source === 'VARIATEUR') retourCallback = "showVariateurMenu()";
    else if (source === 'SECHEUR_FRIG') retourCallback = "showSecheurFrigMenu()";
    else if (source === 'SAM') retourCallback = "showSAMMenu()";
    else if (source === 'VIS_SECHE') retourCallback = "showVisSecheMenu()";
    else if (source === 'SECHEUR_ADSO') retourCallback = "showSecheurAdsoMenu()";
    else if (source === 'PURGEUR') retourCallback = "handleSelect('Traitement d\\'air')";
    else if (source === 'AQUAMAT') retourCallback = "showAquamatMenu()";
    
    updateBackButton(retourCallback); 
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    let html = `<h2>${title}</h2>`;
    
    if(files && files.length > 0) {
        files.forEach(f => { 
            let boutonTxt = "LIRE";
            if(!f.toLowerCase().endsWith('.pdf')) {
                boutonTxt = "TÉLÉCHARGER";
            }
            const safeFileName = f.replace(/'/g, "\\'");
            html += `<div class="file-row">📄 ${f}<button onclick="openSecurePdf('${safeFileName}')" class="btn-open">${boutonTxt}</button></div>`; 
        });
    } else {
        html += `<p style="color: #7f8c8d; font-style: italic; margin-top: 20px;">Aucun document disponible pour le moment.</p>`;
    }
    mgr.innerHTML = html;
}

function toggleAcc(id) { const el = document.getElementById(id); if(el) el.style.display = (el.style.display === 'block') ? 'none' : 'block'; }
function filterProducts() { let val = document.getElementById('search-input').value.toLowerCase(); document.querySelectorAll('.card-produit').forEach(c => { c.style.display = c.innerText.toLowerCase().includes(val) ? '' : 'none'; }); }

function toggleAideDrawer(idType) {
    const drawer = document.getElementById('drawer-' + idType);
    if (drawer) {
        if (drawer.style.display === 'block') {
            drawer.style.display = 'none';
        } else {
            document.querySelectorAll('.help-drawer').forEach(d => d.style.display = 'none');
            drawer.style.display = 'block';
        }
    }
}

// --- SOUS-MENU SÉCHEUR À MEMBRANE ---
const membraneNoticesList = [
    "Notice_KMM1-KMM9_09F.pdf"
]; 

const membraneInfosList = [
    "IT-X 15-08-Identifier vanne d'arrêt_Balayage_KMM.pdf",
    "IT-16-11-Remplacement insert KMM.pdf"
];

function showMembraneMenu() {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    updateBackButton("handleSelect('Traitement d\\'air')"); 
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color:#001e3e; font-weight:800; font-size: 28px;">Sécheur à membrane</h2>
        </div>
        <div class="choice-row" onclick="showFiles('Notices d’utilisation', membraneNoticesList, 'MEMBRANE')">
            Notices d'utilisation ➜
        </div>
        <div class="choice-row" onclick="showFiles('Informations techniques', membraneInfosList, 'MEMBRANE')">
            Informations techniques ➜
        </div>
    `;
}

// --- SOUS-MENU VANNE DHS ---
const dhsNoticesList = [
    "Notice_DHS_4.0_902357_01F_V2_1_4_7.pdf",
    "Notice_DHS4.0_902357_03F_V2_1_5_6_.pdf",
    "Notice_DHS_2002_T_8982_3-00_05F.pdf",
    "Notice_DHS_2011_9_5855_01F.pdf",
    "Notice_Séparateur d'eau_901781_00F.pdf"
];

const dhsInfosList = [
    "TI_15-05_FR_Unité de filtration.pdf",
    "TI_14-32_FR_Drive Error.pdf",
    "TI 13-43_FR Système de maintien de pression - Soupape d'étranglement pour moteurs.pdf",
    "TI_16-02_FR_modification du fusible interne.pdf",
    "DHS4.0-Menu 1-12_Temps immobilisation.pdf"
];

const dhsProcessMapList = [
    "AMCS Process Map.pdf"
];

const dhsUpdatesList = [
    "KaeserV2V2.1.4.4.gud",
    "KaeserV2V2.1.4.6.gud",
    "KaeserV2V2.1.4.7.gud",
    "KaeserV2V2.1.5.6.gud",
    "Mise à jour logiciel vanne DHS4.0.pdf"
];

function showDHSMenu() {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    updateBackButton("handleSelect('Traitement d\\'air')"); 
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color:#001e3e; font-weight:800; font-size: 28px;">Vanne DHS</h2>
        </div>
        <div class="choice-row" onclick="showFiles('Notices d’utilisation', dhsNoticesList, 'DHS')">
            Notices d'utilisation ➜
        </div>
        <div class="choice-row" onclick="showFiles('Informations techniques', dhsInfosList, 'DHS')">
            Informations techniques ➜
        </div>
        <div class="choice-row" onclick="showFiles('Process Map', dhsProcessMapList, 'DHS')">
            Process Map ➜
        </div>
        <div class="choice-row" onclick="showFiles('Mise à jour', dhsUpdatesList, 'DHS')">
            Mise à jour ➜
        </div>
    `;
}

// --- SOUS-MENU SURPRESSEUR À VIS ---
const surpresseurNoticesList = [
    "Notice_CBS_902369_07F.pdf",
    "Notice_DBS_902371_06F.pdf",
    "Notice_EBS_902373_06F.pdf",
    "Notice_FBS_902438_04F.pdf",
    "Notice_GBS_902440_03F.pdf"
];

const surpresseurSchemasList = [
    "Schéma_Elect_Supresseur à vis_SFC_SXB.XFC-03032.04_0_f.pdf"
];

function showSurpresseurMenu() {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    updateBackButton("showSupportHome()"); 
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color:#001e3e; font-weight:800; font-size: 28px;">Surpresseur à vis</h2>
        </div>
        <div class="choice-row" onclick="showFiles('Notices', surpresseurNoticesList, 'SURPRESSEUR')">
            Notices ➜
        </div>
        <div class="choice-row" onclick="showFiles('Schémas électriques', surpresseurSchemasList, 'SURPRESSEUR')">
            Schémas électriques ➜
        </div>
    `;
}

// --- SOUS-MENU PISTON ---
const pistonNoticesList = [
    "EPC-G_9_5752_25F.pdf",
    "EPC.2G_9_5752_25F.pdf",
    "Notice_EPC-sur cuve_9_5750_25F.pdf",
    "AIRBIX_CENTER_SCB_9_9427_21F.pdf",
    "Notice-Classic460-90_9_5793_26F.pdf",
    "Notice_KCD-KCCD_-9_6984_25F.pdf",
    "PREMIUM D_9_5851_28F.pdf",
    "Notice i.comp 3_901731_24F.pdf",
    "Notice_i.comp8G-9G-SC2_902367_27f.pdf",
    "Notice_Piston_KCT_7bar_9_6988_30F.pdf",
    "Notice_KCT_10bar_9_6989_30F.pdf",
    "Notice_Pressostat_MDR3-11mEA_01F.pdf"
];

const pistonSchemasList = [
    "Schéma_Elect_Armoire_Start_DUO_SKK-03021.00_a_F.pdf"
];

const pistonAlarmesICompList = [
    "i.Comp Control (alarme 1) transmetteur de pression en court circuit.pdf",
    "i.Comp Control (Alarme 2) - Erreur de communication avec le variateur.pdf",
    "i.Comp Control (Alarme 3)  moteur compresseur bloqué.pdf",
    "i.comp Control (alarme  4)défaut court circuit dans l’électronique d’alimentation.pdf",
    "i.Comp Control (Alarme 5)  défaut de masse.pdf",
    "i.Comp Control (Alarme 6)  surtension de l'électronique de puissance.pdf",
    "i.Comp Control (Alarme 7) sous-tension de l'électronique de puissance.pdf",
    "I.Comp Control (Alarme 8) Défaut de phase.pdf",
    "i.Comp Control (alarme 9) défaut de position du rotor.pdf",
    "i.Comp Control (alarme 10) tension alimentation trop faible.pdf"
];
const pistonDefautsSC2List = [
    "Piston 201 Défaut Erreur Modbus du moteur du compresseur.pdf",
    "Piston 202 Défaut du convertisseur de fréquence.pdf",
    "Piston 222  Défaut Moteur du compresseur FC dépassement inférieur nMin.pdf"
];

function showPistonMenu() {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    updateBackButton("showSupportHome()"); 
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color:#001e3e; font-weight:800; font-size: 28px;">Piston</h2>
        </div>
        <div class="choice-row" onclick="showFiles('Notices d’utilisation', pistonNoticesList, 'PISTON')">
            Notices d'utilisation ➜
        </div>
        <div class="choice-row" onclick="showFiles('Schémas électriques', pistonSchemasList, 'PISTON')">
            Schémas électriques ➜
        </div>
        <div class="choice-row" onclick="showFiles('Alarmes compresseurs I.COMP', pistonAlarmesICompList, 'PISTON')">
            Alarmes compresseurs I.COMP ➜
        </div>
        <div class="choice-row" onclick="showFiles('Codes défauts I.COMP SC2', pistonDefautsSC2List, 'PISTON')">
            Codes défauts I.COMP SC2 ➜
        </div>
    `;
}

// --- SOUS-MENU INSTRUMENTS ---
const instrumentsNoticesList = [
    "Capteur_T.ambiante_KM-AA-A_03F.pdf",
    "Débitmètre_KM-FA-T_01F.pdf",
    "Notice_DPS510_9_9313_2_01F.pdf",
    "Surveillance_de la température_KM PAB -20-200°C 10bar G1-2_03F.pdf",
    "Transmetteur PdR_KM PA A -80-20°C 16bar G1-2_03F.pdf",
    "Transmetteur PdR_KM PAA -20-50°C 16bar G1-2_03F.pdf",
    "Notice_DPS500RS-AS.pdf",
    "Débitmètre ultrason_PCE-TDS 200 - FR.pdf",
    "Analyseur Réseau _CA8336 mise en route simplifiée.pdf",
    "I1711_Day1+2_Presentation_en_Vibration measurement.pdf",
    "Valise de diagnostic vibratoire_MA 00-21-02.2_FR.pdf"
];

function showInstrumentsMenu() {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    updateBackButton("showSupportHome()"); 
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color:#001e3e; font-weight:800; font-size: 28px;">Instruments</h2>
        </div>
        <div class="choice-row" onclick="showFiles('Notices d’utilisation', instrumentsNoticesList, 'INSTRUMENTS')">
            Notices d'utilisation ➜
        </div>
    `;
}

// --- SOUS-MENU VARIATEUR ---
const variateurDefautsList = [
    "Sinamics Fault F01600 or F30600 SI P1-P2 - STOP A initiated.pdf",
    "SINAMICS Défaut F30001 L’unité d'alimentation détecte une surintensité de courant .pdf",
    "SINAMICS Défaut F30002 Surtension sur circuit intermédiaire.pdf",
    "SINAMICS défaut F30003_Tension du circuit intermédiaire trop faible.pdf",
    "SINAMICS Erreur F30004.pdf",
    "SINAMICS Erreur F30011.pdf",
    "SINAMICS Défaut F30071 - Absence de réception de nouvelles valeurs actuelles provenant du module de puissance.pdf",
    "SINAMICS Erreur F07801.pdf",
    "SINAMICS Défaut F07802.pdf",
    "SINAMICS Défaut F07901.pdf",
    "SINAMICS défaut F07902.pdf",
    "SINAMICS Défaut 7969.pdf"
];
const variateurInstructionsList = [
    "SINAMICS – Débloquer la protection en écriture des paramètres.pdf",
    "SINAMECS-Brider vitesse machine SFC sur le variateur.pdf",
    "IT Fonction STO.pdf",
    "SINAMICS – Réglage du P210.pdf",
    "13-03_FR Signalisation de défaut en cas de communication USS perturbée.pdf",
    "18-48_FR Defaut Communication USS sinamics - SC 2.pdf",
    "Procédure de chargement via carte SD Siemens (7.7830.00252).pdf",
    "Télécharger Fichier_SINAMICS vers carte SD.pdf",
    "Connexion SINAMICS - CU310-2 avec STATER.pdf",
    "MASTER DRIVE SIMOVERT - Réglage P462-464.pdf"
];

function showVariateurMenu() {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    updateBackButton("showSupportHome()"); 
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color:#001e3e; font-weight:800; font-size: 28px;">Variateur</h2>
        </div>
        <div class="choice-row" onclick="showFiles('Codes défauts', variateurDefautsList, 'VARIATEUR')">
            Codes défauts ➜
        </div>
        <div class="choice-row" onclick="showFiles('Instructions techniques', variateurInstructionsList, 'VARIATEUR')">
            Instructions techniques ➜
        </div>
    `;
}

// --- SOUS-MENU SÉCHEUR FRIGORIFIQUE ---
const secheurFrigNoticesList = [
    "Notice_TA_9_5775_30F.pdf",
    "Notice_TAH_901729_07F.pdf",
    "Notice_TB_9_5776_23F.pdf",
    "Notice_TBH_901738_07F.pdf",
    "Notice_TC_9_5777_24F.pdf",
    "Notice_TCH_901739_08F.pdf",
    "Notice_TD.2_902481_01F.pdf",
    "Notice_TD51-61-76_9_5778_22F.pdf",
    "Notice_TE.2_901772_07F.pdf",
    "Notice_TE91-121-141_9_5779_05F.pdf",
    "Notice_TF_901737_14F.pdf",
    "Notice_TG_901821_07F.pdf"
];
const secheurFrigUpdatesList = [
    "SCS-PCM_V251.zip",
    "SCS-PCM_V270.zip",
    "SCS-PCM_V300.zip",
    "SCS-PCM_V310.zip",
    "SCS-LRD_V120.zip"
];
const secheurFrigProcessMapList = [
    "TD_TE_TF_7_9200_PCM_PA_09E.pdf",
    "TG_7_9200_LRD_PA_01E.pdf"
];
const secheurFrigInfosList = [
    "IT_SIGMA CONTROL SMART DRYER.pdf",
    "Smart Compteur horaire Sécheur.pdf",
    "Vanne_ETM_Sécheur TG.pdf",
    "SIP-30003423_00f_Intervalle de protection pour le ventilateur du sécheur frigorifique.pdf",
    "SI 20-01_FR_Montage le condenseur.pdf",
    "SI 08-22-01_FR_Modification de la sonde Pt100 pour les sécheurs.pdf",
    "IT_17-03_FR_Kit de modification du collecteur de liquide  .pdf",
    "IT_11-03_1_FR_Reprise du châssis ASD lors du remplacement du sécheur.pdf",
    "IT_09-09_Changement sécheur ABT 24-27-32.pdf",
    "Remplace SCS16-09.2_FR.pdf",
    "IT - 17-19_défaut BUS CAN.pdf"
];

function showSecheurFrigMenu() {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    updateBackButton("handleSelect('Traitement d\\'air')"); 
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color:#001e3e; font-weight:800; font-size: 28px;">Sécheur frigorifique</h2>
        </div>
        <div class="choice-row" onclick="showFiles('Notices d’utilisation', secheurFrigNoticesList, 'SECHEUR_FRIG')">
            Notices d'utilisation ➜
        </div>
        <div class="choice-row" onclick="showFiles('Mise à jour', secheurFrigUpdatesList, 'SECHEUR_FRIG')">
            Mise à jour ➜
        </div>
        <div class="choice-row" onclick="showFiles('Process Map', secheurFrigProcessMapList, 'SECHEUR_FRIG')">
            Process Map ➜
        </div>
        <div class="choice-row" onclick="showFiles('Informations techniques', secheurFrigInfosList, 'SECHEUR_FRIG')">
            Informations techniques ➜
        </div>
    `;
}

// --- SOUS-MENU SAM 4.0 ---
const samNoticesList = [
    "7_5250_01880_07F - Module de communication Profibus DP-V0.pdf",
    "7_5250_01920_08F - Module de communication Profinet IO.pdf",
    "7_5250_02090_01F- Module communication Ethernet IP.pdf",
    "7_5250_01900_06F - Module de communication Modbus RTU.pdf",
    "7_5250_01950_08F - Module de communication Modbus TCP.pdf",
    "Notice_SBU_901736_08F.pdf",
    "Notice_SAM4.0_901735_24F.pdf",
    "Notice_Bacnet-7_6014_01950 00 F.pdf",
    "Notice_Modem_LTE_7_7819_00101_22F.pdf"
];
const samUpdatesList = [
    "SAM4.0_1.12.8.swu",
    "SI 09-21-03_FR.pdf",
    "SAM4.0_2.1.3.swu",
    "SAM4.0-2.2.2.swu",
    "SI 09-23-04_FR.pdf",
    "SAM4.0_2.3.1.swu",
    "SI 09-25-02 SAM 4.0 - Software version sam_2.3.1 -ENG.pdf",
    "SAM4.0-2.4-0.swu",
    "SI 09-25-04_FR_SAM 4.0 - Version logicielle sam_2.4.0.pdf"
];
const samProcessMapList = [
    "PROCESS_MAP_7 9696_PA_10E.pdf",
    "PROCESS_MAP_7 9696_PA_20E.pdf"
];
const samProfibusList = [
    "SAM2 Profibus GSD File.zip"
];
const samProfinetList = [
    "SAM 4.0 Profinet GSDML File.zip",
];
const samEthernetList = [
    "SAM 4.0 - EtherNet IP EDS File.zip"
];
const samInfosList = [
    "SAM4.0 + SBU200 avec un nouveau bloc DI_DO_AI.pdf",
    "Communication to External Control Systems via Communication Modules.pdf",
    "Introduction pose des câbles SAM4.0.pdf",
    "1- Présentation groupe Débutant.pdf",
    "Dépannage en cas de dysfonctionnement.pdf"
];

function showSAMMenu() {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    updateBackButton("showSupportHome()"); 
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color:#001e3e; font-weight:800; font-size: 28px;">SAM 4.0</h2>
        </div>
        <div class="choice-row" onclick="showFiles('Notices', samNoticesList, 'SAM')">
            Notices ➜
        </div>
        <div class="choice-row" onclick="showFiles('Mise à jour', samUpdatesList, 'SAM')">
            Mise à jour ➜
        </div>
        
        <div class="choice-row" onclick="toggleAcc('com-menu-sam')">
            Interface COM / Process Map ▼
        </div>
        <div id="com-menu-sam" style="display:none; padding-left:20px; border-left: 2px solid #ffcc00; margin-bottom:10px;">
            <div class="choice-row" onclick="showFiles('Process Map', samProcessMapList, 'SAM')">
                Process Map ➜
            </div>
            <div class="choice-row" onclick="showFiles('Interface COM Profibus', samProfibusList, 'SAM')">
                Interface COM Profibus ➜
            </div>
            <div class="choice-row" onclick="showFiles('Interface COM Profinet', samProfinetList, 'SAM')">
                Interface COM Profinet ➜
            </div>
            <div class="choice-row" onclick="showFiles('Interface COM Ethernet', samEthernetList, 'SAM')">
                Interface COM Ethernet ➜
            </div>
        </div>
        
        <div class="choice-row" onclick="showFiles('Informations techniques', samInfosList, 'SAM')">
            Informations techniques ➜
        </div>
    `;
}

// --- SOUS-MENU VIS SÈCHE ---
const visSecheNoticesList = [
    "CSG150-A-SFC-RD-EMR_9385704_902447-IT_01F.pdf",
    "CSG_1C_11491053_20-000_00F_TIBBLOC_EMR_10298736.pdf",
    "DSG2_3C_EMR_8704914 - 8736343.pdf"
];

const visSecheDefautsList = [
    "DRY 0005 (A) alarme du groupe Diagnostics .pdf",
    "DRY 0006 P4-P5 supérieur 1.0 Bar - Charge .pdf",
    "DRY 0008 (W) p4-p5 inférieur xx.x1p - Charge .pdf",
    "DRY 0011 (A) Surcharge du ventilateur principal - Permanents.pdf",
    "DRY 0015 (A) p4a-p3a sup. %.1d - charge.pdf",
    "DRY 0017 (A) p4 sup. %.1p - marche à vide.pdf",
    "DRY0026 (W) T66 inf %t ¦ Marche.pdf",
    "DRY 0027 A c P3a - 0.20 b Toujours.pdf",
    "DRY 0027 A  P66 sup. 2.0 bar toujours.pdf",
    "DRY 0029 (W) p63 Supérieur xx.x p ¦ Charge.pdf",
    "DRY 0030 (W) p63 inf. x.xx b ¦ Marche.pdf",
    "DRY 0030 (A) p3 _ %.2pxx ¦ Toujours.pdf",
    "DRY 0033 (W) p4 Sup. %.1p - marche à vide .pdf",
    "DRY 0034 (W) p4 infé. %.1p - charge .pdf",
    "DRY 0038 (W) T1 sup. %t - marche .pdf",
    "DRY 0043 (A) p4a-p3a Sup. %.1d - Toujour.pdf",
    "DRY 0043 (W) P100 - PE run.pdf",
    "DRY 0044 (W) P4-P5 sup. x.xx B - Toujours.pdf",
    "DRY 0045 (A) p4-p5 inférieur x.xx B - charge.pdf",
    "DRY 0046 Inférieur 7.7Bar charge.pdf",
    "DRY 0050 W T31 sup. %t - Marche.pdf",
    "DRY 0051 (A) T2 supp. % t¦ Always.pdf",
    "DRY 0051 (W) T31-T1 supp. %a ¦ Ventilateur.pdf",
    "DRY 0054 (W) T4 Sup. %t - toujours .pdf",
    "DRY 0054 et 0056 T4 Sup. %t - toujours.pdf",
    "DRY 0056 et 64 (W) T4T32M supérieur %t ¦ toujours.pdf",
    "DRY 0058 (A) Purgeur de condensat du refroidisseur final.pdf",
    "DRY 0067 A T51-T1 Sup. 20°c Ventilateur.pdf",
    "DRY 0081 (A) p63 inférieur %.1p - marche.pdf",
    "DRY 0105 A Temps de mise à vide sup. 3601s .pdf",
    "DRY 0210 (A) Moteur compresseur FC – Défaut USS % .pdf",
    "DRY 0215 (A) Moteur compresseur FC (STO ne colle pas) .pdf",
    "DRY 0301 (A) sécurité T4 haute.pdf",
    "DRY 0400 (O) c p4a-p3a sup. %.1b - Toujours.pdf",
    "DRY 0401 (W) T100-T31Sup. %a Arrêt.pdf",
    "DRY 0402 DT1...6 Supérieur 25°c Après 10h d’arrêt.pdf",
    "DRY 0403 (O) p4 sup. %.1p - marche à vide.pdf",
    "DRY 0404 p3a 1.10bar stop.pdf",
    "DRY 0407 W P3a # P66a sup. x.xx B - Arrêt.pdf",
    "DRY 0413 (G) T100-T31 Sup. %a Arrêt.pdf",
    "DRY 0413 (O) T100-T31 sup %a .pdf",
    "DRY 0540 (W) Interrupteur de position WS V14.pdf",
    "DRY 0541 (W) WS V14 open run period.pdf",
    "DRY 0542 (W) WS V14 période de fermeture.pdf",
    "DRY 0603 (A) T85 sup. %T - Toujours.pdf",
    "DRY 0801 (d) IOM 2 - type IOM actuel d.pdf",
    "DRY 0804 (D) Type d'IOM nr %d réel 0 ➔ Nominal 3.pdf",
    "DRY 0892 - 894 - 0898 - 0900 - 0904 (d) AIRd - rupture fil.pdf",
    "DRY 0924 (A) AirSys Monit LoadUp.pdf",
    "DRY 1018 IOSlot50 – Défaut Bus .pdf",
    "DRY 1049 All 2.02 – Court-circuit à la masse.pdf"
];

const visSecheInstructionsList = [
    "IT-Soupape d'aspiration CSG-FSG_SIP-30003402_00f.pdf",
    "IT - démontage sécheur RD Contrôle 48 mois.pdf",
    "Guide d'installation rapide pour le manomètre différentiel 501601.0.pdf",
    "IT-11-04- jeu d'outils et changement pignon hp.pdf",
    "MH 02-21-05_Notice de montage _Soupape d'aspiration CSG-FSG.pdf",
    "Manuel du technicien KIT A-B.pdf"
];

const visSecheSchemasList = [
    "Schéma_élect_SCSG.LK-03758.00_0_F_EMR10298736.pdf"
];

function showVisSecheMenu() {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    updateBackButton("showSupportHome()"); 
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color:#001e3e; font-weight:800; font-size: 28px;">Vis sèche</h2>
        </div>
        <div class="choice-row" onclick="showFiles('Notices d’utilisation', visSecheNoticesList, 'VIS_SECHE')">
            Notices d'utilisation ➜
        </div>
        <div class="choice-row" onclick="showFiles('Codes défauts', visSecheDefautsList, 'VIS_SECHE')">
            Codes défauts ➜
        </div>
        <div class="choice-row" onclick="showFiles('Instructions techniques', visSecheInstructionsList, 'VIS_SECHE')">
            Instructions techniques ➜
        </div>
        <div class="choice-row" onclick="showFiles('Schémas électriques', visSecheSchemasList, 'VIS_SECHE')">
            Schémas électriques ➜
        </div>
    `;
}

// --- SOUS-MENU SCM ---
const scmDefautsMoteurList = [
    "SCM 1100 Défaut - pression d_huile moteur (p76) basse.pdf",
    "SCM 1101 Défaut - capteur de pression d_huile.pdf",
    "SCM 1102 Défaut - niveau d_huile du moteur d_entraînement bas.pdf",
    "SCM 1103 Défaut - niveau d_huile du moteur d_entraînement élevé.pdf",
    "SCM 1104 Défaut - température d_huile moteur entrainement élevée...pdf",
    "SCM 1110 Défaut – Température du liquide de refroidissement élevée.pdf",
    "SCM 1111 Défaut – niveau liquide de refroidissement trop bas.pdf",
    "SCM 1112 Défaut – capteur de température liquide de refroidissement.pdf",
    "SCM 1120 Défaut - Erreur de pression d_air turbo.pdf",
    "SCM 1121 défaut température air suralimentation moteur.pdf",
    "SCM 1122 Défaut - capteur de pression d'air turbo .pdf",
    "SCM 1123 Défaut - capteur turbo température de l'air.pdf",
    "SCM 1124 Défaut - Débitmètre d'air en panne moteur.pdf",
    "SCM 1130 Défaut - niveau de carburant trop bas pdf.pdf",
    "SCM 1131 Défaut - température du carburant (T75) élevée.pdf",
    "SCM 1132 Défaut - pression de carburant basse .pdf",
    "SCM 1133 Défaut - capteur de température du carburants.pdf",
    "SCM 1134 Défaut - capteur de pression de carburant",
    "SCM 1135 Défaut - pompe à carburantpdf.pdf",
    "SCM 1136 Défaut - niveau de liquide du bac de plancher.pdf",
    "SCM 1137 Défaut - solénoïde de carburant.pdf",
    "SCM 1140 Défaut -le générateur du moteur ne charge pas.pdf",
    "SCM 1141 Défaut -Défaut d'alimentation du calculateu.pdf",
    "SCM 1150 Défaut -ECU autres défauts.pdf",
    "SCM 1151_1152 Défaut -Communication ECU_SCS.pdf",
    "SCM 1160 Défaut -capteur de pression ferroviaire.pdf",
    "SCM 1161 Défaut -capteur de vitesse.pdf",
    "SCM 1162 Défaut -conduire un régime moteur élevé .pdf",
    "SCM 1163 Défaut -le registre d'arrêt d'air du moteur est fermé.pdf",
    "SCM 1164 Défaut -système de carburant.pdf",
    "SCM 1165 Défaut -régime moteur faible.pdf",
    "SCM 1166 Défaut -surcharge du moteur d'entraînement.pdf",
    "SCM 1167 Défaut -sens de rotation du moteur d'entraînement .pdf",
    "SCM 1168 Défaut -défaut de démarrage du moteur d'entraînement.pdf",
    "SCM 1170 Défaut -défaut du mode de démarrage automatique.pdf",
    "SCM 1180 Défaut -défaut de post-traitement des gaz d'échappement.pdf",
    "SCM 1181 Défaut -Réservoir AdBlue vide.pdf",
    "SCM 1186 Défaut -message post-traitement des gaz d'échappement –__température élevée.pdf",
    "SCM 1187 Défaut -régénération du traitement des gaz d'échappement.pdf",
    "SCM 1189 Défaut -Erreur du système de convertisseur catalytique SCR.pdf",
    "SCM 1191 Défaut -Qualité AdBlue déficiente.pdf",
    "SCM 1192 Défaut -Système FAP.pdf",
    "SCM 1193 Défaut -Surveillance des NOx.pdf",
    "1200 Surchauffe du groupe compresseur.pdf",
    "1233 Défaut - Température T2-T0 élevée.doc.pdf",
    "1234 Défaut - Température T2-T0 basse.doc.pdf",
    "1302 Défaut de communication BUS avec l’écran.pdf",
    "1304 Alimentation électrique.pdf",
    "1306 défauts de communication entre contrôleur et unité commande moteur.doc.pdf",
    "1400 - Arret d'urgence.doc.pdf",
    "1410 Rupture de fil capteur de pression réservoir air.pdf",
    "1412 Circuit ouvert dans le capteur de pression de la vanne d'entrée DMU2.pdf",
    "1416 Sonde de rupture de fil niveau du réservoir.pdf",
    "1420 Circuit ouvert dans la vanne de purge d'air (p-e).pdf",
    "1424 Défaut - circuit ouvert de la vanne de contrôle de la soupape d'admission.doc.pdf",
    "1481 Défaut - capteur B82-T2.doc.pdf"
];
const scmAvertissementsMoteurList = [
    "SCM 3000 Avertissement -aucun avertissement actif.pdf",
    "SCM 3100 Avertissement - pression d'huile du moteur d'entraînement (p76) faible.pdf",
    "SCM 3101 Avertissement - défaut du capteur p76.pdf",
    "SCM 3102 Avertissement - niveau d'huile moteur d'entraînement bas.pdf",
    "SCM 3103 Avertissement - niveau d'huile moteur d'entraînement élevé.pdf",
    "SCM 3104 Avertissement - température de l'huile moteur d'entraînement élevée.pdf",
    "SCM 3105 Avertissement - changement d'huile du moteur d'entraînement.pdf",
    "SCM 3110 Avertissement - température du liquide de refroidissement (T70) élevée.pdf",
    "SCM 3112 Avertissement - capteur de température du liquide de refroidissement (T70) défectueux .pdf",
    "SCM 3113 Avertissement - température du liquide de refroidissement basse.pdf",
    "SCM 3120 Avertissement - défaut de pression d'air turbo.pdf",
    "SCM 3121 Avertissement - température de l'air du turbo (T73) élevée.pdf",
    "SCM 3122 Avertissement - panne du capteur p73 de pression d'air turbo.pdf",
    "SCM 3123 Avertissement -Défaut capteur T73 température air turbo.pdf",
    "SCM 3124 Avertissement -panne du débitmètre d'air.pdf",
    "SCM 3130 Avertissement -niveau de carburant bas.pdf",
    "SCM 3131 Avertissement -fuel température T75 high.pdf",
    "SCM 3132 Avertissement -pression de carburant p75 élevée.pdf",
    "SCM 3133 Avertissement -pression de carburant p75 élevée.pdf",
    "SCM 3134 Avertissement -défaut du capteur de pression de carburant p75.pdf",
    "SCM 3135 Avertissement -pompe à carburant.pdf",
    "SCM 3136 Avertissement -niveau d'eau du filtre à carburant.pdf",
    "SCM 3138 Avertissement -niveau de liquide du bac de plancher.pdf",
    "SCM 3140 Avertissement -le moteur générateur ne charge pas.pdf",
    "SCM 3141 Avertissement -Défaut d'alimentation du calculateur.pdf",
    "SCM 3150 Avertissement -Erreur diverses de l'ECU.pdf",
    "SCM 3154 Avertissement -défaut de capteur moteur_moteur d'entraînement.pdf",
    "SCM 3155 Avertissement -défaut du moteur d'entraînement_de l'actionneur du moteur.pdf",
    "SCM 3161 Avertissement -panne du capteur de vitesse.pdf",
    "SCM 3162 Avertissement -vitesse du moteur élevée.pdf",
    "SCM 3164 Avertissement -panne du système de carburant.pdf",
    "SCM 3165 Avertissement -vitesse du moteur faible.pdf",
    "SCM 3181 Avertissement -Niveau d'AdBlue faible.pdf",
    "SCM 3182 Avertissement -réduction de couple activée.pdf",
    "SCM 3183 Avertissement -réduction du couple au prochain démarrage.pdf",
    "SCM 3184 Avertissement -défaut capteur température ambiante.pdf",
    "SCM 3185 Avertissement -défaut de traitement des émissions.pdf",
    "SCM 3186 Avertissement -traitement des gaz d'échappement - température élevée .pdf",
    "SCM 3187 Avertissement -régénération du traitement des gaz d'échappement.pdf",
    "SCM 3188 Avertissement -traitement des émissions - régénération nécessairepdf.pdf",
    "SCM 3189 Avertissement -Erreur du système de convertisseur catalytique SCR.pdf",
    "SCM 3190 Avertissement -changement filtre à particules diesel.pdf",
    "SCM 3191 Avertissement -Qualité AdBlue déficiente.pdf",
    "3200 Surchauffe du compresseur.pdf",
    "3218 Avertissement - p66 pression élevée.doc.pdf",
    "3232 T2 Température élevée.doc.pdf",
    "3233 Avertissement - Température T2-T0 élevée.doc.pdf",
    "3234 Avertissement -T2-T0 température basse.doc.pdf",
    "3236 T3-T2 Température Haute.doc.pdf",
    "3457 Position du registre d’évacuation d’air indéterminé.doc.pdf",
    "3492 Avertissement - défaut du capteur B95 - T95.doc.pdf"
];
const scmMaintenanceMoteurList = [
    "SCM 2100 Maintenance moteur -moteur d'entraînement - remplacer le filtre à huile.pdf",
    "SCM 2101 Maintenance moteur -moteur d'entraînement - nettoyer_remplacer le filtre à air.pdf",
    "SCM 2102 Maintenance moteur -moteur d'entraînement - changer l'huile.pdf",
    "SCM 2103 Maintenance moteur -lubrification des roulements du moteur d'entraînement.pdf"
];

const scmDefautsCompresseurList = [
    "SCM 1200 Défaut compresseur -TDA élevé.pdf",
    "SCM 1201 Défaut compresseur -Pression OST élevée.pdf",
    "SCM 1202 Défaut compresseur -température du réservoir du séparateur d'huile sortie d'air élevée.pdf",
    "SCM 1205 Défaut compresseur -p3 pression élevée.pdf",
    "SCM 1206 Défaut compresseur -pression p3 basse.pdf",
    "SCM 1207 Défaut compresseur -p3 pression haute RALENTI.pdf",
    "SCM 1208 Défaut compresseur -p3 pression basse CHARGE.pdf",
    "SCM 1209 Défaut compresseur -p3 pression basse ARRÊT.pdf",
    "SCM 1210 Défaut compresseur -p3 pression haute ARRÊT.pdf",
    "SCM 1211 Défaut compresseur -p4 pression haute RALENTI.pdf",
    "SCM 1212 Défaut compresseur -p4 pression basse CHARGE.pdf",
    "SCM 1214 Défaut compresseur -p4 pression élevée.pdf",
    "SCM 1215 Défaut compresseur -p5-p4 pression basse.pdf",
    "SCM 1216 Défaut compresseur -p5-p4 pression haute CHARGE.pdf",
    "SCM 1217 Défaut compresseur -p5 pression élevée.pdf",
    "SCM 1218 Défaut compresseur -p66 pression haute.pdf",
    "SCM 1219 Défaut compresseur -p66 pression basse.pdf",
    "SCM 1220 Défaut compresseur -p63 pression haute -pdf.pdf",
    "SCM 1230 Défaut compresseur -Température T0 basse.pdf",
    "SCM 1231 Défaut compresseur -Température T0 élevée.pdf",
    "SCM 1232 Défaut compresseur -Température T2 élevée .pdf",
    "SCM 1233 Défaut compresseur -Température T2-T0 élevée.pdf",
    "SCM 1234 Défaut compresseur -Température T2-T0 basse.pdf",
    "SCM 1235 Défaut compresseur -Température T3 élevée.pdf",
    "SCM 1237 Défaut compresseur -Température T4 élevée.pdf",
    "SCM 1238 Défaut compresseur -Température M (T3, T4) élevée.pdf",
    "SCM 1239 Défaut compresseur -Température T4-T3 basse.pdf",
    "SCM 1240 Défaut compresseur -T4.1 température élevée.pdf",
    "SCM 1241 Défaut compresseur -Température T66 élevée.pdf",
    "SCM 1243 Défaut compresseur -Température T60 basse.pdf",
    "SCM 1244 Défaut compresseur -T5 température high.pdf"
];
const scmAvertissementsCompresseurList = [
    "SCM 3200 Avertissement compresseur -TDA élevé.pdf",
    "SCM 3201 Avertissement compresseur -pression du réservoir du séparateur d'huile élevée.pdf",
    "SCM 3205 Avertissement compresseur -p3 pression élevée.pdf",
    "SCM 3206 Avertissement compresseur -pression p3 basse.pdf",
    "SCM 3207 Avertissement compresseur -Pression élevée au ralenti.pdf",
    "SCM 3208 Avertissement compresseur -p3 pression basse CHARGE.pdf",
    "SCM 3211 Avertissement compresseur -p4 pression haute RALENTI.pdf",
    "SCM 3212 Avertissement compresseur -p4 pression basse CHARGE.pdf",
    "SCM 3213 Avertissement compresseur - pression p4 élevée avant le démarrage.pdf",
    "SCM 3214 Avertissement compresseur -p4 pression élevée.pdf",
    "SCM 3215 Avertissement compresseur -p5-p4 pression basse.pdf",
    "SCM 3216 Avertissement compresseur -p5-p4 pression haute CHARGE.pdf",
    "SCM 3218 Avertissement compresseur -p66 pression haute.pdf",
    "SCM 3219 Avertissement compresseur -p66 pression basse.pdf",
    "SCM 3220 Avertissement compresseur -p63 pression haute.pdf",
    "SCM 3221 Avertissement compresseur -p63 pression basse.pdf",
    "SCM 3222 Avertissement compresseur -défaut de pression pN .pdf",
    "SCM 3230 Avertissement compresseur -Température T0 basse.pdf",
    "SCM 3231 Avertissement compresseur -Température T0 élevée.pdf",
    "SCM 3232 Avertissement compresseur -Température T2 élevée.pdf",
    "SCM 3233 Avertissement compresseur -Température T2-T0 élevée.pdf",
    "SCM 3234 Avertissement compresseur -Température T2-T0 basse.pdf",
    "SCM 3235 Avertissement compresseur -Température T3 élevée.pdf",
    "SCM 3236 Avertissement compresseur -Température T3-T2 élevée.pdf",
    "SCM 3237 Avertissement compresseur -Température T4 élevée.pdf",
    "SCM 3238 Avertissement compresseur -Température M (T3, T4) élevée..pdf",
    "SCM 3240 Avertissement compresseur -T4.1 température élevée.pdf",
    "SCM 3241 Avertissement compresseur -Température T66 élevée.pdf",
    "SCM 3242 Avertissement compresseur -Température T66 basse.pdf",
    "SCM 3243 Avertissement compresseur -Température T60 basse.pdf"
];
const scmMaintenanceCompresseurList = [
    "SCM 2200 Maintenance compresseur -remplacer le filtre à huile.pdf",
    "SCM 2201 Maintenance compresseur - nettoyer_remplacer le filtre à air.pdf",
    "SCM 2202 Maintenance compresseur - changer l'huile de refroidissement .pdf"
];

const scmDefautsControleurList = [
    "SCM 1300 Défaut contrôleur -Erreur mémoire automate .pdf",
    "SCM 1301 Défaut contrôleur -Communication par modem GSM.pdf",
    "SCM 1302 Défaut contrôleur - PLC _ HMI communication.pdf",
    "SCM 1303 Défaut contrôleur - Température du PLC élevée.pdf",
    "SCM 1304 Défaut contrôleur - Alimentation CPL.pdf",
    "SCM 1305 Défaut contrôleur -Communication automate → module IO.pdf",
    "SCM 1306 Défaut contrôleur -Communication automate_calculateur.pdf",
    "SCM 1307 Défaut contrôleur -Alimentation du module E_S.pdf",
    "SCM 1308 Défaut contrôleur -Température du module E_S .pdf",
    "SCM 1309 Défaut contrôleur -Erreur de surveillance du module IO .pdf",
    "SCM 1310 Défaut contrôleur -Défaut du chien de garde.pdf",
    "SCM 1311 Défaut contrôleur -Erreur du module d'E_S .pdf"
];
const scmAvertissementsControleurList = [
    "SCM 3302 Avertissement contrôleur -Communication Automate - IHM .pdf",
    "SCM 3303 Avertissement contrôleur -Température du PLC élevée .pdf",
    "SCM 3313 Avertissement contrôleur -Température IHM élevée .pdf",
    "SCM 3314 Avertissement contrôleur -Télécommande de communication CAN .pdf",
    "SCM 3315 Avertissement contrôleur -aucun réglage de la luminosité de l'écran possible .pdf"
];

const scmDefautsGeneralesList = [
    "SCM 1400 Défaut générale - ARRÊT D'URGENCE.pdf",
    "SCM 1410 Défaut générale - capteur de pression de rupture de fil de réservoir de séparateur d'huile.pdf",
    "SCM 1411 Défaut générale - capteur de pression de court-circuit du réservoir du séparateur d'huile.pdf",
    "SCM 1412 Défaut générale - Circuit ouvert du transducteur de pression de la soupape d'admission .pdf",
    "SCM 1413 Défaut générale - capteur de pression de court-circuit de la soupape d'admission.pdf",
    "SCM 1414 Défaut générale - Rupture de fil de température de refoulement du bloc d'air du capteur.pdf",
    "SCM 1415 Défaut générale - court-circuit de température de décharge du bloc d'air du capteur.pdf",
    "SCM 1416 Défaut générale - rupture de fil du capteur de niveau de carburant.pdf",
    "SCM 1417 Défaut générale - court-circuit du capteur de niveau de carburant .pdf",
    "SCM 1418 Défaut générale - capteur température de sortie d'air comprimé séparateur d'huile.pdf",
    "SCM 1420 Défaut générale - circuit ouvert de la vanne de ventilation.pdf",
    "SCM 1421 Défaut générale - court-circuit de la vanne de purge.pdf",
    "SCM 1422 Défaut générale - rupture de fil de la vanne de ventilation auxiliaire.pdf",
    "SCM 1423 Défaut générale -court-circuit de la vanne de ventilation auxiliaire.pdf",
    "SCM 1424 Défaut générale -circuit ouvert de la soupape de commande de la soupape d'admission.pdf",
    "SCM 1425 Défaut générale -soupape de commande de court-circuit de soupape d'admission.pdf",
    "SCM 1428 Défaut générale -vanne K2.pdf",
    "SCM 1429 Défaut générale -surcharge du moteur du ventilateur.pdf",
    "SCM 1440 Défaut générale - alimentation .pdf",
    "SCM 1441 Défaut générale -contacteur secteur .pdf",
    "SCM 1450 Défaut générale -Verrouillage du contrôleur de modem GSM .pdf",
    "SCM 1460 Défaut générale -filtre à huile hydraulique bouché .pdf",
    "SCM 1461 Défaut générale -niveau d'huile hydraulique bas.pdf",
    "SCM 1462 Défaut générale -Température T95 basse .pdf",
    "SCM 1463 Défaut générale -Température T98 élevée.pdf",
    "SCM 1470 Défaut générale -capteur B15 _p3.pdf",
    "SCM 1471 Défaut générale -capteur B16 _p4.pdf",
    "SCM 1472 Défaut générale -capteur B1   p5.pdf",
    "SCM 1473 Défaut générale -capteur B17  _p66.pdf",
    "SCM 1474 Défaut générale -capteur B18  _p63 .pdf",
    "SCM 1475 Défaut générale -capteur pression nette B13  _pN.pdf",
    "SCM 1480 Défaut générale -capteur capteur B80  _T0 .pdf",
    "SCM 1481 Défaut générale -capteur B82  _T2 .pdf",
    "SCM 1482 Défaut générale -capteur B83  _T3.pdf",
    "SCM 1483 Défaut générale -capteur B84  _T4 .pdf",
    "SCM 1484 Défaut générale -capteur B85  _T5.pdf",
    "SCM 1485 Défaut générale -capteur B86  _T66 .pdf",
    "SCM 1486 Défaut générale -capteur B87  _T60 .pdf",
    "SCM 1487 Défaut générale -capteur B90  _T4.1 .pdf"
];
const scmAvertissementsGeneralesList = [
    "SCM 3416 Avertissement générale -défaut capteur B37 -.pdf",
    "SCM 3429 Avertissement générale -défaut évacuation des condensats étage 1.pdf",
    "SCM 3430 Avertissement générale -défaut évacuation des condensats étage 2.pdf",
    "SCM 3431 Avertissement générale -rupture de fil vanne K18 (ventilateur 1).pdf",
    "SCM 3432 Avertissement générale -vanne K18 (ventilateur 1) court-circuit.pdf",
    "SCM 3433 Avertissement générale -rupture de fil vanne K19 (ventilateur 2).pdf",
    "SCM 3434 Avertissement générale -court-circuit vanne K19 (ventilateur 2).pdf",
    "SCM 3435 Avertissement générale -défaut de la vanne K1 (vanne d'admission).pdf",
    "SCM 3436 Avertissement générale -défaut vanne K3 (retour huile).pdf",
    "SCM 3451 Avertissement générale -contact externe 1 défaut.pdf",
    "SCM 3452 Avertissement générale -défaut contact externe 2 -.pdf",
    "SCM 3455 Avertissement générale -la butée de la soupape d'échappement _FERMÉE_ n'est pas atteinte .pdf",
    "SCM 3456 Avertissement générale -la butée de la soupape d'échappement _OUVERTE_ n'est pas atteinte.pdf",
    "SCM 3457 Avertissement générale -position de la soupape d'échappement inconnue.pdf",
    "SCM 3461 Avertissement générale - niveau d'huile hydraulique bas .pdf",
    "SCM 3462 Avertissement générale - Température T95 basse.pdf",
    "SCM 3463 Avertissement générale - Température T98 élevée.pdf",
    "SCM 3490 Avertissement générale - défaut capteur B39 _ T98 .pdf",
    "SCM 3491 Avertissement générale - capteur B39 – défaut mesure de niveau.pdf",
    "SCM 3492 Avertissement générale -défaut capteur B95 _ T95.pdf",
    "SCM 3493 Avertissement générale -défaut capteur B38 .pdf"
];
const scmMaintenanceGeneraleList = [
    "SCM 2400 Maintenance générale -Remplacer le contacteur secteur .pdf",
    "SCM 2460 Maintenance générale -changer le filtre à huile hydraulique.pdf",
    "SCM 2461 Maintenance générale -changer l'huile hydraulique.pdf"
];

const scmInfosList = [
    "IT_SIGMA CONTROL SMART TP.pdf",
    "Procédure de mise en route du SIGMA CONTROL MOBIL.PDF",
    "M500-2  - modifier le modem-SIP-30003685_00F.pdf",
    "Réglage de la soupape de pression minimum.pdf",
    "Chapitre 6 Saisir le mot de passe SCM2.pdf",
    "Chapitre 8 Réinitialiser le compteur d'entretien SCM 2.pdf",
    "SCM process réglage pression.pdf",
    "M235 Sigma Control Smart Regulation.pdf"
];
const scmNoticesList = [
    "Sigma Control Mobil M500.pdf",
    "Notice Sigma Control Mobil 2 version 02.pdf",
    "Notice Sigma Control Mobil.pdf",
    "Notice Sigma Control Smart.pdf",
    "Notice SC2 2 version 13.pdf",
    "Sigma Control Mobil 2 sur M500.pdf",
    "Notice_SC2_Mobile_902397_02F.pdf"
];
const scmNoticeMontageList = [
    "Notice_ Montage_ SCM_ en SCM Smart_ SIP-30004107_ 01F.pdf"
];
const scmUpdatesList = [
    "SCM2_fluid_0_3_37_enc.zip",
    "SCM2_fluid_0_9_2_enc.zip",
    "KDT_SCM_dry_V027_enc.zip",
    "KDT_SCMS_V100_enc.zip"
];

function showSCMMenu() {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    updateBackButton("handleSelect('Sigma Control')"); 
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color:#001e3e; font-weight:800; font-size: 28px;">SCM</h2>
        </div>

        <div class="choice-row" onclick="toggleAcc('scm-moteur')">
            ⚙️ Diagnostics MOTEUR ▼
        </div>
        <div id="scm-moteur" style="display:none; padding-left:20px; border-left: 2px solid #ffcc00; margin-bottom:10px;">
            <div class="choice-row" onclick="showFiles('Codes défauts moteur', scmDefautsMoteurList, 'SCM')">Codes défauts moteur ➜</div>
            <div class="choice-row" onclick="showFiles('Codes avertissements moteur', scmAvertissementsMoteurList, 'SCM')">Codes avertissements moteur ➜</div>
            <div class="choice-row" onclick="showFiles('Maintenance moteur', scmMaintenanceMoteurList, 'SCM')">Maintenance moteur ➜</div>
        </div>

        <div class="choice-row" onclick="toggleAcc('scm-compresseur')">
            🔩 Diagnostics COMPRESSEUR ▼
        </div>
        <div id="scm-compresseur" style="display:none; padding-left:20px; border-left: 2px solid #ffcc00; margin-bottom:10px;">
            <div class="choice-row" onclick="showFiles('Défaut compresseur', scmDefautsCompresseurList, 'SCM')">Défaut compresseur ➜</div>
            <div class="choice-row" onclick="showFiles('Avertissement compresseur', scmAvertissementsCompresseurList, 'SCM')">Avertissement compresseur ➜</div>
            <div class="choice-row" onclick="showFiles('Maintenance compresseur', scmMaintenanceCompresseurList, 'SCM')">Maintenance compresseur ➜</div>
        </div>

        <div class="choice-row" onclick="toggleAcc('scm-controleur')">
            💻 Diagnostics CONTRÔLEUR ▼
        </div>
        <div id="scm-controleur" style="display:none; padding-left:20px; border-left: 2px solid #ffcc00; margin-bottom:10px;">
            <div class="choice-row" onclick="showFiles('Défaut contrôleur', scmDefautsControleurList, 'SCM')">Défaut contrôleur ➜</div>
            <div class="choice-row" onclick="showFiles('Avertissement contrôleur', scmAvertissementsControleurList, 'SCM')">Avertissement contrôleur ➜</div>
        </div>

        <div class="choice-row" onclick="toggleAcc('scm-general')">
            🌐 Diagnostics GÉNÉRAUX ▼
        </div>
        <div id="scm-general" style="display:none; padding-left:20px; border-left: 2px solid #ffcc00; margin-bottom:10px;">
            <div class="choice-row" onclick="showFiles('Défauts généraux', scmDefautsGeneralesList, 'SCM')">Défauts généraux ➜</div>
            <div class="choice-row" onclick="showFiles('Avertissements généraux', scmAvertissementsGeneralesList, 'SCM')">Avertissements généraux ➜</div>
            <div class="choice-row" onclick="showFiles('Maintenance générale', scmMaintenanceGeneraleList, 'SCM')">Maintenance générale ➜</div>
        </div>

        <div class="choice-row" onclick="showFiles('Informations techniques', scmInfosList, 'SCM')">
            Informations techniques ➜
        </div>
        <div class="choice-row" onclick="showFiles('Notices d utilisation', scmNoticesList, 'SCM')">
            Notices d'utilisation ➜
        </div>
        <div class="choice-row" onclick="showFiles('Notice montage', scmNoticeMontageList, 'SCM')">
            Notice montage ➜
        </div>
        <div class="choice-row" onclick="showFiles('Mise à jour', scmUpdatesList, 'SCM')">
            Mise à jour ➜
        </div>
    `;
}

// --- SOUS-MENU SÉCHEUR ADSORPTION ---
const secheurAdsoNoticesList = [
    "Notice_DC2.0-11.3_A7611_01F.pdf",
    "Notice_DC12 - DC133_A6261_03F.pdf",
    "Notice_DC12E - DC133E_A6344_01F.pdf",
    "Notice_DC169_A6368_01F.pdf",
    "Notice_I.DC 175-1555_A7707_00F.pdf",
    "Notice_i.DC-R175 275 450 Rental Dryer_A7679_00F.pdf",
    "Notice_i.DC16_140_A7706_00F.pdf",
    "Notice_DTH251-327_901411.0-1001.pdf",
    "Notice_DTI 668 -902_A7801_00F.pdf",
    "Guide monteur sécheur_DC-SIP-30002506_00F.pdf"
];
const secheurAdsoUpdatesList = [
    "6.0-r1.swu",
    "V6.4-r3 i.DC 16-140.swu",
    "i.DC 175-1555.swu",
    "V6.4-r4 16-140.swu",
    "V6.4-r4 175-1555.swu"
];
const secheurAdsoProcessList = [
    "PROCESS_MAP_SPX ECO CONTROL 2.pdf",
    "9E0296_SPXECS_PA_00E_DC2.0 - DC11.3.pdf",
    "PROCESS_MAP_EC3_PA_00E-DC16-1555.pdf"
];
const secheurAdsoInfosList = [
    "Mise en route i.DC.pdf",
    "Commande a distance sécheur adsorp DC2.0-DC11.3.pdf",
    "i.DC ECo Control 3 - avertissement capteur de température.pdf",
    "i.DC Eco Control 3 - les 4 sondes affiches une température négative.pdf"
];

function showSecheurAdsoMenu() {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    updateBackButton("handleSelect('Traitement d\\'air')"); 
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color:#001e3e; font-weight:800; font-size: 28px;">Sécheur Adsorption</h2>
        </div>
        <div class="choice-row" onclick="showFiles('Notices d utilisation', secheurAdsoNoticesList, 'SECHEUR_ADSO')">
            Notices d'utilisation ➜
        </div>
        <div class="choice-row" onclick="showFiles('Mise à jour', secheurAdsoUpdatesList, 'SECHEUR_ADSO')">
            Mise à jour ➜
        </div>
        <div class="choice-row" onclick="showFiles('Process map', secheurAdsoProcessList, 'SECHEUR_ADSO')">
            Process map ➜
        </div>
        <div class="choice-row" onclick="showFiles('Informations techniques', secheurAdsoInfosList, 'SECHEUR_ADSO')">
            Informations techniques ➜
        </div>
        <div class="choice-row" style="background-color: #e3f2fd; border-left: 5px solid #2196f3;" onclick="openVideo('https://players.brightcove.net/6135653785001/C3jg2vn2_default/index.html?playlistId=1674268252307330591')">
            🎬 Vidéo entretien DC2,0 - 11,3 ➔
        </div>
    `;
}

function openVideo(url) {
    document.getElementById('help-btn-section').style.display = 'none';
    updateBackButton("showSecheurAdsoMenu()");
    const mgr = document.getElementById('view-manager');
    mgr.className = ""; 
    mgr.innerHTML = `
        <div style="width:100%; height:calc(100vh - 120px); border-radius:12px; overflow:hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.15);">
            <iframe src="${url}" style="width:100%; height:100%; border:none;" allowfullscreen allow="autoplay; encrypted-media"></iframe>
        </div>
    `;
}

// --- SOUS-MENU PURGEUR ---
const purgeurNoticesList = [
    "ECO-DRAIN31-VARIO_07F.pdf",
    "Fonctionnement Eco-drain version F.pdf"
];

function showPurgeurMenu() {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    updateBackButton("handleSelect('Traitement d\\'air')"); 
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color:#001e3e; font-weight:800; font-size: 28px;">Purgeur</h2>
        </div>
        <div class="choice-row" onclick="showFiles('Notices d utilisation', purgeurNoticesList, 'PURGEUR')">
            Notices d'utilisation ➜
        </div>
    `;
}

// --- SOUS-MENU AQUAMAT ---
const aquamatNoticesList = [
    "AQUAMAT CF3_06F.pdf",
    "AQUAMAT_I.CF10_00F.pdf",
    "AQUAMAT_I.CF15-90_01F.pdf",
    "AQUAMAT CF9-19-38-75_08F.pdf",
    "I.CF_Acivation wifi_lecture message défaut .pdf"
];

const aquamatDefautsList = [
    "I.CF_ SYSTEM LIMP HOME NUMBER 1.pdf",
    "I.CF_ SYSTEM LIMP HOME NUMBER 2.pdf",
    "I.CF_ SYSTEM LIMP HOME NUMBER 3.pdf",
    "I.CF_ SYSTEM LIMP HOME NUMBER 4.pdf",
    "I.CF_ SYSTEM ERROR NUMBER 1.pdf",
    "I.CF_ SYSTEM ERROR NUMBER 2.pdf",
    "I.CF_ SYSTEM ERROR NUMBER 5.pdf",
    "I.CF_ SYSTEM ERROR NUMBER 6.pdf",
    "I.CF_ SYSTEM ERROR NUMBER 7.pdf",
    "I.CF_ SYSTEM ERROR NUMBER 8.pdf",
    "I.CF_ SYSTEM ERROR NUMBER 9.pdf",
    "I.CF_ SYSTEM ERROR NUMBER 10.pdf",
    "I.CF_ SYSTEM ERROR NUMBER 11.pdf",
    "I.CF_ SYSTEM ERROR NUMBER 12.pdf",
    "I.CF_ SYSTEM ERROR NUMBER 13.pdf"
];

function showAquamatMenu() {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    updateBackButton("handleSelect('Traitement d\\'air')"); 
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color:#001e3e; font-weight:800; font-size: 28px;">AQUAMAT</h2>
        </div>
        <div class="choice-row" onclick="showFiles('Notices d utilisation', aquamatNoticesList, 'AQUAMAT')">
            Notices d'utilisation ➜
        </div>
        <div class="choice-row" onclick="showFiles('Codes avertissements et défauts', aquamatDefautsList, 'AQUAMAT')">
            Codes avertissements / défauts ➜
        </div>
    `;
}

// --- SOUS-MENUS COMPRESSEURS À VIS ---
const compVisSC2_SX_List = [];
const compVisSC2_SM_List = [];
const compVisSC2_SK_List = [];
const compVisSC2_ASD_List = [];
const compVisSC2_ASK_List = [];
const compVisSC2_BSD_List = [];
const compVisSC2_CSD_List = [];
const compVisSC2_CSDX_List = [];
const compVisSC2_DSD, compVisSC2_DSDX_List = [];
const compVisSC2_ESD_List = [];
const compVisSC2_FSD_List = [];
const compVisSC2_HSD_List = [];

const compVisSC3_ASK_List = [];
const compVisSC3_CSD_List = [];
const compVisSC3_CSDX_List = [];

const compVisDocTechList = [
    "Protection-section cable compresseurs à vis TOR_à partir 01.02.2021.pdf",
    "Protection-section cable compresseurs à vis SFC_à partir 22.10.2019.pdf"
];

function showCompVisInfosMenu() {
    if(currentUser !== ADMIN_MAIL) document.getElementById('help-btn-section').style.display = 'block'; 
    updateBackButton("handleSelect('Compresseurs à vis')"); 
    const mgr = document.getElementById('view-manager');
    mgr.className = "liste-verticale";
    
    mgr.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2 style="color:#001e3e; font-weight:800; font-size: 28px;">Informations techniques</h2>
        </div>
        <div class="choice-row" onclick="showFiles('Documentation technique', compVisDocTechList, 'COMP_VIS_INFOS')">
            Documentation technique ➔
        </div>
    `;
}