import NewsStory from "./newsStory";

function TopStory({ articles }) {
	return (
		<section>
			{articles.map((article) => (
				<NewsStory key={article.id} article={article} />
			))}
			{/* <h2>{category} Story</h2>
			<h1>{headline}</h1>
			<p>{description}</p> */}
		</section>
	);
}
export default TopStory;
