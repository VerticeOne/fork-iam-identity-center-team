// Shared configuration for Amplify backend
// AWS_APP_ID is required - set by Amplify Hosting CI/CD or manually before deploy

export const appId = process.env.AWS_APP_ID;
if (!appId) {
    throw new Error('AWS_APP_ID environment variable is required. Create Amplify app first and export the ID.');
}
export const appIdLower = appId.toLowerCase();
export const branchName = process.env.AWS_BRANCH ?? 'sandbox';

// App URL for email links
// Uses custom domain if set, otherwise falls back to default Amplify URL
const customDomain = process.env.AMPLIFY_CUSTOM_DOMAIN;
const defaultAppUrl = `https://${branchName}.${appIdLower}.amplifyapp.com`;
export const appUrl = customDomain ? `https://${customDomain}` : defaultAppUrl;

// SSM parameter path for Settings table name (used by preToken Lambda)
export const settingsTableSsmPath = `/team/${appIdLower}/${branchName}/settings-table-name`;

// Cache TTL in seconds (default 7 days = 604800 seconds)
export const cacheTtl = parseInt(process.env.CACHE_TTL ?? '604800', 10);

// Pre-warm interval in days (default 1 day for testing, use 6 for production)
export const prewarmIntervalDays = parseInt(process.env.PREWARM_INTERVAL_DAYS ?? '1', 10);

// Compliance settings (default enabled)
export const s3VersioningEnabled = (process.env.S3_VERSIONING_ENABLED ?? 'true') === 'true';
export const dynamoDbPitrEnabled = (process.env.DYNAMODB_PITR_ENABLED ?? 'true') === 'true';

// WAF ARN for AppSync (optional, passed from Terraform)
export const appSyncWafArn = process.env.APPSYNC_WAF_WEB_ACL_ARN;

// Stack tags (optional, passed from Terraform / deployment TAGS), e.g. "key1=value1 key2=value2";
// each pair is split on its first '='. Applied to the root stack, so they reach every resource.
function parseStackTags(value: string | undefined): Record<string, string> {
    if (!value) {
        return {};
    }
    const tags: Record<string, string> = {};
    for (const pair of value.split(' ').filter(Boolean)) {
        const i = pair.indexOf('=');
        if (i < 1) {
            throw new Error(`TAGS entry "${pair}" must be key=value`);
        }
        tags[pair.slice(0, i)] = pair.slice(i + 1);
    }
    return tags;
}
export const stackTags = parseStackTags(process.env.TAGS);
