"use client";
import { useState } from "react";

const categories = [
	{ name: "All", icon: "▦", slug: "all" },
	{ name: "Business", icon: "▤", slug: "business" },
	{ name: "Culture", icon: "⚑", slug: "culture" },
	{ name: "Education", icon: "▧", slug: "education" },
	{ name: "Politics", icon: "✦", slug: "politics" },
	{ name: "Technology", icon: "⌘", slug: "technology" },
	{ name: "Sports", icon: "⚽", slug: "sports" },
	{ name: "Health", icon: "🏥", slug: "health" },
];

function CatagoryNav() {
	const [activeCategory, setActiveCategory] = useState("all");

	const handleCategoryCLick = (slug) => {
		setActiveCategory(slug);
	};
	// const highlightButton = () => {
	// 	this.add.className("border-[#ee8d8] bg-[#ee8d8] text-[#ffffff]");
	// 	this.remove.className("border-[#39362b] text-[#d4cdbc] hover:bg-[#29271e]");
	// 	this.siblings.remove.className(
	// 		"border-[#39362b] text-[#d4cdbc] hover:bg-[#29271e]",
	// 	);
	// };
	return (
		<nav
			aria-label="News categories"
			className="w-full overflow-x-auto border-b border-[#39362b] "
		>
			<div className="mx-auto flex max-w-6xl gap-3 px-5 py-4">
				{categories.map((category, index) => {
					const isActive = activeCategory === category.slug;
					return (
						<button
							key={category.slug}
							aria-current={index === 0 ? "page" : undefined}
							className={`${isActive ? "border-[#eee8d8] bg-[#eee8d8] text-[#17160f]" : "border-[#39362b] text-[#d4cdbc] hover:bg-[#29271e]"} flex shrink-0 items-center gap-2
              rounded-full border px-5 py-3
              text-sm font-medium transition`}
							onClick={() => handleCategoryCLick(category.slug)}
						>
							<span> {category.icon}</span>
							<span>{category.name}</span>
						</button>
					);
				})}
				;
			</div>
		</nav>
	);
}

export default CatagoryNav;
