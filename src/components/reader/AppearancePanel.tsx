import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronsDownUp,
  ChevronsUpDown,
  Copy,
  Highlighter,
  RotateCcw,
  Trash2,
  X
} from 'lucide-react';
import {
  DEFAULT_READER_PREFERENCES,
  ReaderDensity,
  ReaderFontFamily,
  ReaderPreferences,
  ReaderTheme,
  ReaderWidth,
  areReaderPreferencesModified
} from '../../utils/readerPreferences';
import { ReaderHighlight } from '../../utils/readerHighlights';

interface AppearancePanelProps {
  isOpen: boolean;
  isEn: boolean;
  prefs: ReaderPreferences;
  collapsibleCount: number;
  allCollapsed: boolean;
  highlights: ReaderHighlight[];
  onChangePrefs: (next: ReaderPreferences) => void;
  onResetPrefs: () => void;
  onToggleCollapseAll: () => void;
  onJumpToHighlight: (hl: ReaderHighlight) => void;
  onCopyHighlightWithSource: (hl: ReaderHighlight, includeNote: boolean) => Promise<void>;
  onUpdateHighlightNote: (id: string, note: string) => void;
  onRemoveHighlight: (id: string) => void;
  onClearAllHighlights: () => void;
  onClose: () => void;
}

