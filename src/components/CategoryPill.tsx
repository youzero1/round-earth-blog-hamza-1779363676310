import clsx from 'clsx';

type CategoryPillProps = {
  label: string;
  active?: boolean;
  onClick?: () => void;
};

export default function CategoryPill({ label, active, onClick }: CategoryPillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        'px-3 py-1.5 rounded-full text-sm font-medium transition-colors border',
        active
          ? 'bg-earth-600 border-earth-600 text-white'
          : 'bg-white border-slate-200 text-slate-700 hover:border-earth-300 hover:text-earth-700'
      )}
    >
      {label}
    </button>
  );
}
