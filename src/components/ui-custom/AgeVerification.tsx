import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';

export function AgeVerification() {
  // Require a fresh confirmation for 21+; use a new storage key so all users see this once.
  const [isVerified, setIsVerified] = useState<boolean>(() => !!localStorage.getItem('auraReta21Verified'));
  const [isOpen, setIsOpen] = useState<boolean>(() => !localStorage.getItem('auraReta21Verified'));

  const handleVerify = () => {
    localStorage.setItem('auraReta21Verified', 'true');
    setIsVerified(true);
    setIsOpen(false);
  };

  const handleDecline = () => {
    // Simplest clear outcome: send users who are under 21 to a dedicated access-denied page.
    window.location.href = '/access-denied';
  };

  if (isVerified) return null;

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-md" showCloseButton={false}>
        <DialogHeader className="text-center">
          <div className="mx-auto w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mb-4">
            <AlertTriangle className="w-6 h-6 text-amber-600" />
          </div>
          <DialogTitle className="text-2xl font-semibold text-slate-900">
            Age Verification Required
          </DialogTitle>
          <DialogDescription className="text-slate-600 mt-2">
            This website contains products intended for laboratory research purposes only.
            You must be 21 years of age or older to enter.
          </DialogDescription>
        </DialogHeader>
        
        <div className="mt-6 space-y-3">
          <Button 
            onClick={handleVerify}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white py-6 text-lg font-medium"
          >
            Yes, I am over 21
          </Button>
          <Button 
            onClick={handleDecline}
            variant="outline"
            className="w-full border-slate-300 text-slate-600 hover:bg-slate-50 py-6 text-lg"
          >
            No, I am under 21
          </Button>
        </div>
        
        <p className="text-xs text-center text-slate-500 mt-4">
          By clicking &quot;Yes, I am over 21&quot;, you confirm that you understand these products 
          are for research use only and not for human consumption.
        </p>
      </DialogContent>
    </Dialog>
  );
}
