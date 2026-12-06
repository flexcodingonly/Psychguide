import React from 'react';
import { X, ShieldAlert } from 'lucide-react';
import { MedicalBrandLogo } from './MedicalThemeDecorations';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F1C2E]/35 backdrop-blur-xs"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] overflow-hidden rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#D5DEE7] bg-white">
          <div className="flex items-center gap-3">
            <MedicalBrandLogo size="md" showText={false} />
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-xl font-bold tracking-tight text-[#0F1C2E] font-serif">
                  PSİKİYATRİ
                </h2>
                <span className="text-xs text-[#566A77]">·</span>
                <span className="text-xs font-medium text-[#3B4E5C]">
                  Bilgi ve Klinik Destek Platformu
                </span>
              </div>
              <p className="text-xs text-[#566A77] mt-0.5">
                Klinik Psikiyatri ve Psikofarmakoloji Rehberi
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#566A77] hover:text-[#1B2A41] hover:bg-[#E9EEF3] rounded-xl transition-colors cursor-pointer"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Main Statement */}
          <div className="p-5 bg-[#E9EEF3] border border-[#D5DEE7] space-y-2 rounded-2xl">
            <h3 className="font-bold text-[#0F1C2E] text-base font-serif">
              Psikiyatri Bilgi ve Klinik Başvuru Platformu
            </h3>
            <p className="text-sm text-[#3B4E5C] leading-relaxed">
              Maudsley Prescribing Guidelines, Stahl, Kaplan & Sadock, Oxford, DSM-5-TR, APA, WHO ve TPD kılavuzları referans alınarak eğitim, halk sağlığı ve klinik başvuru amacıyla yapılandırılmıştır.
            </p>
          </div>

          {/* Academic References Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl">
              <span className="font-bold text-[#0F1C2E] font-serif text-sm block mb-1">Kaplan & Sadock, Oxford & DSM-5-TR</span>
              <p className="text-[#3B4E5C] leading-relaxed">
                Başlıca psikiyatrik bozuklukların tanı ölçütleri, dışlama kriterleri, belirti süreleri ve ayırıcı tanıları.
              </p>
            </div>

            <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl">
              <span className="font-bold text-[#0F1C2E] font-serif text-sm block mb-1">CANMAT & Maudsley Kılavuzları</span>
              <p className="text-[#3B4E5C] leading-relaxed">
                Birinci ve ikinci basamak tedavi algoritmaları, güçlendirme seçenekleri ve klinik doz aralıkları.
              </p>
            </div>

            <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl">
              <span className="font-bold text-[#0F1C2E] font-serif text-sm block mb-1">İlaç Güvenliliği & CYP450</span>
              <p className="text-[#3B4E5C] leading-relaxed">
                QTc hesaplama, CrCl böbrek doz ayarı, CYP450 izoenzim haritaları ve etkileşim kontrolleri.
              </p>
            </div>

            <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl">
              <span className="font-bold text-[#0F1C2E] font-serif text-sm block mb-1">Klinik Ölçekler &amp; Herkes İçin Psikiyatri</span>
              <p className="text-[#3B4E5C] leading-relaxed">
                PHQ-9, GAD-7, MDQ, Y-BOCS, PC-PTSD-5, CIWA-Ar, MMSE ölçekleri ile herkes için sadeleştirilmiş psikiyatri içerikleri.
              </p>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] text-xs text-[#6b221e] space-y-1.5 rounded-xl">
            <div className="flex items-center gap-1.5 text-[#8c2d29] font-semibold">
              <ShieldAlert className="w-4 h-4 text-[#8c2d29]" />
              <span>Yasal & Tıbbi Bilgilendirme</span>
            </div>
            <p className="leading-relaxed">
              © 2026 PSİKİYATRİ. Yalnızca eğitim, farkındalık ve bilimsel klinik kılavuz referansı amaçlıdır. 
              Doğrudan tıbbi teşhis, konsültasyon veya resmi tedavi kararı yerine geçmez.
            </p>
          </div>

          {/* Author Credit */}
          <div className="pt-3 border-t border-[#D5DEE7] flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-[#3B4E5C]">
              <strong className="text-[#1B2A41] font-semibold">TRPsych Labs</strong>
              <span> (psikiyatri.io · trpsikiyatri.com · trpsikiyatri.org · trpsikiyatri.online) · </span>
              <strong className="text-[#1B2A41] font-semibold">Psikiyatrist &amp; Psikoterapist Dr. Mehmet Doğuş Sönmez</strong>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold bg-[#1B2A41] hover:bg-[#0F1C2E] text-white rounded-xl transition-colors cursor-pointer"
            >
              Kapat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
