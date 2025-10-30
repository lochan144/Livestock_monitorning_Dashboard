import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Download, X } from 'lucide-react';

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      setShowPrompt(false);
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
  };

  if (!showPrompt) return null;

  return (
    <Card className="fixed top-20 left-4 right-4 p-4 shadow-lg z-50 max-w-md mx-auto" data-testid="install-prompt">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <h3 className="font-medium mb-1">Install LoRa Tracker</h3>
          <p className="text-sm text-muted-foreground mb-3">
            Install this app on your Android device for quick access and offline use.
          </p>
          <div className="flex gap-2">
            <Button 
              onClick={handleInstall}
              size="sm"
              className="gap-2"
              data-testid="button-install-app"
            >
              <Download className="w-4 h-4" />
              Install
            </Button>
            <Button 
              onClick={handleDismiss}
              variant="outline"
              size="sm"
              data-testid="button-dismiss-install"
            >
              Not Now
            </Button>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={handleDismiss}
          data-testid="button-close-install"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  );
}
