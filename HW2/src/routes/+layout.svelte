<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import { authClient } from '#lib/auth.client.ts';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	let { children } = $props();
	const session = authClient.useSession();
</script>

<nav>
	<a href="/">home</a> | 
	{#if !$session.data}
		<a href="/">/login</a>
	{:else}
		<a onclick={async ()=>{await authClient.signOut(); goto(resolve("/"))}}>/logout</a>
	{/if}
</nav>
{@render children()}
