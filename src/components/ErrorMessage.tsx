import { CircleAlert } from "lucide-react";

interface ErrorMessageProp {
  message: string;
}

export default function ErrorMessage({ message }: ErrorMessageProp) {
  return (
    <div
      className="flex min-h-80 flex-col items-center justify-center px-5 py-10 text-center"
      role="alert"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-red-400/20 bg-red-400/10 text-red-400">
        <CircleAlert size={24} strokeWidth={1.8} aria-hidden="true" />
      </div>

      <h3 className="text-sm font-semibold text-white">Something went wrong</h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">
        {message}
      </p>
    </div>
  );
}
