/**
 * Base class of every error a failed request rejects with.
 * status, statusText, body and response are undefined when no response arrived
 * (network failure or timeout); error is the underlying superagent error.
 */
export class ApiError extends Error {
    constructor(details = {}) {
        const { status, statusText, error } = details;
        super(status ? `HTTP ${status}${statusText ? ` ${statusText}` : ''}` : (error && error.message) || 'Request failed');
        this.name = 'ApiError';
        Object.assign(this, details);
    }
}

/** HTTP 400: a parameter is missing or invalid. */
export class BadRequestError extends ApiError {
    constructor(details) {
        super(details);
        this.name = 'BadRequestError';
    }
}

/** HTTP 401: the API key is missing or invalid. */
export class UnauthorizedError extends ApiError {
    constructor(details) {
        super(details);
        this.name = 'UnauthorizedError';
    }
}

/** HTTP 403: the API key has no access to this resource. */
export class ForbiddenError extends ApiError {
    constructor(details) {
        super(details);
        this.name = 'ForbiddenError';
    }
}

/** HTTP 404: no record matches. */
export class NotFoundError extends ApiError {
    constructor(details) {
        super(details);
        this.name = 'NotFoundError';
    }
}

/** HTTP 429: too many requests. */
export class RateLimitError extends ApiError {
    constructor(details) {
        super(details);
        this.name = 'RateLimitError';
    }
}

/** HTTP 5xx: the API failed to answer. */
export class ServerError extends ApiError {
    constructor(details) {
        super(details);
        this.name = 'ServerError';
    }
}

const BY_STATUS = {
    400: BadRequestError,
    401: UnauthorizedError,
    403: ForbiddenError,
    404: NotFoundError,
    429: RateLimitError,
};

export function createApiError(details) {
    const { status } = details;
    const ErrorClass = BY_STATUS[status] || (status >= 500 && status <= 599 ? ServerError : ApiError);
    return new ErrorClass(details);
}
