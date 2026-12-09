<script lang="ts">
	import './layout.css';
	import { authClient } from '#lib/auth.client.ts';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { Button } from '#lib/components/ui/button/index.js';

	let { children } = $props();
	const session = authClient.useSession();
</script>

<nav class="flex items-center justify-between border-b px-6 py-3">
	<div>
		<Button href="/" variant="ghost" class="font-bold">Home</Button>
		<Button href="/done" variant="ghost">Done</Button>
	</div>
	{#if !$session.data}
		<Button href="/" variant="outline" size="sm">Log in</Button>
	{:else}
		<Button variant="outline" size="sm"
		onclick={async ()=>{await authClient.signOut(); goto(resolve("/"))}}>Log Out</Button>
	{/if}
</nav>
{@render children()}
