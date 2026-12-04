declare module '@pagefind/default-ui' {
  export class PagefindUI {
    constructor(options: {
      element: string;
      showSubResults?: boolean;
      showImages?: boolean;
      resetStyles?: boolean;
      bundlePath?: string;
    });
    destroy(): void;
  }
}
