// Global State
let currentPage = 'home';
let selectedCategory = 'all';
let selectedStatus = 'all';
let volunteerFormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  department: '',
  studentId: '',
  interests: [],
  availability: '',
  experience: '',
  motivation: ''
};
let donateFormData = {
  type: 'one-time',
  amount: null,
  customAmount: '',
  project: 'general'
};

// Navigation
function navigate(page, projectId = null) {
  currentPage = page;
  
  // Update active nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.dataset.page === page) {
      link.classList.add('active');
    }
  });
  
  // Close mobile menu
  document.getElementById('mobileNav').classList.remove('active');
  
  // Render page
  const mainContent = document.getElementById('main-content');
  
  switch(page) {
    case 'home':
      mainContent.innerHTML = renderHomePage();
      break;
    case 'projects':
      mainContent.innerHTML = renderProjectsPage();
      break;
    case 'project-detail':
      mainContent.innerHTML = renderProjectDetailPage(projectId);
      break;
    case 'about':
      mainContent.innerHTML = renderAboutPage();
      break;
    case 'volunteer':
      mainContent.innerHTML = renderVolunteerPage();
      attachVolunteerFormHandlers();
      break;
    case 'donate':
      mainContent.innerHTML = renderDonatePage();
      attachDonateFormHandlers();
      break;
  }
  
  // Scroll to top
  window.scrollTo(0, 0);
}

function toggleMenu() {
  document.getElementById('mobileNav').classList.toggle('active');
  const menuBtn = document.querySelector('.menu-btn i');
  if (document.getElementById('mobileNav').classList.contains('active')) {
    menuBtn.classList.remove('fa-bars');
    menuBtn.classList.add('fa-times');
  } else {
    menuBtn.classList.remove('fa-times');
    menuBtn.classList.add('fa-bars');
  }
}

