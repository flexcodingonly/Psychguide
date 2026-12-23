# TRPsych Labs — Bilimsel İçerik Tamamlama Paketi 8.0

**Referans commit:** `5006195115985c19be1d6cdad8760e985fa1d877` (23 Aralık 2026).  
**İşlem tipi:** Mevcut içeriği değiştirmeden hedefli klinik ekleme, düzeltilmesi gereken aşırı genellemeleri değiştirme ve iddia–kaynak eşleşmesini tamamlama.  
**Yayın durumu:** Bilimsel kaynakları iliştirilmiş **editoryal öneri**. Canlı siteye uygulanmadı; gerektiği yerde KÜB/ülke ruhsatı ve uzman klinik son kontrolü gerekli.

## 1. Somut kapsam ve öncelik

| Kanıt | Adet | Anlamı | Yapılacak işlem |
|---|---:|---|---|
| SEO 7.6'da gövde/biçim incelemesi bekleyen öneriler | 63 | Otomatik meta onarımı için gövde kanıtı henüz yeterli görülmemiş | Sayfaya özgü klinik ayrıntı ve kaynak eşleştir; sonra meta güncelle |
| Birincil kaynak incelemesi bekleyen meta önerileri | 3 | Farmakokinetik veya ilaç ruhsatı iddiası | Resmî DailyMed/FDA/EMA/TİTCK KÜB ile doğrula; kaynaksız otomatik ekleme yapma |
| 990 kayıttan kaynakçasız görünen | 90 | Klinik olmayan gezinme ve Phenomena sayfaları da içinde | Yalnız klinik iddia bulunanları öncele, düz sayfaya ilgisiz referans ekleme |
| 990 kayıttan tek/zayıf referanslı | 24 | Konuya özgülük/izlenebilirlik problemi olasılığı | İddia bazında kılavuz ya da primer çalışma ile kaynakçayı güçlendir |
| İngilizce klinik tanı şablonunda genel tedavi listesi | 60 | Birbirinden farklı hastalıklar için genel CBT/DBT/ERP vb. önerisi | Hastalığa özgü ilk basamakları değiştir; uygunsuz terapi iddiasını kaldır |
| Kaynakçasız Phenomena TR/EN sayfaları | 72 | 36 kavramın iki dilde açıklaması; çoğunda kategori tanıtımı gerçek tanımın yerini alıyor | Kavram tanımı, klinik örnek, ayırıcı, tanısal statü ve literatür ekle |
| Doğrudan genişletme önceliği | 5 | Otizm, borderline, demans, cinsel istek, postpartum | Aşağıdaki *yeni bölümleri* mevcut sayfada uygun başlığa ekle |

### Bilimsel yayın sınırları

- Kaynağı yalnızca başlığıyla anmak yetmez: İddia düzeyinde uygun NICE/WHO/AASM/ISSWSH kılavuzu veya makale bağlantısı kullanılmalı; kaynak metni gerçekten desteklemiyorsa referans eklenmemeli.
- DSM-5-TR/ICD-11 tanı kodu, kriterleri, specifier'ları her hastalıkta farklıdır; aynı jenerik şablon otomatik kopyalanmamalı. DSM metni teliflidir: yalnızca özgün özet, gerektiğinde resmî kaynağa yönlendirme.
- Her **yeni klinik/ilaç bilgisi** sayfada karşılığı yoksa SEO meta açıklamasına önceden yazılmamalı. Ülke bazında FDA onayını Türkiye ruhsatı gibi göstermemeli.
- İncelenen teknik kapsamda URL, sitemap, canonical, hreflang, noindex, konu havuzu ve önceden onarılmış 990 SEO açıklamasını değiştirme.

---

## 2. Hazır Türkçe içerik ekleri — 5 mevcut sayfa

Bu metinler mevcut makalenin tam yerine geçmez. Her biri mevcut bölümleri koruyarak **yeni, başlıklandırılmış alt bölüm** olarak eklenmek üzere kaleme alınmıştır. Çifte anlatım olursa yalnızca yeni bölümdeki tekrar çıkarılmalı, mevcut özgün klinik ayrıntılar silinmemelidir.

### 2.1 Otizm — `/bireysel/hastalik/otizm`

**Eklenecek başlık: Yaşa göre belirtiler ve değerlendirme süreci**

Otizm spektrum bozukluğu, erken gelişim döneminden itibaren sosyal iletişim ve etkileşimdeki farklılıkların; sınırlı, yineleyici davranış, ilgi veya etkinlik örüntülerinin eşlik ettiği nörogelişimsel bir durumdur. Bulgular kişinin yaşına, bilişsel ve dil özelliklerine, çevresel taleplere ve aldığı desteğe göre farklı biçimlerde görülebilir. Tek bir belirti veya özbildirim ölçeği tanı koydurmaz. Özellikle erişkin değerlendirmesinde çocukluktan beri süren örüntü, okul/aile kayıtları veya güvenilir gelişimsel anamnez, güncel işlevsellik ve eşlik eden klinik durumlar birlikte ele alınır. [S1, S2]

