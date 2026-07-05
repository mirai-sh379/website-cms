export const getReviewWordWithEnding = (reviewCount: number) => {
	// English pluralization: 'review' for a single item, 'reviews' otherwise
	const word = reviewCount === 1 ? 'review' : 'reviews'
	return `${reviewCount} ${word}`
}
