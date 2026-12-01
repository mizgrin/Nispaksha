import Image from "next/image";
import styles from "./page.module.css";
// import { article } from "@/data/article.js";
import { articles } from "@/data/articles";
import Header from "@/components/layouts/Header";
import CatagoryNav from "@/components/news/CatagoryNav";
import TopStory from "@/components/news/TopStory";
import WhyItMatters from "@/components/news/WhyItMatters";
import NewsStory from "@/components/news/newsStory";

export default function Home() {
	// const articlesTitles = article.map((article) => article.title);
	const article = articles[0];
	// const artciles = articles.map((eachArticle) => articles.tiltle);
	return (
		<main className="min-h-screen bg-black p-10 text-white ">
			<h1>Welcome to Nispaksha</h1>
			<Header />
			<CatagoryNav />
			<section id="feed" className="mx-auto max-w-6xl px-5 py-8">
				<h1 className="font-serif text-3xl">Feed</h1>

				<p className="mt-3 text-[#aaa28e]">Welcome to Nispaksha.</p>
				<TopStory articles={articles} />
				{/* <WhyItMatters
					title={article.whyItMatters.headline}
					description={article.whyItMatters.description}
				/> */}
				{/* <NewsStory article={articles} /> */}
			</section>
		</main>
	);
}