// Render Functions
function renderHomePage() {
  const featuredProjects = projects.slice(0, 3);
  
  return `
    <!-- Hero Section -->
    <section class="hero">
      <img src="https://images.unsplash.com/photo-1675295740364-320b831fd16e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY2FtcHVzJTIwYnVpbGRpbmclMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzcxNzY0NzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080" alt="Campus" class="hero-image">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <h1>Sağlık ve Teknoloji ile Topluma Değer Katıyoruz</h1>
        <p>İstanbul Sağlık ve Teknoloji Üniversitesi Sosyal Sorumluluk Projeleri ile daha iyi bir gelecek inşa ediyoruz</p>
        <div class="btn-group">
          <a href="#" onclick="navigate('projects')" class="btn btn-primary">
            Projeleri Keşfet <i class="fas fa-arrow-right"></i>
          </a>
          <a href="#" onclick="navigate('about')" class="btn btn-secondary">
            Hakkımızda
          </a>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats-section">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon"><i class="fas fa-bullseye"></i></div>
            <div class="stat-number">12+</div>
            <div class="stat-label">Aktif Proje</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon"><i class="fas fa-users"></i></div>
            <div class="stat-number">950+</div>
            <div class="stat-label">Gönüllü Öğrenci</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon"><i class="fas fa-heart"></i></div>
            <div class="stat-number">25K+</div>
            <div class="stat-label">Yardım Edilen Kişi</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon"><i class="fas fa-award"></i></div>
            <div class="stat-number">8</div>
            <div class="stat-label">Ödül</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission Section -->
    <section class="section section-white">
      <div class="container">
        <div class="max-w-3xl text-center">
          <h2 class="section-title">Misyonumuz</h2>
          <p class="text-lg">
            İstanbul Sağlık ve Teknoloji Üniversitesi olarak, sağlık ve teknoloji 
            alanlarındaki bilimsel bilgi ve deneyimimizi toplumun faydasına sunmak, 
            sosyal adalet ve sürdürülebilir kalkınmaya katkıda bulunmak için çeşitli 
            sosyal sorumluluk projeleri yürütüyoruz. Öğrencilerimiz, akademik 
            personelimiz ve toplumumuz ile birlikte daha sağlıklı ve teknolojik bir 
            gelecek inşa ediyoruz.
          </p>
        </div>
      </div>
    </section>

    <!-- Featured Projects -->
    <section class="section section-gray">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Öne Çıkan Projeler</h2>
          <p class="section-subtitle">Topluma değer katan çalışmalarımızdan bazıları</p>
        </div>
        <div class="projects-grid">
          ${featuredProjects.map(project => `
            <a href="#" onclick="navigate('project-detail', '${project.id}')" class="project-card">
              <img src="${project.image}" alt="${project.title}" class="project-image">
              <div class="project-content">
                <span class="project-category">${project.category}</span>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <span class="project-link">Detayları Gör <i class="fas fa-arrow-right"></i></span>
              </div>
            </a>
          `).join('')}
        </div>
        <div class="text-center mt-12">
          <a href="#" onclick="navigate('projects')" class="btn btn-red">
            Tüm Projeleri Gör <i class="fas fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section section-red">
      <div class="container">
        <div class="max-w-3xl text-center">
          <h2 class="section-title">Siz de Katkıda Bulunun</h2>
          <p class="section-subtitle">
            Sosyal sorumluluk projelerimize gönüllü olarak katılabilir veya
            bağışta bulunarak destek olabilirsiniz.
          </p>
          <div class="btn-group mt-8">
            <a href="#" onclick="navigate('volunteer')" class="btn btn-primary">
              Gönüllü Ol
            </a>
            <a href="#" onclick="navigate('donate')" class="btn btn-secondary">
              Bağış Yap
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderProjectsPage() {
  const categories = ['all', ...new Set(projects.map(p => p.category))];
  const filteredProjects = projects.filter(project => {
    const categoryMatch = selectedCategory === 'all' || project.category === selectedCategory;
    const statusMatch = selectedStatus === 'all' || project.status === selectedStatus;
    return categoryMatch && statusMatch;
  });
  
  return `
    <!-- Page Header -->
    <div class="page-header">
      <div class="container">
        <h1>Sosyal Sorumluluk Projelerimiz</h1>
        <p>Topluma değer katan, sürdürülebilir ve etkili projelerimizi keşfedin</p>
      </div>
    </div>

    <!-- Filters -->
    <div class="filters">
      <div class="container">
        <div class="filters-header">
          <i class="fas fa-filter"></i>
          <span><strong>Filtrele:</strong></span>
        </div>
        <div class="filters-grid">
          <div class="filter-group">
            <label>Kategori</label>
            <select onchange="filterProjects('category', this.value)">
              <option value="all">Tüm Kategoriler</option>
              ${categories.filter(c => c !== 'all').map(cat => 
                `<option value="${cat}" ${selectedCategory === cat ? 'selected' : ''}>${cat}</option>`
              ).join('')}
            </select>
          </div>
          <div class="filter-group">
            <label>Durum</label>
            <select onchange="filterProjects('status', this.value)">
              <option value="all" ${selectedStatus === 'all' ? 'selected' : ''}>Tümü</option>
              <option value="ongoing" ${selectedStatus === 'ongoing' ? 'selected' : ''}>Devam Eden</option>
              <option value="completed" ${selectedStatus === 'completed' ? 'selected' : ''}>Tamamlanan</option>
              <option value="upcoming" ${selectedStatus === 'upcoming' ? 'selected' : ''}>Yaklaşan</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <!-- Projects -->
    <section class="section section-gray">
      <div class="container">
        <p class="mb-6"><strong>${filteredProjects.length}</strong> proje bulundu</p>
        <div class="projects-grid">
          ${filteredProjects.map(project => `
            <a href="#" onclick="navigate('project-detail', '${project.id}')" class="project-card">
              <div style="position: relative;">
                <img src="${project.image}" alt="${project.title}" class="project-image">
                <span style="position: absolute; top: 1rem; right: 1rem; padding: 0.25rem 0.75rem; border-radius: 9999px; font-size: 0.75rem; background: ${project.status === 'ongoing' ? '#10b981' : project.status === 'completed' ? '#3b82f6' : '#f97316'}; color: white;">
                  ${project.status === 'ongoing' ? 'Devam Ediyor' : project.status === 'completed' ? 'Tamamlandı' : 'Yakında'}
                </span>
              </div>
              <div class="project-content">
                <span class="project-category">${project.category}</span>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; font-size: 0.875rem; color: #6b7280;">
                  <span><strong style="color: #374151;">${project.participants}</strong> katılımcı</span>
                  <span>${project.date}</span>
                </div>
                <span class="project-link">Detayları Gör <i class="fas fa-arrow-right"></i></span>
              </div>
            </a>
          `).join('')}
        </div>
        ${filteredProjects.length === 0 ? `
          <div class="text-center" style="padding: 4rem 0;">
            <p style="color: #6b7280; font-size: 1.125rem;">Seçilen filtrelere uygun proje bulunamadı.</p>
          </div>
        ` : ''}
      </div>
    </section>
  `;
}

function renderProjectDetailPage(projectId) {
  const project = projects.find(p => p.id === projectId);
  if (!project) {
    navigate('projects');
    return '';
  }
  
  const statusConfig = {
    ongoing: { label: 'Devam Ediyor', color: '#10b981' },
    completed: { label: 'Tamamlandı', color: '#3b82f6' },
    upcoming: { label: 'Yakında', color: '#f97316' }
  };
  
  const relatedProjects = projects.filter(p => p.category === project.category && p.id !== project.id).slice(0, 3);
  
  return `
    <!-- Back Button -->
    <div style="background: white; border-bottom: 1px solid #e5e7eb;">
      <div class="container" style="padding: 1rem 0;">
        <a href="#" onclick="navigate('projects')" style="display: inline-flex; align-items: center; gap: 0.5rem; color: #6b7280; text-decoration: none;">
          <i class="fas fa-arrow-left"></i>
          <span>Projelere Dön</span>
        </a>
      </div>
    </div>

    <!-- Hero Image -->
    <div style="position: relative; height: 400px; overflow: hidden;">
      <img src="${project.image}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover;">
      <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.6), transparent);"></div>
      <div style="position: absolute; bottom: 0; left: 0; right: 0; padding: 2rem;">
        <div class="container">
          <span class="project-category">${project.category}</span>
          <h1 style="font-size: 3rem; color: white; margin: 1rem 0;">${project.title}</h1>
          <span style="display: inline-block; padding: 0.5rem 1rem; background: ${statusConfig[project.status].color}; color: white; border-radius: 9999px; font-size: 0.875rem;">
            ${statusConfig[project.status].label}
          </span>
        </div>
      </div>
    </div>

    <!-- Content -->
    <section class="section section-gray">
      <div class="container">
        <div class="sidebar-layout">
          <div style="display: flex; flex-direction: column; gap: 2rem;">
            <!-- Description -->
            <div class="card">
              <h2 class="card-title">Proje Hakkında</h2>
              <p style="color: #374151; line-height: 1.6;">${project.fullDescription}</p>
            </div>

            <!-- Goals -->
            <div class="card">
              <h2 class="card-title" style="display: flex; align-items: center; gap: 0.5rem;">
                <i class="fas fa-bullseye"></i> Hedefler
              </h2>
              <ul class="info-list">
                ${project.goals.map(goal => `
                  <li>
                    <i class="fas fa-check-circle" style="color: #10b981;"></i>
                    <span>${goal}</span>
                  </li>
                `).join('')}
              </ul>
            </div>

            ${project.outcomes ? `
            <!-- Outcomes -->
            <div class="card">
              <h2 class="card-title" style="display: flex; align-items: center; gap: 0.5rem;">
                <i class="fas fa-chart-line"></i> Kazanımlar
              </h2>
              <ul class="info-list">
                ${project.outcomes.map(outcome => `
                  <li>
                    <i class="fas fa-check-circle" style="color: #3b82f6;"></i>
                    <span>${outcome}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
            ` : ''}
          </div>

          <!-- Sidebar -->
          <div class="sidebar">
            <!-- Project Info -->
            <div class="card">
              <h3 class="card-title">Proje Bilgileri</h3>
              <div style="display: flex; flex-direction: column; gap: 1rem;">
                <div style="display: flex; align-items: flex-start; gap: 0.75rem;">
                  <i class="fas fa-calendar" style="color: #9ca3af; margin-top: 0.25rem;"></i>
                  <div>
                    <div style="font-size: 0.875rem; color: #6b7280; margin-bottom: 0.25rem;">Tarih</div>
                    <div style="color: #111827;">${project.date}</div>
                  </div>
                </div>
                <div style="display: flex; align-items: flex-start; gap: 0.75rem;">
                  <i class="fas fa-users" style="color: #9ca3af; margin-top: 0.25rem;"></i>
                  <div>
                    <div style="font-size: 0.875rem; color: #6b7280; margin-bottom: 0.25rem;">Katılımcı Sayısı</div>
                    <div style="color: #111827;">${project.participants}</div>
                  </div>
                </div>
                <div style="display: flex; align-items: flex-start; gap: 0.75rem;">
                  <i class="fas fa-chart-line" style="color: #9ca3af; margin-top: 0.25rem;"></i>
                  <div>
                    <div style="font-size: 0.875rem; color: #6b7280; margin-bottom: 0.25rem;">Etki</div>
                    <div style="color: #111827;">${project.impact}</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- CTA Card -->
            <div class="card card-red">
              <h3 class="card-title">Projeye Katıl</h3>
              <p style="color: #fecaca; font-size: 0.875rem; margin-bottom: 1rem;">
                Bu projeye gönüllü olarak katılabilir veya destek olabilirsiniz.
              </p>
              <button onclick="navigate('volunteer')" class="btn btn-primary" style="width: 100%;">Gönüllü Ol</button>
            </div>

            <!-- Share Card -->
            <div class="card">
              <h3 class="card-title">Projeyi Paylaş</h3>
              <p style="color: #6b7280; font-size: 0.875rem; margin-bottom: 1rem;">
                Bu projeyi sosyal medyada paylaşarak daha fazla kişiye ulaşmasına yardımcı olun.
              </p>
              <button class="btn" style="width: 100%; border: 2px solid #C41E3A; color: #C41E3A; background: white;">
                Paylaş
              </button>
            </div>
          </div>
        </div>

        ${relatedProjects.length > 0 ? `
        <!-- Related Projects -->
        <div style="margin-top: 4rem;">
          <h2 class="section-title">Benzer Projeler</h2>
          <div class="projects-grid mb-8">
            ${relatedProjects.map(p => `
              <a href="#" onclick="navigate('project-detail', '${p.id}')" class="project-card">
                <img src="${p.image}" alt="${p.title}" class="project-image">
                <div class="project-content">
                  <span class="project-category">${p.category}</span>
                  <h3 class="project-title">${p.title}</h3>
                  <p class="project-description" style="-webkit-line-clamp: 2;">${p.description}</p>
                </div>
              </a>
            `).join('')}
          </div>
        </div>
        ` : ''}
      </div>
    </section>
  `;
}

