# ÆMON Frontend

React application for the ÆMON accessibility-learning platform.

## Development

The API URL is configured with `VITE_API_URL` in `.env`. For the backend's
Docker Compose setup, the default is `http://localhost/api/v1`.

```sh
yarn install
yarn dev
```

The backend must be running for course data, registration, and authentication.
User registration uses `POST /users`; token login and logout use
`POST /tokens/login` and `POST /tokens/logout`.

## Features

- Course listing and details are loaded through `CursosProvider`.
- Authentication state and API actions are managed through `AuthProvider`.
- The sign-in, registration, accessibility course, and contact screens are
  React pages.
- Contact messages are sent to the Formspree endpoint configured in the
  contact page.

Run `yarn build` to create the production bundle and `yarn lint` to run ESLint.
