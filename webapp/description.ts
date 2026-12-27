import sanitizeHtml from 'sanitize-html'

// Descriptions come from podcast feeds, so anyone can put anything in them.
export const descriptionHtml = (html: string) => sanitizeHtml(html, {
    allowedTags: ['p', 'br', 'hr', 'div', 'span', 'a', 'ul', 'ol', 'li', 'strong', 'b', 'em', 'i', 'u', 'blockquote', 'code', 'pre',
        'h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
    allowedAttributes: {a: ['href', 'title', 'target', 'rel']},
    allowedSchemes: ['http', 'https', 'mailto'],
    transformTags: {a: sanitizeHtml.simpleTransform('a', {target: '_blank', rel: 'noopener noreferrer'})},
})
