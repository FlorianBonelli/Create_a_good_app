interface ProgressBarProps {
  current: number;
  total: number;
  type: 'soap' | 'ring';
}

export function ProgressBar({ current, total, type }: ProgressBarProps) {
  const percentage = (current / total) * 100;
  const bgColor = type === 'soap' ? 'bg-[#F4A7C3]' : 'bg-[#F59E0B]';
  const textColor = type === 'soap' ? 'text-[#E8559A]' : 'text-[#F59E0B]';
  const stepType = type === 'soap' ? 'Savon' : 'Bague';

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <span className={`text-sm font-medium ${textColor}`}>
          {stepType} {current}/{total}
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-label={`Étape ${current} sur ${total} — ${stepType}`}
        className="w-full bg-gray-200 rounded-full h-2 overflow-hidden"
      >
        <div
          className={`h-full ${bgColor} transition-all duration-300 rounded-full`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
