const API_KEY = "AIzaSyAOItH0Tn_vVdFCzrzI7TP0pRv6puNs8uQ"

const API_KEY = 'PASTE_YOUR_API_KEY_HERE';

/**
 * Simulates a recommendation engine using a user's watch history.
 * @param {Array<Object>} watchHistory - Array of video objects the user previously clicked/watched.
 */
async function getNextRecommendedVideo(watchHistory) {
    // Edge case: If history is empty, fall back to global trending videos
    if (!watchHistory || watchHistory.length === 0) {
        console.log("History empty. Fetching trending content...");
        return await fetchTrendingFallback();
    }

    // 1. Analyze history to find the most watched category or common keyword
    const keyWordCounts = {};
    let topKeyword = '';
    let maxCount = 0;

    watchHistory.forEach(video => {
        // Assume your video objects have tags or a simple topic string
        const tags = video.tags || [video.title.split(' ')[0]];
        tags.forEach(tag => {
            const cleanTag = tag.toLowerCase().trim();
            keyWordCounts[cleanTag] = (keyWordCounts[cleanTag] || 0) + 1;

            if (keyWordCounts[cleanTag] > maxCount) {
                maxCount = keyWordCounts[cleanTag];
                topKeyword = cleanTag;
            }
        });
    });

    // 2. Fetch fresh videos based on the user's top interest keyword
    // We request 10 items so we have a pool to choose from
    const searchUrl = `https://googleapis.com{encodeURIComponent(topKeyword)}&type=video&maxResults=10&key=${API_KEY}`;

    try {
        const response = await fetch(searchUrl);
        const data = await response.json();

        if (data.error) throw new Error(data.error.message);

        const freshVideos = data.items;

        // 3. Filter out videos the user has already seen to avoid repeats
      const historyIds = new Set(watchHistory.map(v => v.id));
      const unseenVideos = freshVideos.filter(video => !historyIds.has(video.id.videoId));

              // 4. Return the top remaining unseen video
              if (unseenVideos.length > 0) {
                  const nextVideo = unseenVideos[0];
                  return {
                      id: nextVideo.id.videoId,
                      title: nextVideo.snippet.title,
                      thumbnail: nextVideo.snippet.thumbnails.high.url
                  };
              }

              // If all 10 results were already watched, return the absolute newest hit
              return await fetchTrendingFallback();

          } catch (error) {
              console.error("Recommendation engine failed:", error);
              return null;
          }
      }

      // Fallback helper function to grab a popular video if history matching fails
      async function fetchTrendingFallback() {
          const fallbackUrl = `https://googleapis.com{API_KEY}`;
          const response = await fetch(fallbackUrl);
          const data = await response.json();
          const video = data.items[0];
          return {
              id: video.id,
              title: video.snippet.title,
              thumbnail: video.snippet.thumbnails.high.url
          };
      }

document.addEventListener("keydown", function (ev) {
    if (ev.key === "ArrowLeft") {

    }
    else if (ev.key === "ArrowRight") {

    }
});
