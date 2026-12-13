import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed top-4 right-4 z-50 flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-950 shadow-lg"
    >
      <WifiOff className="h-4 w-4 text-amber-700" aria-hidden="true" />
      <span>Mode hors ligne — Le direct reprendra dès le retour du réseau.</span>
    </div>
  );
}
