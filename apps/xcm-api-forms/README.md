# XCM API Forms 🔑

Web pages for generating XCM API keys and requesting higher request limits. They are part of the [XCM API](https://github.com/paraspell/xcm-tools/tree/main/apps/xcm-api), which builds and serves them under the `/app` path.

The pages are live at:

- Generate an API key: [https://api.paraspell.xyz/v2/app/generate-api-key/](https://api.paraspell.xyz/v2/app/generate-api-key/)
- Request a higher limit: [https://api.paraspell.xyz/v2/app/higher-request-limit/](https://api.paraspell.xyz/v2/app/higher-request-limit/)

## Pages

### Generate API key

Generates an API key that raises the limit from 20 to 100 requests per minute. No account is needed.

<img width="1440" alt="Generate API key page" src="./docs/generate-api-key.png" />

Once generated, the key is displayed together with instructions on how to use it.

<img width="1440" alt="Generated API key page" src="./docs/show-api-key.png" />

### Request a higher limit

Lets API key holders request more than 100 requests per minute. The ParaSpell team reviews each request and replies by email.

<img width="1440" alt="Higher request limit form" src="./docs/higher-request-limit.png" />

After submitting, a confirmation page explains the next steps.

<img width="1440" alt="Request submitted page" src="./docs/submit-success.png" />

## Prerequisites

Before you begin, ensure you have met the following requirements:

- You have installed [Node.js](https://nodejs.org/en/download/)
- You have installed [pnpm](https://pnpm.io/installation)

## Installing XCM API Forms

To install dependencies, run the following command from the root of the repository:

```bash
pnpm install
```

## Using XCM API Forms

The pages share environment variables with the XCM API. Set `VITE_RECAPTCHA_SITE_KEY` in `apps/xcm-api/.env` (see [`.env.example`](https://github.com/paraspell/xcm-tools/blob/main/apps/xcm-api/.env.example)).

To start the development server, run the following command from this directory:

```bash
pnpm dev
```

Open the link given during startup to access the pages. Submitting the forms requires the [XCM API](https://github.com/paraspell/xcm-tools/tree/main/apps/xcm-api) to be running locally on port `3001`.

## Contribute to XCM Tools and earn rewards 💰

We run an open Bug Bounty Program that rewards contributors for reporting and fixing bugs in the project. More information on bug bounty can be found in the [official documentation](https://paraspell.github.io/docs/contribution-guidelines.html).

## Get Support 🚑

- Contact form on our [landing page](https://paraspell.xyz/#contact-us).
- Message us on our [X](https://x.com/paraspell).
- Support channel on [telegram](https://t.me/paraspell).

## License

Made with 💛 by [ParaSpell✨](https://github.com/paraspell)

Published under [MIT License](https://github.com/paraspell/xcm-tools/blob/main/apps/xcm-api/LICENSE).