**Çocuklukta** ortak dikkat ve karşılıklı iletişimde güçlük, oyun ve etkileşim biçimlerinde farklılıklar, rutinlere bağlılık, yineleyici davranışlar ve duyusal hassasiyetler gözlenebilir. **Ergenlik ve erişkinlikte** toplumsal beklentilerin artmasıyla örtük sosyal kuralları yorumlama, geçişler, duyusal yük ve sosyal etkileşimden sonra belirgin yorulma ön plana çıkabilir. Bazı kişiler sosyal beklentilere uyum sağlamak amacıyla davranışlarını bilinçli veya otomatik olarak maskeleyebilir. Maskeleme tek başına otizm kanıtı değildir; eş tanılar ve bireysel bağlam araştırılmalıdır. [S1, S2]

**Ayırıcı tanı** DEHB, sosyal anksiyete bozukluğu, dil/iletişim bozuklukları, öğrenme güçlükleri, zihinsel gelişimsel bozukluk, travma sonrası güçlükler ve obsesif-kompulsif belirtileri içerebilir; birlikte bulunmaları da mümkündür. Klinik inceleme, kişinin güçlü yanlarını, destek ihtiyaçlarını, duyusal çevresini ve yaşam boyu gelişimini esas almalıdır. [S1]

**Destek ve müdahale** bireyin hedeflerine göre yapılandırılmalıdır: çocuklarda ebeveyn/öğretmen katılımı olan sosyal-iletişim ve gelişimsel müdahaleler; erişkinlerde uygun psikososyal destek, eğitim/iş uyarlamaları, ruhsal eş tanıların tedavisi ve bakım veren desteği. İlaçlar otizmin çekirdek özelliklerini ortadan kaldırmak amacıyla rutin olarak kullanılmaz; eşlik eden hastalıkların veya ciddi davranışsal risklerin yönetimi ayrı değerlendirilir. [S1, S2]

**Sık sorulan soru – “Yetişkinlikte otizm tanısı konabilir mi?”** Evet. Nörogelişimsel başlangıç çocukluktadır ancak bazı bireylerde belirtiler çocuklukta tanınmamış olabilir. Erişkin değerlendirmesi yalnızca güncel sosyal güçlüklerden değil, gelişimsel seyirden ve çoklu kaynaktan elde edilen bilgilerden hareket eder. [S1]

**Kaynakça:** [S1] NICE CG142 *Autism spectrum disorder in adults: diagnosis and management* — https://www.nice.org.uk/guidance/cg142/chapter/Recommendations  
[S2] NICE CG170 *Autism spectrum disorder in under 19s: support and management* — https://www.nice.org.uk/guidance/cg170/chapter/Recommendations

**Önerilen yeni SEO alt arama niyetleri (ayrı URL açma):** yetişkinlerde otizm nasıl anlaşılır; otizm değerlendirme süreci; sosyal maskeleme; otizm ve DEHB birlikte olabilir mi. Arama hacimleri ayrıca ölçülmedikçe 'yüksek hacimli' olarak etiketleme.

### 2.2 Borderline kişilik bozukluğu — `/bireysel/hastalik/borderline`

**Eklenecek başlık: Bipolar bozukluktan ayrım, güvenlik değerlendirmesi ve tedavi**

Borderline kişilik bozukluğunda duygusal tepkisellik, ilişkiler ve kendilik algısındaki güçlükler ile dürtüsellik süreğen bir örüntü oluşturabilir. Bipolar bozuklukta ise manik/hipomanik ya da depresif **dönemlerin** belirtileri, süresi, uyku ihtiyacı, enerji düzeyi ve dönemler arası işlevsellik öne çıkar. Borderline duygusal dalgalanmalarının bazen ilişkisel olaylarla saatler içinde değişmesi ayırıcı tanıda yardımcı olabilir; ancak **tek başına süre ya da tetikleyici üzerinden kesin ayrım yapılamaz**, iki tanı birlikte de görülebilir. [S3]

Tedavinin temelini, bireyin ihtiyaçlarına göre yapılandırılmış, sürekliliği olan psikoterapi ve koordineli bakım oluşturur. Diyalektik davranış terapisi gibi özkıyım/kendine zarar riskini hedefleyen programlar, mentalizasyon temelli yaklaşımlar ve diğer yapılandırılmış tedaviler klinik bağlama göre değerlendirilebilir. Terapi seçimi, sağlayıcıların yetkinliği ve kişinin hedefleriyle birlikte kararlaştırılır. NICE CG78, borderline kişilik bozukluğunun kendisini veya eşlik eden geçici davranış/belirtilerini tedavi etmek için **rutin ilaç tedavisi kullanılmamasını**, eşlik eden bağımsız hastalıkların kendi kılavuzları doğrultusunda tedavi edilmesini önerir. [S3]

