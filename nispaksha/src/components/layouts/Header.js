import Link from "next/link";

function Header() {
	return (
		<header className="w-full border-b border-[#39362b] px-5 py-5">
			<div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
				{/* Brand */}
				<div>
					<Link
						href="/"
						className="font-serif text-3xl font-bold tracking-tight text-[#eee8d8]"
					>
						Nispakshas
					</Link>

					<p className="mt-1 text-[10px] tracking-[0.2em] text-[#aaa28e]">
						NEPAL · WORLD · INDEPENDENT
					</p>
				</div>

				{/* Daily Brief */}
				<Link
					href="/brief"
					className="flex items-center gap-2 rounded-full border border-[#39362b] px-3 py-2 transition hover:bg-[#29271e]"
				>
					<span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eee8d8] text-lg text-[#17160f]">
						▶
					</span>

					<span className="hidden sm:block">
						<span className="block text-[9px] tracking-[0.2em] text-[#aaa28e]">
							TODAY'S
						</span>
						<span className="font-serif text-sm font-semibold text-[#eee8d8]">
							Daily Brief
						</span>
					</span>
				</Link>

				{/* Language */}
				<button
					type="button"
					className="rounded-lg border border-[#39362b] px-3 py-2 text-sm text-[#eee8d8]"
				>
					<span className="block text-xs font-semibold">मंसिर</span>
					<span className="block text-center">ऐ</span>
				</button>
			</div>
		</header>
	);
}

export default Header;
