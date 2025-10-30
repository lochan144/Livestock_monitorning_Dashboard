import { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MobileBottomSheetProps {
  children: React.ReactNode;
}

export default function MobileBottomSheet({ children }: MobileBottomSheetProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 bg-background border-t shadow-xl transition-all duration-300 ease-in-out z-50 ${
        isExpanded ? 'h-[80vh]' : 'h-[45vh]'
      }`}
      data-testid="mobile-bottom-sheet"
    >
      <div className="flex items-center justify-center py-2 border-b bg-card">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          className="gap-2"
          data-testid="button-toggle-sheet"
        >
          {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          {isExpanded ? 'Show Less' : 'Show More'}
        </Button>
      </div>
      <div className="overflow-y-auto h-[calc(100%-3rem)] p-4">
        {children}
      </div>
    </div>
  );
}