Kendine zarar davranışı veya intihar düşüncesi olduğunda yalnızca “düşük/orta/yüksek risk” gibi sınıflamalarla karar verilmez. Klinik değerlendirme, kişinin o andaki güvenliği, önceki girişimler, son dönemdeki değişimler, madde kullanımı, erişilebilir araçlar, sosyal destekler ve ortaklaşa hazırlanmış güvenlik planını kapsar. Yakın tehlikede acil değerlendirme gerekir. [S4]

**Sık sorulan soru – “Borderline için ilaç şart mı?”** Hayır. İlaç, kişilik bozukluğunun çekirdek özelliklerini düzeltmek için rutin birinci basamak değildir; eşlik eden depresyon, bipolar bozukluk veya başka klinik durumların ayrı değerlendirmesi sonucunda kullanılabilir. [S3]

**Kaynakça:** [S3] NICE CG78 *Borderline personality disorder: recognition and management* — https://www.nice.org.uk/guidance/cg78/chapter/Recommendations  
[S4] NICE NG225 *Self-harm: assessment, management and preventing recurrence* — https://www.nice.org.uk/guidance/ng225/chapter/Recommendations

**Editoryal hata uyarısı:** Mevcut 'ilişkisel tetikleyici ve saatler' cümlesi mutlak ayrım gibi gösterilmemeli; burada belirtilen nüans eklenmeli.

### 2.3 Demans — `/bireysel/hastalik/demans`

**Eklenecek başlık: Erken uyarılar, deliryum ayırımı ve bakım veren desteği**

Demans, yalnızca unutkanlık değildir. Yeni bilgi öğrenme, dil, planlama, görsel-uzamsal beceriler, sosyal biliş ve davranış alanlarından bir veya birkaçındaki belirgin gerilemenin günlük yaşamda bağımsızlığı etkilemesiyle karakterize klinik bir sendromdur. Alzheimer hastalığı, vasküler nedenler, Lewy cisimcikli hastalık ve frontotemporal dejenerasyon farklı başlangıç örüntüleri gösterebilir. Normal yaşlanmaya eşlik edebilen hafif bellek yavaşlaması ve hafif bilişsel bozukluk (MCI), günlük işlev kaybı ve seyir bakımından demanstan ayrılmalıdır. [S5, S6]

**İlk değerlendirme**, yakın veya bakım verenden uzunlamasına öykü alınmasını; kullanılan ilaçların özellikle sedatif ve antikolinerjik yük açısından gözden geçirilmesini; duyu kaybı, depresyon, uyku bozukluğu ve tıbbi nedenlerin araştırılmasını içermelidir. Klinik duruma göre bilişsel testler, laboratuvar incelemeleri ve nörogörüntüleme planlanır. Tek tarama testi tanı veya alt tip belirlemek için yeterli değildir. [S5]

**Deliryumdan farkı kritik önemdedir:** Saatler-günler içinde başlayan, dikkat ve bilinç düzeyinde değişme/dalgalanma içeren tablo, özellikle enfeksiyon, metabolik sorun veya ilaç etkisiyle ilişkiliyse acil tıbbi değerlendirme gerektirir. Deliryum mevcut demansın üzerine eklenebilir. [S5]

**Destek ve tedavi**, etiyolojiye uygun seçeneklerin yanında bilişsel uyarım, ev güvenliği, işitme/görme desteği, işlevselliğe uygun gündelik rutin, bakım veren eğitimi ve kişinin tercihlerini içeren gelecek bakım planlamasını kapsar. İlaç seçenekleri demans alt tipine ve yerel ruhsat/güncel rehbere göre değişir; tüm demans türleri için aynı ilaç algoritması kullanılmaz. [S5, S6]

**Sık sorulan soru – “Unutkanlık kesin Alzheimer mı?”** Hayır. Depresyon, uyku bozuklukları, ilaç etkileri, tiroid/B12 gibi tıbbi durumlar ve farklı nörokognitif hastalıklar değerlendirilir. Değişimin hızı ve işlevselliğe etkisi önemlidir. [S5]

**Kaynakça:** [S5] NICE NG97 *Dementia: assessment, management and support for people living with dementia and their carers* — https://www.nice.org.uk/guidance/ng97/chapter/Recommendations  
[S6] WHO *Dementia, Fact Sheet* — https://www.who.int/news-room/fact-sheets/detail/dementia

