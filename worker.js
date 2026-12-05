const JSON_HEADERS = {
  'content-type': 'application/json; charset=UTF-8',
};

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: JSON_HEADERS,
  });
}

async function getUsers(env) {
  if (!env.SUPABASE_URL || !env.SUPABASE_KEY) {
    console.error('Missing SUPABASE_URL or SUPABASE_KEY environment variables');
    return jsonResponse(
      {
        error: 'Missing SUPABASE_URL or SUPABASE_KEY environment variables',
        code: 'MISSING_ENV',
        users: [],
      },
      500
    );
  }

  try {
    const url = new URL('/rest/v1/users?select=*', env.SUPABASE_URL);
    const response = await fetch(url, {
      headers: {
        apikey: env.SUPABASE_KEY,
        Authorization: `Bearer ${env.SUPABASE_KEY}`,
      },
    });

    if (!response.ok) {
      console.error(
        'Supabase query failed:',
        response.status,
        await response.text()
      );
      return jsonResponse(
        { error: 'Failed to query users.', code: 'QUERY_FAILED', users: [] },
        502
      );
    }

    const users = await response.json();
    if (!Array.isArray(users)) {
      console.error('Supabase returned an unexpected users response');
      return jsonResponse(
        { error: 'Failed to query users.', code: 'QUERY_FAILED', users: [] },
        502
      );
    }

    return jsonResponse({ users });
  } catch (error) {
    console.error('Unexpected error while fetching users:', error);
    return jsonResponse(
      { error: 'Unexpected error while fetching users.', code: 'UNEXPECTED', users: [] },
      502
    );
  }
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === '/users') {
      if (request.method !== 'GET') {
        return new Response('Method not allowed', {
          status: 405,
          headers: { Allow: 'GET' },
        });
      }

      return getUsers(env);
    }

    return env.ASSETS.fetch(request);
  },
};
