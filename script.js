/* =========================================================
   1. SITE CONTENT — Shawoor Saqib S.K Portfolio Data
   ========================================================= */
const SITE = {
    name: "Shawoor Saqib S.K",
    role: "Full-Stack Software Developer",
    location: "Vaniyambadi, India",
    phone: "+91 7904486366",
    availability: "Open to opportunities",
    email: "itsmeshawoor@gmail.com",
    resumeUrl: "#",
    socials: {
        github: "https://github.com/Shawoorsaqib",
        linkedin: "https://linkedin.com/in/s-k-shawoor-saqib-0896282a5",
    },
    heroTitleLines: ["Engineering Generative AI", "products & robust", "<em>full-stack</em> systems"],
    heroSub: "Computer Science undergraduate and full-stack software developer with hands-on experience building Flask web applications and Android apps powered by LLMs, Google Gemini, and ElevenLabs.",
    about: [
        "I'm a <strong>Computer Science undergraduate and full-stack software developer</strong> with hands-on experience building Flask web applications and Android applications powered by large language model (LLM) and generative AI APIs, including Google Gemini and ElevenLabs.",
        "Experienced across the full stack, including Python backends, REST API development, data processing, and responsive front-end interfaces. Author of three public GitHub projects covering PDF automation, AI video generation, and personal finance management."
    ],
    facts: [
        { label: "Location", value: "Vaniyambadi, India" },
        { label: "Education", value: "B.E. CSE (CGPA: 8.45 / 10)" },
        { label: "Core Focus", value: "Full-Stack Python · GenAI · Data Science" },
        { label: "AI & ML", value: "Google Gemini · ElevenLabs · Scikit-learn" },
    ],
    skills: [
        {
            group: "Languages & Frameworks",
            items: [
                { label: "Python", value: 95 },
                { label: "Flask (REST APIs)", value: 92 },
                { label: "JavaScript / HTML5 / CSS3", value: 90 },
                { label: "SQL & Databases", value: 85 },
                { label: "React & Firebase", value: 84 },
                { label: "Android Studio", value: 80 },
            ]
        },
        {
            group: "AI, Libraries & Tools",
            items: [
                { label: "Google Gemini API & LLMs", value: 94 },
                { label: "ElevenLabs API (Voice AI)", value: 88 },
                { label: "PyMuPDF / pypdf / ReportLab", value: 92 },
                { label: "FFmpeg (Media Pipelines)", value: 88 },
                { label: "Pandas, NumPy, Scikit-learn", value: 82 },
                { label: "Git, GitHub & VS Code", value: 92 },
            ]
        },
    ],
    projects: [
        {
            num: "01",
            tag: "Full-Stack · Automation",
            title: "PDFUtens — Full-Suite PDF Toolkit",
            desc: "Built and deployed a modular Flask web application using Blueprint architecture offering 8+ PDF operations (Image-to-PDF, Word-to-PDF, PDF-to-Word, merge, split, rotate with live canvas preview, and compression) with an automated unittest test suite.",
            stack: ["Python", "Flask", "PyMuPDF", "pypdf", "pdf2docx", "ReportLab", "PDF.js"],
            github: "https://github.com/Shawoorsaqib/PDFUtens",
            live: "https://pdfutens.onrender.com",
        },
        {
            num: "02",
            tag: "Generative AI · SaaS",
            title: "VidVoice-AI — AI Narrated Video Generator",
            desc: "An AI SaaS-style web application converting user-supplied images or video and scripts into narrated videos using the ElevenLabs text-to-speech API and FFmpeg media synchronization with background processing pipelines.",
            stack: ["Python", "Flask", "ElevenLabs API", "FFmpeg", "Werkzeug"],
            github: "https://github.com/Shawoorsaqib/VidVoice-AI",
            live: "https://vidvoice-ai.onrender.com",
        },
        {
            num: "03",
            tag: "Full-Stack · FinTech",
            title: "Budgetio — Personal Finance Web Application",
            desc: "A full-stack web application for tracking income, expenses, and monthly budgets, featuring automated expense categorization, Python-driven data visualizations, and real-time Firebase synchronization.",
            stack: ["Python", "JavaScript", "HTML5/CSS3", "Firebase", "Matplotlib"],
            github: "https://github.com/Shawoorsaqib",
            live: "https://github.com/Shawoorsaqib",
        },
    ],
    experience: [
        {
            period: "June 2025 — July 2025",
            role: "Prompt Engineering & Generative AI Intern",
            org: "Hangoutech Private Limited",
            desc: "Engineered and shipped an AI-powered Android application integrating the Google Gemini API for real-time, low-latency responses. Designed advanced prompt templates improving context awareness, and ran iterative testing cycles on mobile GenAI features."
        },
        {
            period: "Sept 2025 — Feb 2026",
            role: "Full-Stack Developer (Budgetio)",
            org: "Personal Finance Web App",
            desc: "Developed a full-stack financial tracking application featuring automated expense categorization, Python-driven visual spending analytics, and secure Firebase synchronization."
        },
        {
            period: "2022 — 2026",
            role: "B.E. Computer Science and Engineering (CGPA: 8.45 / 10)",
            org: "C. Abdul Hakeem College of Engineering and Technology (Ranipet, India)",
            desc: "Undergraduate degree focusing on core Computer Science, full-stack software development, database systems, data structures and algorithms, and generative AI."
        },
    ],
};

