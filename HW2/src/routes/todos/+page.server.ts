import { redirect, fail } from '@sveltejs/kit';
import { db } from '#lib/mongo';
import { ObjectId } from 'mongodb';
import type { PageServerLoad, Actions } from './$types';
const todo_items = db.collection('todo_items');

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) redirect(303, '/');
    const items = await todo_items
		.find({ userId: locals.user.id, done: false })
		.sort({ timeStamp: -1 })
		.toArray();
	return {todo_items: items.map((t) => ({ id: t._id.toString(), item: t.item }))};
};



export const actions: Actions = {
	create: async ({ request, locals }) => {
		if (!locals.user) redirect(303, '/');
		const data = await request.formData();
		const item = String(data.get('item') ?? '').trim();
		if (!item) return fail(400, { error: 'Enter non-empty Value' });

        await todo_items.insertOne({
			userId: locals.user.id,
			item,
			done: false,
			timeStamp: new Date()
        });
	}, done: async ({ request, locals }) => {
	if (!locals.user) redirect(303, '/');
	const data = await request.formData();
	const id = String(data.get('id'));

	await todo_items.updateOne(
		{ _id: new ObjectId(id), userId: locals.user.id },
		{ $set: { done: true } }
	);
    }
};
