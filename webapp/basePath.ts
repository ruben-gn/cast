// Path prefix the app is served under (e.g. "/cast" behind `tailscale serve --set-path /cast`). Empty = root.
export const BASE_PATH = process.env.BASE_PATH ?? ''
