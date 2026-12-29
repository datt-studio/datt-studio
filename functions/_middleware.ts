/* Edge enforcement for the AI crawler policy in public/robots.txt.
   robots.txt and meta robots are voluntary signals; this returns 403 to
   requests that declare a known AI crawler or scraper user agent. Search
   engine crawlers (Googlebot, Bingbot, etc.) are unaffected. */
const AI_CRAWLER_UA =
  /gptbot|chatgpt-user|oai-searchbot|claudebot|claude-web|claude-user|claude-searchbot|anthropic-ai|google-extended|applebot-extended|ccbot|perplexitybot|perplexity-user|bytespider|amazonbot|meta-externalagent|meta-externalfetcher|facebookbot|cohere-ai|cohere-training-data-crawler|diffbot|imagesiftbot|omgilibot|\bomgili\b|youbot|mistralai-user|ai2bot|pangubot|timpibot|duckassistbot|img2dataset|parkbot|smilingcrawler|webzio-extended/i;

export const onRequest: PagesFunction = async (context) => {
  try {
    const ua = context.request.headers.get('user-agent') || '';
    if (AI_CRAWLER_UA.test(ua)) {
      return new Response('Forbidden', {
        status: 403,
        headers: {
          'X-Robots-Tag': 'noai, noimageai',
          'Cache-Control': 'no-store',
        },
      });
    }

    // 1. Let the request continue to your site
    const response = await context.next();

    // 2. If the response is a server error (500-504)
    if (response.status >= 500 && response.status <= 504) {
      // We try to fetch the specific custom page you built (e.g., /500 or /503)
      const errorPage = await context.env.ASSETS.fetch(new URL(`/${response.status}`, context.request.url));

      // Return your custom page with the original error status code
      return new Response(errorPage.body, {
        ...errorPage,
        status: response.status,
        headers: {
          ...errorPage.headers,
          'content-type': 'text/html;charset=UTF-8',
        },
      });
    }

    return response;
  } catch (err) {
    // 3. Catch-all: If the middleware itself or the site crashes completely
    // Show your custom 500 page
    const errorPage = await context.env.ASSETS.fetch(new URL('/500', context.request.url));
    return new Response(errorPage.body, {
      status: 500,
      headers: {
        'content-type': 'text/html;charset=UTF-8',
      },
    });
  }
};