function renderAboutPage() {
  const values = [
    { icon: 'heart', title: 'Toplumsal Sorumluluk', description: 'Toplumun her kesimine karşı sorumluluğumuzu yerine getiriyor, ihtiyaç sahiplerine ulaşmayı hedefliyoruz.' },
    { icon: 'users', title: 'İşbirliği', description: 'Öğrencilerimiz, akademisyenlerimiz ve toplum ile güçlü işbirlikleri kurarak daha etkili projeler geliştiriyoruz.' },
    { icon: 'bullseye', title: 'Sürdürülebilirlik', description: 'Projelerimizi uzun vadeli etki yaratacak şekilde tasarlıyor, sürdürülebilir çözümler üretiyoruz.' },
    { icon: 'award', title: 'Kalite', description: 'Tüm projelerimizde yüksek kalite standartlarını koruyarak en iyi sonuçları elde etmeyi amaçlıyoruz.' },
    { icon: 'book-open', title: 'Eğitim', description: 'Bilginin paylaşılması ve toplumun eğitim seviyesinin yükseltilmesi temel önceliklerimizdendir.' },
    { icon: 'globe', title: 'Kapsayıcılık', description: 'Her kesimden insana ulaşmayı, kimseyi dışlamadan herkesi kucaklamayı ilke edindik.' }
  ];

  const team = [
    { name: 'Prof. Dr. Mehmet Yılmaz', role: 'Sosyal Sorumluluk Koordinatörü', department: 'Sosyoloji Bölümü' },
    { name: 'Doç. Dr. Ayşe Kaya', role: 'Eğitim Projeleri Sorumlusu', department: 'Eğitim Fakültesi' },
    { name: 'Dr. Öğr. Üyesi Ahmet Demir', role: 'Çevre Projeleri Koordinatörü', department: 'Çevre Mühendisliği' },
    { name: 'Arş. Gör. Zeynep Arslan', role: 'Sağlık Projeleri Sorumlusu', department: 'Tıp Fakültesi' }
  ];

  return `
    <!-- Page Header -->
    <div class="page-header">
      <div class="container">
        <h1>Hakkımızda</h1>
        <p>İstanbul Sağlık ve Teknoloji Üniversitesi Sosyal Sorumluluk Projeleri Ofisi</p>
      </div>
    </div>

    <!-- Mission & Vision -->
    <section class="section section-gray">
      <div class="container">
        <div class="sidebar-layout mb-12">
          <div class="card">
            <h2 class="card-title">Misyonumuz</h2>
            <p style="color: #374151; line-height: 1.6;">
              İstanbul Sağlık ve Teknoloji Üniversitesi olarak, sağlık ve teknoloji 
              alanlarındaki akademik birikimimizi ve kaynaklarımızı toplumun faydasına 
              sunmak, sosyal adaleti desteklemek ve sürdürülebilir kalkınmaya katkıda 
              bulunmak için çeşitli sosyal sorumluluk projeleri yürütüyoruz.
            </p>
          </div>
          <div class="card">
            <h2 class="card-title">Vizyonumuz</h2>
            <p style="color: #374151; line-height: 1.6;">
              Sosyal sorumluluk alanında öncü bir üniversite olarak, toplumsal sorunlara
              bilimsel çözümler üreten, yerel ve küresel düzeyde pozitif etki yaratan
              projelerle tanınan bir kurum olmayı hedefliyoruz.
            </p>
          </div>
        </div>

        <!-- Values -->
        <div class="mb-12">
          <h2 class="section-title text-center">Değerlerimiz</h2>
          <div class="values-grid mb-8">
            ${values.map(value => `
              <div class="value-card">
                <div class="value-icon"><i class="fas fa-${value.icon}"></i></div>
                <h3>${value.title}</h3>
                <p>${value.description}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- History -->
        <div class="card mb-12">
          <h2 class="card-title">Tarihçemiz</h2>
          <div style="display: flex; flex-direction: column; gap: 1rem; color: #374151; line-height: 1.6;">
            <p>
              İstanbul Sağlık ve Teknoloji Üniversitesi Sosyal Sorumluluk Projeleri Ofisi, 
              2020 yılında üniversitemizin topluma hizmet etme misyonunu güçlendirmek 
              amacıyla kurulmuştur.
            </p>
            <p>
              İlk projelerimiz sağlık hizmetlerine erişim ve dijital okuryazarlık alanlarında 
              yoğunlaşmış olsa da, zamanla çevre, eğitim, sosyal refah ve mülteci entegrasyonu 
              gibi farklı alanlara da genişledik.
            </p>
            <p>
              Bugün, 12 aktif proje ve 950'den fazla gönüllü öğrenciyle çalışmalarımızı
              sürdürüyor, sağlık ve teknoloji alanlarında yerel ve ulusal düzeyde tanınan 
              bir sosyal sorumluluk merkezi olarak faaliyetlerimizi yürütüyoruz.
            </p>
          </div>
        </div>

        <!-- Team -->
        <div>
          <h2 class="section-title text-center">Ekibimiz</h2>
          <div class="team-grid mb-8">
            ${team.map(member => {
              const lastName = member.name.split(' ').pop();
              const initial = lastName.charAt(0);
              return `
                <div class="team-card">
                  <div class="team-avatar">${initial}</div>
                  <h3>${member.name}</h3>
                  <div class="team-role">${member.role}</div>
                  <div class="team-dept">${member.department}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Stats -->
        <div class="card card-red" style="text-align: center;">
          <h2 class="card-title">Rakamlarla Biz</h2>
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 2rem; margin-top: 2rem;">
            <div>
              <div style="font-size: 3rem; margin-bottom: 0.5rem;">6</div>
              <div style="color: #fecaca;">Yıl Deneyim</div>
            </div>
            <div>
              <div style="font-size: 3rem; margin-bottom: 0.5rem;">30+</div>
              <div style="color: #fecaca;">Tamamlanan Proje</div>
            </div>
            <div>
              <div style="font-size: 3rem; margin-bottom: 0.5rem;">950+</div>
              <div style="color: #fecaca;">Gönüllü</div>
            </div>
            <div>
              <div style="font-size: 3rem; margin-bottom: 0.5rem;">25K+</div>
              <div style="color: #fecaca;">Faydalanıcı</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderVolunteerPage() {
  const categories = ['Eğitim', 'Sağlık', 'Çevre', 'Sosyal Refah', 'Teknoloji', 'Sosyal Entegrasyon'];
  
  return `
    <!-- Page Header -->
    <div class="page-header">
      <div class="container">
        <h1>Gönüllü Ol</h1>
        <p>Sosyal sorumluluk projelerimize katılarak topluma değer katan çalışmalarda yer alın</p>
      </div>
    </div>

    <section class="section section-gray">
      <div class="container">
        <div class="sidebar-layout reverse">
          <!-- Sidebar -->
          <div class="sidebar">
            <div class="card">
              <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                <div style="width: 48px; height: 48px; background: #fef2f2; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                  <i class="fas fa-heart" style="color: #C41E3A; font-size: 1.5rem;"></i>
                </div>
                <h3 class="card-title" style="margin: 0;">Neden Gönüllü Olmalısınız?</h3>
              </div>
              <ul class="info-list">
                <li><i class="fas fa-check"></i><span>Topluma anlamlı katkıda bulunun</span></li>
                <li><i class="fas fa-check"></i><span>Yeni beceriler kazanın</span></li>
                <li><i class="fas fa-check"></i><span>Farklı insanlarla tanışın</span></li>
                <li><i class="fas fa-check"></i><span>CV'nizi güçlendirin</span></li>
                <li><i class="fas fa-check"></i><span>Sertifika kazanın</span></li>
              </ul>
            </div>

            <div class="card">
              <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                <div style="width: 48px; height: 48px; background: #fef2f2; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                  <i class="fas fa-users" style="color: #C41E3A; font-size: 1.5rem;"></i>
                </div>
                <h3 class="card-title" style="margin: 0;">Gönüllü Şartları</h3>
              </div>
              <ul class="info-list" style="font-size: 0.875rem;">
                <li><i class="fas fa-check"></i><span>İstanbul Sağlık ve Teknoloji Üniversitesi öğrencisi veya mezunu olmak</span></li>
                <li><i class="fas fa-check"></i><span>Haftada en az 4 saat zaman ayırabilmek</span></li>
                <li><i class="fas fa-check"></i><span>En az 3 ay süreyle proje taahhüdünde bulunmak</span></li>
              </ul>
            </div>

            <div class="card card-red">
              <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                <i class="fas fa-book-open" style="font-size: 1.5rem;"></i>
                <h3 class="card-title" style="margin: 0;">İletişim</h3>
              </div>
              <p style="color: #fecaca; font-size: 0.875rem; margin-bottom: 0.5rem;">
                Sorularınız için bizimle iletişime geçin:
              </p>
              <p style="font-size: 0.875rem;">
                gonullu@istun.edu.tr<br>
                +90 212 440 00 00
              </p>
            </div>
          </div>

          <!-- Form -->
          <div class="card">
            <div id="volunteer-form-container">
              <h2 class="card-title">Gönüllü Başvuru Formu</h2>
              <form id="volunteerForm" onsubmit="handleVolunteerSubmit(event)">
                <div class="form-grid form-grid-2 mb-6">
                  <div class="form-group">
                    <label>Ad <span class="form-required">*</span></label>
                    <input type="text" name="firstName" class="form-control" required>
                  </div>
                  <div class="form-group">
                    <label>Soyad <span class="form-required">*</span></label>
                    <input type="text" name="lastName" class="form-control" required>
                  </div>
                </div>

                <div class="form-grid form-grid-2 mb-6">
                  <div class="form-group">
                    <label>E-posta <span class="form-required">*</span></label>
                    <input type="email" name="email" class="form-control" required>
                  </div>
                  <div class="form-group">
                    <label>Telefon <span class="form-required">*</span></label>
                    <input type="tel" name="phone" class="form-control" required>
                  </div>
                </div>

                <div class="form-grid form-grid-2 mb-6">
                  <div class="form-group">
                    <label>Bölüm <span class="form-required">*</span></label>
                    <input type="text" name="department" class="form-control" placeholder="Örn: Tıp Fakültesi" required>
                  </div>
                  <div class="form-group">
                    <label>Öğrenci No <span class="form-required">*</span></label>
                    <input type="text" name="studentId" class="form-control" required>
                  </div>
                </div>

                <div class="form-group mb-6">
                  <label>İlgi Alanlarınız <span class="form-required">*</span></label>
                  <div class="checkbox-grid">
                    ${categories.map(cat => `
                      <label class="checkbox-label">
                        <input type="checkbox" name="interests" value="${cat}">
                        <span class="text-sm">${cat}</span>
                      </label>
                    `).join('')}
                  </div>
                </div>

                <div class="form-group mb-6">
                  <label>Uygunluk <span class="form-required">*</span></label>
                  <select name="availability" class="form-control" required>
                    <option value="">Seçiniz</option>
                    <option value="weekdays">Hafta İçi</option>
                    <option value="weekends">Hafta Sonu</option>
                    <option value="both">Her İkisi</option>
                  </select>
                </div>

                <div class="form-group mb-6">
                  <label>Gönüllülük Deneyimi</label>
                  <textarea name="experience" class="form-control" rows="3" placeholder="Daha önce gönüllü olarak çalıştığınız projeler varsa belirtiniz"></textarea>
                </div>

                <div class="form-group mb-6">
                  <label>Motivasyon <span class="form-required">*</span></label>
                  <textarea name="motivation" class="form-control" rows="4" placeholder="Neden gönüllü olmak istiyorsunuz?" required></textarea>
                </div>

                <button type="submit" class="btn btn-red" style="width: 100%;">Başvuruyu Gönder</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderDonatePage() {
  const projects = [
    { id: 'general', name: 'Genel Bağış - En Çok İhtiyaç Duyulan Alan' },
    { id: 'education', name: 'Eğitim Projeleri' },
    { id: 'health', name: 'Sağlık Projeleri' },
    { id: 'environment', name: 'Çevre Projeleri' },
    { id: 'social', name: 'Sosyal Refah Projeleri' }
  ];
  
  const amounts = [50, 100, 250, 500, 1000, 2500];
  
  return `
    <!-- Page Header -->
    <div class="page-header">
      <div class="container">
        <h1>Bağış Yap</h1>
        <p>Sosyal sorumluluk projelerimize bağış yaparak daha fazla kişiye ulaşmamıza yardımcı olun</p>
      </div>
    </div>

    <section class="section section-gray">
      <div class="container">
        <!-- Impact Stats -->
        <div class="stats-grid mb-12">
          <div class="card text-center">
            <div style="width: 48px; height: 48px; background: #fef2f2; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 0.75rem;">
              <i class="fas fa-users" style="color: #C41E3A; font-size: 1.5rem;"></i>
            </div>
            <div style="font-size: 1.875rem; font-weight: bold; color: #C41E3A; margin-bottom: 0.25rem;">25,000+</div>
            <div style="color: #6b7280;">Kişiye Ulaştık</div>
          </div>
          <div class="card text-center">
            <div style="width: 48px; height: 48px; background: #fef2f2; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 0.75rem;">
              <i class="fas fa-book-open" style="color: #C41E3A; font-size: 1.5rem;"></i>
            </div>
            <div style="font-size: 1.875rem; font-weight: bold; color: #C41E3A; margin-bottom: 0.25rem;">12</div>
            <div style="color: #6b7280;">Aktif Proje</div>
          </div>
          <div class="card text-center">
            <div style="width: 48px; height: 48px; background: #fef2f2; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 0.75rem;">
              <i class="fas fa-chart-line" style="color: #C41E3A; font-size: 1.5rem;"></i>
            </div>
            <div style="font-size: 1.875rem; font-weight: bold; color: #C41E3A; margin-bottom: 0.25rem;">₺1.2M</div>
            <div style="color: #6b7280;">Toplam Bağış</div>
          </div>
        </div>

        <div class="sidebar-layout">
          <!-- Form -->
          <div class="card">
            <h2 class="card-title">Bağış Bilgileri</h2>
            <form id="donateForm" onsubmit="handleDonateSubmit(event)">
              <!-- Donation Type -->
              <div class="form-group mb-6">
                <label class="mb-3">Bağış Türü</label>
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem;">
                  <button type="button" class="amount-btn active" onclick="selectDonationType('one-time')">Tek Seferlik</button>
                  <button type="button" class="amount-btn" onclick="selectDonationType('monthly')">Aylık</button>
                </div>
              </div>

              <!-- Amount -->
              <div class="form-group mb-6">
                <label class="mb-3">Bağış Miktarı (₺)</label>
                <div class="amount-grid">
                  ${amounts.map(amount => `
                    <button type="button" class="amount-btn" onclick="selectAmount(${amount})">₺${amount}</button>
                  `).join('')}
                </div>
                <input type="number" id="customAmount" class="form-control" placeholder="Başka bir miktar girin" min="1" oninput="selectCustomAmount(this.value)">
              </div>

              <!-- Project -->
              <div class="form-group mb-6">
                <label class="mb-3">Bağışınızın Kullanılacağı Alan</label>
                <select name="project" class="form-control">
                  ${projects.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}
                </select>
              </div>

              <!-- Donor Info -->
              <div style="border-top: 1px solid #e5e7eb; padding-top: 1.5rem; margin-bottom: 1.5rem;">
                <h3 style="font-size: 1.125rem; margin-bottom: 1rem; color: #111827;">Bağışçı Bilgileri</h3>
                <div class="form-grid form-grid-2 mb-4">
                  <div class="form-group">
                    <label>Ad Soyad <span class="form-required">*</span></label>
                    <input type="text" name="name" class="form-control" required>
                  </div>
                  <div class="form-group">
                    <label>E-posta <span class="form-required">*</span></label>
                    <input type="email" name="email" class="form-control" required>
                  </div>
                </div>
                <div class="form-grid form-grid-2">
                  <div class="form-group">
                    <label>Telefon</label>
                    <input type="tel" name="phone" class="form-control">
                  </div>
                  <div class="form-group">
                    <label>TC Kimlik No (Bağış belgesi için)</label>
                    <input type="text" name="tcNo" class="form-control">
                  </div>
                </div>
              </div>

              <!-- Anonymous -->
              <div class="form-group mb-6">
                <label class="checkbox-label">
                  <input type="checkbox" name="anonymous">
                  <span class="text-sm">Anonim bağış yapmak istiyorum</span>
                </label>
              </div>

              <button type="submit" id="donateBtn" class="btn btn-red" style="width: 100%;" disabled>
                Lütfen miktar seçin
              </button>
            </form>
          </div>

          <!-- Sidebar -->
          <div class="sidebar">
            <div class="card">
              <h3 class="card-title">Ödeme Yöntemleri</h3>
              <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                <div style="display: flex; align-items: center; gap: 0.75rem; color: #374151;">
                  <i class="fas fa-credit-card" style="color: #9ca3af;"></i>
                  <span class="text-sm">Kredi/Banka Kartı</span>
                </div>
                <div style="display: flex; align-items: center; gap: 0.75rem; color: #374151;">
                  <i class="fas fa-building" style="color: #9ca3af;"></i>
                  <span class="text-sm">Banka Havalesi/EFT</span>
                </div>
              </div>
            </div>

            <div class="card card-red">
              <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                <i class="fas fa-heart" style="font-size: 1.5rem;"></i>
                <h3 class="card-title" style="margin: 0;">Bağışınızın Etkisi</h3>
              </div>
              <div style="display: flex; flex-direction: column; gap: 0.75rem; font-size: 0.875rem; color: #fecaca;">
                <p><strong style="color: white;">₺100</strong> ile bir öğrenciye eğitim materyali sağlanır</p>
                <p><strong style="color: white;">₺500</strong> ile 10 kişiye sağlık taraması yapılır</p>
                <p><strong style="color: white;">₺1000</strong> ile 5 ağaç dikilir ve bakımı sağlanır</p>
              </div>
            </div>

            <div class="card">
              <h3 class="card-title">Vergi İndirimi</h3>
              <p class="text-sm" style="color: #374151; line-height: 1.6;">
                Bağışlarınız vergiden düşülebilir. Her bağış için e-posta adresinize bağış belgesi gönderilecektir.
              </p>
            </div>

            <div class="card">
              <h3 class="card-title">Sorularınız mı var?</h3>
              <p class="text-sm" style="color: #374151; margin-bottom: 0.75rem;">
                Bağış süreciyle ilgili sorularınız için:
              </p>
              <p class="text-sm" style="color: #111827;">
                bagis@istun.edu.tr<br>
                +90 212 440 00 00
              </p>
            </div>
          </div>
        </div>

        <!-- Bank Transfer -->
        <div class="card mt-12">
          <h3 class="card-title">Banka Havalesi ile Bağış</h3>
          <p style="color: #374151; margin-bottom: 1rem;">
            Banka havalesi veya EFT ile bağış yapmak isterseniz aşağıdaki hesap bilgilerini kullanabilirsiniz:
          </p>
          <div class="bank-info-grid">
            <div class="bank-info-item">
              <div class="bank-info-label">Hesap Adı</div>
              <div class="bank-info-value">İstanbul Sağlık ve Teknoloji Üniversitesi</div>
            </div>
            <div class="bank-info-item">
              <div class="bank-info-label">Banka</div>
              <div class="bank-info-value">Ziraat Bankası</div>
            </div>
            <div class="bank-info-item">
              <div class="bank-info-label">IBAN (TL)</div>
              <div class="bank-info-value" style="font-family: monospace; font-size: 0.875rem;">TR00 0000 0000 0000 0000 0000 00</div>
            </div>
            <div class="bank-info-item">
              <div class="bank-info-label">Açıklama</div>
              <div class="bank-info-value">"Sosyal Sorumluluk Bağışı"</div>
            </div>
          </div>
          <p class="text-sm mt-4" style="color: #6b7280;">
            * Havale/EFT yaptıktan sonra lütfen dekontun fotoğrafını bagis@istun.edu.tr adresine gönderin.
          </p>
        </div>
      </div>
    </section>
  `;
}

// Filter Projects
function filterProjects(type, value) {
  if (type === 'category') {
    selectedCategory = value;
  } else if (type === 'status') {
    selectedStatus = value;
  }
  navigate('projects');
}

// Form Handlers
function attachVolunteerFormHandlers() {
  // Already handled in inline event handlers
}

function handleVolunteerSubmit(e) {
  e.preventDefault();
  
  const formData = new FormData(e.target);
  const interests = formData.getAll('interests');
  
  if (interests.length === 0) {
    alert('Lütfen en az bir ilgi alanı seçin');
    return;
  }
  
  // Show success message
  document.getElementById('volunteer-form-container').innerHTML = `
    <div class="success-message">
      <div class="success-icon"><i class="fas fa-check"></i></div>
      <h3>Başvurunuz Alındı!</h3>
      <p>En kısa sürede sizinle iletişime geçeceğiz.</p>
    </div>
  `;
  
  // Reset after 3 seconds
  setTimeout(() => {
    navigate('volunteer');
  }, 3000);
}

function attachDonateFormHandlers() {
  // Already handled in inline event handlers
}

function selectDonationType(type) {
  donateFormData.type = type;
  document.querySelectorAll('#donateForm .amount-btn').forEach((btn, index) => {
    if (index < 2) {
      btn.classList.remove('active');
    }
  });
  event.target.classList.add('active');
}

function selectAmount(amount) {
  donateFormData.amount = amount;
  donateFormData.customAmount = '';
  document.getElementById('customAmount').value = '';
  
  const buttons = document.querySelectorAll('.amount-grid .amount-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  
  updateDonateButton();
}

function selectCustomAmount(value) {
  donateFormData.customAmount = value;
  donateFormData.amount = null;
  
  const buttons = document.querySelectorAll('.amount-grid .amount-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  
  updateDonateButton();
}

function updateDonateButton() {
  const btn = document.getElementById('donateBtn');
  const amount = donateFormData.amount || donateFormData.customAmount;
  
  if (amount) {
    btn.disabled = false;
    btn.textContent = `₺${amount} Bağışla`;
  } else {
    btn.disabled = true;
    btn.textContent = 'Lütfen miktar seçin';
  }
}

function handleDonateSubmit(e) {
  e.preventDefault();
  alert('Bağış işlemi için teşekkür ederiz! Bu demo bir uygulamadır.');
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  navigate('home');
});