/* =========================================================
   2. RENDER CONTENT INTO DOM
   ========================================================= */
function renderContent() {
    document.title = `${SITE.name} — ${SITE.role}`;
    document.querySelectorAll('[data-name]').forEach(el => el.textContent = SITE.name);
    document.querySelectorAll('[data-role]').forEach(el => el.textContent = SITE.role);
    document.querySelectorAll('[data-email]').forEach(el => { el.textContent = SITE.email; el.href = `mailto:${SITE.email}`; });

    const heroTitle = document.getElementById('hero-title');
    if (heroTitle) {
        heroTitle.innerHTML = SITE.heroTitleLines.map(l => `<span class="line"><span>${l}</span></span>`).join('');
    }
    const heroSub = document.getElementById('hero-sub');
    if (heroSub) heroSub.textContent = SITE.heroSub;

    const aboutCopy = document.getElementById('about-copy');
    if (aboutCopy) aboutCopy.innerHTML = SITE.about.map(p => `<p>${p}</p>`).join('');

    const aboutFacts = document.getElementById('about-facts');
    if (aboutFacts) {
        aboutFacts.innerHTML = SITE.facts.map(f =>
            `<div class="about-fact reveal-child"><dt>${f.label}</dt><dd>${f.value}</dd></div>`).join('');
    }

    const readout = document.getElementById('readout');
    if (readout) {
        readout.innerHTML = SITE.skills.map(g => `
        <div class="readout-group">
          <h3>${g.group}</h3>
          ${g.items.map(i => `
            <div class="readout-row">
              <span class="readout-label">${i.label}</span>
              <span class="readout-bar" style="--val:${i.value}%"><span></span></span>
              <span class="readout-val">${String(i.value).padStart(3, '0')}</span>
            </div>`).join('')}
        </div>`).join('');
    }

    const projectsEl = document.getElementById('projects');
    if (projectsEl) {
        projectsEl.innerHTML = SITE.projects.map(p => `
        <div class="project reveal">
          <div class="project-media">
            <div class="project-media-glow"></div>
            <div class="project-media-inner"><span class="project-media-num">${p.num}</span></div>
          </div>
          <div class="project-body">
            <span class="project-tag">${p.tag}</span>
            <h3 class="project-title">${p.title}</h3>
            <p class="project-desc">${p.desc}</p>
            <div class="project-stack">${p.stack.map(s => `<span class="chip">${s}</span>`).join('')}</div>
            <div class="project-links">
              <a href="${p.github}" target="_blank" rel="noopener">Code ↗</a>
              ${p.live !== '#' ? `<a href="${p.live}" target="_blank" rel="noopener">Live ↗</a>` : ''}
            </div>
          </div>
        </div>`).join('');
    }

    const timelineEl = document.getElementById('timeline');
    if (timelineEl) {
        timelineEl.innerHTML = SITE.experience.map(e => `
        <div class="timeline-item reveal">
          <span class="timeline-dot"></span>
          <div class="timeline-period mono">${e.period}</div>
          <h3 class="timeline-role">${e.role} <span>· ${e.org}</span></h3>
          <p class="timeline-desc">${e.desc}</p>
        </div>`).join('');
    }

    document.querySelectorAll('[data-github]').forEach(el => el.href = SITE.socials.github);
    document.querySelectorAll('[data-linkedin]').forEach(el => el.href = SITE.socials.linkedin);
}

/* =========================================================
   3. PRELOADER
   ========================================================= */
