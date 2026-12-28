package stock

// Search returns the place of a code in a sorted list, or -1.
func Search(codes []string, wanted string) (int, bool) {
	low, high := 0, len(codes)-1
	for low <= high {
		middle := low + (high-low)/2
		if codes[middle] == wanted {
			return middle, true
		}
		if codes[middle] < wanted {
			low = middle + 1
		} else {
			high = middle - 1
		}
	}
	return 0, false
}
