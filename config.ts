// Common configuration for the entire project
// Reads from .env file to determine which environment to use

export const CONFIG = {
    URLS: {
        LOCAL: "http://localhost:3333",
        PROD: "https://quickpizza.grafana.com"
    }
};

// Get the current environment from .env file (defaults to PROD)
export const getCurrentEnvironment = (): 'LOCAL' | 'PROD' => {
    const env = process.env.ENV ?? 'PROD';
    if (env !== 'LOCAL' && env !== 'PROD') {
        throw new Error('ENV must be LOCAL or PROD.');
    }
    return env;
};

// Report environment: QUICKPIZZA_BASE_URL takes precedence over ENV, so label it separately.
export const getReportEnvironment = (): 'LOCAL' | 'PROD' | 'CUSTOM' =>
    process.env.QUICKPIZZA_BASE_URL === undefined ? getCurrentEnvironment() : 'CUSTOM';

export const getBaseURL = (): string => {
    const override = process.env.QUICKPIZZA_BASE_URL;
    if (override === undefined) {
        return CONFIG.URLS[getCurrentEnvironment()];
    }

    const url = URL.parse(override);
    if (!url || !['http:', 'https:'].includes(url.protocol) ||
        url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
        throw new Error('QUICKPIZZA_BASE_URL must be an HTTP or HTTPS origin.');
    }
    return url.origin;
};
