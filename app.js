document.addEventListener('DOMContentLoaded', () => {
    // Çeviri Sözlüğü
    const translations = {
        tr: {
            title: "BIPM KCDB <span>3D CMC Explorer</span>",
            subtitle: "Dünya genelindeki tüm Kalibrasyon ve Ölçüm Yetenekleri (CMC) verilerini gerçekçi, küresel bir harita ile keşfedin.",
            selectCountry: "Küre'den Ülke Seçin",
            selectInstruction: "Dünya haritası üzerinden bir ülkeye tıklayarak tüm detaylı CMC verilerine erişebilirsiniz.",
            nmiTitle: "Bağlı Metroloji Enstitüsü (NMI)",
            totalCmcFound: "Toplam CMC Kaydı Bulundu",
            searchText: "Metin ara (anahtar kelime, miktar vb.)",
            allDomains: "Tüm Alanlar (Metrology Area)",
            allBranches: "Tüm Dallar (Branch)",
            allServices: "Tüm Hizmetler (Service)",
            unitTitle: "Ölçüm Birimleri (Birim Seçin)",
            loading: "Veriler KCDB Veritabanından Çekiliyor...",
            noDataTitle: "Veri Bulunamadı",
            noDataDesc: "Arama kriterlerinize uyan veri bulunamadı.",
            noCountryData: "Bu ülke için kayıtlı CMC (Kalibrasyon ve Ölçüm Yeteneği) verisi sistemde bulunmamaktadır.",
            disabledMap: "(Haritada karartılarak tıklamaya kapandı)",
            noUnitData: "Birim verisi yok",
            rmo: "Bölgesel Organizasyon (RMO):",
            other: "Diğer",
            general: "Genel",
            shown: "Gösterilen",
            yes: "Evet",
            no: "Hayır",
            atMost: "En fazla",
            aboutBtn: "Hakkında",
            aboutTitle: "Uygulama Hakkında",
            aboutP1: "Bu uygulama, dünya çapındaki Ulusal Metroloji Enstitüleri'nin (NMI) sahip olduğu Kalibrasyon ve Ölçüm Yeteneklerini (CMC) 3 boyutlu etkileşimli bir dünya haritası üzerinde görselleştirmek amacıyla geliştirilmiştir.",
            aboutP2: "Sistem, ölçüm laboratuvarlarının ve araştırmacıların, diğer ülkelerdeki kalibrasyon standartlarını, birim aralıklarını ve belirsizlik verilerini tek bir ekrandan akıcı şekilde filtreleyip analiz edebilmesi için bir \"Gösterge Tablosu (Dashboard)\" görevi görür.",
            aboutApiTitle: "Kullanılan Altyapı ve Lisans",
            aboutApiDesc: "Tüm veriler eşzamanlı olarak <strong>BIPM KCDB (Key Comparison Database) API</strong> üzerinden çekilmektedir. Verilerin resmi mülkiyeti ve lisans telifi <i>Bureau International des Poids et Mesures (BIPM)</i> kurumuna aittir. Bu araç sadece açık API verilerini yorumlayan bağımsız bir bilgi teknolojisi istemcisidir.",
            aboutDevTitle: "Geliştirici",
            aboutContactDesc: "Görüş, öneri ve bilgilendirme için:"
        },
        en: {
            title: "BIPM KCDB <span>3D CMC Explorer</span>",
            subtitle: "Discover all Calibration and Measurement Capabilities (CMCs) worldwide with a realistic 3D globe.",
            selectCountry: "Select Country from Globe",
            selectInstruction: "Click on a country on the world map to access detailed CMC data.",
            nmiTitle: "Affiliated Metrology Institute (NMI)",
            totalCmcFound: "Total CMC Records Found",
            searchText: "Free text search (keyword, quantity, etc.)",
            allDomains: "All Areas (Metrology Area)",
            allBranches: "All Branches",
            allServices: "All Services",
            unitTitle: "Units of Measurement (Select Unit)",
            loading: "Fetching details from KCDB Database...",
            noDataTitle: "No Data Found",
            noDataDesc: "No records match your search criteria.",
            noCountryData: "There is no CMC data recorded in the system for this country.",
            disabledMap: "(Darkened on map, clicks disabled)",
            noUnitData: "No unit data",
            rmo: "Regional Metrology Organization (RMO):",
            other: "Other",
            general: "General",
            shown: "Shown",
            yes: "Yes",
            no: "No",
            atMost: "At most",
            aboutBtn: "About",
            aboutTitle: "About the Application",
            aboutP1: "This application was developed to visualize the Calibration and Measurement Capabilities (CMCs) held by National Metrology Institutes (NMIs) worldwide on a 3D interactive map.",
            aboutP2: "The system acts as a \"Dashboard\" for measurement laboratories and researchers to smoothly filter and analyze calibration standards, range units, and uncertainty data from various countries from a single screen.",
            aboutApiTitle: "Infrastructure & License",
            aboutApiDesc: "All data is synchronously fetched via the <strong>BIPM KCDB (Key Comparison Database) API</strong>. The official ownership and copyright of the data belong to the <i>Bureau International des Poids et Mesures (BIPM)</i>. This tool is solely an independent IT client interpreting public API data.",
            aboutDevTitle: "Developer",
            aboutContactDesc: "For feedback, suggestions, and information:"
        },
        fr: {
            title: "BIPM KCDB <span>3D CMC Explorer</span>",
            subtitle: "Découvrez les Capacités d'étalonnage et de mesurage (CMC) du monde entier sur un globe interactif.",
            selectCountry: "Sélectionnez un pays",
            selectInstruction: "Cliquez sur un pays pour accéder aux données CMC détaillées.",
            nmiTitle: "Institut National de Métrologie (NMI)",
            totalCmcFound: "Total des enregistrements CMC",
            searchText: "Recherche (mot-clé, quantité, etc.)",
            allDomains: "Tous les Domaines",
            allBranches: "Toutes les Branches",
            allServices: "Tous les Services",
            unitTitle: "Unités de Mesure",
            loading: "Chargement depuis la base KCDB...",
            noDataTitle: "Aucune donnée",
            noDataDesc: "Aucun enregistrement ne correspond.",
            noCountryData: "Aucune donnée CMC pour ce pays.",
            disabledMap: "(Désactivé sur la carte)",
            noUnitData: "Aucune unité",
            rmo: "Organisation Régionale (RMO):",
            other: "Autre",
            general: "Général",
            shown: "Affiché",
            yes: "Oui",
            no: "Non",
            atMost: "Au plus"
        },
        ar: {
            title: "BIPM KCDB <span>المستكشف ثلاثي الأبعاد</span>",
            subtitle: "اكتشف جميع قدرات المعايرة والقياس (CMC) في جميع أنحاء العالم.",
            selectCountry: "اختر دولة من الكرة الأرضية",
            selectInstruction: "انقر فوق بلد على الخريطة للوصول إلى بيانات CMC.",
            nmiTitle: "المعهد الوطني للمترولوجيا (NMI)",
            totalCmcFound: "إجمالي سجلات CMC",
            searchText: "بحث (كلمة رئيسية، كمية، إلخ)",
            allDomains: "جميع المجالات",
            allBranches: "جميع الفروع",
            allServices: "جميع الخدمات",
            unitTitle: "وحدات القياس",
            loading: "جاري الجلب من قاعدة بيانات KCDB...",
            noDataTitle: "لا توجد بيانات",
            noDataDesc: "لا يوجد سجل يطابق بحثك.",
            noCountryData: "لا توجد بيانات CMC مسجلة لهذا البلد.",
            disabledMap: "(معطل على الخريطة)",
            noUnitData: "لا توجد بيانات للوحدة",
            rmo: "المنظمة الإقليمية (RMO):",
            other: "أخرى",
            general: "عام",
            shown: "معروض",
            yes: "نعم",
            no: "لا",
            atMost: "على الأكثر"
        },
        ru: {
            title: "BIPM KCDB <span>3D CMC Explorer</span>",
            subtitle: "Изучите все калибровочные и измерительные возможности (CMC) по всему миру.",
            selectCountry: "Выберите страну",
            selectInstruction: "Нажмите на страну, чтобы получить данные.",
            nmiTitle: "Метрологический институт (NMI)",
            totalCmcFound: "Всего записей",
            searchText: "Поиск (ключ, количество и т.д.)",
            allDomains: "Все области",
            allBranches: "Все отрасли",
            allServices: "Все услуги",
            unitTitle: "Единицы измерения",
            loading: "Загрузка из базы...",
            noDataTitle: "Нет данных",
            noDataDesc: "Записи не найдены.",
            noCountryData: "Для этой страны нет данных CMC.",
            disabledMap: "(Отключено на карте)",
            noUnitData: "Нет единиц",
            rmo: "Региональная организация:",
            other: "Другое",
            general: "Общее",
            shown: "Показано",
            yes: "Да",
            no: "Нет",
            atMost: "Максимум"
        },
        pt: {
            title: "BIPM KCDB <span>Explorador 3D</span>",
            subtitle: "Descubra todas as Capacidades de Calibração e Medição do mundo.",
            selectCountry: "Selecione um país no globo",
            selectInstruction: "Clique em um país para acessar os dados detalhados.",
            nmiTitle: "Instituto Nacional de Metrologia",
            totalCmcFound: "Total de registros",
            searchText: "Busca livre (palavra-chave, quantidade)",
            allDomains: "Todas as Áreas",
            allBranches: "Todos os Ramos",
            allServices: "Todos os Serviços",
            unitTitle: "Unidades de Medida",
            loading: "Obtendo dados...",
            noDataTitle: "Nenhum Dado",
            noDataDesc: "Nenhum registro corresponde aos seus critérios.",
            noCountryData: "Não há dados CMC registrados para este país.",
            disabledMap: "(Desativado no mapa)",
            noUnitData: "Sem unidade",
            rmo: "Organização Regional:",
            other: "Outro",
            general: "Geral",
            shown: "Mostrado",
            yes: "Sim",
            no: "Não",
            atMost: "No máximo"
        },
        zh: {
            title: "BIPM KCDB <span>3D 探索器</span>",
            subtitle: "使用逼真的 3D 地球仪探索全球所有校准和测量能力。",
            selectCountry: "选择国家",
            selectInstruction: "点击地图上的国家获取详细数据。",
            nmiTitle: "国家计量机构 (NMI)",
            totalCmcFound: "找到的记录总数",
            searchText: "搜索（关键词，数量等）",
            allDomains: "所有领域",
            allBranches: "所有分支",
            allServices: "所有服务",
            unitTitle: "测量单位",
            loading: "正在获取...",
            noDataTitle: "未找到数据",
            noDataDesc: "没有符合您搜索条件的数据。",
            noCountryData: "系统中没有该国的数据。",
            disabledMap: "（在地图上禁用）",
            noUnitData: "无单位数据",
            rmo: "区域组织:",
            other: "其他",
            general: "通用",
            shown: "显示",
            yes: "是",
            no: "否",
            atMost: "最多"
        },
        ko: {
            title: "BIPM KCDB <span>3D CMC 탐색기</span>",
            subtitle: "사실적인 3D 지구본으로 전 세계 교정 및 측정 능력(CMC)을 확인하세요.",
            selectCountry: "국가 선택",
            selectInstruction: "지도에서 국가를 클릭하여 데이터를 확인하십시오.",
            nmiTitle: "국가 측정 표준 기관",
            totalCmcFound: "총 기록 수",
            searchText: "검색 (키워드, 수량 등)",
            allDomains: "모든 분야",
            allBranches: "모든 지점",
            allServices: "모든 서비스",
            unitTitle: "측정 단위",
            loading: "불러오는 중...",
            noDataTitle: "데이터 없음",
            noDataDesc: "일치하는 데이터가 없습니다.",
            noCountryData: "이 국가에 대해 등록된 CMC 데이터가 없습니다.",
            disabledMap: "(지도에서 비활성화됨)",
            noUnitData: "단위 데이터 없음",
            rmo: "지역 기구:",
            other: "기타",
            general: "일반",
            shown: "표시됨",
            yes: "예",
            no: "아니요",
            atMost: "최대"
        },
        ja: {
            title: "BIPM KCDB <span>3D エクスプローラー</span>",
            subtitle: "リアルな 3D 地球儀で世界中の校正・測定能力を発見してください。",
            selectCountry: "国を選択",
            selectInstruction: "地図上の国をクリックして、詳細データにアクセスします。",
            nmiTitle: "国家計量標準機関 (NMI)",
            totalCmcFound: "総レコード数",
            searchText: "検索（キーワード、数量など）",
            allDomains: "すべての分野",
            allBranches: "すべてのブランチ",
            allServices: "すべてのサービス",
            unitTitle: "測定単位",
            loading: "取得中...",
            noDataTitle: "データなし",
            noDataDesc: "一致するデータはありません。",
            noCountryData: "この国に登録されたデータはありません。",
            disabledMap: "（マップ上で無効化）",
            noUnitData: "単位データなし",
            rmo: "地域機関:",
            other: "その他",
            general: "一般",
            shown: "表示",
            yes: "はい",
            no: "いいえ",
            atMost: "最大"
        }
    };
    
    let currentLang = 'tr';
    
    // UI Elementleri
    const selectedCountryEl = document.getElementById('selected-country');
    const instructionEl = document.querySelector('.instruction');
    const cmcStatsEl = document.getElementById('cmc-stats');
    const cmcCountEl = document.getElementById('cmc-count');
    const resultsContainer = document.getElementById('cmc-results');
    const mapOverlay = document.getElementById('map-overlay');
    const filterSection = document.getElementById('filter-section');
    const textFilter = document.getElementById('text-filter');
    const domainFilter = document.getElementById('domain-filter');
    const branchFilter = document.getElementById('branch-filter');
    const serviceFilter = document.getElementById('service-filter');
    const unitCheckboxesEl = document.getElementById('unit-checkboxes');
    const nmiInfoEl = document.getElementById('nmi-info');
    const nmiContentEl = document.getElementById('nmi-content');
    
    // Modal (Hakkında) Dinleyicileri
    const aboutBtn = document.getElementById('about-btn');
    const aboutModal = document.getElementById('about-modal');
    const closeModal = document.getElementById('close-modal');

    aboutBtn.addEventListener('click', () => {
        aboutModal.classList.remove('hidden');
    });

    closeModal.addEventListener('click', () => {
        aboutModal.classList.add('hidden');
    });

    aboutModal.addEventListener('click', (e) => {
        if (e.target === aboutModal) aboutModal.classList.add('hidden');
    });
    
    // Dil Seçimi Dinleyicileri
    function updateUITranslations() {
        const trs = translations[currentLang];
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (trs[key]) el.innerHTML = trs[key];
        });
        document.querySelectorAll('[data-i18n-ph]').forEach(el => {
            const key = el.getAttribute('data-i18n-ph');
            if (trs[key]) el.placeholder = trs[key];
        });
    }

    document.querySelectorAll('.lang-flag').forEach(flag => {
        flag.addEventListener('click', (e) => {
            document.querySelectorAll('.lang-flag').forEach(f => f.classList.remove('active'));
            const target = e.currentTarget;
            target.classList.add('active');
            
            const lang = target.getAttribute('data-lang');
            if(translations[lang]) {
                currentLang = lang;
                updateUITranslations();
                if (currentCmcData.length > 0) {
                    rebuildFilterOptions();
                    applyFiltersAndDisplay();
                } else if (emptyCountries.has(currentCountry)) {
                    showEmptyState(currentCountry);
                }
            }
        });
    });

    let currentCmcData = [];
    let currentTotalElements = 0;
    let currentCountry = "";
    
    // Geçici Tarayıcı Önbelleği (Aynı ülkeye tekrar tıklandığında anında açılması için)
    const dataCache = {};

    // Ön belleğe alınan boş ülkeler listesi
    const emptyCountries = new Set();
    let hoverD = null;

    // Globe Init
    const globeContainer = document.getElementById('globe-container');
    const world = Globe()(globeContainer)
        .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg')
        .bumpImageUrl('https://unpkg.com/three-globe/example/img/earth-topology.png')
        .backgroundImageUrl('https://unpkg.com/three-globe/example/img/night-sky.png')
        .showAtmosphere(true)
        .atmosphereColor('#0ea5e9')
        .atmosphereAltitude(0.15)
        .polygonAltitude(0.015)
        .polygonCapColor(d => {
            if (emptyCountries.has(d.name)) return 'rgba(20, 20, 20, 0.8)'; // Boş ülkeleri karart
            if (d === hoverD) return 'rgba(14, 165, 233, 0.8)'; 
            return 'rgba(255, 255, 255, 0.15)';
        })
        .polygonSideColor(() => 'rgba(0, 50, 150, 0.2)')
        .polygonStrokeColor(() => '#020617')
        .polygonLabel(({ properties: d }) => `
            <div style="background: rgba(15, 23, 42, 0.9); border: 1px solid #0ea5e9; color: white; padding: 6px 12px; border-radius: 8px; font-family: Outfit, sans-serif; box-shadow: 0 4px 15px rgba(0,0,0,0.5);">
                <b>${d.name}</b> ${emptyCountries.has(d.name) ? '<span style="color:#ef4444; font-size:0.8rem;">(Veri Yok)</span>' : ''}
            </div>
        `)
        .onPolygonHover(d => {
            hoverD = d;
            world.polygonCapColor(world.polygonCapColor()); // Rengi tetikle
        })
        .onPolygonClick(({ properties: d }) => {
            if (emptyCountries.has(d.name)) {
                showEmptyState(d.name);
                return; // Eğer boşsa tıklanmasına izin verme, sadece bildirimi göster
            }
            selectCountry(d.name);
        });

    // Ekstra görünüm hilesi: Kamerayı hafifçe uzaklaştır (zoom)
    world.controls().autoRotate = true;
    world.controls().autoRotateSpeed = 0.5;

    // GeoJSON verisini yükle
    fetch('https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json')
        .then(response => response.json())
        .then(data => {
            world.polygonsData(data.features);
        })
        .catch(err => console.error("GeoJSON yüklenirken hata oluştu:", err));

    // Pencere boyutu değiştiğinde renderi güncelle
    window.addEventListener('resize', () => {
        world.width(globeContainer.clientWidth);
        world.height(globeContainer.clientHeight);
    });

    const countryNameMapping = {
        "Turkey": "Türkiye",
        "United States of America": "United States",
        "Russia": "Russian Federation",
        "South Korea": "Korea, Republic of",
        "Iran": "Iran, Islamic Republic of",
        "Taiwan": "Chinese Taipei",
        "South Africa": "South Africa",
        "United Kingdom": "United Kingdom",
        "Czech Republic": "Czechia",
        "Vietnam": "Viet Nam",
        "Syria": "Syrian Arab Republic"
    };

    async function selectCountry(countryName) {
        // Otomatik dönmeyi durdur
        world.controls().autoRotate = false;
        
        selectedCountryEl.textContent = countryName;
        instructionEl.classList.add('hidden');
        
        const apiQueryName = countryNameMapping[countryName] || countryName;
        await fetchCmcData(apiQueryName, countryName);
    }

    // KCDB API'den veri çekme
    async function fetchCmcData(apiQueryName, originalCountryName) {
        mapOverlay.classList.remove('hidden');
        resultsContainer.innerHTML = '';
        cmcStatsEl.classList.add('hidden');
        resultsContainer.classList.add('hidden');

        // Önbellek (Cache) kontrolü
        if (dataCache[apiQueryName]) {
            currentCmcData = dataCache[apiQueryName].data;
            currentTotalElements = dataCache[apiQueryName].total;
            currentCountry = originalCountryName;
            
            setupFilters(currentCmcData);
            applyFiltersAndDisplay();
            return;
        }

        try {
            // İlk sayfa isteği (Sayfa boyutunu 3000 olarak başlat)
            const basePayload = {
                pageSize: 3000,
                keywords: apiQueryName,
                status: "Published"
            };

            const response = await fetch('https://www.bipm.org/api/kcdb/cmc/searchData/quickSearch', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify({ ...basePayload, page: 0 })
            });

            if (!response.ok) throw new Error(`API yanıt vermedi (Kod: ${response.status})`);

            let apiData = await response.json();
            let allData = apiData.data || apiData.content || [];
            currentTotalElements = apiData.totalElements || 0;

            // Eğer sayfalama gerekiyorsa (totalElements > 3000) tüm sayfaları paralel çek
            if (currentTotalElements > allData.length) {
                const totalPages = Math.ceil(currentTotalElements / basePayload.pageSize);
                const fetchPromises = [];
                for (let i = 1; i < totalPages; i++) {
                    fetchPromises.push(
                        fetch('https://www.bipm.org/api/kcdb/cmc/searchData/quickSearch', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                            body: JSON.stringify({ ...basePayload, page: i })
                        }).then(res => res.json())
                    );
                }
                const pagesResults = await Promise.all(fetchPromises);
                pagesResults.forEach(pData => {
                    const chunk = pData.data || pData.content || [];
                    allData = allData.concat(chunk);
                });
            }

            currentCmcData = allData;
            currentCountry = originalCountryName;
            
            // Eğer 0 eleman geldiyse bu ülkeyi boş olarak işaretle ve haritayı yeniden boya
            if (currentCmcData.length === 0) {
                emptyCountries.add(originalCountryName);
                world.polygonCapColor(world.polygonCapColor());
                showEmptyState(originalCountryName);
                return;
            }
            
            // Veriyi Önbelleğe Al
            dataCache[apiQueryName] = { 
                data: currentCmcData, 
                total: currentTotalElements 
            };
            
            resetFilters();
            rebuildFilterOptions();
            applyFiltersAndDisplay();
            
        } catch (error) {
            console.error("API Veri Çekme Hatası:", error);
            mapOverlay.classList.add('hidden');
            resultsContainer.innerHTML = `
                <div class="cmc-item" style="border-color: #ef4444;">
                    <p style="color: #fca5a5;"><b>Hata:</b> Veritabanına ulaşılamadı. Lütfen internet bağlantınızı veya tarayıcınızın CORS ayarlarını kontrol edin.</p>
                    <p style="font-size: 0.8rem; color: #94a3b8; margin-top: 0.5rem;">${error.message}</p>
                </div>`;
            resultsContainer.classList.remove('hidden');
        }
    }

    // JSON objelerini (örneğin {lowerLimit: 0.9, upperLimit: null, unit: 'kg'}) daha okunabilir hale getiren yardımcı fonksiyon
    function formatValueObject(val) {
        if (!val || typeof val !== 'object') return val;

        // Eğer limit veya birim içeriyorsa insan okuyabileceği formata sok
        if (val.unit !== undefined || val.lowerLimit !== undefined || val.value !== undefined) {
            let str = '';
            
            // Alt limit / Tek değer
            if (val.lowerLimit !== undefined && val.lowerLimit !== null) {
                if (val.upperLimit !== undefined && val.upperLimit !== null) {
                    str = `${val.lowerLimit} ~ ${val.upperLimit}`;
                } else {
                    str = `${val.lowerLimit}`;
                }
            } else if (val.upperLimit !== undefined && val.upperLimit !== null) {
                str = `En fazla ${val.upperLimit}`;
            } else if (val.value !== undefined && val.value !== null) {
                str = `${val.value}`;
            }

            // Birimi ekle
            if (val.unit && val.unit !== 'dimensionless') {
                str += (str.length > 0 ? ' ' : '') + val.unit;
            }
            
            if (str.trim().length > 0) return `<b>${str}</b>`;
        }

        // Bilinmeyen farklı bir obje ise ham JSON yerine detay alt alta liste
        return Object.entries(val)
            .filter(([k, v]) => v !== null && v !== '')
            .map(([k, v]) => `<span style="color:var(--accent);">${k}:</span> ${typeof v === 'object' ? JSON.stringify(v) : v}`)
            .join(' | ');
    }

    // Tüm detayları dinamik render etme
    function renderObjectDynamic(obj) {
        if (!obj) return '';
        let rows = '';
        
        // Gösterilecek key'ler ve temizlenmiş isimleri
        const excludeKeys = ['cmcId', 'cmcDomain', 'id']; // Başlıkta gösterilenleri tablodan çıkar

        for(const [key, val] of Object.entries(obj)) {
            if (excludeKeys.includes(key)) continue;

            let displayVal = val;
            if(val === null || val === undefined || val === '') {
                displayVal = '-';
            } else if(Array.isArray(val)) {
                
                // Dizi içerisindeki elemanlar da obje olabilir, onları da düzeltelim
                if (val.length > 0 && typeof val[0] === 'object') {
                    displayVal = val.map(v => formatValueObject(v)).join('<br>');
                } else {
                    displayVal = val.join(', ');
                }

            } else if(typeof val === 'object') {
                displayVal = formatValueObject(val);
            } else if(typeof val === 'boolean') {
                displayVal = val ? 'Evet' : 'Hayır';
            }
            
            rows += `<tr>
                <td>${key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}</td>
                <td>${displayVal}</td>
            </tr>`;
        }
        return `<table class="data-table">${rows}</table>`;
    }

    function showEmptyState(countryName) {
        mapOverlay.classList.add('hidden');
        filterSection.classList.add('hidden');
        cmcStatsEl.classList.add('hidden');
        nmiInfoEl.classList.add('hidden');
        resultsContainer.classList.remove('hidden');
        
        const trs = translations[currentLang];
        resultsContainer.innerHTML = `
            <div class="glass-panel" style="text-align: center; padding: 3rem 1rem; border-color: #ef4444; background: rgba(239, 68, 68, 0.05);">
                <div style="font-size: 3rem; margin-bottom: 1rem;">📭</div>
                <h3 style="color: #f8fafc; margin-bottom: 0.5rem;">${countryName}</h3>
                <p style="color: #94a3b8; font-size: 1rem;">${trs.noCountryData}</p>
                <p style="color: #64748b; font-size: 0.85rem; margin-top: 1rem;">${trs.disabledMap}</p>
            </div>
        `;
    }

    function resetFilters() {
        textFilter.value = '';
        domainFilter.value = '';
        branchFilter.value = '';
        serviceFilter.value = '';
    }

    function rebuildFilterOptions() {
        const domainVal = domainFilter.value;
        const branchVal = branchFilter.value;
        const serviceVal = serviceFilter.value;

        // Cascade mantığı: Domain seçiliyse Branch'leri filtrele
        let filteredForBranch = currentCmcData;
        if (domainVal) filteredForBranch = currentCmcData.filter(d => d.cmcDomain === domainVal);
        
        let filteredForService = filteredForBranch;
        if (branchVal) filteredForService = filteredForBranch.filter(d => d.cmcBranches === branchVal);

        const domains = [...new Set(currentCmcData.map(item => item.cmcDomain).filter(Boolean))].sort();
        const branches = [...new Set(filteredForBranch.map(item => item.cmcBranches).filter(Boolean))].sort();
        const services = [...new Set(filteredForService.map(item => item.cmcServices).filter(Boolean))].sort();
        
        // Birimleri çıkar (Gelişmiş filterForService üzerinden arrays destekli)
        const unitsSet = new Set();
        filteredForService.forEach(item => {
            const extractUnit = (field) => {
                if (!field) return;
                if (Array.isArray(field)) {
                    field.forEach(f => {
                        if (typeof f === 'string') unitsSet.add(f);
                        else if (f && f.unit) unitsSet.add(f.unit);
                    });
                } else if (typeof field === 'string') {
                    unitsSet.add(field);
                } else if (field.unit) {
                    unitsSet.add(field.unit);
                }
            };
            extractUnit(item.cmcBaseUnit);
            extractUnit(item.cmcUncertaintyBaseUnit);
        });
        const units = [...unitsSet].filter(u => u !== 'dimensionless').sort();

        const trs = translations[currentLang];

        // Populate options but retain selected values
        domainFilter.innerHTML = `<option value="">${trs.allDomains}</option>` + domains.map(d => `<option value="${d}" ${d === domainVal ? 'selected' : ''}>${d}</option>`).join('');
        branchFilter.innerHTML = `<option value="">${trs.allBranches}</option>` + branches.map(b => `<option value="${b}" ${b === branchVal ? 'selected' : ''}>${b}</option>`).join('');
        serviceFilter.innerHTML = `<option value="">${trs.allServices}</option>` + services.map(s => `<option value="${s}" ${s === serviceVal ? 'selected' : ''}>${s}</option>`).join('');
        
        // Populate Unit Checkboxes (maintain old checks if they exist in the new list)
        const currentCheckedUnits = Array.from(unitCheckboxesEl.querySelectorAll('input:checked')).map(cb => cb.value);
        if (units.length === 0) {
            unitCheckboxesEl.innerHTML = `<span style="color:var(--text-muted); font-size:0.8rem;">${trs.noUnitData}</span>`;
        } else {
            unitCheckboxesEl.innerHTML = units.map(u => `
                <label class="unit-label">
                    <input type="checkbox" value="${u}" class="unit-filter-cb" ${currentCheckedUnits.includes(u) ? 'checked' : ''}> ${u}
                </label>
            `).join('');
        }

        // Add event listeners to new checkboxes
        unitCheckboxesEl.querySelectorAll('.unit-filter-cb').forEach(cb => {
            cb.addEventListener('change', applyFiltersAndDisplay);
        });

        filterSection.classList.remove('hidden');

        // NMI (Metroloji Enstitüsü) bilgilerini ekrana yazdır
        const nmis = [...new Set(currentCmcData.map(item => item.nmiName).filter(Boolean))];
        const nmiCodes = [...new Set(currentCmcData.map(item => item.nmiCode).filter(Boolean))];
        const rmos = [...new Set(currentCmcData.map(item => item.rmo).filter(Boolean))];
        
        if (nmis.length > 0 || nmiCodes.length > 0) {
            let rmoStr = rmos.length > 0 ? `<div style="margin-top:0.4rem; padding-top:0.4rem; border-top:1px solid rgba(14,165,233,0.2);"><small style="color:var(--text-muted);">${trs.rmo} <b>${rmos.join(', ')}</b></small></div>` : '';
            let nmiNamesStr = nmis.length > 0 ? `<div style="color:#f8fafc;">${nmis.join('<br>')}</div>` : '';
            let codesStr = nmiCodes.length > 0 ? `<div style="color:var(--accent); font-weight:600;">${nmiCodes.join(', ')}</div>` : '';
            
            nmiContentEl.innerHTML = codesStr + nmiNamesStr + rmoStr;
            nmiInfoEl.classList.remove('hidden');
        } else {
            nmiInfoEl.classList.add('hidden');
        }
    }

    textFilter.addEventListener('input', applyFiltersAndDisplay);
    domainFilter.addEventListener('change', () => { branchFilter.value = ''; serviceFilter.value = ''; rebuildFilterOptions(); applyFiltersAndDisplay(); });
    branchFilter.addEventListener('change', () => { serviceFilter.value = ''; rebuildFilterOptions(); applyFiltersAndDisplay(); });
    serviceFilter.addEventListener('change', applyFiltersAndDisplay);

    function applyFiltersAndDisplay() {
        const textVal = textFilter.value.toLowerCase();
        const domainVal = domainFilter.value;
        const branchVal = branchFilter.value;
        const serviceVal = serviceFilter.value;
        const checkedUnits = Array.from(unitCheckboxesEl.querySelectorAll('.unit-filter-cb:checked')).map(cb => cb.value);

        const filteredData = currentCmcData.filter(item => {
            if (domainVal && item.cmcDomain !== domainVal) return false;
            if (branchVal && item.cmcBranches !== branchVal) return false;
            if (serviceVal && item.cmcServices !== serviceVal) return false;

            // Unit check (Array destekli kesin eşleşme)
            if (checkedUnits.length > 0) {
                let hasUnit = false;
                const checkUnitMatch = (uStr) => checkedUnits.includes(uStr);
                
                const testUnitMatch = (field) => {
                    if (!field) return false;
                    if (Array.isArray(field)) {
                        return field.some(f => (typeof f === 'string' && checkUnitMatch(f)) || (f && f.unit && checkUnitMatch(f.unit)));
                    } else if (typeof field === 'string') {
                        return checkUnitMatch(field);
                    } else if (field.unit) {
                        return checkUnitMatch(field.unit);
                    }
                    return false;
                };

                if (testUnitMatch(item.cmcBaseUnit)) hasUnit = true;
                if (!hasUnit && testUnitMatch(item.cmcUncertaintyBaseUnit)) hasUnit = true;
                
                if (!hasUnit) return false;
            }

            if (textVal) {
                const itemString = JSON.stringify({d: item.cmcDomain, b: item.cmcBranches, s: item.cmcServices, p: item.parameterRange, u: item.maxUncertainty, un: item.cmcBaseUnit}).toLowerCase();
                if (!itemString.includes(textVal)) return false;
            }

            return true;
        });

        displayResults(filteredData);
    }

    function displayResults(results) {
        const trs = translations[currentLang];
        mapOverlay.classList.add('hidden');
        
        cmcCountEl.textContent = results.length + " / " + currentTotalElements;
        cmcStatsEl.classList.remove('hidden');
        resultsContainer.classList.remove('hidden');

        if (!results || results.length === 0) {
            resultsContainer.innerHTML = `<div class="cmc-item"><p style="color:var(--text-muted)">${trs.noDataDesc}</p></div>`;
            return;
        }

        // Tüm sonuçları grupla (Performans limiti kaldırıldı, kullanıcının talebi üzerine tüm veriler ekrana basılıyor)
        const renderList = results;

        // Alanlara göre detaylı gruplama
        const grouped = renderList.reduce((acc, item) => {
            const branch = item.cmcBranches || item.cmcDomain || trs.other;
            const service = item.cmcServices || trs.general;
            const groupName = `${branch} 🔹 ${service}`;
            if (!acc[groupName]) {
                acc[groupName] = [];
            }
            acc[groupName].push(item);
            return acc;
        }, {});

        let htmlContent = '';

        for (const [domain, items] of Object.entries(grouped).sort()) {
            htmlContent += `
            <div class="domain-group">
                <h3 class="domain-header">${domain} <span class="badge">${items.length} ${trs.shown}</span></h3>
                ${items.map(item => `
                    <div class="cmc-item">
                        ${renderObjectDynamic(item)}
                    </div>
                `).join('')}
            </div>`;
        }
        
        resultsContainer.innerHTML = htmlContent;
    }
});
