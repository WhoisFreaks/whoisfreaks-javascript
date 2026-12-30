/**
 * Iterates all items across endpoints paged by number (reverse WHOIS v2, DNS history, subdomains).
 * @param {function(number): Promise<Object>} fetchPage Requests one page; pages start at 1.
 * @param {function(Object): {items: Array, totalPages: number}} pick Reads the items and page count of a response.
 */
export async function* paginate(fetchPage, pick) {
    for (let page = 1; ; page++) {
        const { items, totalPages } = pick(await fetchPage(page));
        yield* items || [];
        if (page >= (totalPages || page)) return;
    }
}

/**
 * Iterates all items across token-paged endpoints (reverse WHOIS v3, typosquatting).
 * Pages are requested only as the items are consumed.
 * @param {function(string=): Promise<Object>} fetchPage Requests one page; gets undefined for the first
 * page, then the token of the previous response.
 * @param {function(Object): {items: Array, nextPageToken: string}} pick Reads the items and next token of a response.
 * @param {{maxPages: number}} [opts] maxPages stops after that many pages. Each page costs credits.
 */
export async function* paginateByToken(fetchPage, pick, { maxPages = Infinity } = {}) {
    let token;
    for (let page = 0; page < maxPages; page++) {
        const { items, nextPageToken } = pick(await fetchPage(token));
        yield* items || [];
        if (!nextPageToken || nextPageToken === token) return;
        token = nextPageToken;
    }
}
