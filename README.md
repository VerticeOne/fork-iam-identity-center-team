# Temporary elevated access management (TEAM) for AWS IAM Identity Center
This repository contains the source code for deploying TEAM application.

TEAM is an open source solution that integrates with AWS IAM Identity Center and allows you to manage and monitor, time-bound elevated access to your multi-account AWS environment at scale.

The solution is a custom application that allows users to **request access to an AWS account** only when it is needed and only **for a specific period of time**. Once the time period has elapsed, elevated access is automatically removed.

Refer to the [blog post on the AWS Security Blog](https://aws.amazon.com/blogs/security/temporary-elevated-access-management-with-iam-identity-center/) for a background and an overview of the TEAM solution.

![](docs/docs/assets/images/home_page.png)
## Getting Started
Visit our **[Documentation pages](https://aws-samples.github.io/iam-identity-center-team/)** to learn more and get started installing and using TEAM.

### Quick links
- [Deploying the TEAM application](https://aws-samples.github.io/iam-identity-center-team/docs/deployment/)
- [Solution architecture and workflows](https://aws-samples.github.io/iam-identity-center-team/docs/overview/)
- [User guides and walkthrough](https://aws-samples.github.io/iam-identity-center-team/docs/guides/)
- [Blog Post](https://aws.amazon.com/blogs/security/temporary-elevated-access-management-with-iam-identity-center/)
- [ReInforce talk](https://www.youtube.com/watch?v=a1Na2G7TTQ0)
- [Feedback form](https://www.pulse.aws/survey/PZDTVK85)
- Explore the community-supported [Terraform provider designed for awsteam](https://registry.terraform.io/providers/awsteam-contrib/awsteam/latest)

## Local development (VerticeOne fork)

This fork uses pnpm (pinned in `package.json`, run as `corepack pnpm`). Node packages come only
from the `shared` CodeArtifact repository (`.npmrc`), and pnpm installs only versions published at
least 7 days ago (`minimumReleaseAge` in `pnpm-workspace.yaml`). `.npmrc` reads the
token from `CODEARTIFACT_AUTH_TOKEN`; export it, then install:

```bash
export CODEARTIFACT_AUTH_TOKEN=$(aws codeartifact get-authorization-token --domain vertice --domain-owner 956888343153 --region eu-west-1 --query authorizationToken --output text)
export COREPACK_NPM_REGISTRY=https://vertice-956888343153.d.codeartifact.eu-west-1.amazonaws.com/npm/shared
export COREPACK_NPM_TOKEN=$CODEARTIFACT_AUTH_TOKEN
corepack pnpm install --frozen-lockfile
```

The two `COREPACK_*` variables make corepack fetch pnpm itself from CodeArtifact too; it ignores `.npmrc`.
Use Node.js 22.23+ or 24.12+: older corepack (before 0.34.1) fails here with a 401 or 404, and Node 25 and later don't include corepack.

The Amplify build (`amplify.yml`) gets its token with its service role the same way.

## Feedback 

We value your input! Please take a moment to provide us with your [feedback](https://www.pulse.aws/survey/PZDTVK85). 

Thank you for helping us improve!
## Security

See [CONTRIBUTING](CONTRIBUTING.md#security-issue-notifications) for more information.

## License

This library is licensed under the MIT-0 License. See the LICENSE file.

## Disclaimer 
The sample code; software libraries; command line tools; proofs of concept; templates; or other related technology (including any of the foregoing that are provided by our personnel) is provided to you as AWS Content under the AWS Customer Agreement, or the relevant written agreement between you and AWS (whichever applies). You are responsible for testing, securing, and optimizing the AWS Content, such as sample code, as appropriate for production grade use based on your specific quality control practices and standards. Deploying AWS Content may incur AWS charges for creating or using AWS chargeable resources, such as running Amazon EC2 instances or using Amazon S3 storage.