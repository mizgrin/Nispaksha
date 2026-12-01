import NewsStory from "./newsStory";

function TopStory({ articles }) {
	return (
		<section>
			{articles.map((article) => (
				<NewsStory key={article.id} article={article} />
			))}
		</section>
	);
}
export default TopStory;
