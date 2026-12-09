import { auth } from "#lib/auth.server.js";
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building } from "$app/env";
import { mongo_client } from "#lib/mongo";

import { redirect } from '@sveltejs/kit';


const public_routes = ["/", "/signup"];

// called everytime the server receives a request
export async function handle({ event, resolve }) {
    await mongo_client.connect();

    const session = await auth.api.getSession({
    headers: event.request.headers,
  });

  // Make session and user available on server
  if (session) {
    event.locals.session = session.session;
    event.locals.user = session.user;
  }
  const route = event.route.id;
  if (route) {
    const is_public = public_routes.includes(route);
    if (!event.locals.user && !is_public) {
      redirect(303, "/");
    }
    if (event.locals.user && is_public) {
      redirect(303, "/todos");
    }
  }

  return svelteKitHandler({ event, resolve, auth, building });
}