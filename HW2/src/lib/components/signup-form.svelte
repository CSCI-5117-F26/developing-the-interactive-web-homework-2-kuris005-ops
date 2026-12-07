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
