'use client';

const CALENDLY_URL = 'https://calendly.com/plumflow-ai/30-minute-meeting';

interface BookDemoButtonProps {
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}

export default function BookDemoButton({ className, children, onClick }: BookDemoButtonProps) {
  const openCalendly = (e: React.MouseEvent) => {
    onClick?.();
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const widget = (window as Window & {
      Calendly?: { initPopupWidget: (options: { url: string }) => void }
    }).Calendly;
    if (!widget?.initPopupWidget) return;
    widget.initPopupWidget({ url: CALENDLY_URL });
    e.preventDefault();
  };

  return (
    <a href={CALENDLY_URL} className={className} onClick={openCalendly}>
      {children}
    </a>
  );
}
