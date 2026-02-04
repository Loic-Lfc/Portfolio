const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mlggedvk';
        const formData = new FormData(contactForm);
        const originalBtnText = submitBtn.innerHTML;

        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Envoi en cours... <i class="fas fa-spinner fa-spin"></i>';
        formStatus.innerText = "";

        try {
            const response = await fetch(FORMSPREE_ENDPOINT, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                formStatus.style.color = 'var(--nintendo-blue)';
                formStatus.innerText = "Message envoyé avec succès !";
                contactForm.reset();
            } else {
                formStatus.style.color = 'red';
                formStatus.innerText = "Oups! Il y a eu un problème lors de l'envoi.";
            }
        } catch (error) {
            formStatus.style.color = 'red';
            formStatus.innerText = "Erreur de connexion.";
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
            setTimeout(() => { formStatus.innerText = ""; }, 5000);
        }
    });
}

const projectsData = [
    {
        title: "Montage Vidéo",
        desc: "Montage dynamique pour YouTube ou formats courts. Rythme, sound design et storytelling.",
        link: "https://www.youtube.com/playlist?list=PLcknJiZyulEx4fLZy3M7K1MY5SASG70F4",
        images: ["assets/Projets/Montage Vidéo/Carrousel/1.jpg", "assets/Projets/Montage Vidéo/Carrousel/2.jpg", "assets/Projets/Montage Vidéo/Carrousel/3.jpg", "assets/Projets/Montage Vidéo/Carrousel/4.jpg", "assets/Projets/Montage Vidéo/Carrousel/5.jpg", "assets/Projets/Montage Vidéo/Carrousel/6.jpg", "assets/Projets/Montage Vidéo/Carrousel/7.jpg"]
    },
    {
        title: "Motion Design",
        desc: "Animation 2D/3D, habillage graphique, logos animés et effets visuels pour sublimer vos vidéos.",
        link: "#",
        images: ["assets/Projets/Motion Design/Carrousel/hellabot.png", "assets/Projets/Motion Design/Carrousel/Perroquet.png", "assets/Projets/Motion Design/Carrousel/MotionDesign.png"]
    },
    {
        title: "Miniatures",
        desc: "Des visuels percutants conçus pour captiver l'audience au premier coup d'œil. Chaque miniature raconte une histoire et maximise votre taux de clic (CTR).",
        link: "#",
        images: ["assets/Projets/Miniatures/Carrousel/100JoursGPT.png", "assets/Projets/Miniatures/Carrousel/BestOf.png", "assets/Projets/Miniatures/Carrousel/Cercle.png", "assets/Projets/Miniatures/Carrousel/Chap3Speedrun.png", "assets/Projets/Miniatures/Carrousel/ChipsQuiPiqueRadial.png", "assets/Projets/Miniatures/Carrousel/CiteDesPixels2.2.png", "assets/Projets/Miniatures/Carrousel/Don'tFall.png", "assets/Projets/Miniatures/Carrousel/DropsAleatoires.png", "assets/Projets/Miniatures/Carrousel/FerCheate.png", "assets/Projets/Miniatures/Carrousel/IcebergRadial2.png", "assets/Projets/Miniatures/Carrousel/ImposteurMinecraft.png", "assets/Projets/Miniatures/Carrousel/Liar's bar.png", "assets/Projets/Miniatures/Carrousel/LuckyBlockInvasion.png", "assets/Projets/Miniatures/Carrousel/Paladium1.png", "assets/Projets/Miniatures/Carrousel/PGW.png", "assets/Projets/Miniatures/Carrousel/Prison2.png", "assets/Projets/Miniatures/Carrousel/Riche4.png", "assets/Projets/Miniatures/Carrousel/Spy.png", "assets/Projets/Miniatures/Carrousel/ThreadHorreurMcV2.png", "assets/Projets/Miniatures/Carrousel/UpdateBuckshot.png"]
    },
    {
        title: "Création de contenu",
        desc: "Retrouvez-moi sur TikTok sous le nom @hellaworld. Je réalise des concepts originaux, du script au montage final, pour engager une communauté grandissante.",
        link: "https://www.tiktok.com/@hellaworld",
        images: ["assets/Projets/Création de contenu/Carrousel/placeholder1.jpg", "assets/Projets/Création de contenu/Carrousel/placeholder2.jpg"]
    }
];

