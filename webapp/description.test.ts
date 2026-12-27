import {expect, test} from 'bun:test'
import {descriptionHtml} from './description'

test('keeps ordinary show notes and opens links in a new tab', () => {
    expect(descriptionHtml('<p>Hi <strong>you</strong><br>R&amp;D</p><ul><li><a href="https://x.nl/?a=1&amp;b=2" style="color:red">x</a></li></ul>'))
        .toBe('<p>Hi <strong>you</strong><br />R&amp;D</p><ul><li><a href="https://x.nl/?a=1&amp;b=2" target="_blank" rel="noopener noreferrer">x</a></li></ul>')
    expect(descriptionHtml('<a href="mailto:a@example.com">mail</a>')).toContain('href="mailto:a@example.com"')
})

test.each([
    '<script>alert(1)</script>',
    '<img src=x onerror=alert(1)>',
    '<img src=x onerror=alert(1) ',
    '<p onclick="alert(1)">x</p>',
    '<a href="javascript:alert(1)">x</a>',
    '<a href="java&#10;script:alert(1)">x</a>',
    '<svg><style><img src=x onerror=alert(1)></style></svg>',
    '<iframe srcdoc="<script>alert(1)</script>"></iframe>',
    '<div hx-get="/bedtijd" hx-trigger="load">x</div>',
    '<form action="https://evil.example"><input name="q"></form>',
])('strips %s', (html) => {
    expect(descriptionHtml(html)).not.toMatch(/<(?!\/?(p|a|div)\b)|onerror=|onclick=|javascript:|hx-|srcdoc/i)
})
