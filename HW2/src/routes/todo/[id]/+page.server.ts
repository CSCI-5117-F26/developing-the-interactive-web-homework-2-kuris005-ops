import { redirect, error, fail } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import { db } from '#lib/mongo';
import type { PageServerLoad, Actions } from './$types';
const todo_items = db.collection('todo_items');

export const load: PageServerLoad = async ({ params, locals }) => {
	if (!locals.user) redirect(303, '/');
	if (!ObjectId.isValid(params.id)) error(404, 'Could not find To-do item');

	const todo = await todo_items.findOne({
		_id: new ObjectId(params.id),
		userId: locals.user.id
	});
	if (!todo) error(404, 'Could not find To-do item');

	return { todo: { id: todo._id.toString(), item: todo.item, done: todo.done } };
};

export const actions: Actions = {
	save: async ({ request, params, locals }) => {
		if (!locals.user) redirect(303, '/');
		const data = await request.formData();
		const item = String(data.get('item') ?? '').trim();
		if (!item) return fail(400, { error: 'enter non-empty value' });

		await todo_items.updateOne(
			{ _id: new ObjectId(params.id), userId: locals.user.id },
			{ $set: { item } }
		);
	}, done: async ({ params, locals }) => {
		if (!locals.user) redirect(303, '/');
		await todo_items.updateOne(
			{ _id: new ObjectId(params.id), userId: locals.user.id },
			{ $set: { done: true } }
		);
	}
};