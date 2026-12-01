import { defineHastPlugin } from 'satteri';

/** `![mô tả](anh.png "chú thích")` đứng riêng một đoạn thành figure có chú thích. */
export const figures = defineHastPlugin({
  name: 'figures',
  element: {
    filter: ['img'],
    visit(node, ctx) {
      const { title, ...properties } = node.properties;
      const parent = ctx.parent(node);
      if (!title || parent?.type !== 'element' || parent.tagName !== 'p') return;
      const alone = parent.children.every(
        (child) => child.type === 'element' || (child.type === 'text' && !child.value.trim()),
      );
      if (!alone || parent.children.filter((child) => child.type === 'element').length !== 1) return;
      ctx.replaceNode(parent, {
        type: 'element',
        tagName: 'figure',
        properties: {},
        children: [
          { type: 'element', tagName: 'img', properties, children: [] },
          {
            type: 'element',
            tagName: 'figcaption',
            properties: {},
            children: [{ type: 'text', value: String(title) }],
          },
        ],
      });
    },
  },
});

/** Bọc bảng để nó tự cuộn ngang trên màn hẹp. */
export const tables = defineHastPlugin({
  name: 'table-wrap',
  element: {
    filter: ['table'],
    visit(node, ctx) {
      ctx.wrapNode(node, {
        type: 'element',
        tagName: 'div',
        properties: { className: ['table-wrap'] },
        children: [],
      });
    },
  },
});
