// One entry per share image, except home.html and start.html, which have their own page.
// mark = the words in the pink box, before/after = the rest of the title, by = the address.
// `ghost: true`: the page is edited in Ghost, so the image goes in its settings, not in the theme.
export const pages = [
    { name: 'blog', before: 'Articles on', mark: 'AI', after: 'and knowledge management', icon: '✍️', by: '/blog' },
    { name: 'newsletter', before: 'Weekly', mark: 'AI', after: 'and knowledge work newsletter', icon: '💌', by: '/newsletter' },
    { name: 'news', mark: 'News,', after: 'short notes, and quick updates', icon: '📰', by: '/news' },
    { name: 'all-articles', mark: 'All articles,', after: 'newest first', icon: '✍️', by: '/all-articles' },
    { name: 'updated', mark: 'Recently updated', after: 'articles and guides', icon: '🔄', by: '/updated' },
    { name: 'tags', before: 'Browse articles', mark: 'by topic', icon: '🏷️', by: '/tags' },
    { name: 'series', mark: 'Article series', after: 'and multi-part guides', icon: '📚', by: '/series' },
    { name: 'feeds', mark: 'RSS feeds', after: 'for the blog and newsletter', icon: '📡', by: '/feeds' },
    { name: 'feeds-pkm', before: 'Articles on', mark: 'PKM and note-taking', after: '(RSS)', icon: '🧠', by: '/feeds' },
    { name: 'feeds-ai', before: 'Articles on', mark: 'AI for knowledge work', after: '(RSS)', icon: '🤖', by: '/feeds' },
    { name: 'feeds-productivity', before: 'Articles on', mark: 'productivity and habits', after: '(RSS)', icon: '⚡', by: '/feeds' },
    { name: 'feeds-dev', before: 'Articles on', mark: 'software development', after: '(RSS)', icon: '💻', by: '/feeds' },
    { name: 'feeds-best', before: 'My', mark: 'best articles', after: '(RSS)', icon: '⭐', by: '/feeds' },
    { name: 'pillars', mark: 'Guided reading', after: 'on AI, PKM, and writing', icon: '🗂️', by: '/pillars' },
    { name: 'pillar-pkm-foundations', before: 'Personal', mark: 'knowledge management', after: 'foundations', icon: '📚', by: '/pillars' },
    { name: 'pillar-tools-and-systems', mark: 'Obsidian setup,', after: 'PARA, and Zettelkasten', icon: '🛠️', by: '/pillars' },
    { name: 'pillar-writing-and-thinking', mark: 'Writing to think', after: 'and evergreen notes', icon: '🧠', by: '/pillars' },
    { name: 'pillar-zen-productivity', mark: 'Zen productivity,', after: 'habits, and routines', icon: '🧭', by: '/pillars' },
    { name: 'pillar-knowledge-work', mark: 'Knowledge management', after: 'for work and career', icon: '💼', by: '/pillars' },
    { name: 'pillar-content-systems', before: 'Turn your notes into', mark: 'published content', icon: '✍️', by: '/pillars' },
    { name: 'pillar-creator-systems', before: 'Build products and a business', mark: 'with AI', icon: '🤖', by: '/pillars' },
    { name: 'start-foundation', ghost: true, mark: 'Foundation', after: 'Understand why knowledge management matters', layer: 0, by: '/start' },
    { name: 'start-system', ghost: true, mark: 'System', after: 'Build your knowledge command center', layer: 1, by: '/start' },
    { name: 'start-practice', ghost: true, mark: 'Practice', after: 'Turn information into insight', layer: 2, by: '/start' },
    { name: 'start-application', ghost: true, mark: 'Application', after: 'Leverage your knowledge at work and in life', layer: 3, by: '/start' },
    { name: 'start-creation', ghost: true, mark: 'Creation', after: 'Turn knowledge into content and products', layer: 4, by: '/start' },
    { name: 'now', ghost: true, mark: 'Now', after: "What I'm busy with right now", icon: '🚀', by: '/now' }
]
