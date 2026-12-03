// scripts/build-cpanel.ts
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

console.log('\n======================================================');
console.log('PSYCHDS - cPanel Dağıtım Paketi Hazırlayıcı');
console.log('======================================================\n');

// 1. Validate all JSON files in the workspace
console.log('[1/5] JSON ve Yapılandırma Dosyaları Doğrulanıyor...');
const jsonFiles = ['package.json', 'metadata.json', 'tsconfig.json'];
jsonFiles.forEach(file => {
  const filePath = path.resolve(rootDir, file);
  if (fs.existsSync(filePath)) {
    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      JSON.parse(content);
      console.log(`  [✓] ${file} geçerli JSON formatında.`);
    } catch (err: any) {
      console.error(`  [✗] ${file} HATALI JSON:`, err.message);
      process.exit(1);
    }
  }
});

// 2. Generate latest sitemap
console.log('\n[2/5] sitemap.xml ve robots.txt güncelleniyor...');
try {
  execSync('npx tsx scripts/generate-sitemap.ts', { cwd: rootDir, stdio: 'inherit' });
} catch (e) {
  console.warn('  [!] sitemap.ts çalıştırılamadı, mevcut sitemap kullanılacak.');
}

// 3. Build Vite Production Bundle
console.log('\n[3/5] Vite Production Bundle Derleniyor (npm run build)...');
try {
  execSync('npx vite build', { cwd: rootDir, stdio: 'inherit' });
  console.log('  [✓] dist/ başarıyla üretildi.');
} catch (err: any) {
  console.error('  [✗] Derleme hatası:', err.message);
  process.exit(1);
}

// 4. Ensure .htaccess is in dist/
console.log('\n[4/5] cPanel .htaccess ve Yönlendirme Kuralları Kontrol Ediliyor...');
const publicHtaccess = path.resolve(rootDir, 'public/.htaccess');
const distHtaccess = path.resolve(rootDir, 'dist/.htaccess');

if (fs.existsSync(publicHtaccess)) {
  fs.copyFileSync(publicHtaccess, distHtaccess);
  console.log('  [✓] dist/.htaccess dosyası yerleştirildi.');
} else {
  console.error('  [✗] public/.htaccess bulunamadı!');
}

// 5. Create clean `dist-cpanel` export folder
console.log('\n[5/5] cPanel Doğrudan Yükleme Klasörü (dist-cpanel) Oluşturuluyor...');
const distDir = path.resolve(rootDir, 'dist');
const cpanelDir = path.resolve(rootDir, 'dist-cpanel');

if (fs.existsSync(cpanelDir)) {
  fs.rmSync(cpanelDir, { recursive: true, force: true });
}
fs.mkdirSync(cpanelDir, { recursive: true });

// Copy all files recursively from dist to dist-cpanel
function copyDirRecursive(src: string, dest: string) {
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

copyDirRecursive(distDir, cpanelDir);

// Also create visible backup of .htaccess as htaccess_backup.txt (since cPanel File Manager sometimes hides dotfiles by default)
fs.copyFileSync(distHtaccess, path.resolve(cpanelDir, 'htaccess_yedek.txt'));

// Create a simple, step-by-step instruction text file inside dist-cpanel
const cpanelReadme = `================================================================================
PSYCHDS - CPANEL / PUBLIC_HTML KURULUM TALİMATI
================================================================================

Bu klasör ("dist-cpanel"), cPanel veya herhangi bir Apache/LiteSpeed web sunucusunda
çalışmak üzere hazır optimize edilmiş statik üretim paketidir.

NASIL YÜKLENİR?
1. cPanel hesabınıza giriş yapın.
2. "Dosya Yöneticisi" (File Manager) menüsünü açın.
3. "public_html" (veya sitenizin bağlı olduğu ana dizin) klasörüne girin.
4. Bu klasörün ("dist-cpanel") içindeki TÜM DOSYALARI (assets, index.html, sitemap.xml,
   robots.txt ve .htaccess) public_html içine yükleyin.

ÖNEMLİ:
- Dosya Yöneticisinde ".htaccess" dosyasını göremiyorsanız, sağ üstteki "Ayarlar"
  (Settings) butonuna tıklayıp "Gizli Dosyaları Göster (show dotfiles)" seçeneğini açın.
- Eğer sunucunuz .htaccess dosyasını gizlediyse, klasördeki "htaccess_yedek.txt" dosyasının
  adını ".htaccess" olarak değiştirin. Bu dosya olmadan alt sayfalar (örn: /bireysel/hastaliklar)
  yenilendiğinde 404 hatası verir.

YENİ DOMAIN'E GEÇECEĞİNİZ ZAMAN:
Terminalde veya bilgisayarınızda şu komutu çalıştırarak tüm linkleri ve sitemap'i tek seferde güncelleyebilirsiniz:
  npm run set-domain https://yeni-domaininiz.com
Ardından tekrar:
  npm run build:cpanel
çalıştırıp yeni "dist-cpanel" dosyalarını yüklemeniz yeterlidir.

Hazırlayan: Dr. Doğuş Sönmez Psikiyatri Portalı
================================================================================
`;

fs.writeFileSync(path.resolve(cpanelDir, 'CPANEL_KURULUM.txt'), cpanelReadme, 'utf-8');

console.log('\n======================================================');
console.log('✓ BAŞARILI! "dist-cpanel" klasörü hazırlandı.');
console.log('======================================================');
console.log(`Klasör Yolu: ${cpanelDir}`);
console.log('\nİçerik:');
console.log(' - .htaccess (Apache SPA Yönlendirme & Gzip Sıkıştırma)');
console.log(' - htaccess_yedek.txt (Gizli dosya göremeyenler için yedek)');
console.log(' - index.html (SEO Başlıkları & Schema.org JSON-LD)');
console.log(' - sitemap.xml (153 İndekslenebilir Sayfa)');
console.log(' - robots.txt');
console.log(' - assets/ (CSS, JS, Fontlar)');
console.log(' - CPANEL_KURULUM.txt (Adım Adım Kurulum Kılavuzu)\n');
