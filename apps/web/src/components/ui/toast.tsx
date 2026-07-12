type ToastProps = {
	message: string;
	variant: "success" | "error";
};

export function Toast({ message, variant }: ToastProps) {
	return (
		<div
			role="status"
			aria-live="polite"
			className={variant === "success"
				? "rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 shadow-lg"
				: "rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900 shadow-lg"}
		>
			{message}
		</div>
	);
}