export const AppearancePanel: React.FC<AppearancePanelProps> = ({
  isOpen,
  isEn,
  prefs,
  collapsibleCount,
  allCollapsed,
  highlights,
  onChangePrefs,
  onResetPrefs,
  onToggleCollapseAll,
  onJumpToHighlight,
  onCopyHighlightWithSource,
  onUpdateHighlightNote,
  onRemoveHighlight,
  onClearAllHighlights,
  onClose
}) => {
  const [confirmClear, setConfirmClear] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [includeNoteIds, setIncludeNoteIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!isOpen) {
      setConfirmClear(false);
      setEditingNoteId(null);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const themes: { id: ReaderTheme; label: string; swatch: string }[] = [
    { id: 'default', label: isEn ? 'Site' : 'Varsayılan', swatch: 'bg-[#F7F8F6] border-[#CBD5E1] text-[#0F1C2E]' },
    { id: 'ivory', label: 'Ivory', swatch: 'bg-[#FAF8F3] border-[#E3D9C6] text-[#132033]' },
    { id: 'paper', label: 'Paper', swatch: 'bg-[#F3F1EC] border-[#CFC8B9] text-[#1E242B]' },
    { id: 'midnight', label: 'Midnight', swatch: 'bg-[#0F1724] border-[#2C3E58] text-[#E6ECF5]' },
    { id: 'oled', label: 'OLED', swatch: 'bg-black border-[#2C333F] text-white' }
  ];

  const densities: { id: ReaderDensity; label: string }[] = [
    { id: 'comfortable', label: isEn ? 'Comfortable' : 'Rahat' },
    { id: 'compact', label: isEn ? 'Compact' : 'Kompakt' },
    { id: 'ultra', label: isEn ? 'Ultra Compact' : 'Ultra Kompakt' }
  ];

  const fonts: { id: ReaderFontFamily; label: string }[] = [
    { id: 'default', label: isEn ? 'Auto' : 'Otomatik' },
    { id: 'serif', label: 'Serif' },
    { id: 'sans', label: 'Sans' }
  ];

  const widths: { id: ReaderWidth; label: string }[] = [
    { id: 'narrow', label: isEn ? 'Narrow' : 'Dar' },
    { id: 'optimal', label: isEn ? 'Optimal' : 'İdeal' },
    { id: 'wide', label: isEn ? 'Wide' : 'Geniş' }
  ];

  const modified = areReaderPreferencesModified(prefs);

  return (
    <div
      data-reader-ui="true"
      className="fixed inset-0 z-50 sm:relative sm:inset-auto"
      role="dialog"
      aria-modal="false"
      aria-label={isEn ? 'Reader Appearance Settings' : 'Okuyucu Görünüm Ayarları'}
    >
      {/* Mobile backdrop */}
      <div
        className="fixed inset-0 bg-[#0F1C2E]/35 sm:bg-transparent"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-x-0 bottom-0 sm:absolute sm:inset-x-auto sm:right-0 sm:top-2 sm:bottom-auto w-full sm:w-[360px] max-h-[82dvh] overflow-y-auto bg-white text-[#0F1C2E] border-t sm:border border-[#D5DEE7] rounded-t-2xl sm:rounded-2xl shadow-xl p-4 sm:p-5 space-y-4 z-10 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] sm:pb-5">
        <div className="flex items-center justify-between gap-2 border-b border-[#E9EEF3] pb-2.5">
          <span className="text-xs font-semibold uppercase tracking-wider font-mono text-[#1B2A41]">
            {isEn ? 'Reader Appearance' : 'Okuma Görünümü'}
          </span>
          <div className="flex items-center gap-1.5">
            {modified && (
              <button
                type="button"
                onClick={onResetPrefs}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium text-[#4E616E] hover:text-[#0F1C2E] hover:bg-[#F7F8F6] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{isEn ? 'Reset' : 'Sıfırla'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={isEn ? 'Close appearance panel' : 'Görünüm panelini kapat'}
              className="p-1.5 rounded-lg text-[#4E616E] hover:text-[#0F1C2E] hover:bg-[#F7F8F6] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Reading Themes */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#566A77]">
            {isEn ? 'Reading Theme' : 'Okuma Teması'}
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {themes.map((t) => {
              const active = prefs.theme === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onChangePrefs({ ...prefs, theme: t.id })}
                  aria-pressed={active}
                  className={`min-h-[38px] px-1.5 py-1 rounded-lg border text-[11px] font-medium transition-colors cursor-pointer ${t.swatch} ${
                    active ? 'ring-2 ring-[#1B2A41] ring-offset-1 font-semibold' : ''
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Information Density */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#566A77]">
            {isEn ? 'Information Density' : 'Bilgi Yoğunluğu'}
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {densities.map((d) => {
              const active = prefs.density === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => onChangePrefs({ ...prefs, density: d.id })}
                  aria-pressed={active}
                  className={`min-h-[36px] px-2 py-1 rounded-lg border text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                      : 'bg-[#F7F8F6] text-[#3B4E5C] border-[#D5DEE7] hover:bg-[#E9EEF3]'
                  }`}
                >
                  {d.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Typography Studio */}
        <div className="space-y-2.5 pt-1 border-t border-[#E9EEF3]">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#566A77]">
            {isEn ? 'Typography Studio' : 'Tipografi Stüdyosu'}
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {fonts.map((f) => {
              const active = prefs.fontFamily === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onChangePrefs({ ...prefs, fontFamily: f.id })}
                  aria-pressed={active}
                  className={`min-h-[34px] px-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                      : 'bg-[#F7F8F6] text-[#3B4E5C] border-[#D5DEE7] hover:bg-[#E9EEF3]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="text-[#4E616E]">{isEn ? 'Font Size' : 'Yazı Boyutu'}</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  onChangePrefs({
                    ...prefs,
                    fontSizeScale: Math.max(0.9, Math.round((prefs.fontSizeScale - 0.05) * 100) / 100)
                  })
                }
                disabled={prefs.fontSizeScale <= 0.9}
                aria-label={isEn ? 'Decrease font size' : 'Yazı boyutunu küçült'}
                className="w-8 h-8 rounded-lg border border-[#D5DEE7] bg-[#F7F8F6] text-[#0F1C2E] disabled:opacity-40 cursor-pointer"
              >
                A-
              </button>
              <span className="w-12 text-center font-mono text-[11px] tabular-nums">
                {Math.round(prefs.fontSizeScale * 100)}%
              </span>
              <button
                type="button"
                onClick={() =>
                  onChangePrefs({
                    ...prefs,
                    fontSizeScale: Math.min(1.3, Math.round((prefs.fontSizeScale + 0.05) * 100) / 100)
                  })
                }
                disabled={prefs.fontSizeScale >= 1.3}
                aria-label={isEn ? 'Increase font size' : 'Yazı boyutunu büyüt'}
                className="w-8 h-8 rounded-lg border border-[#D5DEE7] bg-[#F7F8F6] text-[#0F1C2E] disabled:opacity-40 cursor-pointer"
              >
                A+
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="text-[#4E616E]">{isEn ? 'Line Height' : 'Satır Aralığı'}</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  onChangePrefs({
                    ...prefs,
                    lineHeight: Math.max(1.45, Math.round((prefs.lineHeight - 0.05) * 100) / 100)
                  })
                }
                disabled={prefs.lineHeight <= 1.45}
                aria-label={isEn ? 'Decrease line height' : 'Satır aralığını azalt'}
                className="w-8 h-8 rounded-lg border border-[#D5DEE7] bg-[#F7F8F6] text-[#0F1C2E] disabled:opacity-40 cursor-pointer"
              >
                −
              </button>
              <span className="w-12 text-center font-mono text-[11px] tabular-nums">
                {prefs.lineHeight.toFixed(2)}
              </span>
              <button
                type="button"
                onClick={() =>
                  onChangePrefs({
                    ...prefs,
                    lineHeight: Math.min(2.0, Math.round((prefs.lineHeight + 0.05) * 100) / 100)
                  })
                }
                disabled={prefs.lineHeight >= 2.0}
                aria-label={isEn ? 'Increase line height' : 'Satır aralığını artır'}
                className="w-8 h-8 rounded-lg border border-[#D5DEE7] bg-[#F7F8F6] text-[#0F1C2E] disabled:opacity-40 cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-xs text-[#4E616E] block">
              {isEn ? 'Reading Width (Reader Mode)' : 'Okuma Genişliği (Okuma Modu)'}
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {widths.map((w) => {
                const active = prefs.readingWidth === w.id;
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => onChangePrefs({ ...prefs, readingWidth: w.id })}
                    aria-pressed={active}
                    className={`min-h-[34px] px-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                        : 'bg-[#F7F8F6] text-[#3B4E5C] border-[#D5DEE7] hover:bg-[#E9EEF3]'
                    }`}
                  >
                    {w.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Section Collapse / Expand */}
        {collapsibleCount > 0 && (
          <div className="pt-2 border-t border-[#E9EEF3]">
            <button
              type="button"
              onClick={onToggleCollapseAll}
              className="w-full min-h-[38px] px-3 py-1.5 rounded-xl border border-[#D5DEE7] bg-[#F7F8F6] hover:bg-[#E9EEF3] text-xs font-medium text-[#1B2A41] flex items-center justify-between gap-2 cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5">
                {allCollapsed ? (
                  <ChevronsUpDown className="w-3.5 h-3.5" />
                ) : (
                  <ChevronsDownUp className="w-3.5 h-3.5" />
                )}
                <span>
                  {allCollapsed
                    ? isEn
                      ? 'Expand All Sections'
                      : 'Tüm Bölümleri Aç'
                    : isEn
                      ? 'Collapse Non-Safety Sections'
                      : 'Bölümleri Daralt'}
                </span>
              </span>
              <span className="text-[10px] font-mono text-[#566A77]">{collapsibleCount}</span>
            </button>
          </div>
        )}

        {/* Saved Local Highlights Manager */}
        <div className="pt-2 border-t border-[#E9EEF3] space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#566A77] inline-flex items-center gap-1">
              <Highlighter className="w-3 h-3" />
              <span>
                {isEn ? `Local Highlights (${highlights.length})` : `Yerel Vurgular (${highlights.length})`}
              </span>
            </span>
            {highlights.length > 0 && !confirmClear && (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="text-[11px] text-[#8c2d29] hover:underline cursor-pointer"
              >
                {isEn ? 'Clear all' : 'Tümünü sil'}
              </button>
            )}
          </div>

          {confirmClear && (
            <div className="p-2.5 rounded-xl bg-[#fdf3f2] border border-[#ebcbc8] text-xs space-y-2">
              <p className="text-[#8c2d29] font-medium">
                {isEn
                  ? 'Remove all saved highlights and notes for this page?'
                  : 'Bu sayfadaki tüm kayıtlı vurgular ve notlar silinsin mi?'}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClearAllHighlights();
                    setConfirmClear(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#8c2d29] text-white text-[11px] font-semibold cursor-pointer"
                >
                  {isEn ? 'Confirm Clear' : 'Evet, Temizle'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-2.5 py-1 rounded-lg bg-white border border-[#D5DEE7] text-[#3B4E5C] text-[11px] cursor-pointer"
                >
                  {isEn ? 'Cancel' : 'Vazgeç'}
                </button>
              </div>
            </div>
          )}

          {highlights.length === 0 ? (
            <p className="text-[11px] text-[#566A77]">
              {isEn
                ? 'Select any article passage to highlight, copy with source, or save a local private note.'
                : 'Vurgulamak, kaynaklı kopyalamak veya yerel özel not eklemek için makaleden metin seçin.'}
            </p>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto pr-0.5">
              {highlights.map((hl) => {
                const isEditing = editingNoteId === hl.id;
                const includeNote = Boolean(includeNoteIds[hl.id]);
                return (
                  <div
                    key={hl.id}
                    className="p-2.5 rounded-xl bg-[#FAF8F3] border border-[#E3D9C6] text-xs space-y-1.5"
                  >
                    <button
                      type="button"
                      onClick={() => onJumpToHighlight(hl)}
                      className="text-left text-[#0F1C2E] line-clamp-2 hover:underline cursor-pointer w-full"
                    >
                      “{hl.quote}”
                    </button>

                    {hl.note && !isEditing && (
                      <p className="text-[11px] text-[#4E616E] bg-white px-2 py-1 rounded border border-[#E9EEF3]">
                        {hl.note}
                      </p>
                    )}

                    {isEditing && (
                      <div className="space-y-1.5">
                        <textarea
                          value={noteDraft}
                          onChange={(e) => setNoteDraft(e.target.value)}
                          rows={2}
                          maxLength={400}
                          placeholder={isEn ? 'Private local note...' : 'Yerel özel not...'}
                          className="w-full p-1.5 text-xs bg-white border border-[#D5DEE7] rounded-lg"
                        />
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateHighlightNote(hl.id, noteDraft);
                              setEditingNoteId(null);
                            }}
                            className="px-2 py-1 rounded bg-[#1B2A41] text-white text-[11px] cursor-pointer"
                          >
                            {isEn ? 'Save' : 'Kaydet'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingNoteId(null)}
                            className="px-2 py-1 rounded bg-white border border-[#D5DEE7] text-[11px] cursor-pointer"
                          >
                            {isEn ? 'Cancel' : 'İptal'}
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-1 pt-0.5 text-[11px]">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingNoteId(hl.id);
                            setNoteDraft(hl.note || '');
                          }}
                          className="text-[#1B2A41] hover:underline cursor-pointer"
                        >
                          {hl.note ? (isEn ? 'Edit note' : 'Notu düzenle') : isEn ? 'Add note' : 'Not ekle'}
                        </button>
                        {hl.note && (
                          <label className="inline-flex items-center gap-1 text-[#566A77] cursor-pointer">
                            <input
                              type="checkbox"
                              checked={includeNote}
                              onChange={(e) =>
                                setIncludeNoteIds((prev) => ({ ...prev, [hl.id]: e.target.checked }))
                              }
                              className="w-3 h-3"
                            />
                            <span>{isEn ? 'Include note' : 'Notu ekle'}</span>
                          </label>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={async () => {
                            await onCopyHighlightWithSource(hl, includeNote);
                            setCopiedId(hl.id);
                            setTimeout(() => setCopiedId(null), 1600);
                          }}
                          aria-label={isEn ? 'Copy quote with source' : 'Kaynakla kopyala'}
                          className="p-1 rounded hover:bg-white text-[#4E616E] cursor-pointer"
                        >
                          {copiedId === hl.id ? <Check className="w-3.5 h-3.5 text-[#1f5737]" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveHighlight(hl.id)}
                          aria-label={isEn ? 'Remove highlight' : 'Vurguyu kaldır'}
                          className="p-1 rounded hover:bg-white text-[#8c2d29] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          <p className="text-[10px] text-[#687887] leading-snug">
            {isEn
              ? `Stored privately on this device (default theme: ${DEFAULT_READER_PREFERENCES.theme}). Never uploaded or printed automatically.`
              : 'Yalnızca bu cihazda yerel olarak saklanır; otomatik paylaşılmaz veya yazdırılmaz.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AppearancePanel;