**Editoryal hata uyarısı:** “Psödodemans” tek başına kesin ayrı tanı gibi kullanılmamalı; depresyon ve nörobilişsel bozuklukların birlikte görülebileceği anlatılmalı.

### 2.4 Cinsel istek ve libido — `/cinsellik-ve-psikoloji/cinsel-istek-ve-libido`

**Eklenecek başlık: Düşük cinsel isteğin değerlendirilmesi ve normal çeşitlilik**

Cinsel istek, sürekli ve kendiliğinden ortaya çıkan bir dürtü olmak zorunda değildir; uygun yakınlık veya uyarılma bağlamında gelişen **yanıtsal istek** de insan cinselliğinin bir parçası olabilir. Bireyler arasında ve aynı bireyin yaşam evreleri boyunca anlamlı değişkenlik görülür. Bir partnerden daha az istek duymak, tek başına psikiyatrik veya cinsel işlev bozukluğu anlamına gelmez. Klinik değerlendirmede **kişinin kendi yaşadığı belirgin sıkıntı**, süreklilik, bağlam ve işlevsel etkiler birlikte ele alınmalıdır. [S7, S8]

Değerlendirme; istekteki değişimin başlangıcı, ilişkisel bağlam ve güvenlik, cinsel ağrı ve uyarılma güçlükleri, depresyon ve kaygı, travma öyküsünün uygun biçimde ele alınması, uyku ve yorgunluk, gebelik/emzirme/menopoz geçişleri, endokrin hastalıklar ve kullanılan ilaçları kapsar. Özellikle SSRI/SNRI tedavileri ve bazı diğer ilaçlar cinsel işlevi etkileyebilir. İnceleme, kişinin onamını ve mahremiyetini gözeten, suçlayıcı olmayan bir klinik görüşmeyle yürütülmelidir. [S7, S8]

**Laboratuvar testleri**, her düşük istek şikâyetinde rastgele geniş hormon paneli şeklinde değil; öykü, muayene ve klinik şüphe doğrultusunda seçilmelidir. Tek bir testosteron düzeyi kadınlarda düşük cinsel istek bozukluğunun tanı testi değildir. Seçilecek tedavi, katkıda bulunan faktörleri hedefleyen psikoseksüel destek, çift/ilişki çalışması, ağrı veya eşlik eden hastalıkların yönetimi ve uygun seçilmiş olgularda ayrı risk-yarar değerlendirmesini içerebilir. [S7]

**Sık sorulan soru – “Cinsel isteğim az; bu hastalık mı?”** Tek başına hayır. İsteğin önceki düzeye göre değişimi, kişinin yaşadığı sıkıntı, ilişkisel ve sağlık bağlamı ile kendi değerleri önemlidir. Aseksüel yönelim ile klinik cinsel işlev bozukluğu aynı kavram değildir. [S7, S8]

**Kaynakça:** [S7] Parish SJ et al. (2021) *ISSWSH Clinical Practice Guideline for the Use of Systemic Testosterone for HSDD in Women* — https://pmc.ncbi.nlm.nih.gov/articles/PMC8064950/  
[S8] *Evaluation and management of hypoactive sexual desire disorder in women: recommendations from ICSM 2024* — https://academic.oup.com/smr/article/14/1/qeaf057/8286982

**Editoryal hata uyarısı:** Bu bilgi bütün cinsiyetler için aynı tanısal ölçütlerin geçerli olduğu şeklinde sunulmamalıdır. Kadınlara özgü HSDD kılavuzu, diğer gruplar için ayrı kanıt yerine kullanılamaz.

### 2.5 Doğum sonrası depresyon — `/bireysel/hastalik/dogum-sonrasi`

**Eklenecek başlık: Annelik hüznü, depresyon, intruzif düşünceler ve postpartum psikoz ayrımı**

Doğum sonrası ilk günlerde ağlama, duygusal değişkenlik ve hassasiyetle seyreden **annelik hüznü (postpartum blues)** sıklıkla kısa sürelidir ve genellikle ilk iki haftada hafifler. İki haftadan uzun sürmesi, ağırlaşması veya işlev kaybının belirginleşmesi postpartum depresyon başta olmak üzere başka durumların değerlendirilmesini gerektirir. Perinatal depresyon yalnızca doğum sonrasında değil gebelik döneminde de başlayabilir. [S9]

Postpartum depresyonda çökkünlük veya ilgi kaybına suçluluk, kaygı, uyku değişikliği, enerji kaybı ve bakım işlevinde güçlük eşlik edebilir. Ancak yorgunluk ve uykusuzluk doğum sonrasının olağan koşullarında da görüldüğü için değerlendirme belirtilerin şiddeti, sürekliliği ve işlevsel etkisini dikkate almalıdır. **Bipolar bozukluk veya geçmiş postpartum psikoz öyküsü** tedavi planını ve güvenlik değerlendirmesini belirgin biçimde değiştirebilir. [S9]