function runPreloader() {
    return new Promise(resolve => {
        const bar = document.querySelector('.preloader-bar');
        const count = document.querySelector('.preloader-count');
        const preloader = document.querySelector('.preloader');

        if (!preloader) {
            document.body.classList.add('is-loaded');
            resolve();
            return;
        }

        let isFinished = false;
        const finish = () => {
            if (isFinished) return;
            isFinished = true;
            preloader.classList.add('is-done');
            document.body.classList.add('is-loaded');
            setTimeout(resolve, 400);
        };

        // Safety fallback: guarantee preloader dismisses in max 1.2s
        const safetyTimer = setTimeout(finish, 1200);

        let p = 0;
        const tick = () => {
            if (isFinished) return;
            p += Math.random() * 20 + 8;
            if (p >= 100) p = 100;
            if (bar) bar.style.setProperty('--p', p + '%');
            if (count) count.textContent = String(Math.floor(p)).padStart(3, '0');
            if (p < 100) {
                setTimeout(tick, 35);
            } else {
                clearTimeout(safetyTimer);
                setTimeout(finish, 200);
            }
        };
        tick();
    });
}

/* =========================================================
   4. CUSTOM CURSOR
   ========================================================= */
function initCursor() {
    if (window.matchMedia('(hover:none)').matches) return;
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) return;
    let mx = 0, my = 0, rx = 0, ry = 0;
    window.addEventListener('mousemove', e => {
        mx = e.clientX;
        my = e.clientY;
        dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
    });
    const loop = () => {
        rx += (mx - rx) * 0.16;
        ry += (my - ry) * 0.16;
        ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
        requestAnimationFrame(loop);
    };
    loop();
    document.querySelectorAll('a, button, .project-media').forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('is-hover'));
        el.addEventListener('mouseleave', () => ring.classList.remove('is-hover'));
    });
}

/* =========================================================
   5. NAV
   ========================================================= */
function initNav() {
    const nav = document.querySelector('.nav');
    if (!nav) return;
    window.addEventListener('scroll', () => {
        nav.classList.toggle('is-scrolled', window.scrollY > 40);
    }, { passive: true });

    const links = document.querySelectorAll('.nav-links a');
    const sections = [...links].map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const idx = sections.indexOf(entry.target);
                if (entry.isIntersecting && idx > -1) {
                    links.forEach(l => l.classList.remove('is-active'));
                    links[idx].classList.add('is-active');
                }
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        sections.forEach(s => io.observe(s));
    }
}

/* =========================================================
   6. SCROLL REVEAL
   ========================================================= */
function initReveal() {
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => io.observe(el));
    } else {
        document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => el.classList.add('in-view'));
    }
}

/* =========================================================
   7. MAGNETIC BUTTON
   ========================================================= */
function initMagnetic() {
    document.querySelectorAll('.magnetic-btn').forEach(btn => {
        btn.addEventListener('mousemove', e => {
            const r = btn.getBoundingClientRect();
            const x = e.clientX - r.left - r.width / 2;
            const y = e.clientY - r.top - r.height / 2;
            btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
        });
        btn.addEventListener('mouseleave', () => { btn.style.transform = 'translate(0,0)'; });
    });
}

/* =========================================================
   8. PROJECT CARD TILT
   ========================================================= */
function initTilt() {
    document.querySelectorAll('.project-media').forEach(card => {
        const inner = card.querySelector('.project-media-inner');
        if (!inner) return;
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            inner.style.transform = `rotateY(${px * 14}deg) rotateX(${-py * 14}deg) translateZ(10px)`;
        });
        card.addEventListener('mouseleave', () => { inner.style.transform = 'rotateY(0) rotateX(0)'; });
    });
}

/* =========================================================
   9. MOBILE NAV TOGGLE
   ========================================================= */
function initMobileNav() {
    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');
    toggle?.addEventListener('click', () => {
        const open = links.style.display === 'flex';
        links.style.display = open ? 'none' : 'flex';
        if (!open) {
            links.style.cssText = 'display:flex;flex-direction:column;position:fixed;top:64px;right:24px;background:#0A101D;border:1px solid rgba(56,189,248,.25);padding:24px;border-radius:14px;gap:20px;z-index:400;backdrop-filter:blur(16px);';
        }
    });
}

/* =========================================================
   10. THREE.JS HERO SCENE — signature element
   A wireframe icosahedron "core" with glowing electric cyan nodes,
   ambient rotation + mouse parallax.
   ========================================================= */
