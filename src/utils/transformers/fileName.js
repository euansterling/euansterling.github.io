/**
 * 코드 블록 파일명 라벨을 추가하는 커스텀 Shiki Transformer.
 *
 * 원인/목적:
 * - Markdown의 file="filename" 메타정보가 있으면 코드 블록 위에 파일명 라벨을 만든다.
 * - 기본 Shiki에는 이 프로젝트의 파일명 라벨과 녹색 점 표시가 없으므로
 *   astro.config.ts의 shikiConfig에서 이 커스텀 Transformer를 등록한다.
 *
 * @param {Object} options - 설정 옵션
 * @param {string} [options.style="v2"] - 라벨 스타일
 *   - "v1": 상단 탭 모양
 *   - "v2": 상단 우측 오프셋이 있는 배지 모양
 * 현재 커스터마이징은 녹색 점을 사용하지 않으므로 라벨 패딩을 항상 px-3으로 고정한다.
 */
export const transformerFileName = ({ style = "v2" } = {}) => ({
  pre(node) {
    // Add CSS custom property to the node
    const fileNameOffset = style === "v1" ? "0.75rem" : "-0.75rem";
    node.properties.style =
      (node.properties.style || "") + `--file-name-offset: ${fileNameOffset};`;

    const raw = this.options.meta?.__raw?.split(" ");

    if (!raw) return;

    const metaMap = new Map();

    for (const item of raw) {
      const [key, value] = item.split("=");
      if (!key || !value) continue;
      metaMap.set(key, value.replace(/["'`]/g, ""));
    }

    const file = metaMap.get("file");

    if (!file) return;

    // Add additional margin and top padding to code block
    this.addClassToHast(
      node,
      `mt-8 pt-4.5 ${style === "v1" ? "rounded-tl-none" : ""}`
    );

    // Add file name to code block
    node.children.push({
      type: "element",
      tagName: "span",
      properties: {
        class: [
          "absolute py-1 text-foreground text-xs font-medium leading-4",
          // 커스텀 라벨은 녹색 점을 사용하지 않는다.
          // px-3은 점 전용 좌측 패딩(pl-4)과 점 분기 클래스에 의존하지 않도록
          // 라벨의 좌우 여백을 항상 일정하게 유지한다.
          "px-3",
          style === "v1"
            ? "left-0 -top-6 rounded-t-md border border-b-0 bg-muted/50"
            : "left-2 top-(--file-name-offset) border rounded-md bg-background",
        ],
      },
      children: [
        {
          type: "text",
          value: file,
        },
      ],
    });
  },
});
