# fikak-ui

=======
This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

# Deploy on dev server

git pull
yarn build
pm2 reload fikak-ui
pm2 save
sudo service nginx restart

# General Notes

1- when a method is loading disable all buttons and possible actions.

2- move eligibility check endpoints to a new folder

3- axios endpoints call :
for a get without params : await frappeClient.get('/api/method/fikak_app.fikak_api.tarabut_api.create_intent')
for a get with params : await frappeClient.get('/api/method/fikak_app.fikak_api.bank_accounts_api.get_bank_details', {
params: {
bank_account_id: idBank
}
})

    for post :
        await frappeClient.post('/api/method/fikak_app.api.custom_login', {
        is_dev: process.env.NEXT_PUBLIC_IS_DEV,
        email: username,
        password: password
        })

4- Create a foolder contansts.

5- Shared Compnents.
