import React, { useState, useEffect } from 'react';
import {
  Brain,
  Sparkles,
  Search,
  BookOpen,
  Compass,
  ArrowRight,
  Shield,
  Layers,
  Heart,
  Eye,
  RefreshCw,
  Clock,
  ChevronRight,
  ChevronLeft,
  AlertCircle,
  HelpCircle,
  UserCheck,
  Bookmark,
  BookmarkCheck,
  X
} from 'lucide-react';
import { isFavorite, toggleFavorite } from '../utils/userPreferences';
import { updateRouteUrl, syncSeoMetadata } from '../utils/navigation';

interface PsychInsight {
  id: number;
  title: string;
  concept: string;
  category: 'Savunma Mekanizmaları' | 'İlişkiler & Aktarım' | 'İç Dünya & Ego' | 'Gelişim & Ebeveynlik';
  summary: string;
  realLifeExample: string;
  practicalInsight: string;
}

interface PsychodynamicsViewProps {
  initialArticleId?: number;
}

export const PsychodynamicsView: React.FC<PsychodynamicsViewProps> = ({
  initialArticleId
}) => {
  // Two sub-modes requested by user:
  // 1. Toplum için psikodinamik (20 temel bilgi & içgörü)
  // 2. Profesyoneller için psikodinamik (içerik koyma henüz - placeholder)
  const [subPortal, setSubPortal] = useState<'public' | 'professional'>('public');

  // Search & category filter for the 20 public insights
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<number | null>(1);
  const [readerArticleId, setReaderArticleId] = useState<number | null>(() => {
    return initialArticleId && initialArticleId >= 1 && initialArticleId <= 20 ? initialArticleId : null;
  });
  const [favUpdateTrigger, setFavUpdateTrigger] = useState(0);

  useEffect(() => {
    if (initialArticleId && initialArticleId >= 1 && initialArticleId <= 20) {
      setReaderArticleId(initialArticleId);
    }
  }, [initialArticleId]);

  const openReader = (id: number) => {
    setReaderArticleId(id);
    updateRouteUrl({ portal: 'psychodynamic', targetId: String(id) });
    syncSeoMetadata({ portal: 'psychodynamic', targetId: String(id) });
  };

  const closeReader = () => {
    setReaderArticleId(null);
    updateRouteUrl({ portal: 'psychodynamic' });
    syncSeoMetadata({ portal: 'psychodynamic' });
  };

  useEffect(() => {
    const handleFavUpdate = () => setFavUpdateTrigger(prev => prev + 1);
    window.addEventListener('psychds_favorites_updated', handleFavUpdate);
    return () => window.removeEventListener('psychds_favorites_updated', handleFavUpdate);
  }, []);

  const publicInsights: PsychInsight[] = [
    {
      id: 1,
      title: 'Bilinçdışı ve Buzdağı: Bizi Yöneten Görünmez Akıntılar',
      concept: 'Bilinçdışı Zihin (Freud)',
      category: 'İç Dünya & Ego',
      summary: 'Gündelik kararlarımızın, ani öfkelerimizin ve ısrarlı tercihlerimizin büyük bir kısmı bilincimizin farkında olmadığı arzu, korku ve anılardan beslenir. Buzdağının suyun üstündeki kısmı günlük mantığımız, altındaki devasa kütle ise bilinçdışımızdır.',
      realLifeExample: 'Mantıken size çok iyi davranan birinden sebepsizce soğumanız veya size zarar vereceğini bildiğiniz kişilere açıklanamaz bir çekim duymanız.',
      practicalInsight: '"Neden böyle hissettim?" sorusunu hemen mantığa büründürmek yerine, geçmişte bu duygunun size kimi veya neyi hatırlattığını sorgulayın.'
    },
    {
      id: 2,
      title: 'Çocukluk Şablonları: Yetişkin İlişkilerinde Sahnelenen Eski Oyunlar',
      concept: 'İçsel Nesne İlişkileri & Bağlanma',
      category: 'Gelişim & Ebeveynlik',
      summary: 'Çocukken anne-baba ve bakım verenlerle kurduğumuz ilişki biçimi, zihnimize bir "ilişki şablonu" olarak kazınır. Büyüdüğümüzde bu tanıdık iklimi (sevgi dolu veya ihmalkar) farkında olmadan partnerlerimizde ararız.',
      realLifeExample: 'Sürekli eleştiren bir ebeveynle büyüyen birinin, eşinin en ufak uyarısında aşırı savunmaya geçmesi veya onay bağımlısı olması.',
      practicalInsight: 'Eşinizle ya da bir arkadaşınızla yaşadığınız yoğun bir çatışmada durun: "Şu an gerçekten onunla mı tartışıyorum, yoksa geçmişteki bir ebeveynimle mi?"'
    },
    {
      id: 3,
      title: 'Bölme (Splitting): İnsanları Melek ya da Şeytan Yapmak',
      concept: 'Bölme Savunma Mekanizması',
      category: 'Savunma Mekanizmaları',
      summary: 'Bir insanı aynı anda hem iyi hem kusurlu yönleriyle bir bütün olarak kabul edememe halidir. Zihin karmaşıklıktan ve hayal kırıklığından kaçmak için insanları "kusursuz kurtarıcı" veya "tamamen kötü ve zalim" diye iki uca böler.',
      realLifeExample: 'Yeni tanıştığınız birini ilk haftalarda göklere çıkarıp övmek, en ufak bir hatasında ise anında "en güvenilmez insan" ilan edip silmek.',
      practicalInsight: 'Hiç kimse yüzde yüz kusursuz ya da yüzde yüz kötü değildir. Sevdiğiniz birinin kusurunu gördüğünüzde, onun iyi yanlarını da aynı resimde tutmaya gayret edin.'
    },
    {
      id: 4,
      title: 'Yansıtma (Projeksiyon): "Bende Yok, Sende Var"',
      concept: 'Yansıtma Mekanizması',
      category: 'Savunma Mekanizmaları',
      summary: 'Kendimizde kabul etmekten utandığımız, egomuzu tehdit eden arzu, kusur, öfke ya da haset duygularını bilinçdışı olarak karşımızdaki insana mal etme durumudur.',
      realLifeExample: 'İçten içe karşı tarafa kızgın ve soğuk olan birinin, sürekli eşine "Sen bana kızgınsın, benden uzaklaşıyorsun değil mi?" diye ısrar etmesi.',
      practicalInsight: 'Bir insanda sizi orantısız şekilde öfkelendiren bir özellik varsa, kendinize dürüstçe sorun: "Bu özelliğin bir kırıntısı bende de var olabilir mi?"'
    },
    {
      id: 5,
      title: 'Yansıtmalı Özdeşim: Karşı Tarafa Duyguyu Yaşatma Sanatı',
      concept: 'Yansıtmalı Özdeşim (Melanie Klein)',
      category: 'Savunma Mekanizmaları',
      summary: 'Kendi içimizdeki yoğun çaresizlik, değersizlik veya öfkeyi taşıyamayıp, karşımızdaki insanın da tam olarak öyle hissetmesini sağlayacak söz ve tavırlar sergilemektir.',
      realLifeExample: 'İçten içe yoğun yetersizlik hisseden bir yöneticinin, çalışanını o kadar mikro-yönetimle boğması ki sonunda çalışanın kendini yetersiz hissedip hata yapması.',
      practicalInsight: 'Birinin yanındayken durup dururken içinizde sebepsiz bir yoğun suçluluk ya da çaresizlik peydah oluyorsa, bu duygu sizin değil, karşı tarafın size aktardığı bir yük olabilir.'
    },
    {
      id: 6,
      title: 'Yer Değiştirme (Displacement): Gücünün Yettiğine Çıkışmak',
      concept: 'Yer Değiştirme Savunması',
      category: 'Savunma Mekanizmaları',
      summary: 'Asıl tehdit oluşturan veya korkulan kişiye ifade edilemeyen öfke ve gerilimin, daha az tehlikeli ve gücümüzün yettiği bir hedefe yönlendirilmesidir.',
      realLifeExample: 'İş yerinde haksız yere azar işiten birinin sesini çıkaramayıp, akşam eve gelince eşine ya da çocuğuna ufacık bir dağınıklık yüzünden parlaması.',
      practicalInsight: 'Ani ve orantısız öfke patlamalarında kendinize sorun: "Bu öfkenin asıl adresi gerçekten burası mı, yoksa daha önce başka bir yerde sustum mu?"'
    },
    {
      id: 7,
      title: 'Yüceltme (Sublimation): Dürtüleri Sanata ve Başarıya Dönüştürmek',
      concept: 'Matür (Olgun) Savunma',
      category: 'Savunma Mekanizmaları',
      summary: 'Yıkıcı, agresif veya kaygı verici içsel enerjilerin toplumsal olarak üretken, yaratıcı ve takdir gören alanlara (sanat, spor, cerrahi, bilim) kanalize edilmesidir.',
      realLifeExample: 'Yoğun içsel keder ve yas yaşayan bir yazarın bu duyguyu edebiyat şaheserine dönüştürmesi; yüksek agresyon potansiyeli olan birinin disiplinli bir dövüş sporcusu olması.',
      practicalInsight: 'Zorlayıcı duyguları bastırmaya çalışmak yerine, onlara üretici bir form verin: yazın, üretin, çizin veya bedeninizi terletin.'
    },
    {
      id: 8,
      title: 'Bastırma vs. İnkar: Görmezden Gelmenin Ağır Bedeli',
      concept: 'Represyon & Denial',
      category: 'Savunma Mekanizmaları',
      summary: 'Acı veren gerçekleri ya da duyguları hiç yaşanmamış gibi bilinçten kovmak (bastırma) veya gözümüzün önündeki apaçık gerçeği reddetmektir (inkar). Bastırılan hiçbir şey ölmez; kılık değiştirip belirti olarak geri döner.',
      realLifeExample: 'Ciddi bir sağlık sorununu ya da eşinin aldattığını gösteren somut delilleri "yok canım, kuruntu yapıyorum" diyerek yıllarca görmezden gelmek.',
      practicalInsight: 'Gerçekle yüzleşmek anlık bir acı verir; gerçeği inkar etmek ise bir ömür süren kronik bir kaygı ve tükenmişlik yaratır.'
    },
    {
      id: 9,
      title: 'Gölge Arketipi: Kendimizden Gizlediğimiz Karanlık Güç',
      concept: 'Gölge (Carl Gustav Jung)',
      category: 'İç Dünya & Ego',
      summary: 'Kişiliğimizin toplumca ya da ailemizce onaylanmayacağı için bodruma kilitlediğimiz yanlarıdır (hırs, saldırganlık, kıskançlık, cinsellik). Gölgeyle yüzleşmeyen insan kendini "fazla iyi" sanır ama gölgesi tarafından yönetilir.',
      realLifeExample: '"Ben asla kimseyi kıskanmam, hiç kimsede gözüm yoktur" diyen birinin başkalarının başarılarını sürekli küçümsemesi ve alay etmesi.',
      practicalInsight: 'İçinizdeki karanlık ve bencil tarafları kabul edin. Onları kabul etmek o şekilde davranacağınız anlamına gelmez; aksine onları kontrol edebilmenizi sağlar.'
    },
    {
      id: 10,
      title: 'Günlük Hayatta Aktarım: Eski Hayaletleri Yeni İnsanlara Giydirmek',
      concept: 'Transference (Aktarım)',
      category: 'İlişkiler & Aktarım',
      summary: 'Geçmişteki önemli figürlere (anne, baba, öğretmen) karşı duyulan sevgi, nefret veya korkuyu, bugün hayatımıza giren insanlara (patron, hekim, eş) yansıtmamızdır.',
      realLifeExample: 'Otoriter ve katı bir babayla büyüyen birinin, işe yeni gelen ılımlı erkek müdüründen sebepsizce korkması ve onun yanında kekelemesi.',
      practicalInsight: 'Karşınızdaki insana verdiğiniz duygusal tepki mevcut durumun boyutunu aşıyorsa, ona geçmişten gelen bir ebeveyn kostümü giydirmiş olabilirsiniz.'
    },
    {
      id: 11,
      title: 'İçsel Eleştirmen: Kafamızın İçindeki Acımasız Yargıç',
      concept: 'Katı Süperego (Freud)',
      category: 'İç Dünya & Ego',
      summary: 'Çocuklukta içselleştirdiğimiz talepkar, yargılayıcı ve cezalandırıcı ebeveyn sesleridir. Ne yaparsak yapalım "yetmedi, daha iyi olmalıydın, bir hiçsin" diyerek kişiyi depresyon ve tükenmişliğe iter.',
      realLifeExample: 'Büyük bir başarı elde ettikten hemen sonra sevinememek; "bu sadece şanstı, yakında rezil olacaksın" hissiyle boğuşmak.',
      practicalInsight: 'Bu acımasız ses sizin kendi öz sesiniz değil; çocukken duyduğunuz ve ezberlediğiniz seslerin toplamıdır. Onu fark edin ve "Şu an bana haksızlık ediyorsun" deyin.'
    },
    {
      id: 12,
      title: '"Yeterince İyi Ebeveyn": Kusursuzluk İllüzyonunu Yıkmak',
      concept: 'Good Enough Mother (Donald Winnicott)',
      category: 'Gelişim & Ebeveynlik',
      summary: 'Çocuğun sağlıklı büyümesi için kusursuz, her an her ihtiyaca koşan bir ebeveyne değil; şefkatli ama zaman zaman küçük hayal kırıklıklarına alan tanıyan "yeterince iyi" bir ebeveyne ihtiyacı vardır.',
      realLifeExample: 'Bebeğinin her ağlamasında kendini suçlayan ve mükemmel olmaya çalışırken panik atak yaşayan ebeveynin rahatlaması.',
      practicalInsight: 'Kusursuz ebeveynlik çocuğu hayatın gerçeklerine karşı kırılgan yapar. Önemli olan hiç hata yapmamak değil; hatadan sonra ilişkiyi onarabilmektir.'
    },
    {
      id: 13,
      title: 'Geçiş Nesnesi: İç Dünya ile Dış Gerçeklik Arasındaki Güvenli Köprü',
      concept: 'Transitional Object (Winnicott)',
      category: 'Gelişim & Ebeveynlik',
      summary: 'Çocuğun anneden ayrışırken güvende hissetmek için sarıldığı battaniye veya oyuncak ayı; içsel güvenlik hissini dış dünyadaki bir nesneye bağlama sürecidir. Yetişkinlikte de semboller, ritüeller ve kitaplar bu işlevi görür.',
      realLifeExample: 'Zor bir yolculuğa çıkarken anneannenin hediye ettiği yüzüğü takmak; stresli zamanlarda sevilen bir kafenin köşesinde kahve içmek.',
      practicalInsight: 'Kendi güvenli alanlarınızı ve ruhunuza iyi gelen nesneleri küçümsemeyin; onlar zihninizin sığınağıdır.'
    },
    {
      id: 14,
      title: 'Sahte Kendilik vs. Gerçek Kendilik: Başkalarını Memnun Etme Maskesi',
      concept: 'False Self vs. True Self (Winnicott)',
      category: 'İç Dünya & Ego',
      summary: 'Ebeveynlerinin ve çevresinin sevgisini kaybetmemek için gerçek duygularını (öfke, yaramazlık, hüzün) saklayıp "örnek çocuk" rolü oynamak. Yıllar sonra kişi kim olduğunu ve ne istediğini unutur.',
      realLifeExample: '"Herkes beni çok kibar ve uyumlu bilir ama içimde koca bir boşluk var, kimse gerçek beni tanımıyor" diyen başarılı bir profesyonel.',
      practicalInsight: 'Sırf başkaları rahatsız olmasın diye kaç kere "hayır" diyemediniz? Gerçek kendiliğinize nefes alma alanı açın; sevilmeme riskini göze alın.'
    },
    {
      id: 15,
      title: 'Yas ve Melankoli: Kaybı Bırakabilmek ile Kendini Cezalandırmak',
      concept: 'Mourning and Melancholia (Freud)',
      category: 'İç Dünya & Ego',
      summary: 'Sağlıklı yasta dünya boşalır (kaybedilen kişinin yokluğu acıtır); melankolide (depresyonda) ise kişinin kendisi boşalır ve değersizleşir. Kaybedilen nesneye duyulan gizli öfke kişinin kendi içine döner.',
      realLifeExample: 'Ayrılık sonrası "O gitti, çok üzgünüm" demek (yas) yerine "Ben zaten sevilmeye layık değilim, her şeyi ben mahvettim" demek (melankoli).',
      practicalInsight: 'Bir kayıptan sonra kendinize yönelik acımasız suçlamalar hissediyorsanız, aslında giden kişiye duyduğunuz ifade edilmemiş bir kırgınlık olabilir.'
    },
    {
      id: 16,
      title: 'Karşı-Bağımlılık (Counter-dependency): Yakınlıktan Kaçış Kalkanı',
      concept: 'Kaçıngan Bağlanma Savunması',
      category: 'İlişkiler & Aktarım',
      summary: 'Aşırı bağımsızlık, "bana kimse lazım değil" tavrı aslında derin bir terk edilme ve boğulma korkusunun zırhıdır. Kırılgan olmaktan o kadar korkulur ki kimsenin yaklaşmasına izin verilmez.',
      realLifeExample: 'İlişki ciddileşip duygusal derinlik kazandığı anda bahaneler uydurup partnerinden soğumak ve uzaklaşmak.',
      practicalInsight: 'Bağımsızlık erdemdir; ancak duvar örmek özgürlük değil, korkunun hapishanesidir. Güvenli insanlara karşı kırılganlığınızı açmayı deneyin.'
    },
    {
      id: 17,
      title: 'Tekrarlama Zorlantısı: Eski Yarayı Yeniden Açma Takıntısı',
      concept: 'Repetition Compulsion (Freud)',
      category: 'İlişkiler & Aktarım',
      summary: 'Zihnin çocuklukta çözemediği acı verici bir durumu, "bu kez üstesinden geleceğim ve senaryoyu değiştireceğim" bilinçdışı umuduyla benzer insanlarla tekrar tekrar sahnelemesidir.',
      realLifeExample: 'Kendisini ihmal eden babanın sevgisini kazanamamış bir kadının, hayatı boyunca kendisine mesafeli ve ilgisiz erkeklere aşık olup onların sevgisini kazanmaya çabalaması.',
      practicalInsight: 'Hep aynı tip insanlarla aynı sonu yaşıyorsanız, sorun talihsizlik değil; bilinçdışınızın yarım kalmış eski bir hesabı kapatma çabasıdır.'
    },
    {
      id: 18,
      title: 'Haset vs. Kıskançlık: Başkasının İyiliğini Tahrip Etme Dürtüsü',
      concept: 'Envy and Gratitude (Melanie Klein)',
      category: 'İç Dünya & Ego',
      summary: 'Kıskançlık "onda olan bende de olsun" derken; haset "bende yoksa onda da olmasın, bozulsun" der. Haset, kişinin kendi içindeki yetersizliğin acısını dindirmek için başkasının güzelliğini lekeleme arzusudur.',
      realLifeExample: 'Çok başarılı bir arkadaşının ödül aldığını duyduğunda samimi sevinememek; arkasından "zaten torpili vardı" diyerek o başarıyı itibarsızlaştırmak.',
      practicalInsight: 'Haset hissettiğinizi yakaladığınızda kendinizi yargılamayın; bu hissinizin ardında yatan kendi eksiklik ve doyumsuzluk yaranıza şefkatle bakın.'
    },
    {
      id: 19,
      title: 'Somatizasyon: Söylenemeyen Sözlerin Beden Diline Dönüşmesi',
      concept: 'Psikosomatik Dönüşüm',
      category: 'Savunma Mekanizmaları',
      summary: 'Zihnin yüzleşemediği, dile dökemediği ve ağlayamadığı acıların beden üzerinden migren, boyun sertliği, mide krampları veya fibromiyalji olarak konuşmasıdır.',
      realLifeExample: 'Haftalardır sınır çizemediği bir aile krizinin ortasında olan birinin, hiçbir fiziksel sebep bulunamayan şiddetli mide ağrıları yaşaması.',
      practicalInsight: 'Bedeniniz sebepsizce alarm veriyorsa kendinize sorun: "Eğer bu ağrım konuşabilseydi ve dürüstçe bir cümle söyleseydi, kime ne söylerdi?"'
    },
    {
      id: 20,
      title: 'İçgörü ve İyileşme: Otomatik Pilotu Kapatıp Seçme Özgürlüğü',
      concept: 'Psikodinamik İçgörü (Insight)',
      category: 'İç Dünya & Ego',
      summary: 'İçgörü kazanmak geçmişi bir çırpıda silip atmaz; ancak bizi yöneten görünmez ipleri görünür kılar. Freud\'un dediği gibi: "İd\'in olduğu yerde Ego var olacaktır." Yani otomatik tepkiler yerini bilinçli seçimlere bırakır.',
      realLifeExample: 'Eskiye ait bir öfke tetiğiyle karşılaştığında anında bağırmak yerine durup: "Şu an içimdeki çocuk korktu, ama ben artık bir yetişkinim" diyebilmek.',
      practicalInsight: 'Kendinizi anlamak bir suçlama süreci değil, kendi hikayenizin efendisi olma yolculuğudur.'
    }
  ];

  const filteredInsights = publicInsights.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.concept.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.realLifeExample.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-4 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-4">
      {/* Portal Header */}
      <div className="bg-white dark:bg-[#111215] border border-neutral-200/90 dark:border-neutral-800 rounded-2xl p-5 sm:p-6 shadow-2xs transition-colors">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs font-mono font-bold text-neutral-800 dark:text-neutral-200 uppercase tracking-wide">
              <Brain className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
              <span>3. Portal: Psikodinamik Yaklaşım</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white font-display tracking-tight">
              Bilinçdışı, Ego Savunmaları ve İnsan Doğası
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-2xl leading-relaxed">
              Freud, Melanie Klein, Donald Winnicott ve Carl Gustav Jung ekollerinden hareketle insan zihninin görünmez dinamikleri.
            </p>
          </div>

          {/* Sub-portal Selector (Toplum vs Profesyonel) */}
          <div className="flex items-center bg-neutral-100 dark:bg-neutral-900 p-1 rounded-xl border border-neutral-200 dark:border-neutral-800 w-full sm:w-auto shrink-0 shadow-2xs overflow-x-auto scrollbar-none">
            <button
              type="button"
              onClick={() => setSubPortal('public')}
              className={`min-h-[44px] flex-1 sm:flex-none px-3.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 shrink-0 ${
                subPortal === 'public'
                  ? 'bg-white dark:bg-neutral-800 text-neutral-950 dark:text-white font-bold shadow-xs border border-neutral-200/60 dark:border-neutral-700'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
              }`}
            >
              <Heart className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
              <span>1. Toplum İçin</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-700 font-mono">20 Bilgi</span>
            </button>

            <button
              type="button"
              onClick={() => setSubPortal('professional')}
              className={`min-h-[44px] flex-1 sm:flex-none px-3.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 shrink-0 ${
                subPortal === 'professional'
                  ? 'bg-white dark:bg-neutral-800 text-neutral-950 dark:text-white font-bold shadow-xs border border-neutral-200/60 dark:border-neutral-700'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5 text-neutral-500" />
              <span>2. Profesyoneller İçin</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-neutral-200/60 dark:bg-neutral-700 font-mono text-neutral-600 dark:text-neutral-300">Yakında</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================
          SUB-PORTAL 1: TOPLUM İÇİN PSİKODİNAMİK (20 BİLGİ & İÇGÖRÜ)
          ======================================================== */}
      {subPortal === 'public' && (
        <div className="space-y-4">
          {/* Controls: Search and Categories */}
          <div className="bg-white dark:bg-[#111215] border border-neutral-200/80 dark:border-neutral-800 rounded-xl p-3 sm:p-4 shadow-2xs space-y-3 transition-colors">
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-neutral-500" />
                <input
                  type="text"
                  placeholder="Kavram veya anahtar kelime ara (yansıtma, yas, gölge, ebeveyn)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full min-h-[40px] bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 pl-9 pr-3 py-2 text-xs text-neutral-900 dark:text-white placeholder-neutral-400 rounded-lg focus:outline-none focus:border-neutral-900 dark:focus:border-neutral-400 transition-colors"
                />
              </div>

              {/* Category selector (Horizontally Scrollable on Mobile) */}
              <div className="flex items-center gap-1 overflow-x-auto scrollbar-none pb-0.5 sm:flex-wrap">
                {[
                  { id: 'all', label: 'Tümü (20)' },
                  { id: 'Savunma Mekanizmaları', label: 'Savunmalar' },
                  { id: 'İlişkiler & Aktarım', label: 'İlişkiler' },
                  { id: 'İç Dünya & Ego', label: 'İç Dünya' },
                  { id: 'Gelişim & Ebeveynlik', label: 'Gelişim' }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer shrink-0 whitespace-nowrap ${
                      selectedCategory === cat.id
                        ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 border-neutral-900 dark:border-white shadow-2xs font-bold'
                        : 'bg-neutral-50 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Cards List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredInsights.map((insight) => {
              const isExpanded = expandedId === insight.id;
              const isFav = isFavorite(`psych_${insight.id}`);
              const readingMinutes = Math.max(1, Math.ceil((insight.summary.length + insight.realLifeExample.length + insight.practicalInsight.length) / 450));

              return (
                <div
                  key={insight.id}
                  className="bg-white dark:bg-[#111215] border border-neutral-200/80 dark:border-neutral-800 rounded-2xl p-5 space-y-3 shadow-2xs transition-all flex flex-col justify-between hover:border-neutral-400 dark:hover:border-neutral-700"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                          {insight.id}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-semibold border border-neutral-200 dark:border-neutral-700">
                          {insight.concept}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-neutral-400" />
                          <span>~{readingMinutes} dk</span>
                        </span>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite({
                              id: `psych_${insight.id}`,
                              title: insight.title,
                              subtitle: insight.concept,
                              category: insight.category,
                              portal: 'psychodynamic',
                              targetId: String(insight.id)
                            });
                          }}
                          className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                            isFav 
                              ? 'bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300 border-purple-300 dark:border-purple-800' 
                              : 'text-neutral-400 hover:text-neutral-900 dark:hover:text-white border-transparent'
                          }`}
                          title={isFav ? 'Sabitlerden Kaldır' : 'Sabitle / Favoriye Ekle'}
                        >
                          {isFav ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>

                    <h3 className="text-sm font-bold text-neutral-900 dark:text-white tracking-tight leading-snug font-display">
                      {insight.title}
                    </h3>

                    <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                      {insight.summary}
                    </p>
                  </div>

                  {/* Actions & Expandable Drawer */}
                  <div className="space-y-2 pt-2 border-t border-neutral-100 dark:border-neutral-800">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : insight.id)}
                        className="flex items-center gap-1 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white py-1 cursor-pointer"
                      >
                        <span>{isExpanded ? 'Örneği Gizle' : 'Günlük Hayat Örneği'}</span>
                        <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                      </button>

                      <button
                        type="button"
                        onClick={() => setReaderArticleId(insight.id)}
                        className="px-2.5 py-1 text-[11px] font-bold text-neutral-900 dark:text-white bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 rounded-lg transition-colors cursor-pointer"
                      >
                        Okuma Modu
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="space-y-2 pt-1 text-xs animate-in fade-in duration-150">
                        <div className="p-3 bg-neutral-50 dark:bg-neutral-900/70 border border-neutral-200/80 dark:border-neutral-800 rounded-xl space-y-1">
                          <span className="text-[10px] font-mono uppercase font-bold text-neutral-700 dark:text-neutral-300 flex items-center gap-1.5">
                            <Eye className="w-3 h-3 text-neutral-600 dark:text-neutral-400" />
                            <span>Gündelik Yaşamdan Bir Kesit:</span>
                          </span>
                          <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed italic">
                            "{insight.realLifeExample}"
                          </p>
                        </div>

                        <div className="p-3 bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200/70 dark:border-purple-900/60 rounded-xl space-y-1">
                          <span className="text-[10px] font-mono uppercase font-bold text-purple-900 dark:text-purple-300 flex items-center gap-1.5">
                            <Sparkles className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                            <span>Bunu Fark Ettiğinizde Ne Yapabilirsiniz?</span>
                          </span>
                          <p className="text-xs text-neutral-800 dark:text-neutral-200 leading-relaxed font-medium">
                            {insight.practicalInsight}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================
          SUB-PORTAL 2: PROFESYONELLER İÇİN PSİKODİNAMİK
          ======================================================== */}
      {subPortal === 'professional' && (
        <div className="bg-white dark:bg-[#111215] border border-neutral-200/90 dark:border-neutral-800 rounded-2xl p-8 sm:p-12 text-center space-y-5 shadow-2xs transition-colors">
          <div className="w-14 h-14 rounded-2xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center mx-auto text-neutral-800 dark:text-neutral-200 shadow-xs">
            <Clock className="w-7 h-7 text-neutral-700 dark:text-neutral-300" />
          </div>

          <div className="max-w-lg mx-auto space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 text-xs font-mono font-bold uppercase tracking-wider">
              Hazırlık Aşamasında • Çok Yakında
            </span>

            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white font-display">
              Profesyoneller İçin İleri Psikodinamik Portalı
            </h2>

            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Bu bölüm klinisyenler, psikiyatristler ve psikoterapistler için hazırlanmaktadır. 
              İçerik planlaması ve yapılandırması tamamlandığında yayına açılacaktır.
            </p>
          </div>

          {/* Planned topics preview badge grid */}
          <div className="pt-4 max-w-xl mx-auto border-t border-neutral-100 dark:border-neutral-800">
            <span className="text-[11px] font-mono uppercase font-bold text-neutral-400 dark:text-neutral-500 block mb-3">
              Planlanan Klinik İçerik Başlıkları:
            </span>
            <div className="flex flex-wrap justify-center gap-2">
              {[
                'Kernberg Kişilik Örgütlenmeleri (Nevrotik, Sınırda, Psikotik)',
                'Aktarım Odaklı Terapi (TFP) Protokolleri',
                'Klinik Görüşmede Karşı-Aktarım Yönetimi',
                'Projektif İdentifikasyonun Terapide Çözümlenmesi',
                'Dinamik Vaka Formülasyon Şablonu (McWilliams)',
                'İlkel Savunmaların Yorumlanma Zamanlaması'
              ].map((topic, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 text-[11px] text-neutral-600 dark:text-neutral-400 font-mono"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setSubPortal('public')}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-xs font-bold rounded-xl cursor-pointer transition-all shadow-2xs"
            >
              <Heart className="w-3.5 h-3.5" />
              <span>Toplum İçin Psikodinamik Bölümüne Dön (20 İçgörü)</span>
            </button>
          </div>
        </div>
      )}

      {/* ========================================================
          EDITORIAL READER VIEW MODAL
          ======================================================== */}
      {readerArticleId !== null && (() => {
        const article = publicInsights.find(p => p.id === readerArticleId);
        if (!article) return null;
        const isFav = isFavorite(`psych_${article.id}`);
        const readingMinutes = Math.max(1, Math.ceil((article.summary.length + article.realLifeExample.length + article.practicalInsight.length) / 450));
        const currentIndex = publicInsights.findIndex(p => p.id === readerArticleId);
        const prevArticle = currentIndex > 0 ? publicInsights[currentIndex - 1] : null;
        const nextArticle = currentIndex < publicInsights.length - 1 ? publicInsights[currentIndex + 1] : null;

        return (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-150">
            <div className="bg-white dark:bg-[#111215] border border-neutral-200 dark:border-neutral-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative text-neutral-900 dark:text-white">
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-4">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-xs font-mono font-bold border border-purple-200 dark:border-purple-800">
                    #{article.id} · {article.concept}
                  </span>
                  <span className="text-xs text-neutral-500 font-mono">
                    ~{readingMinutes} dakika okuma
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      toggleFavorite({
                        id: `psych_${article.id}`,
                        title: article.title,
                        subtitle: article.concept,
                        category: article.category,
                        portal: 'psychodynamic',
                        targetId: String(article.id)
                      });
                    }}
                    className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                      isFav 
                        ? 'bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-300 border-purple-300' 
                        : 'text-neutral-400 hover:text-neutral-900 dark:hover:text-white border-neutral-200 dark:border-neutral-700'
                    }`}
                    title={isFav ? 'Sabitlerden Kaldır' : 'Sabitle'}
                  >
                    {isFav ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => setReaderArticleId(null)}
                    className="p-2 text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Main Editorial Content */}
              <div className="space-y-5">
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                    {article.category}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold font-display leading-tight">
                    {article.title}
                  </h2>
                </div>

                <div className="prose dark:prose-invert max-w-none text-sm text-neutral-700 dark:text-neutral-200 leading-relaxed font-sans">
                  <p>{article.summary}</p>
                </div>

                {/* Real-life Case Callout */}
                <div className="p-4 bg-neutral-50 dark:bg-neutral-900 border-l-4 border-purple-500 rounded-r-2xl space-y-1.5">
                  <span className="text-xs font-mono uppercase font-bold text-neutral-700 dark:text-neutral-300 flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                    <span>Gündelik Yaşamdan Gerçekçi Bir Kesit:</span>
                  </span>
                  <p className="text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed italic">
                    "{article.realLifeExample}"
                  </p>
                </div>

                {/* Practical Takeaway Action */}
                <div className="p-4 bg-purple-50/60 dark:bg-purple-950/30 border border-purple-200/80 dark:border-purple-900/60 rounded-2xl space-y-1.5">
                  <span className="text-xs font-mono uppercase font-bold text-purple-900 dark:text-purple-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                    <span>Bunu Fark Ettiğinizde Ne Yapabilirsiniz? (Çözüm Pusulası)</span>
                  </span>
                  <p className="text-xs sm:text-sm text-neutral-800 dark:text-neutral-100 leading-relaxed font-medium">
                    {article.practicalInsight}
                  </p>
                </div>
              </div>

              {/* Navigation Footer */}
              <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between gap-3 text-xs">
                {prevArticle ? (
                  <button
                    type="button"
                    onClick={() => setReaderArticleId(prevArticle.id)}
                    className="flex items-center gap-1.5 px-3 py-2 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 rounded-xl cursor-pointer transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span className="truncate max-w-[150px]">Önceki: #{prevArticle.id}</span>
                  </button>
                ) : <div />}

                {nextArticle && (
                  <button
                    type="button"
                    onClick={() => setReaderArticleId(nextArticle.id)}
                    className="flex items-center gap-1.5 px-3 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 hover:bg-black dark:hover:bg-neutral-100 rounded-xl cursor-pointer transition-colors shadow-2xs font-bold"
                  >
                    <span className="truncate max-w-[150px]">Sonraki: #{nextArticle.id}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
