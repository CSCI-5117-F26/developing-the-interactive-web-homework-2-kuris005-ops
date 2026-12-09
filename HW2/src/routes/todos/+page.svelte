<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';

    let { data, form } = $props();
</script>

<main class="mx-auto max-w-xl p-6">
	<Card.Root>
		<Card.Header>
			<Card.Title>To-dos</Card.Title>
		</Card.Header>
		<Card.Content>
			<form method="POST" action="?/create">
				<Input name="item" placeholder="Create an item to do" required />
				<Button type="submit">Add</Button>
			</form>
			{#if form?.error}<p class="text-sm text-destructive">{form.error}</p>{/if}

            <ul>
                {#each data.todo_items as item (item.id)}
                    <li class="truncate">
                        <a href="/todo/{item.id}">{item.item}</a>
                    </li>
                {:else}
                    <li>Nothing to do!</li>
                {/each}
            </ul>
		</Card.Content>
	</Card.Root>
</main>