**İstenmeyen, kişiye yabancı gelen zarar verme imgeleri** tek başına psikotik düşünce, niyet veya gerçek eylem riskiyle eş tutulmamalıdır; postpartum obsesif belirtilerde kişi bunları genellikle rahatsız edici ve istemsiz yaşar. Bununla birlikte içgörünün kaybı, sanrısal inanış, halüsinasyon, belirgin dezorganizasyon, şiddetli uykusuzlukla birlikte manik belirtiler, kendine veya bebeğe zarar verme niyeti ya da yakın güvenlik riski **acil uzman değerlendirmesi** gerektirir. Postpartum psikoz özellikle ilk iki haftada başlayabilir ve psikiyatrik acildir. [S9]

Tedavi, hastalığın ağırlığına ve kişinin tercihlerine göre destekleyici önlemler, kanıta dayalı psikoterapiler ve gerekli durumlarda ilaç tedavisinin bireysel risk–yarar değerlendirmesini kapsar. **Emzirme, tedaviyi otomatik olarak dışlamaz**; ilaç seçimi, önceki yanıt, bebek ve anne güvenliği, ürün bilgisi ve uzman görüşüyle birlikte değerlendirilir. [S9]

**Sık sorulan soru – “Bebeğime zarar gelmesinden korkuyorum; psikoz mu geçiriyorum?”** Tek başına bu korku psikoz tanısı koydurmaz. Düşüncenin istenmeden gelmesi, kişinin bunu doğru/gerçek kabul edip etmemesi, niyet, işlevsellik, eşlik eden mani/psikoz bulguları ve güvenlik durumu klinik görüşmeyle ayrılmalıdır. Yakın güvenlik riski varsa acil başvuru gerekir. [S9]

**Kaynakça:** [S9] NICE CG192 *Antenatal and postnatal mental health: clinical management and service guidance* — https://www.nice.org.uk/guidance/cg192/chapter/Recommendations

**Editoryal hata uyarısı:** Mevcut sayfadaki genel 'bebeğe zarar verme düşünceleri acildir' ibaresi istemsiz/ego-distonik intruzif düşünceler ile niyeti veya psikotik inanışı ayrıştıracak biçimde nüanslandırılmalıdır. Bu nüans hasta güvenliğini gevşetmek için değil, yanlış alarmları ve damgalamayı azaltmak içindir.

---

## 3. Hazır İngilizce klinik içerik düzeltmeleri — 6 tanı

Bu metinler `src/i18n/enClinicalData.ts` içindeki jenerik şablonun yerine, **yalnızca ilgili tanıya özgü yeni klinik özet / treatment** alanlarına eklenebilir. Altı tanı için birebir aynı 'CBT, DBT, ERP, trauma-focused, psychodynamic' cümlesi **kılavuz düzeyinde hastalığa özgü ilk basamak iddiası olarak kullanılamaz**. Bunlar orijinal DSM kriterlerinin birebir kopyası değildir.

### A. Adult ADHD — `/en/clinical/disorders/adhd`

**Clinical differentiation:** ADHD is a persistent neurodevelopmental pattern of inattention and/or hyperactivity-impulsivity beginning in childhood and associated with impairment across settings. Establish a developmental timeline and assess functional effects; sleep deprivation, substance exposure, anxiety, depression and other neurodevelopmental conditions can complicate the presentation. Rating scales and computerized attention tests cannot establish the diagnosis in isolation. [S10]

**Condition-specific care:** Offer environmental adaptations and psychoeducation. In adults with persistent significant impairment, NICE NG87 recommends appropriately initiated medication, with methylphenidate or lisdexamfetamine as first-line pharmacological options under specialist oversight, subject to local product authorization. ADHD-focused psychological interventions can target residual organization, planning and emotional regulation difficulties. **Do not label DBT, ERP or trauma-focused therapy as universal first-line ADHD treatments.** [S10]

### B. Autism spectrum disorder — `/en/clinical/disorders/autism_spectrum`

**Clinical differentiation:** Autism requires developmentally anchored assessment of social-communication differences and restricted/repetitive patterns, including sensory features, rather than assuming generic psychiatric syndrome duration or substance-induced mimics. Use collateral developmental history when appropriate; consider ADHD, anxiety and communication conditions as differentials or comorbidities. [S1, S2]

**Condition-specific care:** Support communication, sensory accessibility, education/employment participation and associated medical/mental health needs; adapt psychosocial interventions to the person's abilities and preferences. **There is no routine medication intended to treat core autism features.** Intervention for severe challenging behaviour requires assessment of precipitating medical, sensory, environmental and communicative factors. [S1, S2]

