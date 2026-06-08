import { forwardRef, type ButtonHTMLAttributes } from "react";

type ButtonVariant = "solid" | "outline";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant;
	fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
	{ variant = "solid", fullWidth = false, className = "", type = "button", ...props },
	ref
) {
	const classNames = [
		"inline-flex min-h-16 items-center justify-center gap-3 rounded-[22px] border px-4 py-4 text-left transition duration-200 ease-out hover:-translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-60",
		variant === "solid"
			? "border-transparent bg-[#f35f49] text-white shadow-[0_18px_30px_rgba(243,95,73,0.28)] hover:bg-[#e95640]"
			: "border-white/12 bg-white/7 text-stone-50 hover:bg-white/12",
		fullWidth ? "w-full" : "",
		className
	]
		.filter(Boolean)
		.join(" ");

	return <button ref={ref} type={type} className={classNames} {...props} />;
});
