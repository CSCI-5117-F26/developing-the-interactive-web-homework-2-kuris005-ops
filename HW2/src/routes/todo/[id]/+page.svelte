<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import { Button } from '#lib/components/ui/button/index.js';

	let { data, form } = $props();
</script>
<main class="mx-auto max-w-xl p-6">
	<Card.Root>
		<Card.Header>
			<Card.Title>To-do {data.todo.done ? "(done)" : ""}</Card.Title>
		</Card.Header>
		<Card.Content>
			<form method="POST" action="?/save">
				<textarea name="item" rows="5">{data.todo.item}</textarea>
				<Button type="submit">Save</Button>
			</form>
			{#if form?.error}<p class="text-sm text-destructive">{form.error}</p>{/if}

			{#if !data.todo.done}
				<form method="POST" action="?/done">
					<Button type="submit" size="sm">Done</Button>
				</form>
			{/if}
		</Card.Content>
	</Card.Root>
</main>