let isMuted = false;
const sounds = {
    hover: new Audio('assets/sounds/hover.mp3'),
    click: new Audio('assets/sounds/click.mp3'),
    back: new Audio('assets/sounds/back.mp3'),
    startup: new Audio('assets/sounds/startup.mp3')
};
sounds.hover.volume = 0.3; sounds.click.volume = 0.15; sounds.back.volume = 0.25; sounds.startup.volume = 0.25;

function playSfx(type) {
    if (isMuted) return;
    const s = sounds[type];
    if (s) { s.currentTime = 0; s.play().catch(() => { }); }
}

function attachSfx() {
    document.querySelectorAll('.sfx-hover').forEach(el => el.addEventListener('mouseenter', () => playSfx('hover')));
    document.querySelectorAll('.sfx-click').forEach(el => el.addEventListener('click', () => playSfx('click')));
    document.querySelectorAll('.sfx-back').forEach(el => el.addEventListener('click', () => playSfx('back')));
}
attachSfx();

function toggleMute() {
    isMuted = !isMuted;
    const muteIcon = document.getElementById('muteIcon');
    muteIcon.classList.toggle('fa-volume-up', !isMuted);
    muteIcon.classList.toggle('fa-volume-mute', isMuted);
    if (!isMuted) playSfx('hover');
}
document.getElementById('muteToggle').addEventListener('click', toggleMute);

function animateStats() {
    document.querySelectorAll('.wiiu-stat-fill').forEach(fill => {
        const width = fill.style.width;
        fill.style.width = '0%';
        void fill.offsetWidth;
        fill.style.width = width;
    });
}

function updateClock() {
    const now = new Date();
    let hours = now.getHours(); const min = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM'; hours = hours % 12 || 12;
    const t = `${hours}:${min} ${ampm}`;
    const clocks = ['clockTime', 'clockTime2', 'clockTime3', 'clockTime4', 'clockTimeVideo', 'clockTimeMotion', 'clockTimeMiniatures'];
    clocks.forEach(id => { if (document.getElementById(id)) document.getElementById(id).innerText = t; });
}
setInterval(updateClock, 1000); updateClock();

function handleScrollFocus(containerId, itemClass, callback) {
    const container = document.getElementById(containerId);
    const cards = container.querySelectorAll('.' + itemClass);
    const onScroll = () => {
        let centerPoint = container.scrollTop + (container.offsetHeight / 2);
        let closest = null; let minDist = Infinity;
        cards.forEach((card) => {
            let cardCenter = card.offsetTop + (card.offsetHeight / 2);
            let dist = Math.abs(centerPoint - cardCenter);
            if (dist < minDist) { minDist = dist; closest = card; }
        });
        cards.forEach(c => c.classList.remove('active'));
        if (closest) { closest.classList.add('active'); if (callback && closest.dataset.index !== undefined) callback(closest.dataset.index); }
    };
    container.addEventListener('scroll', onScroll); setTimeout(onScroll, 100);
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const targetScroll = card.offsetTop - (container.offsetHeight / 2) + (card.offsetHeight / 2);
            container.scrollTo({ top: targetScroll, behavior: 'smooth' });
        });
    });
}

handleScrollFocus('homeScroll', 'section-card');
let currentProj = -1;
handleScrollFocus('projectScroll', 'project-item', (idx) => {
    if (currentProj !== idx) { currentProj = idx; updateProjectUI(projectsData[idx]); }
});

function updateProjectUI(data) {
    const title = document.getElementById('p-title'); const desc = document.getElementById('p-desc'); const link = document.getElementById('p-link');
    title.style.opacity = 0; desc.style.opacity = 0;
    setTimeout(() => {
        title.innerText = data.title; desc.innerText = data.desc; link.href = data.link;
        title.style.opacity = 1; desc.style.opacity = 1;
    }, 200);

    const track = document.getElementById('marqueeTrack');
    track.innerHTML = "";
    track.style.transform = 'translateY(0)';

    if (data.images.length >= 2) {
        const baseTimePerImage = 4;
        track.style.animationDuration = `${data.images.length * baseTimePerImage}s`;
        track.style.animationPlayState = 'running';
        const addImgs = () => {
            data.images.forEach(src => {
                let i = document.createElement('img'); i.src = src; i.className = 'screenshot-img';
                i.onerror = function () { this.style.display = 'none'; }; track.appendChild(i);
            });
        };
        addImgs(); addImgs();
    } else {
        track.style.animationDuration = '0s';
        track.style.animationPlayState = 'paused';
        data.images.forEach(src => {
            let i = document.createElement('img'); i.src = src; i.className = 'screenshot-img';
            track.appendChild(i);
        });
    }
}