### C. Panic disorder & agoraphobia — `/en/clinical/disorders/panic`

**Clinical differentiation:** Panic disorder involves recurrent unexpected panic attacks and persistent concern or maladaptive behavioral change; agoraphobia is a distinguishable pattern of fear/avoidance of situations where escape or help may feel difficult. They can coexist but should not be collapsed into a single undifferentiated diagnosis. Consider cardiac, pulmonary, endocrine and substance/medication causes when indicated, particularly in new-onset or atypical presentations. [S11]

**Condition-specific care:** Disorder-focused CBT (including interoceptive and situational exposure where suitable) and evidence-based pharmacotherapy such as SSRIs are major options, selected according to severity, prior response, patient preferences and adverse-effect considerations. Benzodiazepines should not be presented as routine long-term panic disorder treatment. [S11]

### D. ARFID — `/en/clinical/disorders/arfid`

**Clinical differentiation:** Avoidant/restrictive food intake disorder involves food restriction due to sensory aversion, low appetite/interest, or fear of aversive consequences, with nutritional, growth, dependence on nutritional support, or meaningful psychosocial consequences. It does not require a weight/shape overvaluation motive. Assess medical stability, nutritional deficiency and coexisting autism, anxiety and gastrointestinal problems. [S12]

**Condition-specific care:** A multidisciplinary assessment and management plan involving medical, nutritional and mental health professionals is central. Nutritional rehabilitation and behaviorally oriented/family-adapted interventions may be appropriate depending on age and presentation; the evidence base for specific treatments remains evolving. Do not copy general psychodynamic or DBT first-line claims into ARFID. [S12]

### E. Schizophrenia — `/en/clinical/disorders/schizophrenia`

**Clinical differentiation:** Assess longitudinal psychotic symptoms alongside negative and cognitive symptoms, functional course, mood episodes, substance exposure and medical/neurological alternatives. Psychotic symptoms alone do not establish schizophrenia. [S13]

**Condition-specific care:** Antipsychotic medication with effectiveness and adverse-effect monitoring is an evidence-based foundation; offer relevant psychosocial interventions such as CBT for psychosis, family intervention, psychoeducation and supported employment as indicated. Clozapine is recommended in treatment-resistant schizophrenia, and may be indicated for substantial suicide risk depending on the clinical context. Avoid the blanket assertion that ERP or DBT is a universal schizophrenia first-line treatment. [S13]

### F. Chronic insomnia — `/en/clinical/disorders/insomnia`

**Clinical differentiation:** Assess difficulty initiating/maintaining sleep or early awakening despite adequate sleep opportunity, distress/daytime impairment and duration, and screen for sleep apnea, circadian disturbance, restless legs, mood conditions, substances and medications. [S14]

**Condition-specific care:** Multicomponent CBT for insomnia (CBT-I) is strongly recommended as first-line care for chronic insomnia, with sleep restriction/stimulus control used within an individualized and safety-conscious program. **Sleep hygiene as the sole treatment is not equivalent to CBT-I.** Medication decisions are individual and generally require separate short- and long-term risk assessment. [S14]

**Sources for A–F:**  
[S10] NICE NG87 — https://www.nice.org.uk/guidance/ng87/chapter/Recommendations  
[S11] NICE CG113 — https://www.nice.org.uk/guidance/cg113/chapter/Recommendations  
[S12] Howard M et al. *CBT for ARFID in children and young people*, Cambridge University Press, 2023 — https://www.cambridge.org/core/journals/the-cognitive-behaviour-therapist/article/cognitive-behaviour-therapy-cbt-as-a-psychological-intervention-in-the-treatment-of-arfid-for-children-and-young-people/345C16A6D22C1027509EE0B564A6A4C2 ; JAMA *Avoidant/Restrictive Food Intake Disorder* — https://jamanetwork.com/journals/jama/fullarticle/2842972  
[S13] APA Schizophrenia Practice Guideline (2020) — https://www.psychiatry.org/newsroom/news-releases/apa-releases-new-practice-guideline-on-treatment-of-patients-with-schizophrenia  
[S14] Edinger JD et al. AASM, J Clin Sleep Med 2021;17:255–262 — https://pmc.ncbi.nlm.nih.gov/articles/PMC7853203/

---

## 4. Hazır Psychopedia Phenomena örnek onarımları — 3 kavram

### Anozognozi — `/phenomena/anosognosia`

**Tanım:** Anozognozi, bir kişinin nesnel biçimde saptanabilen nörolojik veya nöropsikolojik işlev kaybının varlığını ya da derecesini fark edememesiyle karakterize farkındalık bozukluğudur. Özellikle sağ hemisfer inmesini izleyen hemiparezide hasta hareket edemediği uzvundaki güçsüzlüğü kabul etmeyebilir. Bu durum her zaman kasıtlı inkâr veya psikolojik savunma değildir.

