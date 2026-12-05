import { Gift } from 'lucide-react';

export default function LoadingSpinner({ message = 'Wrapping up some holiday magic...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="relative mb-4">
        <div className="w-16 h-16 rounded-full border-4 border-[#F8B229]/30 border-t-[#C62828] animate-spin" />
        <Gift className="w-7 h-7 text-[#165B33] absolute inset-0 m-auto animate-pulse" />
      </div>
      <p className="text-sm font-bold text-[#0B3D2E]/80">{message}</p>
    </div>
  );
}
