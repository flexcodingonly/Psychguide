# 7.5 — Bilimsel kaynakça ve editoryal doğrulama kuyruğu

Bu paket 990 SEO kaybının çözümüne odaklanır; 7.2 bilimsel içerik raporunda kalan sorunları görünmez kılmaz.

1. **Kritik YMYL ve ilaç iddiaları:** `reports/SCI2_REMAINING_HUMAN_REVIEW.csv` içindeki ilaca özgü PK/PD, doz, TİTCK KÜB, geri ödeme, kontrendikasyon, etkileşim ve acil durum iddiaları. İlaç başlığına genel 'CYP450' geri yüklenmeyecek.
2. **Akademik kaynakça:** 42 resmi kılavuz, 54 yan etki referansı, 44 akademik referans ve 36 Phenomena gibi önceki raporda "needs primary source" alanları. Kimlik ve orijinal iddia–kaynak eşleşmesi görülmeden yeni DOI/PMID yazılmaz.
3. **282 genişletilmiş A–Z, 30 rehber, 64 cinsel sağlık, 24 ilaç yan etki makalesi:** kaynağı olmayan klinik iddialar işaretlenmeli; editoryal onay statüsü sahte olarak değiştirilmemeli.
4. **35 lisanslı/valide edilmemiş ölçek:** `scoringEnabled` kilidi korunur; sadece SEO için açılmaz.
5. **Genel tekrarlanan metin:** 103 tekrar kalıbı/345 H1 adayının hepsi hata değildir. Uygunsuz başlık veya sahte klinik iddiayı doğuran yerler **hedefli olarak** düzeltilmeli; global replace yapılmamalı.
6. **Merak 116 TR+EN geliştirme metni:** sadece metni kaldırarak doğrulanmış gibi göstermeyin. Klinik doğruluk ve yayın statüsünü görünür tasarım tercihleriyle birlikte değerlendirin.

### Kapanış kriteri

Kapatılan her kayıt için `path`, eski iddia, yeni iddia, kaynak adı, kaynak URL / DOI/PMID (doğrulanmışsa), klinik gerekçe, karar (FIX/KEEP/REVIEW), kod diff'i ve test sonucu bulunmalı. Bilinmeyenlerin durumu REVIEW kalır; otomatik olarak "verified" sayılmaz.
