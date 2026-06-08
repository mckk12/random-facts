import { forwardRef, type InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
	fullWidth?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
	{ fullWidth = false, className = "", type = "text", ...props },
	ref
) {
	const classNames = [
		"inline-flex h-16 rounded-[22px] border border-white/12 bg-white/7 px-4 py-4 text-stone-50 transition duration-200 placeholder:text-stone-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f35f49] disabled:cursor-not-allowed disabled:opacity-60",
		fullWidth ? "w-full" : "",
		className
	]
		.filter(Boolean)
		.join(" ");

	return <input ref={ref} type={type} className={classNames} {...props} />;
});