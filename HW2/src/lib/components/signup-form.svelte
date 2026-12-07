<script lang="ts">
	import * as Card from "#lib/components/ui/card/index.js";
	import * as Field from "#lib/components/ui/field/index.js";
	import { Button } from "#lib/components/ui/button/index.js";
	import { Input } from "#lib/components/ui/input/index.js";

	import { authClient } from "#lib/auth.client.ts";

	import { goto } from "$app/navigation";
	import { resolve } from "$app/paths";

	let name = $state("")
	let email = $state("")
	let pass1 = $state("")
	let pass2 = $state("")
	let error_msg = $state("")

	async function signup() {
		if (pass1 == pass2) {
			const {data, error} = await authClient.signUp.email({name, email, password:pass1})
			if (data) {
				goto(resolve("/todos"))
			} else {
				error_msg = error?.message ?? "Failed to Create Account"
			}
		} else {
			error_msg = "your passwords don't match"
		}
	}
</script>
<Card.Root class="w-full max-w-sm">
	<Card.Header>
		<Card.Title>Create an account</Card.Title>
		<Card.Description>Enter your information below to create your account</Card.Description>
	</Card.Header>
	<Card.Content>
		<form onsubmit={(e) => { e.preventDefault(); signup(); }}>
			<Field.Group>
				<Field.Field>
					<Field.Label for="name">Full Name</Field.Label>
					<Input bind:value={name} id="name" type="text" placeholder="John Doe" required />
				</Field.Field>
				<Field.Field>
					<Field.Label for="email">Email</Field.Label>
					<Input bind:value={email} id="email" type="email" placeholder="m@example.com" required />
				</Field.Field>
				<Field.Field>
					<Field.Label for="password">Password</Field.Label>
					<Input bind:value={pass1} id="password" type="password" required />
					<Field.Description>Must be at least 8 characters long.</Field.Description>
				</Field.Field>
				<Field.Field>
					<Field.Label for="confirm-password">Confirm Password</Field.Label>
					<Input bind:value={pass2} id="confirm-password" type="password" required />
				</Field.Field>
				{#if error_msg}
					<p class="text-sm text-destructive">{error_msg}</p>
				{/if}
				<Field.Field>
					<Button type="submit">Create Account</Button>
					<Field.Description class="text-center">
						Already have an account? <a href="/">Sign in</a>
					</Field.Description>
				</Field.Field>
			</Field.Group>
		</form>
	</Card.Content>
</Card.Root>