import type { Root } from 'hast';

/** 博客页头和 RSS 已使用文件名作标题，只移除正文开头与之重复的纯文本 H1。 */
export default function rehypePostTitle() {
    return (tree: Root, file: { path: string; stem?: string }) => {
        if (!file.stem || !file.path.replaceAll('\\', '/').includes('/src/content/blog/')) return;

        const index = tree.children.findIndex((node) => node.type !== 'text' || node.value.trim());
        const heading = tree.children[index];
        if (heading?.type !== 'element' || heading.tagName !== 'h1') return;

        const [title] = heading.children;
        if (heading.children.length !== 1 || title.type !== 'text') return;
        // 例如文件名 SpringBoot3迁移指南 与标题 Spring Boot 3 迁移指南。
        if (title.value.replace(/\s/g, '') === file.stem.replace(/\s/g, '')) {
            tree.children.splice(index, 1);
        }
    };
}
