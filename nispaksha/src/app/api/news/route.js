export async function GET() {
	try {
		const response = await fetch("https://kchakhabar.com/api/v1/today.json", {
			next: { revalidate: 300 },
		});

		if (!response.ok) {
			throw new Error(`Failed to fetch data: ${response.status}`);
		}

		const data = await response.json();

		if (!Array.isArray(data.stories)) {
			throw new Error("Stories unavailable");
		}

		const articles = data.stories.map((story) => ({
			id: story.id,
			title: story.topic_ne,
			englishTitle: story.topic_en,
			excerpt: story.summary_ne,
			image: story.sources?.[0]?.image_url || "",
			category: "समाचार",
			timeAgo: story.first_reported,
			publishers: story.sources?.map((source) => source.publisher) || [],
			sourceCount: story.source_count,
			url: story.url,
		}));

		return Response.json(articles);
	} catch (error) {
		console.error("News API error:", error.message);

		return Response.json({ error: "Unable to fetch news" }, { status: 500 });
	}
}
