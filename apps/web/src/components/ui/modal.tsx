import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ModalProps = {
	open: boolean;
	title: string;
	description?: string;
	onClose: () => void;
	children: ReactNode;
	action?: ReactNode;
};

export function Modal({ open, title, description, onClose, children, action }: ModalProps) {
	if (!open) {
		return null;
	}

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 py-6 backdrop-blur-sm">
			<div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
			<div className={cn("relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl") }>
				<div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
					<div>
						<h2 className="text-lg font-semibold text-slate-900">{title}</h2>
						{description ? <p className="mt-1 text-sm text-slate-500">{description}</p> : null}
					</div>
					<div className="flex items-center gap-2">
						{action}
						<button type="button" onClick={onClose} className="rounded-full px-3 py-1 text-sm text-slate-500 transition hover:bg-slate-100 hover:text-slate-900">
							Close
						</button>
					</div>
				</div>
				<div className="max-h-[80vh] overflow-y-auto px-6 py-5">{children}</div>
			</div>
		</div>
	);
}