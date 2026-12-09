<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
    let { data} = $props();
</script>

<main class="mx-auto max-w-xl p-6">
	<Card.Root>
		<Card.Header>
			<Card.Title>Done</Card.Title>
		</Card.Header>
		<Card.Content>
            <ul>
                {#each data.todo_items as item (item.id)}
                    <li class="truncate">
                        <a href="/todo/{item.id}" class="line-through">{item.item}</a>
                    </li>
                {:else}
                    <li>Nothing Done Yet!</li>
                {/each}
            </ul>
		</Card.Content>
	</Card.Root>
</main>