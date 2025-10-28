import { IDocument } from "./interface";
export class DocumentRenderer implements IDocument {
  private documentName: string;
  private documentData: string[] = [];

  constructor(documentName: string, userId: number) {
    this.documentName = documentName;
    this.loadDocument();
  }

  displayDocument(): void {
    console.log("Document::: ", this.documentData);
  }

  private loadDocument(): void {
    for (let char of this.documentName) this.documentData.push(char);
  }
}
