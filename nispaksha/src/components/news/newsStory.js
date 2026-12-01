import Image from "next/image";
function NewsStory({ article }) {
	return (
		<article className="border-b border-gray-700 py-6">
			<figure className="relative aspect-video w-full overflow-hidden rounded-lg">
				<Image
					src={article.image}
					alt={article.headline}
					className="h-full w-full object-cover"
					layout="fill"
				/>
			</figure>
			<span className="text-sm uppercase text-orange-400">
				{article.category}
			</span>

			<h2 className="mt-2 text-2xl font-bold">{article.headline}</h2>

			<h3 className="mt-2 text-lg text-gray-400">{article.englishHeadline}</h3>

			<p className="mt-3 text-gray-300">{article.description}</p>

			<div className="mt-4 flex justify-between text-sm text-gray-400">
				<span>{article.timeAgo}</span>
				<span>{article.publishers.length} publishers</span>
			</div>
		</article>
	);
}

export default NewsStory;
