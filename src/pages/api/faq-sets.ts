import type {APIRoute} from 'astro';
import {auth} from '@wix/essentials';
import {items} from '@wix/data';

const FAQ_SETS_COLLECTION = '@yahalomb/faq/faq-sets';
const FAQ_ITEMS_COLLECTION = '@yahalomb/faq/faq-items';

export const GET: APIRoute = async () => {
    console.log('[API] GET /api/faq-sets');
    try {
      const [setsResult, itemsResult] = await Promise.all([
        auth.elevate(items.query)(FAQ_SETS_COLLECTION).limit(1000).find(),
        auth.elevate(items.query)(FAQ_ITEMS_COLLECTION).limit(1000).find(),
      ]);
  
      const sets = Array.isArray(setsResult)
        ? setsResult
        : (setsResult as any)?.items || [];
  
      const allItems = Array.isArray(itemsResult)
        ? itemsResult
        : (itemsResult as any)?.items || [];
  
      const itemCounts: Record<string, number> = {};
      for (const item of allItems) {
        const setId = (item as any).set;
        if (setId) {
          itemCounts[setId] = (itemCounts[setId] || 0) + 1;
        }
      }
  
      return new Response(JSON.stringify({ sets, itemCounts }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    } catch (err: any) {
      console.error('[API] GET /api/faq-sets error:', err);
      return new Response(
        JSON.stringify({ error: err?.message || 'Failed to fetch FAQ sets' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } },
      );
    }
  };

  export const POST: APIRoute = async ({ request }) => {
    console.log('[API] POST /api/faq-sets');
    try {
      const body = await request.json();
      const { name } = body;
  
      if (!name || typeof name !== 'string' || !name.trim()) {
        return new Response(
          JSON.stringify({ error: 'Set name is required' }),
          { status: 400, headers: { 'Content-Type': 'application/json' } },
        );
      }
  
      const result = await auth.elevate(items.insert)(FAQ_SETS_COLLECTION, {
        name: name.trim(),
      });
  
      return new Response(JSON.stringify(result), {
        status: 201,
        headers: { 'Content-Type': 'application/json' },
      });
    } catch (err: any) {
      console.error('[API] POST /api/faq-sets error:', err);
      return new Response(
        JSON.stringify({ error: err?.message || 'Failed to create FAQ set' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } },
      );
    }
  };