**Klinik örnek:** Sol kolunu hareket ettiremeyen hasta, muayenede sol kolunu rahatça kaldırdığını söyleyebilir. **Ayırıcı:** afazi nedeniyle anlatım güçlüğü, bellek yetersizliği, psikolojik inkâr ve başka bilişsel etkiler. **Klinik statü:** tek başına DSM/ICD ruhsal bozukluk tanısı değildir; altta yatan nörolojik durum bağlamında değerlendirilir.

**Kaynak:** Barrett AM (2021), *Spatial Neglect and Anosognosia After Right Brain Stroke* — https://pmc.ncbi.nlm.nih.gov/articles/PMC9421660/ ; Orfei MD et al., *Anosognosia for hemiplegia after stroke: a systematic review* — https://pubmed.ncbi.nlm.nih.gov/17533170/

### Kullanım davranışı — `/phenomena/utilization-behavior`

**Tanım:** Kullanım davranışı (utilization behaviour), çevrede görülen ya da ele alınan bir nesnenin, ilgili bir görev verilmemiş olsa bile uygun alışılmış kullanımını güçlü biçimde tetiklemesiyle ortaya çıkan nörodavranışsal bir fenomendir. Frontal ağların kontrolünde bozulmayla ilişkilidir.

**Klinik örnek:** Muayene masasına bırakılan tarağı hasta kendiliğinden saçını taramak için kullanır; kendisinden böyle bir işlem istenmemiştir. **Ayırıcı:** sıradan merak, istemli davranış, obsesif-kompulsif ritüel ve apraksi; bağlamsal inhibisyon değerlendirilmeli. **Statü:** ayrı DSM tanısı değil, nörolojik bulgudur.

**Kaynak:** Lhermitte F. *‘Utilization behaviour’ and its relation to lesions of the frontal lobes.* Brain. 1983;106(2):237–255. https://doi.org/10.1093/brain/106.2.237

### İpseite (minimal benlik) bozulması — `/phenomena/ipseity-disturbance`

**Tanım:** İpseite bozulması, kişinin yaşantılarını kendine ait ve birinci tekil şahıs perspektifinden doğal biçimde deneyimleme duygusunda ortaya çıkan anormal öznel yaşantıları ifade eden fenomenolojik bir kavramdır. Düşüncelerin, eylemlerin veya bedensel yaşantıların 'kendiliğinden benim' olarak hissedilmesinde güçlükler bildirilebilir. Schizophrenia-spectrum araştırmalarında *EASE (Examination of Anomalous Self-Experience)* ile yapılandırılmış fenomenolojik görüşme bağlamında incelenmiştir.

**Klinik sınır:** Bu fenomenoloji tek başına şizofreni tanısı koydurmaz; depersonalizasyon, dissosiyasyon, nörolojik durumlar ve diğer etkenlerle ayrıntılı değerlendirme gerekir. EASE her hastaya tanı koyduran otomatik test gibi sunulmamalıdır.

**Kaynak:** Parnas J et al. *EASE: Examination of Anomalous Self-Experience*. Psychopathology. 2005;38(5):236–258. https://doi.org/10.1159/000088441

**Phenomena kalan 33 TR + EN karşılıkları için kural:** Her sayfada yalnız doğru kavram tanımı, 1 örnek, kısa ayırıcı tanı/statü ve kavrama uygun çalışma/kılavuz olmalı; yalnızca dizin sınıfından oluşan tekrarlı paragrafları tıbbi içerik diye yayınlamak uygun değil.

---

## 5. Repo düzeltme gereklilikleri

