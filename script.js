const params = new URLSearchParams(window.location.search);
        const userName = params.get('nom');
        const app = document.getElementById('app');

        if (userName) {
            showCelebration(userName);
        } else {
            showForm();
        }

        function showForm() {
            app.innerHTML = `
                <div class="form-card">
                    <h1 style="font-size:clamp(1.3rem, 3vw, 1.6rem)">🎉Bonne Année 2026!</h1>
                    <p style="margin-bottom: 20px; color: #666; font-size:clamp(1rem, 2vw, 1rem);">Entrez le nom de la personne à qui vous souhaitez envoyer vos vœux :</p>
                    <input type="text" id="nameInput" placeholder="Nom de la personne" />
                    <button onclick="generateLink()">Générer le lien</button>
                    <div id="linkOutput"></div>
                </div>
            `;
        }

        function generateLink() {
            const name = document.getElementById('nameInput').value.trim();
            if (!name) {
                alert('Veuillez entrer un nom');
                return;
            }

            const url = window.location.origin + window.location.pathname + '?nom=' + encodeURIComponent(name);
            document.getElementById('linkOutput').innerHTML = `
                <div class="link-container">
                    <p style="margin-bottom: 10px; color: #333; font-weight: bold;">Votre lien personnalisé :</p>
                    <p style="color: #667eea; font-size: 0.9em;">${url}</p>
                    <button class="copy-btn" onclick="copyLink('${url}')">📋 Copier le lien</button>
                </div>
            `;
        }

        function copyLink(url) {
            navigator.clipboard.writeText(url).then(() => {
                alert('Lien copié ! Vous pouvez maintenant le partager. 🎉');
            });
        }

        function showCelebration(name) {
            app.innerHTML = `
                <div class="celebration-card">
                    <h1 style="font-size:clamp(1.9rem, 5vw, 5rem)">🎊Bonne Année🎊</h1>
                    <div class="name-display"style="font-size:clamp(1.6rem, 5vw, 5rem)">${name}</div>
                    <div class="year"style="font-size:clamp(1.9rem, 5vw, 5rem)">
                        2026
                    </div>
                </div>
            `;
            createBalloons();
            startFireworks();
        }

        function createBalloons() {
            const colors = ['#ff6b9d', '#ffd700', '#00d4ff', '#ff9500', '#9d00ff', '#00ff88'];
            for (let i = 0; i < 15; i++) {
                const balloon = document.createElement('div');
                balloon.className = 'balloon';
                balloon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                balloon.style.left = Math.random() * 100 + '%';
                balloon.style.bottom = '-100px';
                balloon.style.animationDelay = Math.random() * 2 + 's';
                balloon.style.animationDuration = (4 + Math.random() * 3) + 's';
                document.body.appendChild(balloon);

                setTimeout(() => {
                    balloon.style.transition = 'bottom 8s ease-out';
                    balloon.style.bottom = '120vh';
                }, 100);
            }
        }

        function startFireworks() {
            const canvas = document.getElementById('fireworks');
            const ctx = canvas.getContext('2d');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            const fireworks = [];
            const particles = [];

            class Firework {
                constructor() {
                    this.x = Math.random() * canvas.width;
                    this.y = canvas.height;
                    this.targetY = Math.random() * canvas.height * 0.5;
                    this.speed = 3 + Math.random() * 2;
                    this.color = `hsl(${Math.random() * 360}, 100%, 60%)`;
                }

                update() {
                    this.y -= this.speed;
                    return this.y <= this.targetY;
                }

                draw() {
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
                    ctx.fillStyle = this.color;
                    ctx.fill();
                }
            }

            class Particle {
                constructor(x, y, color) {
                    this.x = x;
                    this.y = y;
                    this.vx = (Math.random() - 0.5) * 8;
                    this.vy = (Math.random() - 0.5) * 8;
                    this.life = 100;
                    this.color = color;
                    this.size = 2 + Math.random() * 2;
                }

                update() {
                    this.x += this.vx;
                    this.y += this.vy;
                    this.vy += 0.1;
                    this.life -= 1;
                }

                draw() {
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fillStyle = this.color;
                    ctx.globalAlpha = this.life / 100;
                    ctx.fill();
                    ctx.globalAlpha = 1;
                }
            }

            function createExplosion(x, y, color) {
                for (let i = 0; i < 50; i++) {
                    particles.push(new Particle(x, y, color));
                }
            }

            function animate() {
                ctx.fillStyle = 'rgba(30, 60, 114, 0.1)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                if (Math.random() < 0.05) {
                    fireworks.push(new Firework());
                }

                for (let i = fireworks.length - 1; i >= 0; i--) {
                    fireworks[i].draw();
                    if (fireworks[i].update()) {
                        createExplosion(fireworks[i].x, fireworks[i].y, fireworks[i].color);
                        fireworks.splice(i, 1);
                    }
                }

                for (let i = particles.length - 1; i >= 0; i--) {
                    particles[i].update();
                    particles[i].draw();
                    if (particles[i].life <= 0) {
                        particles.splice(i, 1);
                    }
                }

                requestAnimationFrame(animate);
            }

            animate();
        }

        window.addEventListener('resize', () => {
            const canvas = document.getElementById('fireworks');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });