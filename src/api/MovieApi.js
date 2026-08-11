const BASE_URL = "https://api.tvmaze.com";

// Fetch paginated list of shows for the home page.
// TVmaze pages are 0-indexed; Gallery passes 1-based pageNo so we subtract 1.
export const popularMoives = async (page = 1) => {
    const response = await fetch(`${BASE_URL}/shows?page=${page - 1}`);
    if (!response.ok) {
        throw new Error("Failed to fetch shows: " + response.status);
    }
    return response.json(); // returns an array of show objects
};

export const searchMovies = async (query) => {
    try {
        const response = await fetch(
            `${BASE_URL}/search/shows?q=${encodeURIComponent(query)}`
        );
        if (!response.ok) {
            throw new Error("Network error: " + response.status);
        }
        // TVmaze search returns [{ score, show }, ...] — extract the show objects
        const results = await response.json();
        return results.map((item) => item.show);
    } catch (error) {
        console.error("Search API Error:", error);
        throw new Error("Failed to search shows");
    }
};