1. **P0:** `src/i18n/enClinicalData.ts` içindeki hastalıktan bağımsız **60** İngilizce klinik rehber tedavi/ayırıcı tanı üreticisinin aşırı genellemelerini hastalığa özgü kaynağa bağlı veriye dönüştür. Altı örnek yukarıdadır, kalanları yok sayma. Temel tanı, ICD ilişkisi, tedavi, komplikasyon ve monitorizasyon bilgisi her tanı için ayrıca kontrol edilmeli.
2. **P0:** `src/data/patientGuidesData.ts` içinde 5 mevcut hasta rehberinin uygun alanlarına bu ekleri yerleştir, varsa aşırı kesin hükümleri yalnızca ilgili satırda düzelt; mevcut maddeleri eksiltme. `src/data/sexualHealthData.ts` cinsel istek maddesinde ayrı alan.
3. **P1:** `src/data/phenomenaData.ts` içinde `inventory_only` Phenomena kavramları için özgül tanım/kaynak genişletmesi yapılmalı. Rastgele 'DSM-5-TR' kaynağı koyma; fenomenolojinin nosolojik statüsünü doğru açıkla.
4. **P1:** `reports/SEO_7_6_FULL_990/REVIEW_BODY_BIBLIOGRAPHY.csv` içindeki 66 kaydın her birinde 'öneri gövde tarafından destekleniyor mu' denetimi. 63'ü gövde/biçim, 3'ü ilaç birincil kaynak doğrulama kategorisi. Yalnız doğrulananlar uygulanmalı.
5. **P1:** `reports/SEO_7_6_FULL_990/BIBLIOGRAPHY_ISSUES_ALL_990.csv` 114 adayı taranmalı. Bunların 72'si kaynakçasız Phenomena sayfalarıdır; kurumsal/gezinme URL'lerine akademik kaynak uydurulmamalı.
6. **P2:** `reports/SEO_7_6_FULL_990/TREND_ACTIONS.csv` 51 satırda doğrulanmış içerik boşluğuna denk gelen alt arama niyetlerini var olan sayfaya bağla. Arama hacmi ölçülmemiş sorulara sayısal hacim atama.
7. **Final:** `npm run ...` mevcut repo script'lerine uygun TS lint/build/test ve SEO doğrulaması **tek sefer** çalıştırılmalı; 2.722 indekslenebilir rota, 48.141 eşlenmiş query ve canonical/hreflang korunmalı. Çok sayıda içerik yaması varsa güncellenen lastmod yalnız gerçekten değişen URL'lerde olmalı.

## 6. Sonuç ve doğruluk bildirimi

**Bunlar doğrudan oluşturulmuş bilimsel içerik taslaklarıdır**; 5 TR ana sayfa + 6 EN klinik tanı + 3 Phenomena örneği için kaynaklı metin hazırlanmıştır. **Diğer 54 EN tanı, 33 Phenomena kavramı (ve EN karşılıkları), 66 gövde kontrolünün her biri ve 114 bibliyografya adayı bu belgede tek tek nihai metne dönüştürülmüş değildir.** Tam URL aday listesi ayrı envanter bağlantısında mevcut. Repo henüz değişmedi.

**Uygulama sırası:** gerçek kaynak → özgün içerik → klinik editör kontrolü → ilgili SEO metası → son test. Doz ve yerel ruhsat gibi yüksek riskli bilgiler doğrulanmadan yayımlanmaz.


## 7. Ek birincil/doğrudan özgül kaynak düzeltmeleri

### Otistik maskeleme cümlesine özgü kanıt

Sosyal maskeleme ile ilgili savları yalnızca NICE otizm kılavuzuna bağlamamak gerekir. Kavram için özgül çalışma: Hull L et al. (2017) *“Putting on My Best Normal”: Social Camouflaging in Adults with Autism Spectrum Conditions*, J Autism Dev Disord, DOI: 10.1007/s10803-017-3166-5 — https://pubmed.ncbi.nlm.nih.gov/28527095/ . Ayrıca özgül sistematik derleme (2025): Klein J et al. *A systematic review of social camouflaging in autistic adults and youth*, Dev Psychopathol, DOI: 10.1017/S0954579424001159 — https://pubmed.ncbi.nlm.nih.gov/39370528/ . **Kanıt sınırı:** Kamuflajın bütün otistik bireylerde bulunduğu veya tek başına tanı koydurduğu iddia edilmemeli; araştırma örneklemleri sınırlıdır.

### Postpartum intruzif düşünce ayrımına özgü kanıt

NICE CG192 tek başına obsesif intruzif düşünceler ile zarar verme niyeti ayrımının bütün detaylarını kapsamaz. Bu alt bölüm için ayrıca CANMAT (2024) *Clinical Practice Guideline for the Management of Perinatal Mood, Anxiety, and Related Disorders* — https://pmc.ncbi.nlm.nih.gov/articles/PMC11985483/ ; ve Brok EC et al. (2017) *Infant-Related Intrusive Thoughts of Harm in the Postpartum Period: A Critical Review*, J Clin Psychiatry, DOI: 10.4088/JCP.16r11083 — https://pubmed.ncbi.nlm.nih.gov/28742290/ kullanılır. **Kanıt sınırı:** İstemsiz, ego-distonik intruzif düşünceler çoğunlukla düşük davranışsal zarar riski taşırken, niyet/psikoz/işlevsel bozulma/koruyucu faktörler her zaman ayrı klinik değerlendirmeye tabidir.

**Dış literatür kontrolü tarihi:** 23 Aralık 2026. Kaynak linkleri bilimsel iddialara özgül eşlenmiştir. Yeni bir ilaç ruhsatlandırma veya doz bilgisi içermeyen sayfalar için KÜB taraması gerekmez; ilaçlı içerikte ülkeye göre resmî ürün bilgisi doğrulanmalıdır.