function initHeroScene() {
    if (typeof THREE === 'undefined') return;
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    const wrap = canvas.parentElement;
    if (!wrap) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    try {
        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
        camera.position.set(0, 0, 7.2);

        const group = new THREE.Group();
        scene.add(group);

        // Wireframe icosahedron shell (Electric Cyan)
        const geo = new THREE.IcosahedronGeometry(2.1, 1);
        const edges = new THREE.EdgesGeometry(geo);
        const lineMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65 });
        const wireframe = new THREE.LineSegments(edges, lineMat);
        group.add(wireframe);

        // Inner faint solid shell for depth (Deep Obsidian)
        const solidMat = new THREE.MeshBasicMaterial({ color: 0x06080f, transparent: true, opacity: 0.55, side: THREE.BackSide });
        const solid = new THREE.Mesh(geo, solidMat);
        solid.scale.setScalar(0.98);
        group.add(solid);

        // Glowing electric blue nodes at vertices
        const positions = geo.attributes.position;
        const seen = new Set();
        const nodePositions = [];
        for (let i = 0; i < positions.count; i++) {
            const x = positions.getX(i), y = positions.getY(i), z = positions.getZ(i);
            const key = `${x.toFixed(2)}_${y.toFixed(2)}_${z.toFixed(2)}`;
            if (!seen.has(key)) { seen.add(key); nodePositions.push(new THREE.Vector3(x, y, z)); }
        }
        const nodeGeo = new THREE.SphereGeometry(0.045, 12, 12);
        const nodeMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
        const nodesGroup = new THREE.Group();
        nodePositions.forEach(p => {
            const m = new THREE.Mesh(nodeGeo, nodeMat);
            m.position.copy(p);
            nodesGroup.add(m);
        });
        group.add(nodesGroup);

        // Outer orbit ring (Electric Cyan)
        const ringGeo = new THREE.TorusGeometry(3.1, 0.006, 8, 128);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35 });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2.4;
        group.add(ring);

        // Secondary orbit ring (Cobalt Blue)
        const ring2 = ring.clone();
        ring2.rotation.x = Math.PI / 1.6;
        ring2.rotation.y = Math.PI / 3;
        ring2.material = ringMat.clone();
        ring2.material.opacity = 0.22;
        ring2.material.color.set(0x3b82f6);
        group.add(ring2);

        // Ambient points scattered behind (Cool Ice Blue)
        const starGeo = new THREE.BufferGeometry();
        const starCount = 120;
        const starPos = new Float32Array(starCount * 3);
        for (let i = 0; i < starCount; i++) {
            starPos[i * 3] = (Math.random() - 0.5) * 12;
            starPos[i * 3 + 1] = (Math.random() - 0.5) * 12;
            starPos[i * 3 + 2] = (Math.random() - 0.5) * 12 - 4;
        }
        starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
        const starMat = new THREE.PointsMaterial({ color: 0x60a5fa, size: 0.022, transparent: true, opacity: 0.65 });
        const stars = new THREE.Points(starGeo, starMat);
        scene.add(stars);

        let targetRotX = 0, targetRotY = 0;
        window.addEventListener('mousemove', e => {
            targetRotY = (e.clientX / window.innerWidth - 0.5) * 0.6;
            targetRotX = (e.clientY / window.innerHeight - 0.5) * 0.4;
        });

        function resize() {
            const w = wrap.clientWidth || 300, h = wrap.clientHeight || 300;
            renderer.setSize(w, h, false);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
        }
        resize();
        window.addEventListener('resize', resize);

        const clock = new THREE.Clock();
        function animate() {
            requestAnimationFrame(animate);
            const t = clock.getElapsedTime();
            if (!reducedMotion) {
                group.rotation.y += 0.0022;
                group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX * 0.5, 0.04);
                group.rotation.y += (targetRotY * 0.02 - group.rotation.y * 0.0);
                ring.rotation.z = t * 0.08;
                ring2.rotation.z = -t * 0.06;
                nodesGroup.children.forEach((n, i) => {
                    n.scale.setScalar(1 + Math.sin(t * 1.6 + i) * 0.18);
                });
                stars.rotation.y = t * 0.01;
            }
            renderer.render(scene, camera);
        }
        animate();
    } catch (err) {
        console.warn("Could not initialize 3D hero scene:", err);
    }
}

/* =========================================================
   11. INITIALIZATION LIFECYCLE
   ========================================================= */
async function initPortfolio() {
    const preloaderPromise = runPreloader();

    try {
        renderContent();
    } catch (e) {
        console.error("renderContent error:", e);
    }

    try {
        const yearEl = document.getElementById('year');
        if (yearEl) yearEl.textContent = new Date().getFullYear();
    } catch (e) {}

    try {
        initHeroScene();
    } catch (e) {
        console.error("initHeroScene error:", e);
    }

    try {
        initCursor();
        initNav();
        initMobileNav();
        initReveal();
        initMagnetic();
        initTilt();
    } catch (e) {
        console.error("Interaction init error:", e);
    }

    await preloaderPromise;
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPortfolio);
} else {
    initPortfolio();
}