const homeView = document.getElementById('home-view');
const projectsView = document.getElementById('projects-view');
const contactView = document.getElementById('contact-view');
const cvView = document.getElementById('cv-view');
const showreelModal = document.getElementById('showreelModal');

function navigate(fromView, toView) {
    fromView.classList.add('hidden');
    setTimeout(() => {
        toView.classList.remove('hidden');
        attachSfx();
        if (toView === cvView) animateStats();
    }, 300);
}

document.getElementById('btn-open-projects').addEventListener('click', function () { if (this.classList.contains('active')) navigate(homeView, projectsView); });
document.getElementById('backToHome').addEventListener('click', () => navigate(projectsView, homeView));
document.getElementById('btn-open-contact').addEventListener('click', function () { if (this.classList.contains('active')) navigate(homeView, contactView); });
document.getElementById('backToHomeFromContact').addEventListener('click', () => navigate(contactView, homeView));
document.getElementById('btn-open-cv').addEventListener('click', function () { if (this.classList.contains('active')) navigate(homeView, cvView); });
document.getElementById('backToHomeFromCV').addEventListener('click', () => navigate(cvView, homeView));

document.getElementById('btn-open-showreel').addEventListener('click', function () {
    if (this.classList.contains('active')) {
        showreelModal.classList.add('show');
    }
});

document.getElementById('closeShowreelBtn').addEventListener('click', () => {
    showreelModal.classList.remove('show');
});

const lightboxModal = document.getElementById('lightboxModal');
const lightboxImg = document.getElementById('lightboxImg');

function openLightbox(src) {
    lightboxImg.src = src;
    lightboxModal.classList.add('show');
}

document.getElementById('lightboxClose').addEventListener('click', () => {
    lightboxModal.classList.remove('show');
});

const videoDetailsView = document.getElementById('video-details-view');
const motionDesignView = document.getElementById('motion-design-view');
const miniaturesView = document.getElementById('miniatures-view');

document.getElementById('p-link').addEventListener('click', (e) => {
    const title = document.getElementById('p-title').innerText;
    if (title === "Montage Vidéo") { e.preventDefault(); navigate(projectsView, videoDetailsView); }
    else if (title === "Motion Design") { e.preventDefault(); navigate(projectsView, motionDesignView); }
    else if (title === "Miniatures") {
        e.preventDefault();
        const grid = document.getElementById('miniaturesGrid');
        if (grid.children.length === 0) {
            projectsData[2].images.forEach(src => {
                const item = document.createElement('div');
                item.className = 'miniature-item sfx-hover';
                item.onclick = () => openLightbox(src);
                const img = document.createElement('img'); img.src = src; img.loading = "lazy";
                item.appendChild(img); grid.appendChild(item);
            });
        }
        navigate(projectsView, miniaturesView);
    }
});

document.getElementById('backToProjectsFromVideo').addEventListener('click', () => navigate(videoDetailsView, projectsView));
document.getElementById('backToProjectsFromMotion').addEventListener('click', () => navigate(motionDesignView, projectsView));
document.getElementById('backToProjectsFromMiniatures').addEventListener('click', () => navigate(miniaturesView, projectsView));

document.getElementById('viewCVBtn').addEventListener('click', (e) => { e.stopPropagation(); document.getElementById('cvViewerModal').classList.add('show'); });
document.getElementById('collabTrigger').addEventListener('click', (e) => { e.stopPropagation(); document.getElementById('collabModal').classList.add('show'); });
document.getElementById('aboutTrigger').addEventListener('click', (e) => { e.stopPropagation(); document.getElementById('aboutModal').classList.add('show'); });
document.querySelectorAll('.modal-close').forEach(btn => btn.addEventListener('click', function () { this.closest('.modal-overlay').classList.remove('show'); }));

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('show');
    }
});

document.addEventListener('click', (e) => {
    const p = document.createElement('div'); p.classList.add('click-pulse');
    p.style.left = e.clientX + 'px'; p.style.top = e.clientY + 'px';
    document.body.appendChild(p); setTimeout(() => p.remove(), 600);
});
