import { DocumentRenderer } from "./documentService";
import { IDocument } from "./interface";

export class DocumentProxy implements IDocument {
  private documentName: string;
  private userId: number;
  private innerObj: DocumentRenderer | null;

  constructor(documentName: string, userId: number) {
    this.documentName = documentName;
    this.userId = userId;
    this.innerObj = null;
  }

  displayDocument(): void {
    throw new Error("Direct Access Not Allowed...");
  }

  showDocumentTouser(userId: number): void {
    if (this.userId !== userId) {
      console.error("This user is not allowed to view the document");
      return;
    }

    if (this.innerObj === null) {
      console.log("Loading document from disk:::");
      this.innerObj = new DocumentRenderer(this.documentName, this.userId);
    } else {
      console.log("Loading document from cache...");
    }
    this.innerObj.displayDocument();
  }
}
