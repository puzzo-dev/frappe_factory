// True in the builds that run with no Frappe site and no address of their own:
// the one-page preview and the canvas.
export const offline = ['artifact', 'canvas'].includes(import.meta.env.MODE)
