import type { EmptyStateProps } from "../../types";

export const EmptyState = ({
  icon,
  title,
  description,
  action,
}: EmptyStateProps) => (
  <div className="flex flex-col items-center justify-center py-16 px-4 text-center border-2 border-dashed border-transparent rounded-xl bg-neutral-50/50">
    <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mb-6 text-neutral-300">
      {icon}
    </div>
    <h3 className="text-lg font-bold text-neutral-800 mb-2">{title}</h3>
    <p className="text-neutral-500 max-w-xs mx-auto mb-6">{description}</p>
    {action}
  </div>
);

export const ErrorState = ({ message }: { message: string }) => (
  <div className="p-8 text-center text-red-500 bg-red-50 rounded-lg">
    {message}
  </div>
);

export const LoadingState = () => (
  <div className="space-y-4">
    {[1, 2, 3].map((i) => (
      <div key={i} className="h-24 bg-neutral-100 rounded-lg animate-pulse" />
    ))}
  </div>
);
