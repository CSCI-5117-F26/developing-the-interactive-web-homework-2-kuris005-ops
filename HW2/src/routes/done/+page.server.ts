import { redirect} from '@sveltejs/kit';
import { db } from '#lib/mongo';
import type { PageServerLoad } from './$types';
const todo_items = db.collection('todo_items');

export const load: PageServerLoad = async ({ locals }) => {
    if (!locals.user) redirect(303, '/');
    const items = await todo_items
        .find({ userId: locals.user.id, done: true })
        .sort({ timeStamp: -1 })
        .toArray();
    return {todo_items: items.map((t) => ({ id: t._id.toString(), item: t.item }))};
};
