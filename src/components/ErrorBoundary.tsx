import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  resetKey?: string | number;
  lang?: 'tr' | 'en';
  compact?: boolean;
  onReturnHome?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  isChunkError: boolean;
}

function detectLanguage(propLang?: 'tr' | 'en'): 'tr' | 'en' {
  if (propLang === 'en' || propLang === 'tr') return propLang;
  if (typeof document !== 'undefined') {
    const docLang = document.documentElement.lang?.toLowerCase();
    if (docLang.startsWith('en')) return 'en';
  }
  if (typeof window !== 'undefined' && window.location.pathname.startsWith('/en')) {
    return 'en';
  }
  return 'tr';
}

function isDynamicImportError(error: Error): boolean {
  const msg = `${error?.name || ''} ${error?.message || ''}`.toLowerCase();
  return (
    msg.includes('chunkloaderror') ||
    msg.includes('loading chunk') ||
    msg.includes('dynamically imported module') ||
    msg.includes('importing a module script failed')
  );
}

interface ReactComponentBase<P, S> {
  readonly props: Readonly<P>;
  state: S;
  setState(
    partialState:
      | Partial<S>
      | ((prevState: Readonly<S>, props: Readonly<P>) => Partial<S> | null)
      | null,
    callback?: () => void
  ): void;
}

const BaseComponent = React.Component as unknown as {
  new <P, S>(props: P): ReactComponentBase<P, S>;
};

export class ErrorBoundary extends BaseComponent<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, isChunkError: false };

  constructor(props: ErrorBoundaryProps) {
    super(props);
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      isChunkError: isDynamicImportError(error)
    };
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, isChunkError: false });
    }
  }

  componentDidCatch(error: Error): void {
    // Log error name/message only; never log patient or clinical inputs or stack internals
    console.error('[TRPsikiyatri ErrorBoundary]', error?.name || 'RenderError');
  }

  private handleReload = () => {
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  private handleRetry = () => {
    this.setState({ hasError: false, isChunkError: false });
  };

  private handleHome = () => {
    this.setState({ hasError: false, isChunkError: false });
    if (this.props.onReturnHome) {
      this.props.onReturnHome();
      return;
    }
    if (typeof window !== 'undefined') {
      const lang = detectLanguage(this.props.lang);
      window.location.assign(lang === 'en' ? '/en' : '/');
    }
  };

  render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const isEn = detectLanguage(this.props.lang) === 'en';
    const title = this.state.isChunkError
      ? isEn
        ? 'Module could not be loaded'
        : 'Sayfa modülü yüklenemedi'
      : isEn
        ? 'An unexpected display error occurred'
        : 'Beklenmeyen bir görüntüleme hatası oluştu';

    const description = this.state.isChunkError
      ? isEn
        ? 'A newer version of this module may be available or your connection was interrupted. Reloading usually restores normal operation.'
        : 'Bu modülün yeni bir sürümü yayınlanmış veya bağlantınız kesilmiş olabilir. Sayfayı yenilemek genellikle sorunu çözer.'
      : isEn
        ? 'The rest of TRPsikiyatri remains available. You can retry loading this section, reload the page, or return to the home portal.'
        : 'TRPsikiyatri platformunun diğer bölümleri kullanılabilir durumdadır. Bu bölümü yeniden deneyebilir, sayfayı yenileyebilir veya ana sayfaya dönebilirsiniz.';

    const wrapperCls = this.props.compact
      ? 'bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 text-center space-y-4 my-4'
      : 'min-h-[60vh] flex items-center justify-center p-6 bg-[#F7F8F6] text-[#0F1C2E]';

    const cardCls = this.props.compact
      ? 'max-w-lg mx-auto space-y-4'
      : 'max-w-lg w-full bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-4 text-center';

    return (
      <div className={wrapperCls} role="alert">
        <div className={cardCls}>
          <div className="text-[11px] font-mono uppercase tracking-[0.09em] text-[#8c2d29] font-semibold">
            {isEn ? 'RECOVERY NOTICE' : 'KURTARMA BİLDİRİMİ'}
          </div>
          <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-[#4E616E] leading-relaxed">
            {description}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={this.handleReload}
              className="min-h-[40px] px-4 py-2 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
            >
              {isEn ? 'Reload Page' : 'Sayfayı Yenile'}
            </button>
            {!this.state.isChunkError && (
              <button
                type="button"
                onClick={this.handleRetry}
                className="min-h-[40px] px-4 py-2 bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-[#0F1C2E] text-xs font-medium rounded-xl transition-colors cursor-pointer"
              >
                {isEn ? 'Try Again' : 'Yeniden Dene'}
              </button>
            )}
            <button
              type="button"
              onClick={this.handleHome}
              className="min-h-[40px] px-4 py-2 bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-[#0F1C2E] text-xs font-medium rounded-xl transition-colors cursor-pointer"
            >
              {isEn ? 'Return Home' : 'Ana Sayfaya Dön'}
            </button>
          </div>
        </div>
      </div>
    );
  }
}
