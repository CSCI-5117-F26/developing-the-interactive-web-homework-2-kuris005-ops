<script lang="ts">
	import * as Card from "#lib/components/ui/card/index.js";
	import { Button } from "#lib/components/ui/button/index.js";
	import { FieldGroup, Field, FieldLabel, FieldDescription } from "#lib/components/ui/field/index.js";
	import { Input } from "#lib/components/ui/input/index.js";

	import { authClient } from "#lib/auth.client.ts";

	import { goto } from "$app/navigation";
	import { resolve } from "$app/paths";

	let email = $state("")
	let pass = $state("")
	let error_msg = $state("")

	const id = $props.id();
	async function sign_in() {
		const res = await authClient.signIn.email({email, password:pass})
		if (res.data) {
			goto(resolve("/todos"))
		} else {
			error_msg = res.error?.message ?? "Login Failed"
		}
	}
</script>

<Card.Root class="w-full max-w-sm">
	<Card.Header>
		<Card.Title class="text-2xl">Login</Card.Title>
		<Card.Description>Enter your email below to login to your account</Card.Description>
	</Card.Header>
	<Card.Content>
		<form onsubmit={(e) => { e.preventDefault(); sign_in(); }}>
			<FieldGroup>
				<Field>
					<FieldLabel for="email-{id}">Email</FieldLabel>
					<Input bind:value={email} id="email-{id}" type="email" placeholder="m@example.com" required/>
				</Field>
				<Field>
					<FieldLabel for="password-{id}">Password</FieldLabel>
					<Input bind:value={pass} id="password-{id}" type="password" required/>
				</Field>
				{#if error_msg}
					<p class="text-sm text-destructive">{error_msg}</p>
				{/if}
				<Field>
					<Button type="submit" class="w-full">Login</Button>
					<FieldDescription class="text-center">
						Sign Up <a href="/signup">Sign up</a>
					</FieldDescription>
				</Field>
			</FieldGroup>
		</form>
	</Card.Content>
</Card.Root>