---
description: how to deploy the application to Vercel
---

// turbo-all
1. Ensure your code is pushed to a GitHub repository.
2. Log in to [Vercel](https://vercel.com).
3. Click **"New Project"** and import your repository.
4. Configure the following environment variables in the Vercel dashboard:
   - `DEEPSEEK_API_KEY`: Your Aliyun DashScope API Key.
   - `DEEPSEEK_BASE_URL`: `https://dashscope.aliyuncs.com/compatible-mode/v1`
5. Click **"Deploy"**.
6. Once deployed, find the project URL and verify the real analysis functionality.
