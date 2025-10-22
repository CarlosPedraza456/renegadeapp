Development (Dev) Releases:** We will aim to merge completed work into `develop` and consider this the "dev release" snapshot **every Tuesday**. This provides a regular checkpoint for the latest integrated changes.
2.  **Staging Releases:** We will promote the stable `develop` branch to `staging` **bi-weekly on Tuesdays**. This will update our staging environment for dedicated testing and validation.
3.  **Production Releases:** Following a successful one-week testing period on Staging, the `staging` branch will be promoted to `main` and released to production on the **Tuesday after the bi-weekly staging release**.

Essentially, Tuesdays will serve as our designated release days across different environments.

This structured approach intends to improve planning and coordination.

Taken into consideration:
- A key benefit of this structured approach is that it will make our GitHub Actions runner runtime more predictable and cost-efficient by controlling when the more resource-intensive mobile builds and deployments occur.
